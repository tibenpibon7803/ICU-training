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

/* =====================================================================================================================
 * HEART FAILURE actors ("Heart failure: why the lungs flood": assets/cardio/journey-hf-data.js)
 *   hfHeart      exterior heart that can dilate (globular remodeling), beat feebly, strain its RV, release BNP and be
 *                guarded by the four GDMT pillars + a shield that deflects neurohormone particles.
 *                cfg: scale (3)
 *                params: fill, amp (contraction), glow, dilate (0 normal .. 1 dilated, globular), rv (0..1 RV strain: bulge +
 *                purple glow), stretch (0..1 glowing wall strain), bnp (0..1 BNP release rate), shield (0..1),
 *                p1..p4 (0..1 the four pillars rise), attack (0..1 neurohormone particles fly at the heart)
 *                anchors: center, lv, rv, apex, wall, la, p1, p2, p3, p4, shield
 *   lvChamber    inside a dilated left ventricle: trabeculated wall, papillary muscles + chordae, mitral leaflets that
 *                open/close with the beat, aortic outflow, slowly swirling red cells, EF gauge sprite.
 *                cfg: efPos [x,y,z] (gauge position)
 *                params: amp (squeeze), dilate (chamber size factor), eject (0..1 outflow glints), swirl, ef (%), efShow
 *                anchors: center, wall, apex, mitral, aortic, papillary, ef
 *   pulmCircuit  the backup path: LV → left atrium → four pulmonary veins → lung capillary beds; a retrograde
 *                pressure wave and swelling vessels.
 *                params: press (0..1 back-pressure: vessels swell, glow hot, forward flow stalls), amp (LV beat), flow
 *                anchors: center, lv, la, vein, veinL, cap, capL
 *   alveoli      alveolar sacs wrapped in capillaries; O2 crosses into the blood; fluid leaks into the interstitium then
 *                floods the alveoli (fluid level), crackle bubbles.
 *                params: o2 (0..1 transfer), flow (capillary red cells), press (capillary engorgement/heat), leak
 *                (0..1 droplets out of the capillaries), interst (0..1 interstitial fluid), flood (0..1 alveolar fluid
 *                level), crackle (0..1 bubbles)
 *                anchors: center, cap, interst, fluid, o2, sac
 *   hfBody       holographic body with the circulation and organs that matter in heart failure.
 *                params: holo (body shell alpha), sns, raas, adh (hormone streams 0..1), constrict (0..1 arterial
 *                narrowing), retain (0..1 salt/water back to the veins), cycle (0..1 vicious-cycle loop), wet (0..1 lungs),
 *                jvd (0..1), liver (0..1 congestion), edema (0..1 legs), venous (venous-return glints), venodil (0..1 nitro
 *                widens the veins), nitro (0..1 nitro particles), kidney (0..1 kidney glow)
 *                anchors: center, heart, lungs, jvd, liver, legs, kidney, brain, spine, artery, cycle, vein
 *   nephron      loop of Henle close-up: tubular flow, NKCC2 pumps in the thick ascending limb, medullary gradient,
 *                furosemide arriving in the lumen and blocking the pumps, water following the salt into the urine.
 *                params: flow, pump (0..1 activity), drug (0..1 furosemide in the lumen), block (0..1), grad (0..1 medullary
 *                gradient), urine (0..1 urine flow out of the collecting duct)
 *                anchors: center, desc, asc, pump, duct, urine, loop
 * ===================================================================================================================*/

/* particles that travel along a set of curves (each particle picks a curve by length) */
const { makeWallMaterial } = Journey.helpers;

class CurveSwarm {
  constructor(ctx, curves, n, o = {}) {
    this.tabs = curves.map((c) => (c instanceof CurveTable ? c : new CurveTable(c, 160)));
    this.n = n; this.pts = new GlowPoints(n, ctx, { color: o.color || '#ffffff', size: o.size || 0.2, normal: o.normal });
    const r = rng(o.seed || 3), lens = this.tabs.map((t) => t.length), tot = lens.reduce((a, b) => a + b, 0);
    this.lens = lens; this.c = new Uint16Array(n); this.u = new Float32Array(n); this.sz = new Float32Array(n); this.sp = new Float32Array(n); this.j = []; this.col = [];
    const cols = (o.colors || [o.color || '#ffffff']).map((c) => new THREE.Color(c));
    for (let i = 0; i < n; i++) {
      let x = r() * tot, k = 0; while (k < lens.length - 1 && x > lens[k]) { x -= lens[k]; k++; }
      this.c[i] = k; this.u[i] = r(); this.j.push(randDir(r).multiplyScalar((o.jitter || 0) * Math.sqrt(r())));
      this.sz[i] = (o.size || 0.2) * (0.6 + 0.8 * r()); this.sp[i] = 0.7 + 0.6 * r(); this.col.push(cols[i % cols.length]);
    }
    this.fade = o.fadeEnds ?? 0.06; this._P = new THREE.Vector3();
  }
  /* speed in units/s (negative = backward), alpha 0..1, density 0..1 of particles shown, sizeK multiplies size */
  update(dt, speed, alpha, density = 1, sizeK = 1) {
    const n = Math.floor(this.n * clamp(density)), P = this._P; let m = 0;
    for (let i = 0; i < n; i++) {
      const k = this.c[i]; let u = this.u[i] + dt * speed * this.sp[i] / this.lens[k]; u -= Math.floor(u); this.u[i] = u;
      const fe = this.fade ? smooth(u / this.fade) * smooth((1 - u) / this.fade) : 1, a = alpha * fe;
      if (a < 0.01) continue;
      this.tabs[k].sample(u, P); P.add(this.j[i]);
      this.pts.setPos(m, P); this.pts.alpha[m] = a; this.pts.size[m] = this.sz[i] * sizeK; this.pts.setColor(m, this.col[i]); m++;
    }
    this.pts.commit(m);
  }
}
/* holographic shell (fresnel + scanlines, additive) */
const HOLO_VS = `varying vec3 vN; varying vec3 vV; varying float vY;
void main(){ vec4 mv = modelViewMatrix * vec4(position, 1.0); vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); vY = (modelMatrix * vec4(position, 1.0)).y; gl_Position = projectionMatrix * mv; }`;
const HOLO_FS = `uniform vec3 uColor; uniform float uAlpha, uTime, uScan, uBase;
varying vec3 vN; varying vec3 vV; varying float vY;
void main(){
  float f = pow(1.0 - abs(dot(normalize(vN), normalize(vV))), 2.2);
  float scan = 0.78 + 0.22 * sin(vY * uScan - uTime * 2.2);
  float a = (uBase + 0.9 * f) * scan * uAlpha;
  gl_FragColor = vec4(uColor * a, a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;
function holoMat(color, o = {}) {
  return new THREE.ShaderMaterial({
    uniforms: { uColor: { value: new THREE.Color(color) }, uAlpha: { value: 1 }, uTime: { value: 0 }, uScan: { value: o.scan ?? 9 }, uBase: { value: o.base ?? 0.03 } },
    vertexShader: HOLO_VS, fragmentShader: HOLO_FS, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: o.side ?? THREE.DoubleSide
  });
}
function organMat(color, emissive, o = {}) {
  return new THREE.MeshPhysicalMaterial(Object.assign({ color, emissive, emissiveIntensity: 1, roughness: 0.34, clearcoat: 1, clearcoatRoughness: 0.2, sheen: 0.5, sheenColor: new THREE.Color('#ff8a96'), sheenRoughness: 0.4 }, o));
}
const curveOf = (pts, closed = false) => new THREE.CatmullRomCurve3(pts.map((p) => (p.isVector3 ? p : V3(p))), closed, 'centripetal');
/* systole / atrial-kick envelopes from the beat phase (same shape as the engine's hearts) */
const sysOf = (ph) => smooth(ph / 0.1) * (1 - smooth((ph - 0.2) / 0.25));
const kickOf = (ph) => smooth((ph - 0.78) / 0.08) * (1 - smooth((ph - 0.88) / 0.1));
/* text sprite on a canvas (redrawn when the text changes) */
function makeBadge(w, h) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
  const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false, depthTest: false, toneMapped: false }));
  sp.renderOrder = 10; return { c, tex, sp, g: c.getContext('2d'), last: '' };
}
function rrect(g, x, y, w, h, r) { g.beginPath(); if (g.roundRect) g.roundRect(x, y, w, h, r); else g.rect(x, y, w, h); }
const FONT = 'system-ui, -apple-system, Segoe UI, Roboto, sans-serif';

/* ============================================================ hfHeart */
function hfGlob(d, out) {
  heartShape(d, out);
  const w = 1 + 0.4 * (1 - smooth((d.y + 1) / 1.55));   // the apex rounds out: elliptical -> spherical ventricle
  out.x *= w; out.z *= w; out.y *= 0.92; return out;
}
class HfHeart extends BaseActor {
  constructor(cfg, ctx) {
    super(cfg, ctx, { fill: 1, amp: 1, glow: 1, dilate: 0, rv: 0, stretch: 0, bnp: 0, shield: 0, p1: 0, p2: 0, p3: 0, p4: 0, attack: 0 });
    const S = ctx.shared, sc = cfg.scale || 3; this.group.scale.setScalar(sc);
    const muscleTex = fibreTexture(4); muscleTex.repeat.set(3, 2);
    this.u = { uRV: { value: 0 }, uRVb: { value: 0 }, uStretch: { value: 0 }, uTime: { value: 0 } };
    const m = this.muscle = new THREE.MeshPhysicalMaterial({ color: '#8a1220', roughness: 0.32, clearcoat: 1, clearcoatRoughness: 0.18, sheen: 0.7, sheenColor: new THREE.Color('#ff7080'), sheenRoughness: 0.4, emissive: new THREE.Color('#3a0510'), emissiveIntensity: 1, bumpMap: muscleTex, bumpScale: 2.2, envMapIntensity: 1 });
    m.onBeforeCompile = (sh) => {
      Object.assign(sh.uniforms, this.u);
      sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nattribute float aRV; attribute float aPh; attribute float aY; uniform float uRVb; varying float vRV; varying float vPh; varying float vY2;')
        .replace('#include <morphtarget_vertex>', '#include <morphtarget_vertex>\ntransformed += objectNormal * aRV * uRVb; vRV = aRV; vPh = aPh; vY2 = aY;');
      sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uRV, uStretch, uTime; varying float vRV; varying float vPh; varying float vY2;')
        .replace('#include <color_fragment>', `#include <color_fragment>
float rvS = vRV * uRV;
diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.32, 0.1, 0.4), rvS * 0.75);`)
        .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
float fib = pow(0.5 + 0.5 * sin(vPh * 14.0 + vY2 * 11.0 - uTime * 1.4), 22.0) + 0.6 * pow(0.5 + 0.5 * sin(vPh * 23.0 - vY2 * 7.0 + uTime * 0.9), 30.0);
totalEmissiveRadiance += vec3(1.0, 0.58, 0.16) * uStretch * (fib * 0.42 + 0.1 * (0.6 + 0.4 * sin(uTime * 3.0)));
totalEmissiveRadiance += vec3(0.6, 0.2, 0.95) * rvS * (0.32 + 0.22 * sin(uTime * 5.0));`);
    };
    m.customProgramCacheKey = () => 'hf-heart-muscle';
    this.atriumMat = new THREE.MeshPhysicalMaterial({ color: '#6e0f22', roughness: 0.34, clearcoat: 1, clearcoatRoughness: 0.2, sheen: 0.7, sheenColor: new THREE.Color('#ff7080'), sheenRoughness: 0.4, emissive: new THREE.Color('#3a0510'), bumpMap: muscleTex, bumpScale: 2.2 });
    const heart = this.heart = new THREE.Group(); heart.rotation.set(0.08, -0.3, 0.04); this.group.add(heart);
    const pivot = this.pivot = new THREE.Group(); pivot.position.set(0, 0.95, 0); pivot.rotation.set(0.15, 0, 0.42); heart.add(pivot);
    // ventricles: normal shape + a globular (dilated) morph target; RV region attribute
    const sg = new THREE.SphereGeometry(1, 112, 84), sp = sg.attributes.position, n = sp.count;
    const aRV = new Float32Array(n), aPh = new Float32Array(n), aY = new Float32Array(n);
    for (let i = 0; i < n; i++) {
      const x = sp.getX(i), y = sp.getY(i), z = sp.getZ(i), phi = Math.atan2(z, x);
      const dphi = wrapA(phi - (1.25 + 0.32 * y + 0.95));
      aRV[i] = Math.exp(-(dphi * dphi) / (0.8 * 0.8)) * smooth((y + 0.8) / 0.45) * (1 - smooth((y - 0.62) / 0.25)); aPh[i] = phi; aY[i] = y;
    }
    const g0 = deformSphere(sg.clone(), heartShape), g1 = deformSphere(sg.clone(), hfGlob);
    g0.setAttribute('aRV', new THREE.BufferAttribute(aRV, 1)); g0.setAttribute('aPh', new THREE.BufferAttribute(aPh, 1)); g0.setAttribute('aY', new THREE.BufferAttribute(aY, 1));
    g0.morphAttributes.position = [g1.attributes.position]; g0.morphAttributes.normal = [g1.attributes.normal]; g0.morphTargetsRelative = false;
    this.g0 = g0; this.g1 = g1;
    const vent = this.vent = new THREE.Mesh(g0, m); vent.position.set(0, -0.95, 0); pivot.add(vent); this.vs = 1.12; vent.scale.setScalar(this.vs);
    // atria + great vessels
    this.atria = new THREE.Group(); heart.add(this.atria);
    const addBlob = (pos, s, seed) => { const b = new THREE.Mesh(deformSphere(new THREE.SphereGeometry(1, 48, 36), blobShape(seed, s[0], s[1], s[2])), this.atriumMat); b.position.fromArray(pos); this.atria.add(b); return b; };
    addBlob([-0.72, 1.0, 0.0], [0.62, 0.52, 0.6], 1.3);
    this.laBlob = addBlob([0.42, 1.12, -0.45], [0.58, 0.44, 0.55], 2.1);
    addBlob([-0.52, 1.1, 0.5], [0.36, 0.2, 0.26], 3.7).rotation.set(0.3, 0.4, 0.4);
    addBlob([0.7, 1.05, 0.28], [0.32, 0.17, 0.22], 4.9).rotation.set(-0.2, -0.5, -0.5);
    const tube = (pts, r, mat, seg = 80) => { const t = new THREE.Mesh(new THREE.TubeGeometry(curveOf(pts), seg, r, 24, false), mat); heart.add(t); return t; };
    const aortaMat = organMat('#b0141f', '#300408', { sheenColor: new THREE.Color('#ff4a5a'), sheen: 0.35 });
    tube([[-0.1, 0.8, 0.12], [-0.22, 1.7, 0.18], [-0.1, 2.4, -0.05], [0.35, 2.5, -0.5], [0.6, 2.0, -0.95], [0.5, 1.0, -1.3], [0.42, -0.9, -1.35]], 0.28, aortaMat, 120);
    [[[-0.02, 2.45, -0.1], [-0.1, 3.2, -0.05]], [[0.25, 2.6, -0.3], [0.28, 3.3, -0.35]], [[0.5, 2.5, -0.55], [0.65, 3.2, -0.6]]].forEach((p) => tube([p[0], [lerp(p[0][0], p[1][0], 0.5), lerp(p[0][1], p[1][1], 0.5), p[0][2]], p[1]], 0.12, aortaMat, 20));
    const blueMat = this.blueMat = organMat('#2a2e7a', '#06082a', { sheenColor: new THREE.Color('#5060c0'), sheen: 0.4, envMapIntensity: 0.5 });
    tube([[0.2, 0.75, 0.5], [0.28, 1.45, 0.45], [0.32, 1.8, 0.12], [0.8, 1.85, -0.4], [1.25, 1.8, -0.7]], 0.24, blueMat);
    this.svc = tube([[-0.78, 1.0, -0.1], [-0.82, 1.9, -0.15], [-0.85, 2.9, -0.2]], 0.22, blueMat, 40);
    this.ivc = tube([[-0.62, -0.2, -0.3], [-0.66, -0.9, -0.35], [-0.7, -1.8, -0.4]], 0.22, blueMat, 30);
    // coronary arteries on the surface (follow the base shape; good enough when dilated)
    const corA = this.corA = new THREE.MeshPhysicalMaterial({ color: '#d0202e', emissive: '#ff1a2a', emissiveIntensity: 0.5, roughness: 0.22, clearcoat: 1 });
    const corV = new THREE.MeshPhysicalMaterial({ color: '#4050c8', emissive: '#2030a0', emissiveIntensity: 0.35, roughness: 0.3, clearcoat: 1 });
    const surf = (phi, y, lift = 1.015) => { const r = Math.sqrt(Math.max(0, 1 - y * y)); return heartShape(new THREE.Vector3(Math.cos(phi) * r, y, Math.sin(phi) * r), new THREE.Vector3()).multiplyScalar(lift); };
    this.corGroup = new THREE.Group(); vent.add(this.corGroup);
    const line = (fn, y0, y1, nn, lift = 1.015) => { const pts = []; for (let i = 0; i <= nn; i++) { const y = lerp(y0, y1, i / nn); pts.push(surf(fn(y, i / nn), y, lift)); } return new THREE.CatmullRomCurve3(pts); };
    const cor = (curve, r, mat, seg = 60) => { const t = new THREE.Mesh(taperTube(new THREE.TubeGeometry(curve, seg, r, 10, false), curve), mat); this.corGroup.add(t); return t; };
    cor(line((y) => 1.25 + 0.32 * y, 0.86, -0.95, 20), 0.045, corA, 90);
    cor(line((y) => 1.35 + 0.32 * y, 0.75, -0.6, 12), 0.028, corV);
    cor(line((y, f) => lerp(1.15, 0.35, f), 0.45, -0.35, 10), 0.03, corA);
    cor(line((y, f) => lerp(2.3, 2.0, f), 0.7, -0.5, 10), 0.026, corA);
    cor(line((y, f) => lerp(-0.3, 0.1, f), 0.72, -0.55, 10), 0.026, corA);
    // BNP: emitted from random points of the ventricular wall, drifting outward (in ventricle space)
    const r = rng(23); this.nB = 320; this.bnpPts = new GlowPoints(this.nB, ctx, { color: '#c8ff4a', size: 0.09 }); vent.add(this.bnpPts.points);
    this.bSrc = []; for (let i = 0; i < 400; i++) { let k; do { k = Math.floor(r() * n); } while (aY[k] > 0.7); this.bSrc.push(k); }
    this.bP = []; this.bV = []; this.bL = new Float32Array(this.nB).fill(-1); this.bAcc = 0; this.bNext = 0; this.bR = r;
    for (let i = 0; i < this.nB; i++) { this.bP.push(new THREE.Vector3()); this.bV.push(new THREE.Vector3()); }
    // GDMT pillars + shield (heart space)
    const pc = ['#5ab0ff', '#6dffb0', '#ffd166', '#ff8ad8'], pa = [-1.2, 1.2, -2.2, 2.2];
    this.pillars = pa.map((a, k) => {
      const g = new THREE.Group(); const R = 2.75, cx = 0, cz = 0.15;
      g.position.set(cx + Math.sin(a) * R, 0, cz + Math.cos(a) * R);
      const mat = new THREE.MeshPhysicalMaterial({ color: pc[k], emissive: pc[k], emissiveIntensity: 0.5, roughness: 0.18, metalness: 0.1, clearcoat: 1, transparent: true, opacity: 0.9, envMapIntensity: 1.4 });
      const shaft = new THREE.CylinderGeometry(0.18, 0.21, 3.6, 20, 1, false); const sp2 = shaft.attributes.position;
      for (let i = 0; i < sp2.count; i++) { const x = sp2.getX(i), z = sp2.getZ(i), an = Math.atan2(z, x), rr = Math.hypot(x, z); if (rr > 0.1) { const f = 1 - 0.08 * Math.pow(Math.abs(Math.cos(an * 5)), 3); sp2.setX(i, x * f); sp2.setZ(i, z * f); } }
      shaft.computeVertexNormals();
      const s = new THREE.Mesh(shaft, mat); s.position.y = 0.2; g.add(s);
      const cap = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.16, 0.56), mat); cap.position.y = 2.08; g.add(cap);
      const base = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.18, 0.6), mat); base.position.y = -1.67; g.add(base);
      const glow = new GlowPoints(1, ctx, { color: pc[k], size: 0.7 }); glow.setPos(0, new THREE.Vector3(0, 2.25, 0)); glow.commit(1); g.add(glow.points);
      heart.add(g); return { g, mat, glow, y0: 0 };
    });
    this.shieldMat = new THREE.ShaderMaterial({
      uniforms: { uColor: { value: new THREE.Color('#8fd8ff') }, uAlpha: { value: 0 }, uTime: { value: 0 } },
      vertexShader: 'varying vec3 vN; varying vec3 vV; varying vec2 vUv; void main(){ vUv = uv; vec4 mv = modelViewMatrix * vec4(position,1.0); vN = normalize(normalMatrix*normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix*mv; }',
      fragmentShader: `uniform vec3 uColor; uniform float uAlpha, uTime; varying vec3 vN; varying vec3 vV; varying vec2 vUv;
float hexd(vec2 p){ p = abs(p); return max(dot(p, normalize(vec2(1.0, 1.732))), p.x); }
void main(){
  vec2 p = vUv * vec2(28.0, 14.0); vec2 r = vec2(1.0, 1.732); vec2 h = r * 0.5;
  vec2 a = mod(p, r) - h, b = mod(p - h, r) - h; vec2 g = dot(a, a) < dot(b, b) ? a : b;
  float edge = smoothstep(0.38, 0.47, hexd(g));
  float f = pow(1.0 - abs(dot(normalize(vN), normalize(vV))), 2.0);
  float sweep = 0.5 + 0.5 * sin(vUv.y * 18.0 - uTime * 2.5);
  float al = (0.03 + 0.55 * f + edge * (0.12 + 0.25 * f) * (0.6 + 0.4 * sweep)) * uAlpha;
  gl_FragColor = vec4(uColor * al, al);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide
    });
    this.shieldR = 2.45;
    this.shieldMesh = new THREE.Mesh(new THREE.SphereGeometry(this.shieldR, 64, 40), this.shieldMat); this.shieldMesh.position.set(0, 0.35, 0.1); heart.add(this.shieldMesh);
    // neurohormone "attack" particles (heart space)
    this.nA = 140; this.att = new GlowPoints(this.nA, ctx, { color: '#ffa040', size: 0.16 }); heart.add(this.att.points);
    this.aP = []; this.aV = []; this.aL = new Float32Array(this.nA).fill(-1); this.aHit = new Float32Array(this.nA); this.aAcc = 0; this.aNext = 0; this.aCol = [];
    const ac = ['#ffa040', '#c58bff', '#6fb7ff'].map((c) => new THREE.Color(c));
    for (let i = 0; i < this.nA; i++) { this.aP.push(new THREE.Vector3()); this.aV.push(new THREE.Vector3()); this.aCol.push(ac[i % 3]); }
    this.sparks = new GlowPoints(60, ctx, { color: '#bfe9ff', size: 0.5 }); heart.add(this.sparks.points); this.spP = []; this.spL = new Float32Array(60).fill(-1); this.spN = 0;
    for (let i = 0; i < 60; i++) this.spP.push(new THREE.Vector3());
    // anchors
    this._t = new THREE.Vector3(); this._q = new THREE.Vector3();
    const va = (fn) => () => { this.group.updateMatrixWorld(true); return this.group.worldToLocal(vent.localToWorld(fn(this._t))); };
    const ha = (fn) => () => { this.group.updateMatrixWorld(true); return this.group.worldToLocal(heart.localToWorld(fn(this._t))); };
    const mixS = (phi, y, lift) => { const a = surf(phi, y, lift), r2 = Math.sqrt(Math.max(0, 1 - y * y)); const b = hfGlob(new THREE.Vector3(Math.cos(phi) * r2, y, Math.sin(phi) * r2), new THREE.Vector3()).multiplyScalar(lift); return a.lerp(b, this.p.dilate); };
    this.anchors.center = new THREE.Vector3(0, 0.6, 0);
    this.anchors.lv = va((o) => o.copy(mixS(0.75, -0.2, 1.02)));
    this.anchors.rv = va((o) => o.copy(mixS(1.25 + 0.95 + 0.32 * 0.1, 0.1, 1.04)));
    this.anchors.wall = va((o) => o.copy(mixS(1.0, -0.45, 1.05)));
    this.anchors.apex = va((o) => o.copy(mixS(0.5, -0.97, 1.0)));
    this.anchors.la = ha((o) => o.set(0.5, 1.3, -0.3));
    this.anchors.shield = ha((o) => o.set(Math.sin(0.0) * this.shieldR * 0.7, 0.35 + this.shieldR * 0.72, 0.1 + this.shieldR * 0.4));
    this.pillars.forEach((P, k) => { this.anchors['p' + (k + 1)] = ha((o) => o.copy(P.g.position).add(this._q.set(0, 1.1, 0.25))); });
  }
  anchor(id, out) {
    const a = this.anchors[id]; if (!a) return out.copy(this.group.position);
    this.group.updateMatrixWorld(true);
    return out.copy(typeof a === 'function' ? a() : a).applyMatrix4(this.group.matrixWorld);
  }
  update(dt, ctx) {
    const p = this.p, ph = ctx.beat.phase, t = ctx.time;
    const c = sysOf(ph), ca = kickOf(ph);
    const k = 0.12 * p.amp * c, fv = p.fill * this.vs;
    this.vent.scale.set(fv * (1 - k), fv * (1 - k * 0.5), fv * (1 - k));
    this.vent.rotation.y = -0.06 * c * p.amp;
    this.vent.morphTargetInfluences[0] = clamp(p.dilate, 0, 1.2);
    this.atria.scale.setScalar((0.98 - 0.1 * ca) * (1 + 0.2 * p.dilate));
    this.laBlob.scale.setScalar(1 + 0.25 * p.dilate);
    this.u.uRV.value = p.rv; this.u.uRVb.value = 0.11 * p.rv * (1 + 0.3 * c); this.u.uStretch.value = p.stretch; this.u.uTime.value = t;
    this.muscle.emissiveIntensity = (0.8 + 1.6 * c) * p.glow;
    this.atriumMat.emissiveIntensity = (0.8 + 1.2 * ca) * p.glow;
    this.corA.emissiveIntensity = (0.4 + 0.9 * c) * p.glow;
    this.corGroup.scale.set(1 + 0.16 * p.dilate, 1, 1 + 0.16 * p.dilate);
    // BNP release (ventricle space)
    const r = this.bR, pos = this.g0.attributes.position, pos1 = this.g1.attributes.position, nor = this.g0.attributes.normal;
    if (p.bnp > 0.01 && dt > 0) {
      this.bAcc += dt * 90 * p.bnp;
      while (this.bAcc >= 1) {
        this.bAcc -= 1; const i = this.bNext; this.bNext = (this.bNext + 1) % this.nB; const v = this.bSrc[Math.floor(r() * this.bSrc.length)];
        this.bP[i].set(lerp(pos.getX(v), pos1.getX(v), p.dilate), lerp(pos.getY(v), pos1.getY(v), p.dilate), lerp(pos.getZ(v), pos1.getZ(v), p.dilate));
        this.bV[i].set(nor.getX(v), nor.getY(v), nor.getZ(v)).multiplyScalar(0.25 + 0.3 * r()); this.bV[i].y += 0.08; this.bP[i].addScaledVector(this.bV[i], 0.08);
        this.bL[i] = 0;
      }
    }
    let nb = 0;
    for (let i = 0; i < this.nB; i++) {
      if (this.bL[i] < 0) continue; this.bL[i] += dt; const L = this.bL[i];
      if (L > 4) { this.bL[i] = -1; continue; }
      this.bP[i].addScaledVector(this.bV[i], dt); this.bV[i].multiplyScalar(1 - dt * 0.25);
      this.bnpPts.setPos(nb, this.bP[i]); this.bnpPts.alpha[nb] = 0.95 * Math.min(1, L / 0.25) * (1 - smooth((L - 2.8) / 1.2)); this.bnpPts.size[nb] = 0.2 + 0.14 * hash(i); nb++;
    }
    this.bnpPts.commit(nb);
    // pillars rise
    this.pillars.forEach((P, k) => {
      const v = clamp(p['p' + (k + 1)]), e = smooth(v);
      P.g.visible = v > 0.01; P.g.position.y = -5.5 * (1 - e);
      P.mat.opacity = 0.25 + 0.6 * e; P.mat.emissiveIntensity = 0.06 + 0.2 * e + 0.05 * Math.sin(t * 2 + k);
      P.glow.alpha[0] = 0.55 * e * (0.8 + 0.2 * Math.sin(t * 3 + k)); P.glow.commit(1);
    });
    this.shieldMat.uniforms.uAlpha.value = p.shield; this.shieldMat.uniforms.uTime.value = t; this.shieldMesh.visible = p.shield > 0.01;
    this.shieldMesh.scale.setScalar(0.92 + 0.08 * smooth(p.shield));
    // neurohormone particles fly in; the shield deflects them
    const C = this.shieldMesh.position;
    if (p.attack > 0.01 && dt > 0) {
      this.aAcc += dt * 26 * p.attack;
      while (this.aAcc >= 1) {
        this.aAcc -= 1; const i = this.aNext; this.aNext = (this.aNext + 1) % this.nA;
        const d = randDir(r); d.y *= 0.6; d.normalize(); if (d.z < -0.2) d.z = -d.z;
        this.aP[i].copy(C).addScaledVector(d, 7.5 + r() * 2); this.aV[i].copy(d).multiplyScalar(-(2.2 + r() * 1.2)); this.aL[i] = 0; this.aHit[i] = 0;
      }
    }
    let na = 0; const tmp = this._q;
    for (let i = 0; i < this.nA; i++) {
      if (this.aL[i] < 0) continue; this.aL[i] += dt;
      this.aP[i].addScaledVector(this.aV[i], dt);
      const d = tmp.copy(this.aP[i]).sub(C).length();
      if (!this.aHit[i] && p.shield > 0.4 && d < this.shieldR * (0.92 + 0.08 * p.shield)) {
        this.aHit[i] = 1; tmp.copy(this.aP[i]).sub(C).normalize(); const vn = this.aV[i].dot(tmp); this.aV[i].addScaledVector(tmp, -2 * vn).multiplyScalar(0.7);
        const s = this.spN; this.spN = (this.spN + 1) % 60; this.spP[s].copy(this.aP[i]); this.spL[s] = 0;
      }
      if (!this.aHit[i] && d < 1.2) { this.aL[i] = -1; continue; }
      if (this.aL[i] > 6 || d > 11) { this.aL[i] = -1; continue; }
      this.att.setPos(na, this.aP[i]); this.att.setColor(na, this.aCol[i]); this.att.alpha[na] = 0.9 * Math.min(1, this.aL[i] / 0.4) * (this.aHit[i] ? 0.6 : 1); this.att.size[na] = 0.3 + 0.12 * hash(i); na++;
    }
    this.att.commit(na);
    let ns = 0;
    for (let i = 0; i < 60; i++) { if (this.spL[i] < 0) continue; this.spL[i] += dt; if (this.spL[i] > 0.5) { this.spL[i] = -1; continue; } this.sparks.setPos(ns, this.spP[i]); this.sparks.alpha[ns] = 0.9 * (1 - this.spL[i] / 0.5); this.sparks.size[ns] = 0.5 + this.spL[i] * 2.2; ns++; }
    this.sparks.commit(ns);
  }
}
registerActor('hfHeart', (c, x) => new HfHeart(c, x));

/* ============================================================ lvChamber */
class LvChamber extends BaseActor {
  constructor(cfg, ctx) {
    super(cfg, ctx, { amp: 0.3, dilate: 1, glow: 1, eject: 0.3, swirl: 1, ef: 25, efShow: 1 });
    const S = ctx.shared, RX = 6, RY = 8.5;
    this.RX = RX; this.RY = RY;
    const fib = fibreTexture(14); fib.repeat.set(6, 3);
    const wallMat = this.wallMat = new THREE.MeshPhysicalMaterial({ color: '#8c1422', roughness: 0.38, clearcoat: 0.9, clearcoatRoughness: 0.25, sheen: 0.6, sheenColor: new THREE.Color('#ff6a78'), sheenRoughness: 0.4, emissive: '#2a040c', emissiveIntensity: 1, side: THREE.DoubleSide, bumpMap: fib, bumpScale: 2.6, envMapIntensity: 0.7 });
    // chamber: elongated ellipsoid, rounded apex, trabeculae carneae as inward ridges
    const shape = (d, out) => {
      const y = d.y, phi = Math.atan2(d.z, d.x);
      const tw = Math.sin(phi * 11 + y * 2.4 + 0.9 * Math.sin(y * 5 + phi * 3));
      const ridge = Math.pow(Math.abs(tw), 5) * (1 - smooth((y - 0.35) / 0.4)) * smooth((y + 0.98) / 0.2);
      const cross = Math.pow(Math.abs(Math.sin(phi * 5 - y * 9)), 9) * 0.5 * (1 - smooth((y - 0.2) / 0.4));
      const w = (0.72 + 0.28 * smooth((y + 1) / 1.1)) * (1 - 0.075 * ridge - 0.04 * cross);
      return out.set(d.x * RX * w, y * RY * (y > 0.8 ? 0.97 : 1), d.z * RX * w);
    };
    this.beat = new THREE.Group(); this.group.add(this.beat);
    this.wall = new THREE.Mesh(deformSphere(new THREE.SphereGeometry(1, 180, 130), shape), wallMat); this.beat.add(this.wall);
    // papillary muscles + chordae
    this.papTips = [];
    const pap = (base, tip) => {
      const b = V3(base), tp = V3(tip), L = b.distanceTo(tp); const prof = [];
      for (let i = 0; i <= 16; i++) { const f = i / 16; prof.push(new THREE.Vector2(Math.max(0.02, lerp(1.05, 0.28, Math.pow(f, 0.8)) * (1 - 0.6 * smooth((f - 0.85) / 0.15))), f * L)); }
      const g = new THREE.LatheGeometry(prof, 28); const msh = new THREE.Mesh(g, wallMat);
      msh.position.copy(b); msh.quaternion.setFromUnitVectors(_up, tp.clone().sub(b).normalize()); this.beat.add(msh); this.papTips.push(tp);
    };
    pap([-3.6, -4.6, 2.2], [-2.3, 0.9, 1.5]); pap([3.4, -4.4, -0.8], [1.6, 0.7, -0.6]);
    // mitral leaflets (rebuilt each frame) + chordae lines
    this.M = new THREE.Vector3(-0.9, 6.9, 0.6); this.MR = 2.3;
    this.leafMat = new THREE.MeshPhysicalMaterial({ color: '#f0bcb4', roughness: 0.45, clearcoat: 0.6, sheen: 0.8, sheenColor: new THREE.Color('#fff0f0'), emissive: '#3a1414', emissiveIntensity: 1, side: THREE.DoubleSide, transparent: true, opacity: 0.92 });
    this.leaves = [0, 1].map((k) => { const g = new THREE.PlaneGeometry(1, 1, 22, 10); const msh = new THREE.Mesh(g, this.leafMat); msh.frustumCulled = false; this.beat.add(msh); return { g, a0: k ? Math.PI : 0 }; });
    const annulus = new THREE.Mesh(new THREE.TorusGeometry(this.MR, 0.16, 10, 64), new THREE.MeshPhysicalMaterial({ color: '#d8a090', roughness: 0.4, emissive: '#401010', clearcoat: 0.6 }));
    annulus.rotation.x = Math.PI / 2; annulus.position.copy(this.M); this.beat.add(annulus);
    this.chordG = new THREE.BufferGeometry(); this.chordPos = new Float32Array(2 * 14 * 3); this.chordG.setAttribute('position', new THREE.BufferAttribute(this.chordPos, 3));
    this.chords = new THREE.LineSegments(this.chordG, new THREE.LineBasicMaterial({ color: '#d89a90', transparent: true, opacity: 0.45 })); this.chords.frustumCulled = false; this.beat.add(this.chords);
    // aortic outflow: glowing ring + dark tunnel
    this.A = new THREE.Vector3(2.1, 6.9, -1.4);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(1.35, 0.18, 12, 56), new THREE.MeshPhysicalMaterial({ color: '#e0b0a0', emissive: '#ff5040', emissiveIntensity: 0.4, roughness: 0.35, clearcoat: 0.8 }));
    ring.rotation.x = Math.PI / 2; ring.position.copy(this.A); this.beat.add(ring); this.ringMat = ring.material;
    const tun = new THREE.Mesh(new THREE.CylinderGeometry(1.35, 1.2, 5, 32, 1, true), new THREE.MeshStandardMaterial({ color: '#2a0408', side: THREE.BackSide, emissive: '#120104', roughness: 0.6 }));
    tun.position.copy(this.A).add(new THREE.Vector3(0, 2.5, 0)); this.beat.add(tun);
    // blood: slow swirl of red cells + motes
    const r = rng(19), N = this.N = 100;
    this.cells = new THREE.InstancedMesh(S.rbcGeo, S.rbcMat, N); this.cells.instanceMatrix.setUsage(THREE.DynamicDrawUsage); this.cells.frustumCulled = false; this.group.add(this.cells);
    this.cR = new Float32Array(N); this.cT = new Float32Array(N); this.cY = new Float32Array(N); this.cS = new Float32Array(N); this.cA = new Float32Array(N); this.cSp = new Float32Array(N); this.cAx = [];
    for (let i = 0; i < N; i++) { this.cR[i] = lerp(0.6, 4.6, Math.sqrt(r())); this.cT[i] = r() * TAU; this.cY[i] = lerp(-6.2, 5.2, r()); this.cS[i] = 0.42 + 0.14 * r(); this.cA[i] = r() * TAU; this.cSp[i] = (r() - 0.5) * 2; this.cAx.push(randDir(r)); this.cells.setColorAt(i, _c1.setHSL(0.995 + (r() - 0.5) * 0.02, 0.85, 0.3 + r() * 0.1)); }
    this.motes = new GlowPoints(180, ctx, { color: '#ffb0a8', size: 0.12 }); this.group.add(this.motes.points);
    this.mP = []; for (let i = 0; i < 180; i++) { this.mP.push(new THREE.Vector3((r() - 0.5) * 9, lerp(-6.5, 6, r()), (r() - 0.5) * 9)); this.motes.size[i] = 0.05 + 0.1 * r(); this.motes.alpha[i] = 0.2 + 0.4 * r(); }
    this.ej = new GlowPoints(70, ctx, { color: '#ff6a50', size: 0.35 }); this.group.add(this.ej.points); this.ejL = new Float32Array(70).fill(-1); this.ejO = []; for (let i = 0; i < 70; i++) this.ejO.push(new THREE.Vector3((r() - 0.5) * 1.6, 0, (r() - 0.5) * 1.6)); this.ejNext = 0; this.lastPh = 0;
    // EF gauge sprite
    this.badge = makeBadge(512, 256); this.badge.sp.scale.set(4.4, 2.2, 1); this.badge.sp.position.fromArray(cfg.efPos || [0, -3.2, -2.5]); this.group.add(this.badge.sp);
    this.drawEF(25, 0);
    // anchors
    this._v = new THREE.Vector3(); this._m = new THREE.Matrix4(); this._q = new THREE.Quaternion(); this._s = new THREE.Vector3();
    this.anchors.center = new THREE.Vector3(0, 0, 0);
    this.anchors.wall = () => this._v.set(-RX * 0.78, -1.8, 1.8);
    this.anchors.apex = () => this._v.set(0, -RY * 0.92, 0);
    this.anchors.mitral = () => this._v.copy(this.M).add(new THREE.Vector3(0, -1.2, 1.2)).multiplyScalar(this.beat.scale.y);
    this.anchors.aortic = () => this._v.copy(this.A).multiplyScalar(this.beat.scale.y);
    this.anchors.papillary = () => this._v.copy(this.papTips[0]).add(new THREE.Vector3(-0.3, -1.6, 0.3));
    this.anchors.ef = () => this._v.copy(this.badge.sp.position).add(new THREE.Vector3(0, 1.1, 0));
  }
  drawEF(ef, phase) {
    const key = Math.round(ef) + '';
    if (key === this.badge.last) return; this.badge.last = key;
    const g = this.badge.g, W = 512, H = 256; g.clearRect(0, 0, W, H);
    g.fillStyle = 'rgba(8,4,12,0.74)'; g.strokeStyle = 'rgba(255,209,102,0.85)'; g.lineWidth = 4; rrect(g, 6, 6, W - 12, H - 12, 40); g.fill(); g.stroke();
    const cx = 122, cy = 128, R = 84;
    g.lineCap = 'round'; g.lineWidth = 24; g.strokeStyle = 'rgba(255,255,255,0.14)'; g.beginPath(); g.arc(cx, cy, R, 0, TAU); g.stroke();
    g.strokeStyle = 'rgba(120,220,140,0.5)'; g.lineWidth = 8; g.beginPath(); g.arc(cx, cy, R + 22, -Math.PI / 2 + 0.55 * TAU, -Math.PI / 2 + 0.7 * TAU); g.stroke();
    g.strokeStyle = ef <= 40 ? '#ff5a6a' : (ef < 50 ? '#ffd166' : '#41ff8a'); g.lineWidth = 24; g.beginPath(); g.arc(cx, cy, R, -Math.PI / 2, -Math.PI / 2 + TAU * ef / 100); g.stroke();
    g.fillStyle = '#fff'; g.font = `800 54px ${FONT}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(Math.round(ef) + '%', cx, cy + 4);
    g.textAlign = 'left'; g.fillStyle = '#ffd9a0'; g.font = `700 44px ${FONT}`; g.fillText('LVEF', 258, 86);
    g.fillStyle = '#9fe8b0'; g.font = `600 30px ${FONT}`; g.fillText('normal 55–70 %', 258, 144);
    g.fillStyle = '#ff9aa4'; g.fillText('HFrEF ≤ 40 %', 258, 190);
    this.badge.tex.needsUpdate = true;
  }
  update(dt, ctx) {
    const p = this.p, ph = ctx.beat.phase, t = ctx.time;
    const c = sysOf(ph), k = 0.1 * p.amp * c, d = p.dilate;
    this.beat.scale.set(d * (1 - k), d * (1 - 0.45 * k), d * (1 - k));
    this.wallMat.emissiveIntensity = (0.8 + 1.4 * c * p.amp + 0.3) * p.glow;
    // mitral leaflets: closed in systole, open (hanging toward the apex) in diastole
    const close = smooth((ph - 0.02) / 0.06) * (1 - smooth((ph - 0.42) / 0.1)), M = this.M, R = this.MR, L = 3.0;
    const P = this._v; let ci = 0;
    for (const lf of this.leaves) {
      const pa = lf.g.attributes.position, nx = 23, ny = 11;
      for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
        const s = i / (nx - 1), tt = j / (ny - 1), a = lf.a0 + 0.06 + s * (Math.PI - 0.12);
        const rx = Math.cos(a) * R, rz = Math.sin(a) * R;
        const ox = rx * (1 + 0.12 * tt), oy = -tt * L, oz = rz * (1 + 0.12 * tt);                 // open: hangs down along the wall
        const sag = Math.sin(s * Math.PI);
        const cx = rx, cy = -0.55 * tt - 0.35 * sag * Math.sin(tt * Math.PI), cz = rz * (1 - tt * 0.98);   // closed: meets the coaptation line
        const w = close, flut = 0.08 * Math.sin(t * 7 + s * 6 + tt * 3) * (1 - w) * tt;
        pa.setXYZ(j * nx + i, M.x + lerp(ox, cx, w) + flut, M.y + lerp(oy, cy, w), M.z + lerp(oz, cz, w) + flut);
      }
      pa.needsUpdate = true; lf.g.computeVertexNormals();
      // chordae: free edge points -> papillary tip of the same side
      for (let q = 0; q < 7; q++) {
        const i = Math.round(2 + q * 3), v = (ny - 1) * nx + Math.min(nx - 1, i);
        const tip = this.papTips[(q < 4) === (lf.a0 === 0) ? 0 : 1];
        this.chordPos.set([pa.getX(v), pa.getY(v), pa.getZ(v), tip.x, tip.y, tip.z], ci * 6); ci++;
      }
    }
    this.chordG.attributes.position.needsUpdate = true;
    this.ringMat.emissiveIntensity = 0.3 + 1.2 * c * p.eject;
    // ejection glints (few: low stroke volume)
    if (dt > 0 && this.lastPh > ph) { const n = Math.round(3 + 24 * p.eject); for (let i = 0; i < n; i++) { this.ejL[this.ejNext] = -0.001 - i * 0.02; this.ejNext = (this.ejNext + 1) % 70; } }
    this.lastPh = ph;
    let ne = 0;
    for (let i = 0; i < 70; i++) {
      if (this.ejL[i] === -1) continue; this.ejL[i] += dt; const L2 = this.ejL[i]; if (L2 > 1.2) { this.ejL[i] = -1; continue; } if (L2 < 0) continue;
      P.copy(this.A).add(this.ejO[i]); P.y += -1.5 + L2 * 6; P.multiplyScalar(this.beat.scale.y);
      this.ej.setPos(ne, P); this.ej.alpha[ne] = 0.8 * (1 - L2 / 1.2); this.ej.size[ne] = 0.3; ne++;
    }
    this.ej.commit(ne);
    // red cells: a slow, lazy swirl (stasis), squeezed a little in systole
    const cam = this._cam = this._cam || new THREE.Vector3();
    if (ctx.camera) { this.group.updateMatrixWorld(); this.group.worldToLocal(cam.copy(ctx.camera.position)); } else cam.set(1e6, 0, 0);
    const q = ctx.quality ? ctx.quality.cells : 1, n = Math.floor(this.N * Math.max(0.4, q)); let m = 0;
    const sq = 1 - 0.6 * k;
    for (let i = 0; i < n; i++) {
      this.cT[i] += dt * p.swirl * 0.22 / Math.max(0.8, this.cR[i] * 0.5); this.cA[i] += dt * this.cSp[i];
      const y = this.cY[i] + Math.sin(t * 0.3 + i) * 0.5;
      P.set(Math.cos(this.cT[i]) * this.cR[i] * sq * d, y * d * (1 - 0.3 * k), Math.sin(this.cT[i]) * this.cR[i] * sq * d);
      const near = smooth((P.distanceTo(cam) - 1.6) / 3.2); if (near < 0.02) continue;
      this._q.setFromAxisAngle(this.cAx[i], this.cA[i]); const s = this.cS[i] * near; this._s.set(s, s, s);
      this._m.compose(P, this._q, this._s); this.cells.setMatrixAt(m++, this._m);
    }
    this.cells.count = m; this.cells.instanceMatrix.needsUpdate = true;
    for (let i = 0; i < 180; i++) { const b = this.mP[i]; P.set(b.x + Math.sin(t * 0.2 + i) * 0.5, b.y + Math.sin(t * 0.13 + i * 2) * 0.4, b.z + Math.cos(t * 0.17 + i) * 0.5).multiplyScalar(d); this.motes.setPos(i, P); }
    this.motes.commit(180);
    this.badge.sp.visible = p.efShow > 0.02; this.badge.sp.material.opacity = clamp(p.efShow);
    this.drawEF(p.ef);
  }
}
registerActor('lvChamber', (c, x) => new LvChamber(c, x));

/* ============================================================ pulmCircuit */
class PulmCircuit extends BaseActor {
  constructor(cfg, ctx) {
    super(cfg, ctx, { press: 0, amp: 0.35, flow: 1, glow: 1, leak: 0 });
    const S = ctx.shared, r = rng(61);
    const muscleTex = fibreTexture(7); muscleTex.repeat.set(3, 2);
    // dilated LV (globular) + left atrium
    this.lvMat = new THREE.MeshPhysicalMaterial({ color: '#8a1220', roughness: 0.32, clearcoat: 1, clearcoatRoughness: 0.2, sheen: 0.7, sheenColor: new THREE.Color('#ff7080'), sheenRoughness: 0.4, emissive: '#3a0510', emissiveIntensity: 1, bumpMap: muscleTex, bumpScale: 2.2 });
    this.lv = new THREE.Mesh(deformSphere(new THREE.SphereGeometry(1, 96, 72), hfGlob), this.lvMat);
    this.lv.position.set(-0.6, -4.6, 0.3); this.lv.rotation.set(0.1, 0.4, 0.35); this.lv.scale.setScalar(2.7); this.group.add(this.lv);
    this.laMat = new THREE.MeshPhysicalMaterial({ color: '#7a1428', roughness: 0.34, clearcoat: 1, clearcoatRoughness: 0.2, sheen: 0.7, sheenColor: new THREE.Color('#ff7a90'), emissive: '#3a0712', emissiveIntensity: 1, bumpMap: muscleTex, bumpScale: 1.8 });
    this.la = new THREE.Mesh(deformSphere(new THREE.SphereGeometry(1, 72, 54), blobShape(2.4, 2.1, 1.5, 1.8, 0.07)), this.laMat);
    this.la.position.set(0, 0.6, -0.6); this.group.add(this.la);
    // four pulmonary veins (curves start at the LA so the pressure wave travels backward = +u)
    const vPaths = [
      [[1.6, 1.3, -0.5], [4.2, 2.8, -0.9], [7.6, 4.6, -0.4], [10.6, 5.6, 0.2]],
      [[1.7, -0.1, -0.4], [4.4, -0.6, -1.1], [7.8, 0.2, -0.6], [10.8, 1.0, 0.3]],
      [[-1.6, 1.3, -0.5], [-4.2, 2.9, -1.0], [-7.6, 4.5, -0.5], [-10.6, 5.5, 0.1]],
      [[-1.7, -0.1, -0.4], [-4.4, -0.5, -1.2], [-7.8, 0.3, -0.6], [-10.8, 1.1, 0.2]]
    ];
    this.veins = vPaths.map((pp, k) => {
      const c = curveOf(pp), L = c.getLength();
      const mat = makeWallMaterial({ R: 0.5, length: L, color: '#b0182a', emissive: '#2c040a', bump: texClone(S.wallBump, 4, 1), bumpScale: 0.5, waveLen: 3.2, pulseGlow: 0, pulseCol: '#ffb030', side: THREE.FrontSide, fresAmt: 0.45, taper: 0.25 });
      const msh = new THREE.Mesh(new THREE.TubeGeometry(c, 90, 0.5, 24, false), mat); this.group.add(msh);
      return { c, L, mat, tab: new CurveTable(c, 160), end: V3(pp[pp.length - 1]) };
    });
    // capillary beds at the end of each vein: alveoli + wrapped capillaries
    this.alvMat = new THREE.MeshPhysicalMaterial({ color: '#f3a6b6', roughness: 0.35, clearcoat: 0.6, transparent: true, opacity: 0.38, depthWrite: false, emissive: '#5a1626', emissiveIntensity: 0.8, side: THREE.DoubleSide, sheen: 1, sheenColor: new THREE.Color('#ffd0dc') });
    this.capMat = new THREE.MeshPhysicalMaterial({ color: '#c0182a', emissive: '#ff2a20', emissiveIntensity: 0.4, roughness: 0.3, clearcoat: 1 });
    const capGeos = [], capCurves = [];
    this.beds = this.veins.map((v, k) => {
      const C = v.end.clone().add(new THREE.Vector3(Math.sign(v.end.x) * 1.4, 0.4, 0)), g = new THREE.Group(); g.position.copy(C); this.group.add(g);
      const alvs = [];
      for (let i = 0; i < 7; i++) {
        const d = i === 0 ? new THREE.Vector3() : randDir(r).multiplyScalar(1.3 + 0.4 * r()); const rad = 0.85 + 0.3 * r();
        const msh = new THREE.Mesh(new THREE.SphereGeometry(rad, 28, 20), this.alvMat); msh.position.copy(d); g.add(msh); alvs.push({ c: d.clone().add(C), rad });
        for (let q = 0; q < 4; q++) {
          const a = randDir(r), b = randDir(r), pts = [];
          for (let s = 0; s <= 10; s++) pts.push(a.clone().lerp(b, s / 10).normalize().multiplyScalar(rad * 1.05).add(d).add(C));
          const cc = new THREE.CatmullRomCurve3(pts); capCurves.push(cc); const tg = new THREE.TubeGeometry(cc, 24, 0.07, 6, false); tg.deleteAttribute('uv'); capGeos.push(tg);
        }
      }
      // link the vein end into the bed
      const lk = new THREE.CatmullRomCurve3([v.end.clone(), v.end.clone().lerp(C, 0.6), C.clone()]); const tg = new THREE.TubeGeometry(lk, 12, 0.22, 10, false); tg.deleteAttribute('uv'); capGeos.push(tg);
      return { C, alvs };
    });
    this.caps = new THREE.Mesh(mergeGeos(capGeos), this.capMat); this.group.add(this.caps);
    // forward flow (capillaries -> LA, slows as pressure builds) and the retrograde "backup" glints
    this.fwd = new CurveSwarm(ctx, this.veins.map((v) => v.c), 220, { color: '#ff5a48', size: 0.24, jitter: 0.28, seed: 4 });
    this.back = new CurveSwarm(ctx, this.veins.map((v) => v.c), 90, { color: '#ffb84a', size: 0.42, jitter: 0.08, seed: 5 });
    this.capFlow = new CurveSwarm(ctx, capCurves, 260, { color: '#ff4a3a', size: 0.12, seed: 6, fadeEnds: 0.15 });
    this.leakPts = new GlowPoints(160, ctx, { color: '#7ec8ff', size: 0.16 }); this.lkP = []; this.lkV = []; this.lkL = new Float32Array(160).fill(-1); this.lkN = 0; this.lkAcc = 0; this.lkSrc = capCurves;
    for (let i = 0; i < 160; i++) { this.lkP.push(new THREE.Vector3()); this.lkV.push(new THREE.Vector3()); }
    this.group.add(this.fwd.pts.points, this.back.pts.points, this.capFlow.pts.points, this.leakPts.points);
    this.r = r; this._v = new THREE.Vector3(); this._w = new THREE.Vector3();
    this.anchors.center = new THREE.Vector3(0, 0, 0);
    this.anchors.lv = () => this._v.copy(this.lv.position).add(new THREE.Vector3(1.8, -0.8, 2.0));
    this.anchors.la = () => this._v.copy(this.la.position).add(new THREE.Vector3(0.4, 0.9, 1.5));
    this.anchors.vein = () => this.veins[0].c.getPointAt(0.5, this._v).add(new THREE.Vector3(0, 0.5, 0));
    this.anchors.veinL = () => this.veins[2].c.getPointAt(0.5, this._v).add(new THREE.Vector3(0, 0.5, 0));
    this.anchors.cap = () => this._v.copy(this.beds[0].C).add(new THREE.Vector3(0.2, 1.6, 0.8));
    this.anchors.capL = () => this._v.copy(this.beds[2].C).add(new THREE.Vector3(-0.2, 1.6, 0.8));
  }
  update(dt, ctx) {
    const p = this.p, ph = ctx.beat.phase, t = ctx.time, pr = clamp(p.press, 0, 1.2);
    const c = sysOf(ph), k = 0.1 * p.amp * c;
    this.lv.scale.set(2.7 * (1 - k), 2.7 * (1 - 0.5 * k), 2.7 * (1 - k));
    this.lvMat.emissiveIntensity = (0.8 + 1.3 * c * p.amp) * p.glow;
    this.la.scale.setScalar(1 + 0.22 * pr + 0.03 * kickOf(ph));
    this.laMat.emissiveIntensity = 0.8 + 0.9 * pr * (0.6 + 0.4 * Math.sin(t * 3));
    for (const v of this.veins) {
      const u = v.mat.userData.u; u.uScale.value = 1 + 0.32 * pr; u.uPhase.value = t * 5.2; u.uPulseAmp.value = 0.06 + 0.1 * pr; u.uPulseGlow.value = 1.6 * pr; u.uFresAmt.value = 0.45 + 0.5 * pr;
      u.uFresCol.value.set('#ff2a3c').lerp(_c1.set('#ffb030'), pr * 0.6);
    }
    this.capMat.emissiveIntensity = 0.35 + 1.3 * pr; this.capMat.emissive.set('#ff2a20').lerp(_c1.set('#ff9a20'), pr * 0.7);
    this.caps.scale.setScalar(1); this.alvMat.opacity = 0.34;
    // flows
    this.fwd.update(dt, -4.2 * p.flow * (1 - 0.88 * clamp(pr)), 0.85, 1, 1 + 0.2 * pr);
    this.back.update(dt, 3.4, clamp(pr * 1.3) * 0.95, 1, 1);
    this.capFlow.update(dt, 1.2 * (1 - 0.8 * clamp(pr)), 0.85, 1);
    // early leak droplets out of the capillaries
    const r = this.r;
    if (p.leak > 0.01 && dt > 0) { this.lkAcc += dt * 40 * p.leak; while (this.lkAcc >= 1) { this.lkAcc -= 1; const i = this.lkN; this.lkN = (this.lkN + 1) % 160; const cc = this.lkSrc[Math.floor(r() * this.lkSrc.length)]; cc.getPointAt(r(), this.lkP[i]); this.lkV[i].copy(randDir(r)).multiplyScalar(0.5); this.lkL[i] = 0; } }
    let nl = 0;
    for (let i = 0; i < 160; i++) { if (this.lkL[i] < 0) continue; this.lkL[i] += dt; if (this.lkL[i] > 2) { this.lkL[i] = -1; continue; } this.lkP[i].addScaledVector(this.lkV[i], dt); this.leakPts.setPos(nl, this.lkP[i]); this.leakPts.alpha[nl] = 0.9 * (1 - this.lkL[i] / 2); this.leakPts.size[nl] = 0.14; nl++; }
    this.leakPts.commit(nl);
  }
}
registerActor('pulmCircuit', (c, x) => new PulmCircuit(c, x));

/* ============================================================ alveoli */
const FLUID_VS_HEAD = 'attribute float aYn; attribute float aId; varying float vYn; varying float vId;';
class Alveoli extends BaseActor {
  constructor(cfg, ctx) {
    super(cfg, ctx, { o2: 1, flow: 1, press: 0, leak: 0, interst: 0, flood: 0, crackle: 0, glow: 1 });
    const r = rng(83);
    const A = this.A = [
      { c: [0, 0, 0], r: 2.15 }, { c: [3.3, 0.7, 0.9], r: 1.85 }, { c: [-3.2, 0.5, 1.0], r: 1.9 }, { c: [0.7, 1.2, -3.2], r: 1.95 },
      { c: [-2.4, 2.6, -1.6], r: 1.7 }, { c: [2.4, 3.0, -1.2], r: 1.65 }, { c: [0.2, 3.4, 1.4], r: 1.6 }
    ].map((a) => ({ c: V3(a.c), r: a.r }));
    this.off = A.map((_, i) => [0, 0.18, 0.1, 0.26, 0.32, 0.22, 0.14][i]);
    // bronchiole + alveolar duct
    const airMat = new THREE.MeshPhysicalMaterial({ color: '#f0b8c4', roughness: 0.4, clearcoat: 0.5, transparent: true, opacity: 0.5, depthWrite: false, emissive: '#5a2030', emissiveIntensity: 0.8, side: THREE.DoubleSide, sheen: 1, sheenColor: new THREE.Color('#ffe0e8') });
    const bro = new THREE.Mesh(new THREE.TubeGeometry(curveOf([[0.3, -9, 0.6], [0.2, -5.5, 0.4], [0, -2, 0]]), 30, 0.9, 24, false), airMat); this.group.add(bro);
    // sac membranes (fresnel-lit, translucent)
    this.memMat = new THREE.MeshPhysicalMaterial({ color: '#f5b0c0', roughness: 0.32, clearcoat: 0.7, clearcoatRoughness: 0.2, transparent: true, opacity: 0.3, depthWrite: false, emissive: '#6a1c30', emissiveIntensity: 0.7, side: THREE.DoubleSide, sheen: 1, sheenColor: new THREE.Color('#ffe2ea'), sheenRoughness: 0.3 });
    this.intMat = new THREE.MeshPhysicalMaterial({ color: '#6fb6ff', roughness: 0.2, clearcoat: 1, transparent: true, opacity: 0, depthWrite: false, emissive: '#1a5aa8', emissiveIntensity: 0.6, side: THREE.FrontSide });
    this.ints = [];
    for (const a of A) {
      const m = new THREE.Mesh(new THREE.SphereGeometry(a.r, 40, 30), this.memMat); m.position.copy(a.c); this.group.add(m);
      const sh = new THREE.Mesh(deformSphere(new THREE.SphereGeometry(1, 40, 30), blobShape(a.r * 3, a.r * 1.16, a.r * 1.16, a.r * 1.16, 0.04)), this.intMat); sh.position.copy(a.c); this.group.add(sh); this.ints.push(sh);
    }
    // capillary net wrapped around each sac
    const capGeos = [], capCurves = [];
    A.forEach((a, k) => {
      for (let q = 0; q < 9; q++) {
        const u0 = randDir(r), u1 = randDir(r).add(u0).normalize(), u2 = randDir(r).add(u1).normalize(), pts = [];
        for (let s = 0; s <= 12; s++) { const f = s / 12; const v = f < 0.5 ? u0.clone().lerp(u1, f * 2) : u1.clone().lerp(u2, (f - 0.5) * 2); pts.push(v.normalize().multiplyScalar(a.r * 1.05).add(a.c)); }
        const cc = new THREE.CatmullRomCurve3(pts); capCurves.push(cc);
        const tg = new THREE.TubeGeometry(cc, 36, 0.075, 7, false); tg.deleteAttribute('uv'); capGeos.push(tg);
      }
    });
    this.capMat = new THREE.MeshPhysicalMaterial({ color: '#b8162a', emissive: '#ff2a20', emissiveIntensity: 0.35, roughness: 0.28, clearcoat: 1, sheen: 0.4, sheenColor: new THREE.Color('#ff7080') });
    this.caps = new THREE.Mesh(mergeGeos(capGeos), this.capMat); this.group.add(this.caps); this.capCurves = capCurves;
    this.cells = new CurveSwarm(ctx, capCurves, 380, { color: '#ff3a30', size: 0.2, seed: 9, fadeEnds: 0.1 }); this.group.add(this.cells.pts.points);
    // alveolar fluid: all sacs in one mesh, each clipped at its own level
    const fl = [];
    A.forEach((a, k) => {
      const g = new THREE.SphereGeometry(a.r * 0.965, 40, 30), p = g.attributes.position, yn = new Float32Array(p.count), id = new Float32Array(p.count).fill(k);
      for (let i = 0; i < p.count; i++) yn[i] = p.getY(i) / (a.r * 0.965);
      g.translate(a.c.x, a.c.y, a.c.z); g.setAttribute('aYn', new THREE.BufferAttribute(yn, 1)); g.setAttribute('aId', new THREE.BufferAttribute(id, 1)); g.deleteAttribute('uv'); fl.push(g);
    });
    const fg = new THREE.BufferGeometry(); let nv = 0, ni = 0; fl.forEach((g) => { nv += g.attributes.position.count; ni += g.index.count; });
    const P = new Float32Array(nv * 3), N = new Float32Array(nv * 3), Y = new Float32Array(nv), I = new Float32Array(nv), IX = new Uint32Array(ni); let ov = 0, oi = 0;
    fl.forEach((g) => { P.set(g.attributes.position.array, ov * 3); N.set(g.attributes.normal.array, ov * 3); Y.set(g.attributes.aYn.array, ov); I.set(g.attributes.aId.array, ov); const ix = g.index.array; for (let q = 0; q < ix.length; q++) IX[oi + q] = ix[q] + ov; oi += ix.length; ov += g.attributes.position.count; });
    fg.setAttribute('position', new THREE.BufferAttribute(P, 3)); fg.setAttribute('normal', new THREE.BufferAttribute(N, 3)); fg.setAttribute('aYn', new THREE.BufferAttribute(Y, 1)); fg.setAttribute('aId', new THREE.BufferAttribute(I, 1)); fg.setIndex(new THREE.BufferAttribute(IX, 1));
    this.fu = { uLev: { value: new Array(8).fill(-2) } };
    this.fluidMat = new THREE.MeshPhysicalMaterial({ color: '#3d86e0', roughness: 0.12, clearcoat: 1, clearcoatRoughness: 0.22, transparent: true, opacity: 0.62, depthWrite: false, emissive: '#0c3a8a', emissiveIntensity: 0.9, side: THREE.DoubleSide });
    this.fluidMat.onBeforeCompile = (sh) => {
      Object.assign(sh.uniforms, this.fu);
      sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\n' + FLUID_VS_HEAD).replace('#include <begin_vertex>', '#include <begin_vertex>\nvYn = aYn; vId = aId;');
      sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uLev[8]; varying float vYn; varying float vId;')
        .replace('#include <clipping_planes_fragment>', `#include <clipping_planes_fragment>
int k = int(vId + 0.5); float lev = -2.0;
for (int q = 0; q < 8; q++) { if (q == k) lev = uLev[q]; }
if (vYn > lev) discard;`)
        .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance += vec3(0.25, 0.55, 1.0) * (1.0 - smoothstep(0.0, 0.12, lev - vYn)) * 0.8;');
    };
    this.fluidMat.customProgramCacheKey = () => 'hf-alv-fluid';
    this.fluid = new THREE.Mesh(fg, this.fluidMat); this.fluid.renderOrder = 2; this.group.add(this.fluid);
    this.surfMat = new THREE.MeshPhysicalMaterial({ color: '#7fc0ff', roughness: 0.32, clearcoat: 0.5, clearcoatRoughness: 0.3, transparent: true, opacity: 0.55, depthWrite: false, emissive: '#2a70d0', emissiveIntensity: 0.7, side: THREE.DoubleSide });
    this.discs = A.map((a) => { const d = new THREE.Mesh(new THREE.CircleGeometry(1, 40), this.surfMat); d.rotation.x = -Math.PI / 2; d.renderOrder = 3; this.group.add(d); return d; });
    // oxygen into the blood, leak droplets, crackle bubbles
    this.nO = 220; this.o2 = new GlowPoints(this.nO, ctx, { color: '#c8f6ff', size: 0.2 }); this.oP = []; this.oV = []; this.oL = new Float32Array(this.nO).fill(-1); this.oN = 0; this.oAcc = 0; this.oK = new Uint8Array(this.nO);
    this.nL = 260; this.lk = new GlowPoints(this.nL, ctx, { color: '#7ec8ff', size: 0.2 }); this.lP = []; this.lV = []; this.lL = new Float32Array(this.nL).fill(-1); this.lN = 0; this.lAcc = 0; this.lK = new Uint8Array(this.nL); this.lA = new Uint8Array(this.nL);
    this.nC = 60; this.bub = new GlowPoints(this.nC, ctx, { color: '#ffffff', size: 0.2 }); this.cP = []; this.cL = new Float32Array(this.nC).fill(-1); this.cN = 0; this.cAcc = 0;
    for (let i = 0; i < 260; i++) { this.oP.push(new THREE.Vector3()); this.oV.push(new THREE.Vector3()); this.lP.push(new THREE.Vector3()); this.lV.push(new THREE.Vector3()); this.cP.push(new THREE.Vector3()); }
    this.group.add(this.o2.points, this.lk.points, this.bub.points);
    this.r = r; this.lev = A.map(() => -1.05);
    this._v = new THREE.Vector3(); this._w = new THREE.Vector3();
    this.anchors.center = new THREE.Vector3(0, 0.8, 0);
    this.anchors.sac = () => this._v.copy(A[0].c).add(new THREE.Vector3(-0.6, 1.2, A[0].r * 0.8));
    this.anchors.cap = () => capCurves[2].getPointAt(0.5, this._v);
    this.anchors.interst = () => this._v.copy(A[1].c).add(new THREE.Vector3(0.3, -0.4, 1).normalize().multiplyScalar(A[1].r * 1.12));
    this.anchors.fluid = () => this._v.copy(A[0].c).add(new THREE.Vector3(0.3, this.lev[0] * A[0].r * 0.965, A[0].r * 0.55));
    this.anchors.o2 = () => this._v.copy(A[2].c).add(new THREE.Vector3(0.2, 0.9, 0.9));
  }
  update(dt, ctx) {
    const p = this.p, t = ctx.time, r = this.r, A = this.A, P = this._v;
    const pr = clamp(p.press);
    this.capMat.emissiveIntensity = 0.3 + 0.6 * pr; this.capMat.emissive.set('#ff2a20').lerp(_c1.set('#ff9a20'), pr * 0.6);
    this.caps.scale.setScalar(1);
    this.cells.update(dt, 2.2 * p.flow * (1 - 0.6 * pr), 0.95, 1, 1 + 0.25 * pr);
    this.intMat.opacity = 0.32 * clamp(p.interst); this.intMat.emissiveIntensity = 0.4 + 0.6 * clamp(p.interst);
    this.ints.forEach((m, k) => { m.visible = p.interst > 0.01; m.scale.setScalar(1 + 0.025 * Math.sin(t * 1.3 + k)); });
    // fluid levels
    A.forEach((a, k) => {
      const f = clamp(p.flood * 1.3 - this.off[k]), lev = lerp(-1.03, 0.62, smooth(f)) + 0.015 * Math.sin(t * 1.7 + k);
      this.lev[k] = lev; this.fu.uLev.value[k] = lev;
      const d = this.discs[k], rr = a.r * 0.965, h = lev * rr, rad = Math.sqrt(Math.max(0, rr * rr - h * h));
      d.visible = f > 0.01 && lev > -0.98 && lev < 0.99; d.position.set(a.c.x, a.c.y + h, a.c.z); d.scale.setScalar(Math.max(0.01, rad));
    });
    this.fluid.visible = p.flood > 0.005;
    // O2: from the alveolar air (above the fluid) to the capillaries on the wall
    if (p.o2 > 0.01 && dt > 0) {
      this.oAcc += dt * 70 * p.o2;
      while (this.oAcc >= 1) {
        this.oAcc -= 1; const k = Math.floor(r() * A.length), a = A[k]; const dir = randDir(r);
        if (dir.y < this.lev[k] + 0.08) { if (r() < 0.85) continue; }
        const i = this.oN; this.oN = (this.oN + 1) % this.nO; this.oK[i] = k;
        this.oP[i].copy(a.c).addScaledVector(dir, a.r * (0.15 + 0.4 * r()));
        this.oV[i].copy(dir).multiplyScalar(a.r * (0.7 + 0.3 * r()) / 1.6); this.oL[i] = 0;
      }
    }
    let no = 0;
    for (let i = 0; i < this.nO; i++) {
      if (this.oL[i] < 0) continue; this.oL[i] += dt; const L = this.oL[i]; if (L > 1.9) { this.oL[i] = -1; continue; }
      this.oP[i].addScaledVector(this.oV[i], dt);
      const a = A[this.oK[i]], d = this._w.copy(this.oP[i]).sub(a.c).length() / a.r;
      if (d > 1.12) { this.oL[i] = -1; continue; }
      this.o2.setPos(no, this.oP[i]); this.o2.alpha[no] = 0.95 * Math.min(1, L / 0.3) * (1 - smooth((d - 0.92) / 0.2)); this.o2.size[no] = 0.17 + 0.06 * hash(i); no++;
    }
    this.o2.commit(no);
    // leak: capillary -> interstitium (outward); with flooding some cross inward and drip into the alveolus
    if (p.leak > 0.01 && dt > 0) {
      this.lAcc += dt * 85 * p.leak;
      while (this.lAcc >= 1) {
        this.lAcc -= 1; const i = this.lN; this.lN = (this.lN + 1) % this.nL;
        const ci = Math.floor(r() * this.capCurves.length), k = Math.floor(ci / 9), a = A[k];
        this.capCurves[ci].getPointAt(r(), this.lP[i]);
        const nrm = this._w.copy(this.lP[i]).sub(a.c).normalize(), inward = p.flood > 0.02 && r() < 0.55;
        this.lA[i] = inward ? 1 : 0; this.lK[i] = k;
        this.lV[i].copy(nrm).multiplyScalar(inward ? -(0.8 + 0.5 * r()) : 0.35 + 0.3 * r()); this.lL[i] = 0;
      }
    }
    let nl = 0;
    for (let i = 0; i < this.nL; i++) {
      if (this.lL[i] < 0) continue; this.lL[i] += dt; const L = this.lL[i]; if (L > 2.2) { this.lL[i] = -1; continue; }
      if (this.lA[i]) { this.lV[i].y -= dt * 2.2; this.lV[i].multiplyScalar(1 - dt * 0.6); } else this.lV[i].multiplyScalar(1 - dt * 1.4);
      this.lP[i].addScaledVector(this.lV[i], dt);
      if (this.lA[i]) { const a = A[this.lK[i]], y = (this.lP[i].y - a.c.y) / (a.r * 0.965); if (y < this.lev[this.lK[i]]) { this.lL[i] = -1; continue; } }
      this.lk.setPos(nl, this.lP[i]); this.lk.alpha[nl] = 0.95 * Math.min(1, L / 0.2) * (1 - smooth((L - 1.6) / 0.6)); this.lk.size[nl] = 0.15 + 0.08 * hash(i + 3); nl++;
    }
    this.lk.commit(nl);
    // crackle bubbles on the fluid surfaces
    if (p.crackle > 0.01 && dt > 0) {
      this.cAcc += dt * 30 * p.crackle;
      while (this.cAcc >= 1) {
        this.cAcc -= 1; const k = Math.floor(r() * A.length), a = A[k], lev = this.lev[k]; if (lev < -0.9 || lev > 0.95) continue;
        const rr = a.r * 0.965, h = lev * rr, rad = Math.sqrt(Math.max(0, rr * rr - h * h)) * Math.sqrt(r()), an = r() * TAU;
        const i = this.cN; this.cN = (this.cN + 1) % this.nC; this.cP[i].set(a.c.x + Math.cos(an) * rad, a.c.y + h + 0.05, a.c.z + Math.sin(an) * rad); this.cL[i] = 0;
      }
    }
    let nc = 0;
    for (let i = 0; i < this.nC; i++) { if (this.cL[i] < 0) continue; this.cL[i] += dt; const L = this.cL[i]; if (L > 0.5) { this.cL[i] = -1; continue; } this.bub.setPos(nc, this.cP[i]); this.bub.alpha[nc] = L < 0.42 ? 0.6 : 1.0 * (1 - (L - 0.42) / 0.08); this.bub.size[nc] = 0.08 + L * 0.45; nc++; }
    this.bub.commit(nc);
  }
}
registerActor('alveoli', (c, x) => new Alveoli(c, x));

/* ============================================================ hfBody */
class HfBody extends BaseActor {
  constructor(cfg, ctx) {
    super(cfg, ctx, { holo: 1, sns: 0, raas: 0, adh: 0, constrict: 0, retain: 0, cycle: 0, wet: 0, jvd: 0, liver: 0, edema: 0, venous: 1, venodil: 0, nitro: 0, kidney: 0, glow: 1 });
    const S = ctx.shared, r = rng(101);
    const H = cfg.heartAt ? V3(cfg.heartAt) : new THREE.Vector3(0.25, 3.55, 0.3); this.H = H;
    // ---- holographic shell
    this.holo = holoMat('#5ad1ff', { base: 0.025, scan: 7 });
    const shell = new THREE.Group(); this.group.add(shell); this.shell = shell;
    const head = new THREE.Mesh(new THREE.SphereGeometry(1.05, 40, 30), this.holo); head.position.set(0, 7.75, 0); head.scale.set(0.92, 1.08, 1); shell.add(head);
    const prof = [[0.01, -0.75], [1.25, -0.6], [1.62, -0.1], [1.55, 0.6], [1.36, 1.5], [1.5, 2.6], [1.78, 3.9], [1.92, 5.0], [1.9, 5.65], [1.2, 6.15], [0.5, 6.35], [0.42, 6.95], [0.01, 7.0]];
    const tg = new THREE.LatheGeometry(prof.map((q) => new THREE.Vector2(q[0], q[1])), 48); tg.scale(1, 1, 0.6);
    shell.add(new THREE.Mesh(tg, this.holo));
    const limb = (pts, r0, r1) => { const c = curveOf(pts); const g = new THREE.TubeGeometry(c, 40, 1, 20, false); const p = g.attributes.position, T = 40, R = 20, cc = new THREE.Vector3(), v = new THREE.Vector3(); for (let i = 0; i <= T; i++) { c.getPointAt(i / T, cc); const rr = lerp(r0, r1, i / T); for (let j = 0; j <= R; j++) { const k = i * (R + 1) + j; v.fromBufferAttribute(p, k).sub(cc).multiplyScalar(rr).add(cc); p.setXYZ(k, v.x, v.y, v.z); } } g.computeVertexNormals(); shell.add(new THREE.Mesh(g, this.holo)); return c; };
    [-1, 1].forEach((s) => {
      limb([[s * 1.85, 5.55, 0], [s * 2.3, 3.5, 0.05], [s * 2.55, 1.3, 0.1], [s * 2.65, -0.6, 0.15]], 0.42, 0.3);
      limb([[s * 0.78, -0.35, 0], [s * 0.84, -2.6, 0.05], [s * 0.84, -4.7, 0.05], [s * 0.8, -7.0, 0.0], [s * 0.78, -8.7, 0.0]], 0.66, 0.36);
      const foot = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 14), this.holo); foot.position.set(s * 0.8, -8.95, 0.35); foot.scale.set(0.34, 0.2, 0.62); shell.add(foot);
    });
    // ---- organs
    this.lungMat = new THREE.MeshPhysicalMaterial({ color: '#f09aac', roughness: 0.4, clearcoat: 0.5, transparent: true, opacity: 0.42, depthWrite: false, emissive: '#5a1828', emissiveIntensity: 0.8, sheen: 1, sheenColor: new THREE.Color('#ffd8e0') });
    this.lungWet = new THREE.MeshPhysicalMaterial({ color: '#4a90e8', roughness: 0.15, clearcoat: 1, transparent: true, opacity: 0, depthWrite: false, emissive: '#1a50b0', emissiveIntensity: 0.8 });
    this.lungs = [-1, 1].map((s) => {
      const m = new THREE.Mesh(deformSphere(new THREE.SphereGeometry(1, 40, 30), blobShape(3 + s, 0.78, 1.42, 0.6, 0.05)), this.lungMat); m.position.set(s * 1.08, 4.45, -0.12); this.group.add(m);
      const w = new THREE.Mesh(deformSphere(new THREE.SphereGeometry(1, 32, 24), blobShape(5 + s, 0.7, 0.62, 0.52, 0.04)), this.lungWet); w.position.set(s * 1.08, 3.55, -0.1); this.group.add(w); return { m, w };
    });
    this.liverMat = organMat('#7a2418', '#2a0804', { sheenColor: new THREE.Color('#ff9a80') });
    this.liverM = new THREE.Mesh(deformSphere(new THREE.SphereGeometry(1, 48, 36), (d, out) => { const n = 1 + 0.05 * Math.sin(d.x * 5 + 1) * Math.sin(d.y * 4); return out.set(d.x * 1.15 * n * (1 + 0.25 * Math.max(0, -d.x)), d.y * 0.55 * n * (1 - 0.35 * Math.max(0, d.x)), d.z * 0.65 * n); }), this.liverMat);
    this.liverM.position.set(-0.55, 2.2, 0.15); this.liverM.rotation.z = -0.12; this.group.add(this.liverM);
    this.kidMat = organMat('#8a1c24', '#300408', { sheenColor: new THREE.Color('#ff8080') });
    this.kidneys = [-1, 1].map((s) => {
      const m = new THREE.Mesh(deformSphere(new THREE.SphereGeometry(1, 32, 24), (d, out) => { const bean = 1 - 0.28 * Math.exp(-Math.pow(Math.atan2(d.y, -s * d.x) / 0.5, 2)) * (Math.abs(d.y) < 0.6 ? 1 : 0); return out.set(d.x * 0.34 * bean, d.y * 0.56, d.z * 0.28); }), this.kidMat);
      m.position.set(s * 0.88, 0.95, -0.35); m.rotation.z = s * 0.18; this.group.add(m); return m;
    });
    this.brain = new GlowPoints(1, ctx, { color: '#6fb7ff', size: 0.9 }); this.brain.setPos(0, new THREE.Vector3(0, 7.55, 0.2)); this.brain.commit(1); this.group.add(this.brain.points);
    this.cordMat = new THREE.MeshPhysicalMaterial({ color: '#e8d6a0', emissive: '#ffb040', emissiveIntensity: 0.2, roughness: 0.4, clearcoat: 0.6 });
    const spineC = curveOf([[0, 7.0, -0.45], [0, 5.5, -0.62], [0, 3.0, -0.6], [0, 0.6, -0.52], [0, -0.4, -0.45]]);
    this.group.add(new THREE.Mesh(new THREE.TubeGeometry(spineC, 60, 0.08, 8, false), this.cordMat));
    // ---- arteries (constrict) and veins (JVD / venodilation)
    const aMat = this.aMat = makeWallMaterial({ R: 0.14, length: 6, color: '#c0182a', emissive: '#300408', side: THREE.FrontSide, fresAmt: 0.6, pulseGlow: 0.6, waveLen: 2.5 });
    const vMat = this.vMat = makeWallMaterial({ R: 0.14, length: 6, color: '#3a40b0', emissive: '#0a0e40', fres: '#5a70ff', pulseCol: '#4050ff', side: THREE.FrontSide, fresAmt: 0.5, pulseGlow: 0 });
    const jMat = this.jMat = makeWallMaterial({ R: 0.14, length: 3, color: '#3a40b0', emissive: '#0a0e40', fres: '#5a70ff', pulseCol: '#8a9aff', side: THREE.FrontSide, fresAmt: 0.5, pulseGlow: 0, waveLen: 1.2 });
    const legV = this.legVMat = makeWallMaterial({ R: 0.14, length: 9, color: '#3a40b0', emissive: '#0a0e40', fres: '#5a70ff', pulseCol: '#4050ff', side: THREE.FrontSide, fresAmt: 0.5, pulseGlow: 0 });
    const vessel = (pts, rad, mat, seg = 60) => { const c = curveOf(pts); this.group.add(new THREE.Mesh(new THREE.TubeGeometry(c, seg, rad, 12, false), mat)); return c; };
    const Hx = H.x, Hy = H.y;
    this.art = [
      vessel([[Hx - 0.05, Hy + 0.35, 0.15], [0.3, Hy + 1.25, 0.05], [0.05, Hy + 1.5, -0.25], [-0.02, Hy + 0.7, -0.42], [0, 1.2, -0.42], [0, -0.25, -0.32]], 0.16, aMat, 90),
      ...[-1, 1].map((s) => vessel([[0, -0.25, -0.32], [s * 0.45, -0.6, -0.1], [s * 0.82, -2.6, 0.08], [s * 0.82, -4.7, 0.1], [s * 0.78, -8.4, 0.05]], 0.1, aMat, 60)),
      ...[-1, 1].map((s) => vessel([[0.05, Hy + 1.5, -0.25], [s * 0.26, Hy + 2.3, 0.0], [s * 0.26, 6.6, 0.05], [s * 0.24, 7.3, 0.1]], 0.085, aMat, 30)),
      ...[-1, 1].map((s) => vessel([[0.05, Hy + 1.5, -0.25], [s * 1.2, 5.45, 0.0], [s * 2.05, 4.9, 0.05], [s * 2.45, 2.2, 0.1], [s * 2.62, -0.4, 0.15]], 0.08, aMat, 50))
    ];
    // veins are built periphery -> heart (positive swarm speed = venous return)
    this.jug = [-1, 1].map((s) => vessel([[s * 0.42, 7.25, 0.22], [s * 0.42, 6.6, 0.22], [s * 0.3, 6.05, 0.22], [-0.05, Hy + 1.3, 0.28], [-0.12, Hy + 0.6, 0.3]], 0.11, jMat, 40));
    this.legVeins = [-1, 1].map((s) => vessel([[s * 0.66, -8.4, 0.18], [s * 0.68, -4.7, 0.2], [s * 0.68, -2.6, 0.18], [s * 0.4, -0.6, 0.05], [-0.05, -0.1, -0.12]], 0.11, legV, 60));
    this.ivc = vessel([[-0.05, -0.1, -0.12], [-0.12, 0.9, -0.14], [-0.4, 2.0, 0.08], [-0.25, Hy - 0.4, 0.2], [Hx - 0.25, Hy - 0.05, 0.28]], 0.15, legV, 60);
    this.armVeins = [-1, 1].map((s) => vessel([[s * 2.7, -0.4, 0.3], [s * 2.55, 2.2, 0.28], [s * 2.15, 4.9, 0.24], [s * 1.2, 5.6, 0.25], [-0.05, Hy + 1.3, 0.28]], 0.07, vMat, 50));
    // ---- edema shells on the lower legs
    this.edMat = new THREE.MeshPhysicalMaterial({ color: '#5aa8ff', roughness: 0.15, clearcoat: 1, transparent: true, opacity: 0, depthWrite: false, emissive: '#1a5ab8', emissiveIntensity: 0.7 });
    this.edema = [-1, 1].map((s) => { const prof2 = []; for (let i = 0; i <= 20; i++) { const f = i / 20; prof2.push(new THREE.Vector2(0.5 + 0.18 * Math.sin(f * Math.PI) * (1 - 0.4 * f), lerp(-8.85, -4.6, f))); } const g = new THREE.LatheGeometry(prof2, 32); const m = new THREE.Mesh(g, this.edMat); m.position.x = s * 0.8; this.group.add(m); return m; });
    // ---- particle streams
    const kid = (s) => new THREE.Vector3(s * 0.88, 0.95, -0.35);
    const snsC = [spineC, curveOf([[0, 4.2, -0.6], [0.2, 4.0, -0.2], [Hx, Hy, 0.2]]), ...[-1, 1].map((s) => curveOf([[0, 1.5, -0.55], [s * 0.5, 1.2, -0.45], kid(s)])), ...[-1, 1].map((s) => curveOf([[0, 0.2, -0.5], [s * 0.5, -0.5, -0.1], [s * 0.82, -3.0, 0.1], [s * 0.8, -6.5, 0.05]]))];
    this.snsS = new CurveSwarm(ctx, snsC, 200, { color: '#ffa040', size: 0.2, jitter: 0.06, seed: 12 });
    const raasC = [...[-1, 1].map((s) => curveOf([kid(s), [s * 0.35, 1.1, -0.42], [0, 1.6, -0.42], [-0.02, Hy + 0.7, -0.42], [0.05, Hy + 1.5, -0.25]])), ...this.art];
    this.raasS = new CurveSwarm(ctx, raasC, 260, { colors: ['#ffd34a', '#ffd34a', '#c58bff'], size: 0.2, jitter: 0.08, seed: 13 });
    const adhC = [-1, 1].map((s) => curveOf([[0, 7.5, 0.2], [s * 0.2, 6.6, 0.1], [s * 0.2, 5.2, -0.2], [s * 0.25, 2.5, -0.35], kid(s)]));
    this.adhS = new CurveSwarm(ctx, adhC, 120, { color: '#6fb7ff', size: 0.22, jitter: 0.08, seed: 14 });
    const retC = [-1, 1].map((s) => curveOf([kid(s), [s * 0.4, 0.8, -0.2], [-0.12, 0.95, -0.14], [-0.4, 2.0, 0.08], [-0.25, Hy - 0.4, 0.2], [Hx - 0.25, Hy - 0.05, 0.28]]));
    this.retS = new CurveSwarm(ctx, retC, 180, { color: '#5ab0ff', size: 0.24, jitter: 0.1, seed: 15 });
    const venC = [...this.jug, ...this.legVeins, this.ivc, ...this.armVeins];
    this.venS = new CurveSwarm(ctx, venC, 260, { color: '#7a88ff', size: 0.16, jitter: 0.04, seed: 16 });
    this.artS = new CurveSwarm(ctx, this.art, 220, { color: '#ff4a3a', size: 0.15, jitter: 0.03, seed: 17 });
    this.nitS = new CurveSwarm(ctx, [...this.legVeins, this.ivc, ...this.armVeins], 160, { color: '#ff8ad8', size: 0.22, jitter: 0.1, seed: 18 });
    // vicious-cycle loop in front of the torso
    const loopPts = []; for (let i = 0; i < 24; i++) { const a = i / 24 * TAU; loopPts.push(new THREE.Vector3(Math.cos(a) * 2.35, 2.45 + Math.sin(a) * 2.25, 1.55)); }
    this.loopC = new THREE.CatmullRomCurve3(loopPts, true);
    this.loopMat = new THREE.MeshBasicMaterial({ color: '#ff6a3a', transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false });
    this.loop = new THREE.Mesh(new THREE.TubeGeometry(this.loopC, 120, 0.05, 8, true), this.loopMat); this.group.add(this.loop);
    this.arrowMat = new THREE.MeshBasicMaterial({ color: '#ffb070', transparent: true, opacity: 0, depthWrite: false, toneMapped: false });
    this.arrows = []; for (let i = 0; i < 5; i++) { const m = new THREE.Mesh(new THREE.ConeGeometry(0.2, 0.5, 14), this.arrowMat); this.group.add(m); this.arrows.push(m); }
    this.loopS = new CurveSwarm(ctx, [this.loopC], 90, { color: '#ff8a4a', size: 0.3, seed: 19, fadeEnds: 0 });
    [this.snsS, this.raasS, this.adhS, this.retS, this.venS, this.artS, this.nitS, this.loopS].forEach((s) => this.group.add(s.pts.points));
    // edema droplets
    this.nE = 120; this.ed = new GlowPoints(this.nE, ctx, { color: '#7ec8ff', size: 0.18 }); this.eP = []; this.eL = new Float32Array(this.nE).fill(-1); this.eN = 0; this.eAcc = 0;
    for (let i = 0; i < this.nE; i++) this.eP.push(new THREE.Vector3()); this.group.add(this.ed.points);
    this.r = r; this._v = new THREE.Vector3(); this._w = new THREE.Vector3(); this._q = new THREE.Quaternion();
    this.anchors.center = new THREE.Vector3(0, 2.5, 0);
    this.anchors.heart = () => this._v.copy(H).add(new THREE.Vector3(0.3, 0.2, 0.6));
    this.anchors.lungs = () => this._v.set(1.3, 5.0, 0.4);
    this.anchors.lungR = () => this._v.set(-1.3, 5.0, 0.4);
    this.anchors.jvd = () => this._v.set(-0.42, 6.6, 0.3);
    this.anchors.liver = () => this._v.set(-0.9, 2.2, 0.75);
    this.anchors.legs = () => this._v.set(-0.95, -6.8, 0.6);
    this.anchors.kidney = () => this._v.set(0.95, 0.95, 0);
    this.anchors.brain = () => this._v.set(0, 7.6, 0.4);
    this.anchors.spine = () => this._v.set(0, 2.0, -0.5);
    this.anchors.artery = () => this.art[5].getPointAt(0.62, this._v);
    this.anchors.vein = () => this.legVeins[0].getPointAt(0.35, this._v);
    this.anchors.cycle = () => this._v.set(2.35 * Math.cos(-0.6), 2.45 + Math.sin(-0.6) * 2.25, 1.55);
    this.anchors.feet = () => this._v.set(0.8, -8.8, 0.5);
  }
  update(dt, ctx) {
    const p = this.p, t = ctx.time, ph = ctx.beat.phase, r = this.r;
    this.holo.uniforms.uAlpha.value = p.holo; this.holo.uniforms.uTime.value = t;
    // lungs wet
    const wet = clamp(p.wet);
    this.lungMat.color.set('#f09aac').lerp(_c1.set('#9ab6f0'), wet * 0.5); this.lungMat.emissive.set('#5a1828').lerp(_c1.set('#1a3a80'), wet * 0.6);
    this.lungWet.opacity = 0.55 * wet; this.lungs.forEach((L) => { L.w.visible = wet > 0.01; L.w.scale.set(1, 0.6 + 0.6 * wet, 1); L.w.position.y = 3.25 + 0.35 * wet; });
    // liver congestion
    const lv = clamp(p.liver); this.liverM.scale.setScalar(1 + 0.22 * lv * (1 + 0.04 * Math.sin(t * 2.5)));
    this.liverMat.color.set('#7a2418').lerp(_c1.set('#4a1440'), lv * 0.6); this.liverMat.emissive.set('#2a0804').lerp(_c1.set('#5a1a70'), lv * 0.7);
    // kidneys glow with RAAS
    const kg = Math.max(p.kidney, p.raas); this.kidMat.emissive.set('#300408').lerp(_c1.set('#ffb020'), kg * 0.55); this.kidMat.emissiveIntensity = 1 + 0.4 * kg * Math.sin(t * 4);
    this.brain.alpha[0] = 0.15 + 0.85 * p.adh * (0.7 + 0.3 * Math.sin(t * 3)); this.brain.commit(1);
    this.cordMat.emissiveIntensity = 0.2 + 1.2 * p.sns * (0.6 + 0.4 * Math.sin(t * 6));
    // vessels
    const au = this.aMat.userData.u; au.uScale.value = 1 - 0.42 * clamp(p.constrict); au.uPhase.value = ph * TAU; au.uPulseAmp.value = 0.08; au.uFresAmt.value = 0.6 + 0.8 * p.constrict;
    au.uFresCol.value.set('#ff2a3c').lerp(_c1.set('#ffb030'), clamp(p.constrict) * 0.7);
    const j = clamp(p.jvd), ju = this.jMat.userData.u; ju.uScale.value = (1 + 1.25 * j) * (1 + 0.35 * clamp(p.venodil)); ju.uPhase.value = ph * TAU * 1.0; ju.uPulseAmp.value = 0.25 * j; ju.uPulseGlow.value = 1.3 * j; ju.uFresAmt.value = 0.5 + 0.9 * j;
    const vd = clamp(p.venodil), lu = this.legVMat.userData.u; lu.uScale.value = 1 + 0.4 * j + 0.75 * vd; lu.uFresAmt.value = 0.5 + 0.6 * vd; lu.uFresCol.value.set('#5a70ff').lerp(_c1.set('#ff8ad8'), vd * 0.5);
    const vu = this.vMat.userData.u; vu.uScale.value = 1 + 0.6 * vd; vu.uFresCol.value.set('#5a70ff').lerp(_c1.set('#ff8ad8'), vd * 0.5);
    // edema shells
    const ed = clamp(p.edema); this.edMat.opacity = 0.42 * ed; this.edema.forEach((m) => { m.visible = ed > 0.01; m.scale.set(1 + 0.35 * ed, 1, 1 + 0.35 * ed); });
    if (ed > 0.05 && dt > 0) { this.eAcc += dt * 22 * ed; while (this.eAcc >= 1) { this.eAcc -= 1; const i = this.eN; this.eN = (this.eN + 1) % this.nE; const s = r() < 0.5 ? -1 : 1, a = r() * TAU, y = lerp(-8.4, -5.0, r()); this.eP[i].set(s * 0.8 + Math.cos(a) * 0.5, y, Math.sin(a) * 0.5); this.eL[i] = 0; } }
    let ne = 0; for (let i = 0; i < this.nE; i++) { if (this.eL[i] < 0) continue; this.eL[i] += dt; const L = this.eL[i]; if (L > 2.4) { this.eL[i] = -1; continue; } const P = this._v.copy(this.eP[i]); const s = Math.sign(P.x), dx = P.x - s * 0.8, dz = P.z, k = 1 + L * 0.18; P.x = s * 0.8 + dx * k; P.z = dz * k; P.y -= L * 0.35; this.ed.setPos(ne, P); this.ed.alpha[ne] = 0.8 * Math.min(1, L / 0.3) * (1 - L / 2.4); this.ed.size[ne] = 0.14 + 0.06 * hash(i); ne++; }
    this.ed.commit(ne);
    // particle streams
    this.snsS.update(dt, 5.5, clamp(p.sns), 1);
    this.raasS.update(dt, 3.2, clamp(p.raas), 1);
    this.adhS.update(dt, 3.0, clamp(p.adh), 1);
    this.retS.update(dt, 2.4, clamp(p.retain), 1, 1.1);
    this.venS.update(dt, 2.2 * (1 - 0.55 * vd), 0.75 * clamp(p.venous), 1);
    this.artS.update(dt, 5.0, 0.7 * clamp(p.venous), 1);
    this.nitS.update(dt, 1.8, clamp(p.nitro), 1);
    const cy = clamp(p.cycle); this.loopMat.opacity = 0.55 * cy; this.arrowMat.opacity = 0.95 * cy; this.loop.visible = cy > 0.01;
    this.loopS.update(dt, -3.0, cy * 0.9, 1);
    this.arrows.forEach((m, i) => { m.visible = cy > 0.01; const u = ((-t * 0.12 + i / 5) % 1 + 1) % 1; this.loopC.getPointAt(u, m.position); const tan = this.loopC.getTangentAt(u, this._w).negate(); m.quaternion.setFromUnitVectors(_up, tan); });
  }
}
registerActor('hfBody', (c, x) => new HfBody(c, x));

/* ============================================================ nephron */
class Nephron extends BaseActor {
  constructor(cfg, ctx) {
    super(cfg, ctx, { flow: 1, pump: 1, drug: 0, block: 0, grad: 1, urine: 0.2, glow: 1 });
    const r = rng(131);
    const pts = [[-4.2, 8.6, 0], [-2.6, 8.4, 0], [-1.6, 7.0, 0], [-1.5, 3.0, 0], [-1.5, -3.5, 0], [-1.4, -6.6, 0], [-0.8, -7.9, 0], [0, -8.25, 0], [0.8, -7.9, 0], [1.4, -6.6, 0], [1.5, -3.5, 0], [1.5, 3.0, 0], [1.6, 7.0, 0], [2.5, 8.5, 0], [3.6, 8.7, 0], [4.6, 7.8, 0], [5.0, 6.0, 0], [5.1, 2.0, 0], [5.2, -4.0, 0], [5.3, -10.5, 0]];
    const curve = this.curve = curveOf(pts), T = this.T = new CurveTable(curve, 700);
    // u landmarks (closest curve points to key positions)
    const uAt = (x, y) => { let best = 1e9, bi = 0; const q = new THREE.Vector3(x, y, 0); for (let i = 0; i <= T.n; i++) { const d = T.P[i].distanceTo(q); if (d < best) { best = d; bi = i; } } return bi / T.n; };
    this.uDesc = uAt(-1.5, 2.0); this.uLoop = uAt(0, -8.25); this.uTal0 = uAt(1.5, -2.5); this.uTal1 = uAt(1.55, 6.6); this.uCD0 = uAt(5.05, 5.0); this.uEnd = 1;
    const radAt = (u) => { let rr = 0.5; if (u > this.uTal0 - 0.02) rr = lerp(0.5, 0.64, smooth((u - this.uTal0 + 0.02) / 0.04)); if (u > this.uTal1) rr = lerp(0.64, 0.55, smooth((u - this.uTal1) / 0.04)); if (u > this.uCD0 - 0.05) rr = lerp(0.55, 0.78, smooth((u - this.uCD0 + 0.05) / 0.05)); return rr; };
    this.radAt = radAt;
    const g = new THREE.TubeGeometry(curve, 600, 1, 28, false), pa = g.attributes.position, uv = g.attributes.uv, cc = new THREE.Vector3(), v = new THREE.Vector3();
    for (let i = 0; i < pa.count; i++) { const u = uv.getX(i); T.sample(u, cc); v.fromBufferAttribute(pa, i).sub(cc).multiplyScalar(radAt(u)).add(cc); pa.setXYZ(i, v.x, v.y, v.z); }
    g.computeVertexNormals();
    const cellTex = blobTextureLike(r);
    this.wallMat = new THREE.MeshPhysicalMaterial({ color: '#e7b0a0', roughness: 0.35, clearcoat: 0.8, transparent: true, opacity: 0.34, depthWrite: false, side: THREE.DoubleSide, emissive: '#4a1a14', emissiveIntensity: 0.9, sheen: 1, sheenColor: new THREE.Color('#ffe0d0'), bumpMap: cellTex, bumpScale: 1.2 });
    this.wall = new THREE.Mesh(g, this.wallMat); this.wall.renderOrder = 4; this.group.add(this.wall);
    // vasa recta (behind, inside the loop)
    const vr = curveOf([[-0.55, 8.6, -1.3], [-0.55, 0, -1.3], [-0.45, -6.4, -1.3], [0, -7.1, -1.3], [0.45, -6.4, -1.3], [0.55, 0, -1.3], [0.55, 8.6, -1.3]]);
    this.group.add(new THREE.Mesh(new THREE.TubeGeometry(vr, 120, 0.17, 12, false), organMat('#8a1426', '#2a0306', { transparent: true, opacity: 0.75 })));
    // medullary interstitium: gradient backdrop + salty motes
    this.bgU = { uGrad: { value: 1 }, uTime: { value: 0 } };
    const bg = new THREE.Mesh(new THREE.PlaneGeometry(26, 24), new THREE.ShaderMaterial({
      uniforms: this.bgU, transparent: true, depthWrite: false,
      vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: `uniform float uGrad, uTime; varying vec2 vUv;
void main(){
  float depth = smoothstep(0.78, 0.08, vUv.y);
  float edge = smoothstep(0.0, 0.18, vUv.x) * smoothstep(1.0, 0.82, vUv.x) * smoothstep(0.0, 0.1, vUv.y) * smoothstep(1.0, 0.86, vUv.y);
  vec3 col = mix(vec3(0.16, 0.05, 0.07), vec3(0.62, 0.42, 0.1), depth * uGrad);
  float a = edge * (0.55 + 0.35 * depth * uGrad);
  gl_FragColor = vec4(col * a, a);
  #include <colorspace_fragment>
}` }));
    bg.position.set(0.6, -0.6, -3); this.group.add(bg);
    this.nS = 240; this.salt = new GlowPoints(this.nS, ctx, { color: '#ffd84a', size: 0.12 }); this.sP = []; for (let i = 0; i < this.nS; i++) { this.sP.push(new THREE.Vector3(lerp(-7, 9, r()), lerp(-9.5, 9, r()), lerp(-2.4, 1.6, r()))); this.salt.size[i] = 0.08 + 0.1 * r(); } this.group.add(this.salt.points);
    // tubular fluid (water + salt) along the whole nephron; urine stream out of the duct
    this.fluid = new CurveSwarm(ctx, [T], 380, { colors: ['#6fb7ff', '#6fb7ff', '#ffd84a'], size: 0.2, jitter: 0, seed: 21, fadeEnds: 0.02 });
    this.fj = []; for (let i = 0; i < 380; i++) { const a = r() * TAU, rr = Math.sqrt(r()) * 0.75; this.fj.push([Math.cos(a) * rr, Math.sin(a) * rr]); }
    this.group.add(this.fluid.pts.points);
    this.nU = 200; this.uri = new GlowPoints(this.nU, ctx, { color: '#ffe680', size: 0.24 }); this.uU = new Float32Array(this.nU).map(() => r()); this.uJ = []; for (let i = 0; i < this.nU; i++) this.uJ.push([(r() - 0.5) * 1.1, (r() - 0.5) * 1.1, r()]); this.group.add(this.uri.points);
    // NKCC2 pumps along the thick ascending limb (outer side, facing the interstitium)
    this.pumps = [];
    const pumpGeo = new THREE.TorusGeometry(0.2, 0.09, 10, 20);
    this.pumpMat = new THREE.MeshPhysicalMaterial({ color: '#5aff9a', emissive: '#2aff7a', emissiveIntensity: 0.8, roughness: 0.3, clearcoat: 1 });
    this.blockMat = new THREE.MeshPhysicalMaterial({ color: '#ffffff', emissive: '#a8d8ff', emissiveIntensity: 1, roughness: 0.2, clearcoat: 1 });
    const N = new THREE.Vector3(), B = new THREE.Vector3(), TT = new THREE.Vector3();
    for (let k = 0; k < 8; k++) {
      const u = lerp(this.uTal0 + 0.01, this.uTal1 - 0.01, k / 7), P = T.sample(u, new THREE.Vector3(), N, B, TT); const side = (k % 2 ? new THREE.Vector3(0.75, 0, 0.66) : new THREE.Vector3(0.86, 0, -0.5)).normalize();
      const pos = P.clone().addScaledVector(side, radAt(u) * 0.98);
      const m = new THREE.Mesh(pumpGeo, this.pumpMat); m.position.copy(pos); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), side); this.group.add(m);
      const lock = new THREE.Mesh(new THREE.OctahedronGeometry(0.2, 0), this.blockMat); lock.position.copy(P).addScaledVector(side, radAt(u) * 0.62); this.group.add(lock);
      this.pumps.push({ u, P: P.clone(), side, m, lock });
    }
    this.nI = 240; this.ions = new GlowPoints(this.nI, ctx, { color: '#ffd84a', size: 0.18 }); this.iP = []; this.iV = []; this.iL = new Float32Array(this.nI).fill(-1); this.iN = 0; this.iAcc = 0; this.iC = [];
    const ic = ['#ffd84a', '#c58bff', '#7dff9a', '#7dff9a'].map((c) => new THREE.Color(c));
    for (let i = 0; i < this.nI; i++) { this.iP.push(new THREE.Vector3()); this.iV.push(new THREE.Vector3()); this.iC.push(ic[i % 4]); } this.group.add(this.ions.points);
    // furosemide molecules in the lumen (secreted upstream, carried to the thick ascending limb)
    this.nD = 60; this.drug = new GlowPoints(this.nD, ctx, { color: '#e8f6ff', size: 0.34 }); this.dU = new Float32Array(this.nD).map(() => r()); this.dJ = []; for (let i = 0; i < this.nD; i++) { const a = r() * TAU; this.dJ.push([Math.cos(a) * 0.3, Math.sin(a) * 0.3]); } this.group.add(this.drug.points);
    // water leaving the descending limb / collecting duct into the salty medulla
    this.nW = 160; this.wat = new GlowPoints(this.nW, ctx, { color: '#6fb7ff', size: 0.2 }); this.wP = []; this.wV = []; this.wL = new Float32Array(this.nW).fill(-1); this.wN = 0; this.wAcc = 0; for (let i = 0; i < this.nW; i++) { this.wP.push(new THREE.Vector3()); this.wV.push(new THREE.Vector3()); } this.group.add(this.wat.points);
    this.r = r; this._v = new THREE.Vector3(); this._N = N; this._B = B;
    this.anchors.center = new THREE.Vector3(0.6, 0, 0);
    this.anchors.loop = () => T.sample(this.uLoop, this._v).add(new THREE.Vector3(0, -0.4, 0.6));
    this.anchors.desc = () => T.sample(lerp(this.uDesc, this.uLoop, 0.2), this._v).add(new THREE.Vector3(-0.6, 0, 0.4));
    this.anchors.asc = () => T.sample(lerp(this.uTal0, this.uTal1, 0.55), this._v).add(new THREE.Vector3(0.7, 0, 0.4));
    this.anchors.pump = () => this._v.copy(this.pumps[3].P).addScaledVector(this.pumps[3].side, 0.8);
    this.anchors.duct = () => T.sample(lerp(this.uCD0, 1, 0.45), this._v).add(new THREE.Vector3(0.8, 0, 0.4));
    this.anchors.urine = () => T.sample(0.985, this._v).add(new THREE.Vector3(0.6, 0, 0.3));
  }
  update(dt, ctx) {
    const p = this.p, t = ctx.time, r = this.r, T = this.T, P = this._v, N = this._N, B = this._B;
    const act = clamp(p.pump) * (1 - clamp(p.block)), gr = clamp(p.grad);
    this.bgU.uGrad.value = gr; this.bgU.uTime.value = t;
    for (let i = 0; i < this.nS; i++) { const s = this.sP[i], depth = smooth((4 - s.y) / 12); P.set(s.x + Math.sin(t * 0.3 + i) * 0.15, s.y + Math.sin(t * 0.21 + i * 2) * 0.15, s.z); this.salt.setPos(i, P); this.salt.alpha[i] = (0.1 + 0.7 * depth) * gr; }
    this.salt.commit(this.nS);
    // tubular fluid: salt particles vanish past the pumps unless blocked; water partly leaves the descending limb
    const sw = this.fluid, n = sw.n; let m = 0;
    for (let i = 0; i < n; i++) {
      let u = sw.u[i] + dt * 2.2 * p.flow * sw.sp[i] / sw.lens[0]; if (u > 1) u -= 1; sw.u[i] = u;
      const isSalt = i % 3 === 2; let a = 0.85;
      if (isSalt && u > this.uTal0 + 0.03) a *= lerp(1, 0.08, clamp((1 - p.block) * smooth((u - this.uTal0) / (this.uTal1 - this.uTal0))));
      if (!isSalt && u > this.uDesc && u < this.uLoop) a *= 1 - 0.5 * gr * smooth((u - this.uDesc) / (this.uLoop - this.uDesc)) * (hash(i) < 0.5 ? 1 : 0);
      if (!isSalt && u > this.uCD0) a *= lerp(1, 0.25 + 0.75 * clamp(p.urine), gr * (hash(i + 7) < 0.6 ? 1 : 0));
      a *= smooth(u / 0.02) * smooth((1 - u) / 0.02); if (a < 0.02) continue;
      T.sample(u, P, N, B); const rr = this.radAt(u); P.addScaledVector(N, this.fj[i][0] * rr).addScaledVector(B, this.fj[i][1] * rr);
      sw.pts.setPos(m, P); sw.pts.alpha[m] = a; sw.pts.size[m] = sw.sz[i]; sw.pts.setColor(m, sw.col[i]); m++;
    }
    sw.pts.commit(m);
    // urine out of the duct
    let nu = 0; const ur = clamp(p.urine);
    for (let i = 0; i < this.nU; i++) {
      this.uU[i] = (this.uU[i] + dt * (0.35 + 0.5 * ur)) % 1; if (this.uJ[i][2] > ur * 1.05 + 0.04) continue;
      const u = lerp(0.93, 1.0, this.uU[i]); T.sample(u, P); P.x += this.uJ[i][0] * 0.7; P.z += this.uJ[i][1] * 0.7; P.y -= this.uU[i] * 0.4;
      this.uri.setPos(nu, P); this.uri.alpha[nu] = 0.85 * smooth(this.uU[i] / 0.15) * (1 - smooth((this.uU[i] - 0.8) / 0.2)); this.uri.size[nu] = 0.2 + 0.1 * hash(i); nu++;
    }
    this.uri.commit(nu);
    // pumps + ions
    this.pumpMat.emissiveIntensity = 0.25 + 1.1 * act * (0.7 + 0.3 * Math.sin(t * 6)); this.pumpMat.color.set('#5aff9a').lerp(_c1.set('#ff5a6a'), clamp(p.block) * 0.85); this.pumpMat.emissive.set('#2aff7a').lerp(_c1.set('#b01828'), clamp(p.block) * 0.85);
    this.pumps.forEach((q, k) => { const b = clamp(p.block * 1.4 - k * 0.05); q.lock.visible = b > 0.02; q.lock.scale.setScalar(Math.max(0.01, smooth(b))); q.lock.rotation.set(t * 1.3 + k, t * 0.9, 0); });
    this.blockMat.emissiveIntensity = 0.8 + 0.4 * Math.sin(t * 5);
    if (act > 0.02 && dt > 0) {
      this.iAcc += dt * 90 * act;
      while (this.iAcc >= 1) { this.iAcc -= 1; const q = this.pumps[Math.floor(r() * this.pumps.length)], i = this.iN; this.iN = (this.iN + 1) % this.nI; this.iP[i].copy(q.P).addScaledVector(q.side, 0.2); this.iV[i].copy(q.side).multiplyScalar(1.4 + 0.8 * r()).add(randDir(r).multiplyScalar(0.35)); this.iL[i] = 0; }
    }
    let ni = 0;
    for (let i = 0; i < this.nI; i++) { if (this.iL[i] < 0) continue; this.iL[i] += dt; const L = this.iL[i]; if (L > 1.8) { this.iL[i] = -1; continue; } this.iP[i].addScaledVector(this.iV[i], dt); this.iV[i].multiplyScalar(1 - dt * 0.8); this.ions.setPos(ni, this.iP[i]); this.ions.setColor(ni, this.iC[i]); this.ions.alpha[ni] = 0.95 * Math.min(1, L / 0.2) * (1 - smooth((L - 1.2) / 0.6)); this.ions.size[ni] = 0.15 + 0.05 * hash(i); ni++; }
    this.ions.commit(ni);
    // furosemide stream: from the start of the tubule to the pumps (u <= uTal1)
    let nd = 0; const dg = clamp(p.drug);
    for (let i = 0; i < this.nD; i++) {
      this.dU[i] = (this.dU[i] + dt * 0.06 * (0.8 + 0.4 * hash(i))) % 1; if (dg < 0.02) continue;
      const u = this.dU[i] * this.uTal1; T.sample(u, P, N, B); P.addScaledVector(N, this.dJ[i][0]).addScaledVector(B, this.dJ[i][1]);
      this.drug.setPos(nd, P); this.drug.alpha[nd] = dg * 0.95 * smooth(this.dU[i] / 0.05) * (1 - smooth((this.dU[i] - 0.9) / 0.1)); this.drug.size[nd] = 0.3; nd++;
    }
    this.drug.commit(nd);
    // water out of the descending limb / collecting duct (needs the salty gradient)
    if (gr > 0.03 && dt > 0) {
      this.wAcc += dt * 40 * gr;
      while (this.wAcc >= 1) { this.wAcc -= 1; const i = this.wN; this.wN = (this.wN + 1) % this.nW; const inCD = r() < 0.5; const u = inCD ? lerp(this.uCD0 + 0.02, 0.96, r()) : lerp(this.uDesc, this.uLoop - 0.03, r()); T.sample(u, this.wP[i]); this.wV[i].set(inCD ? 1 : -1, (r() - 0.5) * 0.3, (r() - 0.5) * 0.8).multiplyScalar(0.9 + 0.5 * r()); this.wL[i] = 0; }
    }
    let nw = 0;
    for (let i = 0; i < this.nW; i++) { if (this.wL[i] < 0) continue; this.wL[i] += dt; const L = this.wL[i]; if (L > 1.8) { this.wL[i] = -1; continue; } this.wP[i].addScaledVector(this.wV[i], dt); this.wat.setPos(nw, this.wP[i]); this.wat.alpha[nw] = 0.85 * Math.min(1, L / 0.2) * (1 - smooth((L - 1.1) / 0.7)); this.wat.size[nw] = 0.18; nw++; }
    this.wat.commit(nw);
  }
}
/* soft cell-lining bump for the tubule */
function blobTextureLike(r) {
  return canvasTex(256, (g, S) => {
    g.fillStyle = '#808080'; g.fillRect(0, 0, S, S);
    for (let i = 0; i < 140; i++) { const x = r() * S, y = r() * S, rad = (0.03 + 0.05 * r()) * S; for (const dx of [-S, 0, S]) for (const dy of [-S, 0, S]) { const gr = g.createRadialGradient(x + dx, y + dy, 0, x + dx, y + dy, rad); gr.addColorStop(0, 'rgba(255,255,255,0.22)'); gr.addColorStop(0.8, 'rgba(255,255,255,0.05)'); gr.addColorStop(1, 'rgba(0,0,0,0.12)'); g.fillStyle = gr; g.beginPath(); g.arc(x + dx, y + dy, rad, 0, TAU); g.fill(); } }
  }, [8, 2]);
}
registerActor('nephron', (c, x) => new Nephron(c, x));

export const HfActors = { HfHeart, LvChamber, PulmCircuit, Alveoli, HfBody, Nephron };

/* =====================================================================================================================
 * DYSRHYTHMIA actors ("Dysrhythmias: the heart's electrical system": assets/cardio/journey-dysrhythmias-data.js)
 *   They read the rhythm state that the journey's rhythm hook (data.rhythm) writes into ctx.beat (electrical seconds):
 *     a, v   time since the last atrial depolarization / ventricular activation (narrow beats: v = 0 at the His bundle,
 *            QRS onset at v = 0.03; wide beats: v = 0 at QRS onset)
 *     vw     1 = wide beat (ventricular escape or paced, spreads from the RV apex), sp: time since a pacing spike
 *     af, vf (0/1 chaos), chb (1 = AV block), cpr (0..1 compression depth now), shock (time since a defibrillation shock),
 *     E      electrical clock (s), quiet (1 = no electrical activity after the shock)
 *   dyNode   inside the right atrium: trabeculated (pectinate) wall, SVC opening, the sinus node as a cluster of
 *            pacemaker cells that slowly charge (phase 4) and fire, sparks, a ripple across the wall each atrial beat,
 *            drifting red cells.     params: glow, ripple (0..1 ripple brightness)
 *            anchors: center, sa, svc, wall
 *   dyHeart  translucent heart with the conduction system: SA node, internodal paths, Bachmann bundle, AV node, His
 *            bundle, bundle branches, Purkinje fibres. Activation wave over atria and ventricles (normal or from the RV
 *            apex), AF wavelets + AV-node bombardment, AV block barrier, pacing lead + spike, VF quiver, shock flash,
 *            CPR squeeze, ejection glints, left atrial appendage stasis + clot + embolus to the brain.
 *            cfg: scale (3)
 *            params: glow, shell (0..1 wall opacity), cond (0..1 conduction system), lead (0..1 pacing wire grows in),
 *                    out (0..1 ejection glints per beat), stasis (0..1 LAA flow slows, cells clump), clot (0..1),
 *                    embolus (0..1 travel LAA → LV → aorta → carotid), block (0..1 AV barrier), labels none
 *            anchors: center, sa, atria, la, av, his, lbb, rbb, purk, vent, apex, lead, laa, clot, aorta, carotid, emb
 *   dyRescue holographic chest around the heart with ribs, defibrillator pads + cables, CPR hands and the shock arc.
 *            params: chest (0..1), pads (0..1), hands (0..1), arc (0..1 current through the chest)
 *            anchors: center, padR, padL, hands, sternum
 * ===================================================================================================================*/
const BEAT0 = { a: 99, v: 99, vw: 0, sp: 99, af: 0, vf: 0, chb: 0, cpr: 0, shock: 99, E: 0, quiet: 0 };
const beatOf = (ctx) => Object.assign({}, BEAT0, ctx.beat);
const gau = (x, w) => Math.exp(-(x * x) / (w * w));

/* ============================================================ dyNode */
class DyNode extends BaseActor {
  constructor(cfg, ctx) {
    super(cfg, ctx, { glow: 1, ripple: 1 });
    const R = this.R = cfg.radius || 8, r = rng(41);
    const dSVC = this.dSVC = new THREE.Vector3(-0.2, 0.95, -0.25).normalize();
    const dSA = this.dSA = new THREE.Vector3(-0.55, 0.6, -0.58).normalize();
    // chamber wall: inside of a sphere, pectinate ridges on the free wall, smooth near the SVC (sinus venarum)
    const g = new THREE.SphereGeometry(R, 160, 120), p = g.attributes.position, v = new THREE.Vector3();
    for (let i = 0; i < p.count; i++) {
      v.fromBufferAttribute(p, i).normalize();
      const phi = Math.atan2(v.z, v.x), smoothZone = smooth((v.dot(dSVC) - 0.55) / 0.25);
      const ridge = Math.pow(0.5 + 0.5 * Math.sin(phi * 16 + v.y * 4 + Math.sin(v.y * 7) * 0.8), 5) * (1 - smoothZone) * smooth((0.75 - v.y) / 0.5);
      const bump = 0.012 * Math.sin(v.x * 23 + v.y * 9) * Math.sin(v.z * 19 - v.y * 7);
      p.setXYZ(i, v.x * R * (1 - 0.055 * ridge + bump), v.y * R * (1 - 0.055 * ridge + bump), v.z * R * (1 - 0.055 * ridge + bump));
    }
    g.computeVertexNormals();
    const tex = fibreTexture(12); tex.repeat.set(10, 6);
    this.u = { uDirSA: { value: dSA }, uDirSVC: { value: dSVC }, uRip: { value: -1 }, uRipA: { value: 0 }, uHole: { value: 0.22 }, uTime: { value: 0 } };
    const m = this.wallMat = new THREE.MeshPhysicalMaterial({ color: '#7a1020', roughness: 0.3, clearcoat: 1, clearcoatRoughness: 0.18, sheen: 0.8, sheenColor: new THREE.Color('#ff6070'), sheenRoughness: 0.35, emissive: new THREE.Color('#2a0408'), emissiveIntensity: 1, bumpMap: tex, bumpScale: 2.4, side: THREE.BackSide });
    m.onBeforeCompile = (sh) => {
      Object.assign(sh.uniforms, this.u);
      sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vDirO;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvDirO = normalize(position);');
      sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nuniform vec3 uDirSA, uDirSVC; uniform float uRip, uRipA, uHole, uTime; varying vec3 vDirO;')
        .replace('#include <clipping_planes_fragment>', '#include <clipping_planes_fragment>\nfloat hAng = acos(clamp(dot(normalize(vDirO), uDirSVC), -1.0, 1.0));\nif (hAng < uHole) discard;')
        .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
float ang = acos(clamp(dot(normalize(vDirO), uDirSA), -1.0, 1.0));
float ring = exp(-pow((ang - uRip) / 0.07, 2.0)) * uRipA;
float behind = smoothstep(0.0, 0.05, uRip - ang) * exp(-(uRip - ang) * 2.5) * uRipA * 0.35;
float rim = 1.0 - smoothstep(uHole, uHole + 0.08, hAng);
totalEmissiveRadiance += vec3(1.0, 0.75, 0.32) * ring * 1.3 + vec3(1.0, 0.45, 0.15) * behind * 0.7;
totalEmissiveRadiance += vec3(0.25, 0.3, 0.9) * rim * 0.5;`);
    };
    m.customProgramCacheKey = () => 'dy-node-wall';
    this.group.add(new THREE.Mesh(g, m));
    // SVC: a dark blue tunnel leading out of the hole
    const svcMat = new THREE.MeshStandardMaterial({ color: '#141a48', emissive: '#04061a', roughness: 0.7, side: THREE.BackSide });
    const svcR = R * Math.sin(0.22) * 1.02, svc = new THREE.Mesh(new THREE.CylinderGeometry(svcR, svcR * 0.9, R * 1.4, 48, 1, true), svcMat);
    svc.position.copy(dSVC).multiplyScalar(R * (Math.cos(0.22) + 0.62)); svc.quaternion.setFromUnitVectors(_up, dSVC); this.group.add(svc);
    // sinus node: spindle-shaped pacemaker cells in a crescent patch, embedded in the wall
    const t1 = new THREE.Vector3().crossVectors(dSA, _up).normalize(), t2 = new THREE.Vector3().crossVectors(t1, dSA).normalize();
    this.t1 = t1; this.t2 = t2;
    const cellGeo = new THREE.SphereGeometry(1, 16, 10); cellGeo.scale(0.24, 0.06, 0.07);
    const nC = this.nC = 70;
    const cellMat = new THREE.MeshPhysicalMaterial({ color: '#ffffff', roughness: 0.3, clearcoat: 1, clearcoatRoughness: 0.2, sheen: 0.6, sheenColor: new THREE.Color('#ffb080') });
    cellMat.onBeforeCompile = (sh) => {
      sh.fragmentShader = sh.fragmentShader.replace('#include <color_fragment>', '#include <color_fragment>\n#ifdef USE_COLOR\nvec3 dyGlow = vColor.rgb;\n#else\nvec3 dyGlow = vec3(0.0);\n#endif\ndiffuseColor.rgb = vec3(0.42, 0.1, 0.06);')
        .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance += dyGlow;');
    };
    cellMat.customProgramCacheKey = () => 'dy-node-cell';
    this.cells = new THREE.InstancedMesh(cellGeo, cellMat, nC);
    this.cellD = new Float32Array(nC); this.cellJ = new Float32Array(nC); const M = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(1, 1, 1);
    const base = dSA.clone().multiplyScalar(R * 0.952); this.saPos = base.clone();
    this.cellPos = [];
    for (let i = 0; i < nC; i++) {
      const a = r() * TAU, rr = Math.sqrt(r()) * 1.25, x = Math.cos(a) * rr * 1.25, y = Math.sin(a) * rr * 0.7;
      const P = base.clone().addScaledVector(t1, x).addScaledVector(t2, y).addScaledVector(dSA, (r() - 0.5) * 0.12);
      const ax = t1.clone().multiplyScalar(Math.cos(0.5 + (r() - 0.5) * 1.2)).addScaledVector(t2, Math.sin(0.5 + (r() - 0.5) * 1.2)).normalize();
      q.setFromUnitVectors(new THREE.Vector3(1, 0, 0), ax); s.setScalar(0.75 + r() * 0.6);
      M.compose(P, q, s); this.cells.setMatrixAt(i, M); this.cellD[i] = rr / 1.25; this.cellJ[i] = r(); this.cellPos.push(P);
      this.cells.setColorAt(i, _c1.set('#ff8a3a'));
    }
    this.group.add(this.cells);
    this.halo = new GlowPoints(nC + 1, ctx, { color: '#ffb050', size: 0.5 }); this.group.add(this.halo.points);
    // sparks (ions / current) flying out of the node along the wall
    this.nS = 90; this.sparks = new GlowPoints(this.nS, ctx, { color: '#ffe39a', size: 0.16 }); this.group.add(this.sparks.points);
    this.sP = []; this.sV = []; this.sL = new Float32Array(this.nS).fill(-1); this.sNext = 0;
    for (let i = 0; i < this.nS; i++) { this.sP.push(new THREE.Vector3()); this.sV.push(new THREE.Vector3()); }
    this.lastA = 99; this.sr = r;
    // drifting red cells inside the chamber
    const nR = this.nR = 46;
    this.rbc = new THREE.InstancedMesh(Journey.helpers.rbcGeometry(), new THREE.MeshPhysicalMaterial({ color: '#c0101c', emissive: '#3a0206', roughness: 0.35, clearcoat: 0.8, sheen: 0.6, sheenColor: new THREE.Color('#ff7080') }), nR);
    this.rP = []; this.rV = []; this.rQ = [];
    for (let i = 0; i < nR; i++) {
      this.rP.push(randDir(r).multiplyScalar(R * (0.5 + 0.3 * r())));
      this.rV.push(new THREE.Vector3((r() - 0.5) * 0.4, -0.5 - r() * 0.6, (r() - 0.5) * 0.4));
      this.rQ.push(new THREE.Quaternion().setFromEuler(new THREE.Euler(r() * 6, r() * 6, r() * 6)));
    }
    this.rbcS = 0.2; this.group.add(this.rbc); this._m = M; this._s = new THREE.Vector3(); this._q = new THREE.Quaternion(); this._qs = new THREE.Quaternion();
    this.anchors.center = new THREE.Vector3(0, 0, 0);
    this.anchors.sa = this.saPos.clone().multiplyScalar(0.985);
    this.anchors.svc = dSVC.clone().multiplyScalar(R * 0.98);
    this.anchors.wall = new THREE.Vector3(-0.9, -0.2, -0.45).normalize().multiplyScalar(R * 0.93);
  }
  update(dt, ctx) {
    const p = this.p, b = beatOf(ctx), t = ctx.time, RR = 60 / Math.max(30, ctx.vitals.hr || 72);
    const a = b.af ? 99 : b.a;
    // phase-4 ramp: the cells charge slowly between beats, then fire (a little later toward the edge of the node)
    const C = _c1, hot = _c2.set('#fff2c0');
    let n = 0; const P = this._s;
    for (let i = 0; i < this.nC; i++) {
      const lag = this.cellD[i] * 0.03, ai = a - lag;
      const fire = ai >= 0 ? Math.exp(-ai / 0.09) : 0;
      const ramp = clamp((a < 90 ? a : 0) / RR);
      const k = clamp(0.18 + 0.45 * Math.pow(ramp, 2.2) + fire * 1.4) * p.glow;
      C.set('#7a1a10').lerp(_c3.set('#ff7a2a'), clamp(k * 1.4)).lerp(hot, clamp(fire * 1.2));
      C.multiplyScalar(0.12 + 1.5 * k * k);
      this.cells.setColorAt(i, C);
      if (i % 2 === 0) { this.halo.setPos(n, this.cellPos[i]); this.halo.alpha[n] = clamp(0.06 + 0.2 * ramp + 0.45 * fire) * p.glow; this.halo.size[n] = 0.45 + 0.4 * fire; this.halo.setColor(n, C.set('#ffb050').lerp(hot, fire)); n++; }
    }
    this.halo.setPos(n, this.saPos); this.halo.alpha[n] = (0.1 + 0.4 * (a < 90 ? Math.exp(-a / 0.12) : 0)) * p.glow; this.halo.size[n] = 2.4; this.halo.setColor(n, C.set('#ffcf70')); n++;
    this.halo.commit(n);
    this.cells.instanceColor.needsUpdate = true;
    // sparks on each new atrial beat
    if (dt > 0 && a < this.lastA && a < 0.2) {
      const r = this.sr;
      for (let k = 0; k < 40; k++) {
        const i = this.sNext; this.sNext = (this.sNext + 1) % this.nS;
        const ang = r() * TAU, sp = 1.5 + r() * 2.5;
        this.sP[i].copy(this.cellPos[Math.floor(r() * this.nC)]);
        this.sV[i].copy(this.t1).multiplyScalar(Math.cos(ang) * sp).addScaledVector(this.t2, Math.sin(ang) * sp).addScaledVector(this.dSA, -0.4 * r());
        this.sL[i] = 0;
      }
    }
    this.lastA = a;
    let ns = 0;
    for (let i = 0; i < this.nS; i++) {
      if (this.sL[i] < 0) continue; this.sL[i] += dt; const L = this.sL[i];
      if (L > 0.9) { this.sL[i] = -1; continue; }
      this.sP[i].addScaledVector(this.sV[i], dt); this.sV[i].multiplyScalar(1 - dt * 1.8);
      this.sparks.setPos(ns, this.sP[i]); this.sparks.alpha[ns] = (1 - L / 0.9) * p.glow; this.sparks.size[ns] = 0.18 + 0.1 * hash(i); ns++;
    }
    this.sparks.commit(ns);
    // ripple across the wall (artistic speed: the whole visible wall in ~0.45 s)
    this.u.uRip.value = a < 90 ? a / 0.45 * 1.4 : -1; this.u.uRipA.value = p.ripple * (a < 90 ? clamp(1 - a / 0.7) : 0);
    this.u.uTime.value = t;
    this.wallMat.emissiveIntensity = (0.9 + 0.5 * (a < 90 ? Math.exp(-a / 0.2) : 0)) * p.glow;
    // red cells drift toward the tricuspid valve, tumbling
    const R = this.R, M = this._m, s = this._s.setScalar(this.rbcS);
    for (let i = 0; i < this.nR; i++) {
      const P2 = this.rP[i]; P2.addScaledVector(this.rV[i], dt * (0.8 + 0.4 * sysOf(ctx.beat.phase || 0)));
      if (P2.length() > R * 0.86 || P2.y < -R * 0.7) { P2.copy(randDir(this.sr)).multiplyScalar(R * (0.5 + 0.3 * this.sr())); P2.y = Math.abs(P2.y) * 0.8 + 1; }
      this._qs.setFromEuler(_eu.set(dt * 0.4 * (1 + hash(i)), dt * 0.3, dt * 0.2)); this.rQ[i].multiply(this._qs);
      M.compose(P2, this.rQ[i], s); this.rbc.setMatrixAt(i, M);
    }
    this.rbc.instanceMatrix.needsUpdate = true;
  }
}
const _c3 = new THREE.Color(), _eu = new THREE.Euler();
registerActor('dyNode', (c, x) => new DyNode(c, x));

/* ============================================================ dyHeart */
/* translucent muscle: activation front + depolarized plateau + chaotic wavelets + shock flash; alpha follows fresnel */
function dyMuscleMat(color, key, tex) {
  const u = { uW: { value: -1 }, uRec: { value: -1 }, uFW: { value: 0.07 }, uBlend: { value: 0 }, uChaos: { value: 0 }, uShock: { value: 0 }, uTime: { value: 0 }, uAlpha: { value: 1 }, uGain: { value: 1 }, uDim: { value: 0 } };
  const m = new THREE.MeshPhysicalMaterial({ color, roughness: 0.34, clearcoat: 0.7, clearcoatRoughness: 0.32, sheen: 0.7, sheenColor: new THREE.Color('#ff7080'), sheenRoughness: 0.4, emissive: new THREE.Color('#3a0510'), emissiveIntensity: 0.8, bumpMap: tex, bumpScale: 1.6, transparent: true, depthWrite: false, side: THREE.DoubleSide });
  m.userData.u = u;
  m.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, u);
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nattribute float aAct; attribute float aActP; varying float vAct; varying float vActP; varying vec3 vPosO;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvAct = aAct; vActP = aActP; vPosO = position;');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uW, uRec, uFW, uBlend, uChaos, uShock, uTime, uAlpha, uGain, uDim; varying float vAct; varying float vActP; varying vec3 vPosO;')
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
float act = mix(vAct, vActP, uBlend);
float dW = uW - act;
float front = exp(-dW * dW / (uFW * uFW)) * step(-0.5, uW);
float dep = smoothstep(0.0, 0.05, dW) * (1.0 - smoothstep(-0.02, 0.1, uRec - act));
vec3 q = vPosO * 7.0;
float c1 = sin(q.x * 1.7 + uTime * 8.0 + sin(q.y * 1.3 - uTime * 3.7) * 2.2) * sin(q.y * 1.9 - uTime * 6.3 + sin(q.z * 1.1 + uTime * 2.9) * 2.0) * sin(q.z * 1.6 + uTime * 9.7 + sin(q.x * 0.9) * 1.5);
float wl = smoothstep(0.3, 0.7, c1) * uChaos;
vec3 dyEm = vec3(1.0, 0.8, 0.4) * front * 1.05 + vec3(1.0, 0.42, 0.12) * dep * 0.3 + vec3(1.0, 0.62, 0.22) * wl * 0.95 + vec3(0.85, 0.92, 1.0) * uShock * 2.0;
totalEmissiveRadiance = totalEmissiveRadiance * (1.0 - 0.6 * uDim) + dyEm * uGain;`)
      .replace('#include <opaque_fragment>', `float dyFr = pow(1.0 - abs(dot(normalize(normal), normalize(vViewPosition))), 1.6);
diffuseColor.a = clamp(uAlpha * (0.16 + 0.62 * dyFr) + uAlpha * (front * 0.3 + wl * 0.22 + dep * 0.08 + uShock * 0.5), 0.0, 1.0);
#include <opaque_fragment>`);
  };
  m.customProgramCacheKey = () => 'dy-muscle-' + key;
  return m;
}
/* conduction tube: unlit, a bright head travels along uv.x with a fading trail */
function dyCondMat(base) {
  const u = { uPos: { value: -1 }, uOn: { value: 1 }, uBase: { value: new THREE.Color(base) }, uHot: { value: new THREE.Color('#fff3c4') }, uB: { value: 0.3 }, uFlash: { value: 0 } };
  const m = new THREE.ShaderMaterial({
    uniforms: u,
    vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: `uniform float uPos, uOn, uB, uFlash; uniform vec3 uBase, uHot; varying vec2 vUv;
void main(){
  float d = uPos - vUv.x;
  float head = exp(-d * d / 0.004);
  float trail = smoothstep(0.0, 0.02, d) * exp(-max(d, 0.0) * 3.0) * step(uPos, 1.6);
  vec3 c = uBase * (uB + uFlash) + uHot * (head * 2.2 + trail * 0.9);
  gl_FragColor = vec4(c * uOn, uOn);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,
    transparent: true, depthWrite: false
  });
  m.userData.u = u; return m;
}
class DyHeart extends BaseActor {
  constructor(cfg, ctx) {
    super(cfg, ctx, { glow: 1, shell: 1, cond: 1, lead: 0, out: 1, stasis: 0, clot: 0, embolus: 0, block: 0 });
    const sc = cfg.scale || 3; this.group.scale.setScalar(sc);
    const r = this.r = rng(77);
    const muscleTex = fibreTexture(4); muscleTex.repeat.set(3, 2);
    this.vMat = dyMuscleMat('#8a1220', 'v', muscleTex); this.aMat = dyMuscleMat('#7a1226', 'a', muscleTex);
    const heart = this.heart = new THREE.Group(); heart.rotation.set(0.08, -0.3, 0.04); this.group.add(heart);
    const pivot = this.pivot = new THREE.Group(); pivot.position.set(0, 0.95, 0); pivot.rotation.set(0.15, 0, 0.42); heart.add(pivot);
    // ventricles: activation maps on the unit sphere (normal: septum/apex first, base last; paced: from the RV apex)
    const sg = new THREE.SphereGeometry(1, 112, 84), sp = sg.attributes.position, n = sp.count;
    const aN = new Float32Array(n), aP = new Float32Array(n);
    const tipU = this.tipU = new THREE.Vector3(Math.cos(2.35) * 0.62, -0.78, Math.sin(2.35) * 0.62).normalize();
    const dv = new THREE.Vector3();
    for (let i = 0; i < n; i++) {
      const x = sp.getX(i), y = sp.getY(i), z = sp.getZ(i), phi = Math.atan2(z, x);
      const g1 = wrapA(phi - (1.25 + 0.32 * y)), g2 = wrapA(phi - (-1.75 - 0.2 * y));
      const sept = Math.max(Math.exp(-(g1 * g1) / 0.3), Math.exp(-(g2 * g2) / 0.3));
      const rv = Math.exp(-Math.pow(wrapA(phi - 2.4), 2) / 0.8);
      aN[i] = clamp(0.04 + 0.72 * Math.pow(smooth((y + 1) / 1.95), 0.9) + 0.18 * (1 - sept) - 0.08 * rv);
      dv.set(x, y, z).normalize(); aP[i] = Math.acos(clamp(dv.dot(tipU), -1, 1)) / Math.PI;
    }
    sg.setAttribute('aAct', new THREE.BufferAttribute(aN, 1)); sg.setAttribute('aActP', new THREE.BufferAttribute(aP, 1));
    const vent = this.vent = new THREE.Mesh(deformSphere(sg, heartShape), this.vMat);
    vent.position.set(0, -0.95, 0); pivot.add(vent); this.vs = 1.12; vent.scale.setScalar(this.vs); vent.renderOrder = 3;
    this.group.updateMatrixWorld(true);
    const v2h = (v) => heart.worldToLocal(vent.localToWorld(v.clone()));   // ventricle space -> heart space (group at origin during build)
    const h2v = (v) => vent.worldToLocal(heart.localToWorld(v.clone()));
    const surf = (phi, y, lift = 1) => { const rr = Math.sqrt(Math.max(0, 1 - y * y)); return heartShape(new THREE.Vector3(Math.cos(phi) * rr, y, Math.sin(phi) * rr), new THREE.Vector3()).multiplyScalar(lift); };
    this.surf = surf;
    // atria + appendages (heart space); activation = distance from the SA node
    const SA = this.SA = new THREE.Vector3(-0.98, 1.42, 0.16);
    this.atria = new THREE.Group(); heart.add(this.atria);
    const blobs = [[[-0.72, 1.0, 0.0], [0.62, 0.52, 0.6], 1.3, null], [[0.42, 1.12, -0.45], [0.58, 0.44, 0.55], 2.1, null], [[-0.52, 1.1, 0.5], [0.36, 0.2, 0.26], 3.7, [0.3, 0.4, 0.4]], [[0.72, 1.06, 0.3], [0.34, 0.19, 0.24], 4.9, [-0.2, -0.5, -0.5]]];
    this.atVerts = [];
    blobs.forEach(([pos, s, seed, rot], k) => {
      const geo = deformSphere(new THREE.SphereGeometry(1, 56, 42), blobShape(seed, s[0], s[1], s[2]));
      const mesh = new THREE.Mesh(geo, this.aMat); mesh.position.fromArray(pos); if (rot) mesh.rotation.fromArray(rot); mesh.renderOrder = 2;
      this.atria.add(mesh); mesh.updateMatrixWorld(true);
      const gp = geo.attributes.position, act = new Float32Array(gp.count), w = new THREE.Vector3();
      for (let i = 0; i < gp.count; i++) { w.fromBufferAttribute(gp, i); mesh.localToWorld(w); heart.worldToLocal(w); act[i] = clamp(w.distanceTo(SA) / 2.05); if (i % 37 === 0) this.atVerts.push(w.clone()); }
      geo.setAttribute('aAct', new THREE.BufferAttribute(act, 1)); geo.setAttribute('aActP', new THREE.BufferAttribute(act, 1));
      if (k === 3) this.laaMesh = mesh;
    });
    this.LAA = new THREE.Vector3(0.74, 1.07, 0.32);
    // great vessels (translucent)
    const vesA = new THREE.MeshPhysicalMaterial({ color: '#b0141f', emissive: '#300408', roughness: 0.5, clearcoat: 0.2, clearcoatRoughness: 0.5, transparent: true, opacity: 0.55, depthWrite: false, sheen: 0.35, sheenColor: new THREE.Color('#ff4a5a') });
    const vesV = new THREE.MeshPhysicalMaterial({ color: '#2a2e7a', emissive: '#06082a', roughness: 0.5, clearcoat: 0.2, clearcoatRoughness: 0.5, transparent: true, opacity: 0.5, depthWrite: false, sheen: 0.4, sheenColor: new THREE.Color('#5060c0') });
    this.vesA = vesA; this.vesV = vesV;
    const tube = (pts, rad, mat, seg = 80) => { const c = curveOf(pts); const t = new THREE.Mesh(new THREE.TubeGeometry(c, seg, rad, 24, false), mat); t.renderOrder = 1; heart.add(t); return c; };
    this.aorta = tube([[-0.1, 0.8, 0.12], [-0.22, 1.7, 0.18], [-0.1, 2.4, -0.05], [0.35, 2.5, -0.5], [0.6, 2.0, -0.95], [0.5, 1.0, -1.3], [0.42, -0.9, -1.35]], 0.28, vesA, 120);
    this.carotid = curveOf([[0.25, 2.55, -0.3], [0.27, 3.0, -0.33], [0.3, 3.6, -0.36], [0.32, 4.3, -0.38]]);
    [[[-0.02, 2.45, -0.1], [-0.1, 3.2, -0.05]], [[0.25, 2.55, -0.3], [0.31, 4.4, -0.38]], [[0.5, 2.5, -0.55], [0.65, 3.2, -0.6]]].forEach((q) => tube([q[0], [lerp(q[0][0], q[1][0], 0.5), lerp(q[0][1], q[1][1], 0.5), q[0][2]], q[1]], 0.12, vesA, 20));
    tube([[0.2, 0.75, 0.5], [0.28, 1.45, 0.45], [0.32, 1.8, 0.12], [0.8, 1.85, -0.4], [1.25, 1.8, -0.7]], 0.24, vesV);
    tube([[-0.78, 1.2, -0.1], [-0.82, 1.9, -0.15], [-0.85, 2.9, -0.2]], 0.22, vesV, 40);
    tube([[-0.62, -0.2, -0.3], [-0.66, -0.9, -0.35], [-0.7, -1.8, -0.4]], 0.22, vesV, 30);
    // ---- conduction system
    this.cond = new THREE.Group(); heart.add(this.cond); this.condV = new THREE.Group(); vent.add(this.condV);
    const condTube = (group, pts, rad, mat, seg = 48) => { const c = curveOf(pts); const m = new THREE.Mesh(new THREE.TubeGeometry(c, seg, rad, 8, false), mat); m.renderOrder = 5; group.add(m); return c; };
    const HISv = new THREE.Vector3(0, 1.05, 0), hisH = v2h(HISv);
    const AV = this.AV = hisH.clone().add(new THREE.Vector3(-0.16, 0.1, 0.02));
    this.mIntern = dyCondMat('#5fd4ff'); this.mBach = dyCondMat('#5fd4ff'); this.mHis = dyCondMat('#5fd4ff'); this.mBB = dyCondMat('#5fd4ff'); this.mPurk = dyCondMat('#5fd4ff');
    this.internC = [
      condTube(this.cond, [SA, [-0.75, 1.32, 0.45], [-0.5, 1.05, 0.38], AV], 0.017, this.mIntern),
      condTube(this.cond, [SA, [-0.82, 1.2, 0.12], [-0.55, 1.0, 0.06], AV], 0.017, this.mIntern),
      condTube(this.cond, [SA, [-0.9, 1.2, -0.25], [-0.55, 0.95, -0.22], AV], 0.017, this.mIntern)];
    this.bachC = condTube(this.cond, [SA, [-0.55, 1.5, 0.12], [0.0, 1.5, -0.05], [0.45, 1.38, -0.3], [0.7, 1.15, -0.5]], 0.017, this.mBach);
    // His + bundle branches + Purkinje (ventricle space so they contract with the wall)
    const nL = new THREE.Vector3(Math.cos(-0.32), 0, Math.sin(-0.32)), nR2 = nL.clone().negate();
    const septum = (yu, side, off) => { const y = yu * 1.25, rr = Math.sqrt(Math.max(0, 1 - yu * yu)), s0 = 0.3 + 0.7 * Math.pow(smooth((yu + 1) / 1.35), 0.7); return new THREE.Vector3(0, y, 0).addScaledVector(side, off * Math.min(1, rr * s0 * 2.2)); };
    this.hisC = condTube(this.condV, [h2v(AV), HISv, new THREE.Vector3(0, 0.88, 0)], 0.03, this.mHis, 20);
    const lbbPts = [new THREE.Vector3(0, 0.88, 0)], rbbPts = [new THREE.Vector3(0, 0.88, 0)];
    for (let k = 1; k <= 6; k++) { const yu = lerp(0.68, -0.72, k / 6); lbbPts.push(septum(yu, nL, 0.09)); rbbPts.push(septum(yu, nR2, 0.09)); }
    this.lbbC = condTube(this.condV, lbbPts, 0.019, this.mBB, 60); this.rbbC = condTube(this.condV, rbbPts, 0.016, this.mBB, 60);
    this.purkC = [];
    const NP = 22;
    for (let k = 0; k < NP; k++) {
      const lv = k < 13, f = lv ? k / 12 : (k - 13) / 8;
      const ph0 = lv ? lerp(-1.7, 1.05, f) : lerp(1.55, 3.3, f), yTop = lerp(-0.05, 0.55, r()), wig = (r() - 0.5) * 0.5;
      const start = (lv ? lbbPts : rbbPts)[3 + Math.floor(r() * 3)].clone();
      const pts = [start, surf(ph0 + wig * 0.3, -0.86, 0.8), surf(ph0 + wig * 0.6, -0.55, 0.86), surf(ph0 + wig, lerp(-0.55, yTop, 0.5), 0.87), surf(ph0 + wig * 1.3, yTop, 0.88)];
      this.purkC.push(condTube(this.condV, pts, 0.0085, this.mPurk, 40));
    }
    // nodes: glowing beads + halos
    const bead = (pos, rad, col, parent) => { const m = new THREE.Mesh(new THREE.SphereGeometry(rad, 20, 14), new THREE.MeshBasicMaterial({ color: col, transparent: true, depthWrite: false })); m.position.copy(pos); m.renderOrder = 6; parent.add(m); return m; };
    this.saBead = bead(SA, 0.075, '#ffd27a', this.cond); this.avBead = bead(AV, 0.07, '#7ae0ff', this.cond);
    this.halo = new GlowPoints(4, ctx, { color: '#ffcf70', size: 0.8 }); this.cond.add(this.halo.points);
    // AV block barrier (red ring + X)
    this.blockG = new THREE.Group(); this.blockG.position.copy(AV); this.cond.add(this.blockG);
    const redM = this.redM = new THREE.MeshBasicMaterial({ color: '#ff2a3a', transparent: true, depthWrite: false, toneMapped: false });
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.016, 10, 48), redM); this.blockG.add(ring);
    [0.785, -0.785].forEach((a) => { const bar = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.028, 0.028), redM); bar.rotation.z = a; this.blockG.add(bar); });
    this.blockG.renderOrder = 7; this.blockG.children.forEach((c) => (c.renderOrder = 7));
    // travelling impulses (sparks) along the conduction paths + AF bombardment
    this.imp = new GlowPoints(160, ctx, { color: '#fff0b0', size: 0.12 }); heart.add(this.imp.points);
    this.bomb = []; this.bombNext = 0; for (let i = 0; i < 40; i++) this.bomb.push({ p0: new THREE.Vector3(), L: -1, ok: 0 });
    this.bombE = 0;
    // ---- pacing lead (SVC -> RA -> tricuspid -> RV apex) + spike
    const tipV = surf(2.35, -0.78, 0.86), tipH = this.tipH = v2h(tipV); this.tipV = tipV;
    const leadC = this.leadC = curveOf([[-0.95, 3.9, -0.28], [-0.86, 2.8, -0.2], [-0.8, 1.7, -0.1], [-0.7, 1.0, 0.15], [-0.45, 0.62, 0.38], tipH.clone().add(new THREE.Vector3(-0.1, 0.35, 0.05)), tipH]);
    const leadGeo = new THREE.TubeGeometry(leadC, 160, 0.022, 10, false); this.leadIdx = leadGeo.index.count;
    this.leadMat = new THREE.MeshPhysicalMaterial({ color: '#9aa6b4', metalness: 0.5, roughness: 0.45, emissive: '#405872', emissiveIntensity: 0.2 });
    this.leadM = new THREE.Mesh(leadGeo, this.leadMat); this.leadM.renderOrder = 4; heart.add(this.leadM);
    this.tipM = new THREE.Mesh(new THREE.SphereGeometry(0.06, 16, 12), new THREE.MeshBasicMaterial({ color: '#e8f4ff', toneMapped: false })); this.tipM.position.copy(tipH); heart.add(this.tipM);
    this.spike = new GlowPoints(2, ctx, { color: '#ffffff', size: 1 }); heart.add(this.spike.points);
    // ---- left atrial appendage: stasis swirl, clot, embolus
    this.nL = 46; this.laaPts = new GlowPoints(this.nL, ctx, { color: '#ff4040', size: 0.06 }); this.laaPts.points.renderOrder = 8; heart.add(this.laaPts.points);
    this.laaA = new Float32Array(this.nL).map(() => r() * TAU); this.laaR = new Float32Array(this.nL).map(() => 0.05 + r() * 0.17); this.laaY = new Float32Array(this.nL).map(() => (r() - 0.5) * 0.22); this.laaS = new Float32Array(this.nL).map(() => 0.7 + r() * 0.8);
    const clotMat = new THREE.MeshPhysicalMaterial({ color: '#2a0308', emissive: '#ff2a10', emissiveIntensity: 0.06, roughness: 0.55, clearcoat: 0.4, sheen: 0.3, sheenColor: new THREE.Color('#ff6050') });
    this.clotM = new THREE.Mesh(deformSphere(new THREE.SphereGeometry(1, 28, 20), blobShape(6.1, 0.13, 0.09, 0.1, 0.18)), clotMat); this.clotM.position.copy(this.LAA).add(new THREE.Vector3(0.05, 0, 0.05)); this.clotM.renderOrder = 9; heart.add(this.clotM);
    this.embM = new THREE.Mesh(deformSphere(new THREE.SphereGeometry(1, 20, 14), blobShape(2.2, 0.075, 0.055, 0.06, 0.2)), clotMat); this.embM.renderOrder = 9; heart.add(this.embM);
    this.embGlow = new GlowPoints(1, ctx, { color: '#ffb040', size: 0.5 }); heart.add(this.embGlow.points);
    const lvH = v2h(new THREE.Vector3(0.18, -0.15, -0.05)), mitral = v2h(new THREE.Vector3(0.2, 0.75, -0.1));
    this.embC = new CurveTable(curveOf([this.LAA, [0.45, 1.05, -0.2], mitral, lvH, v2h(new THREE.Vector3(-0.05, 0.55, 0.15)), [-0.1, 0.85, 0.12], [-0.22, 1.7, 0.18], [-0.05, 2.38, -0.1], [0.25, 2.55, -0.3], [0.28, 3.3, -0.35], [0.32, 4.3, -0.38]]), 300);
    // ---- ejection glints along the aorta
    this.ej = new GlowPoints(70, ctx, { color: '#ff5040', size: 0.14 }); heart.add(this.ej.points);
    this.ejU = new Float32Array(70).fill(-1); this.ejNext = 0; this.ejCT = new CurveTable(this.aorta, 200); this.lastV = 99; this.lastCpr = 0;
    // anchors (heart / ventricle space -> group space)
    this._t = new THREE.Vector3(); this._q = new THREE.Vector3();
    const ha = (fn) => () => { this.group.updateMatrixWorld(true); return this.group.worldToLocal(heart.localToWorld(fn(this._t))); };
    const va = (fn) => () => { this.group.updateMatrixWorld(true); return this.group.worldToLocal(vent.localToWorld(fn(this._t))); };
    this.anchors.center = new THREE.Vector3(0, 0.55, 0);
    this.anchors.sa = ha((o) => o.copy(SA));
    this.anchors.atria = ha((o) => o.set(-0.9, 1.25, 0.45));
    this.anchors.la = ha((o) => o.set(0.55, 1.35, -0.4));
    this.anchors.av = ha((o) => o.copy(AV));
    this.anchors.his = va((o) => o.set(0, 0.95, 0));
    this.anchors.lbb = va((o) => o.copy(lbbPts[3]));
    this.anchors.rbb = va((o) => o.copy(rbbPts[3]));
    this.anchors.purk = va((o) => o.copy(surf(0.2, -0.45, 0.9)));
    this.anchors.vent = va((o) => o.copy(surf(0.6, -0.2, 1.02)));
    this.anchors.rv = va((o) => o.copy(surf(2.3, -0.1, 1.02)));
    this.anchors.apex = va((o) => o.copy(surf(0.8, -0.95, 1.0)));
    this.anchors.lead = ha((o) => o.copy(tipH));
    this.anchors.laa = ha((o) => o.copy(this.LAA));
    this.anchors.clot = ha((o) => o.copy(this.clotM.position));
    this.anchors.emb = ha((o) => o.copy(this.embM.position));
    this.anchors.aorta = ha((o) => o.set(-0.15, 2.3, 0.0));
    this.anchors.carotid = ha((o) => o.set(0.3, 3.7, -0.36));
  }
  anchor(id, out) {
    const a = this.anchors[id]; if (!a) return out.copy(this.group.position);
    this.group.updateMatrixWorld(true);
    return out.copy(typeof a === 'function' ? a() : a).applyMatrix4(this.group.matrixWorld);
  }
  impulse(n, tab, u, alpha, size) {
    if (u < 0 || u > 1 || alpha < 0.02) return n;
    tab.getPointAt(clamp(u), this._t); this.imp.setPos(n, this._t); this.imp.alpha[n] = alpha; this.imp.size[n] = size; return n + 1;
  }
  update(dt, ctx) {
    const p = this.p, b = beatOf(ctx), t = ctx.time;
    const vu = this.vMat.userData.u, au = this.aMat.userData.u;
    const wide = b.vw > 0.5, af = b.af > 0.5, vf = b.vf > 0.5;
    const shock = b.shock < 50 ? Math.exp(-b.shock / 0.12) : 0;
    // ---- atria
    if (af || b.quiet || vf) { au.uW.value = -1; au.uRec.value = -1; }
    else { au.uW.value = b.a / 0.085; au.uRec.value = (b.a - 0.22) / 0.14; }
    au.uChaos.value = af ? 1 : 0; au.uShock.value = shock; au.uTime.value = b.E * 0.9 + t * 0.15;
    // ---- ventricles
    const vq = wide ? b.v : b.v - 0.03;
    vu.uBlend.value = wide ? 1 : 0; vu.uFW.value = wide ? 0.12 : 0.07;
    if (vf || b.quiet) { vu.uW.value = -1; vu.uRec.value = -1; }
    else { vu.uW.value = wide ? vq / 0.15 : vq / 0.075; vu.uRec.value = wide ? (vq - 0.3) / 0.2 : (vq - 0.22) / 0.18; }
    vu.uChaos.value = vf ? 1 : 0; vu.uShock.value = shock; vu.uTime.value = b.E * 1.1;
    au.uAlpha.value = vu.uAlpha.value = p.shell; au.uGain.value = vu.uGain.value = p.glow;
    const quietDim = b.quiet ? 1 : 0; au.uDim.value = vu.uDim.value = quietDim;
    // ---- mechanics: contraction after the QRS, atrial kick after the P, VF quiver, CPR squeeze
    const c = (vf || b.quiet) ? 0 : smooth((vq - 0.03) / 0.08) * (1 - smooth((vq - 0.22) / 0.22));
    const ca = (af || vf || b.quiet) ? 0 : smooth((b.a - 0.06) / 0.06) * (1 - smooth((b.a - 0.14) / 0.1));
    const j = vf ? 0.016 : 0, jx = j * (Math.sin(t * 41) + Math.sin(t * 27.3 + 1)), jy = j * (Math.sin(t * 33.7 + 2) + Math.sin(t * 19.1)), jz = j * Math.sin(t * 37.9 + 0.5);
    const k = 0.11 * c * (wide ? 0.85 : 1), cp = b.cpr || 0, fv = this.vs;
    this.vent.scale.set(fv * (1 - k + jx + 0.04 * cp), fv * (1 - k * 0.5 + jy - 0.05 * cp), fv * (1 - k + jz - 0.16 * cp));
    this.vent.rotation.y = -0.05 * c + jz * 0.6;
    const afq = af ? 0.006 * (Math.sin(t * 53) + Math.sin(t * 71 + 1)) : 0;
    this.atria.scale.set(1 - 0.07 * ca + afq, 1 - 0.07 * ca - afq, 1 - 0.07 * ca - 0.1 * cp);
    this.vMat.emissiveIntensity = (0.55 + 0.6 * c) * p.glow * (1 - 0.6 * quietDim); this.aMat.emissiveIntensity = (0.55 + 0.4 * ca) * p.glow * (1 - 0.6 * quietDim);
    // ---- conduction system
    const cond = p.cond; this.cond.visible = this.condV.visible = cond > 0.01;
    const setC = (m, pos, on, flash = 0) => { const u = m.userData.u; u.uPos.value = pos; u.uOn.value = on * cond; u.uFlash.value = flash; };
    const organized = !(af || vf || b.quiet);
    const aPos = organized ? b.a / 0.04 : -1;
    setC(this.mIntern, aPos, 1); setC(this.mBach, organized ? b.a / 0.05 : -1, 1);
    const narrowV = !wide && !vf && !b.quiet;
    setC(this.mHis, narrowV ? b.v / 0.012 : -1, 1, shock); setC(this.mBB, narrowV ? (b.v - 0.008) / 0.024 : -1, 1, shock); setC(this.mPurk, narrowV ? (b.v - 0.03) / 0.03 : (wide && !vf ? (b.v - 0.05) / 0.12 : -1), 1, shock);
    this.mIntern.userData.u.uFlash.value = this.mBach.userData.u.uFlash.value = shock;
    // SA node: charges between beats, flashes on firing; AV node glows while it holds the impulse (PR), red when blocked
    const RR = 60 / Math.max(30, b.arate || ctx.vitals.hr || 72);
    const saFire = organized ? Math.exp(-b.a / 0.06) : 0, saCharge = organized ? clamp(b.a / RR) : 0;
    this.saBead.material.color.set('#ff8a3a').lerp(_c1.set('#fff6d0'), saFire); this.saBead.scale.setScalar(1 + 0.6 * saFire + 0.25 * saCharge);
    this.saBead.material.opacity = cond * (af ? 0.35 : 1);
    const hold = organized ? smooth((b.a - 0.035) / 0.02) * (1 - smooth((b.a - (b.chb ? 0.3 : 0.135)) / 0.02)) : 0;
    let avHot = narrowV ? Math.exp(-Math.max(0, b.v) / 0.03) * (b.v < 0.2 ? 1 : 0) : 0;
    // AF: impulses bombard the AV node from all over the atria; most die there, a few get through (they trigger the QRS)
    let nI = 0;
    if (af) {
      this.bombE += dt * (b.slow || 1);
      const r = this.r;
      while (this.bombE > 0.075) {
        this.bombE -= 0.075; const B = this.bomb[this.bombNext]; this.bombNext = (this.bombNext + 1) % this.bomb.length;
        B.p0.copy(this.atVerts[Math.floor(r() * this.atVerts.length)]); B.L = 0;
      }
    }
    for (const B of this.bomb) {
      if (B.L < 0) continue; B.L += dt * (b.slow || 1);
      if (B.L > 0.16 || !af) { if (B.L > 0.16) avHot = Math.max(avHot, 0.5); B.L = -1; continue; }
      const u = B.L / 0.16; this._t.lerpVectors(B.p0, this.AV, smooth(u)); this.imp.setPos(nI, this._t); this.imp.alpha[nI] = 0.85 * cond; this.imp.size[nI] = 0.07; nI++;
    }
    const blk = clamp(p.block), blockedNow = b.chb && organized ? smooth((b.a - 0.03) / 0.02) * (1 - smooth((b.a - 0.3) / 0.1)) : 0;
    this.avBead.material.color.set('#5fd4ff').lerp(_c1.set('#fff0b0'), clamp(hold * 0.8 + avHot)).lerp(_c2.set('#ff3040'), blk * clamp(0.35 + blockedNow));
    this.avBead.scale.setScalar(1 + 0.5 * hold + 0.5 * avHot + 0.4 * blk * blockedNow); this.avBead.material.opacity = cond;
    this.blockG.visible = blk > 0.01; this.blockG.scale.setScalar(0.6 + 0.4 * smooth(blk) + 0.15 * blockedNow); this.redM.opacity = blk * (0.55 + 0.45 * blockedNow);
    this.blockG.quaternion.copy(this.ctxCamQ(ctx));
    this.halo.setPos(0, this.SA); this.halo.alpha[0] = cond * (0.12 + 0.25 * saCharge + 0.5 * saFire) * (af ? 0.3 : 1); this.halo.size[0] = 0.7 + 0.5 * saFire; this.halo.setColor(0, _c1.set('#ffcf70'));
    this.halo.setPos(1, this.AV); this.halo.alpha[1] = cond * (0.12 + 0.5 * hold + 0.4 * avHot); this.halo.size[1] = 0.7 + 0.6 * hold; this.halo.setColor(1, blk > 0.5 ? _c1.set('#ff4050') : _c1.set('#9ae6ff'));
    const sp = b.sp < 50 ? Math.exp(-b.sp / 0.03) : 0;
    this.halo.setPos(2, this.tipH); this.halo.alpha[2] = p.lead > 0.9 ? 0.95 * sp : 0; this.halo.size[2] = 1.4; this.halo.setColor(2, _c1.set('#e8f4ff'));
    this.halo.commit(3);
    // travelling impulse sparks along the paths
    if (organized && cond > 0.01) {
      for (const tab of this.internC) nI = this.impulse(nI, tab, b.a / 0.04, 0.95 * cond, 0.16);
      nI = this.impulse(nI, this.bachC, b.a / 0.05, 0.95 * cond, 0.16);
    }
    if (narrowV && cond > 0.01) {
      nI = this.impulseV(nI, this.hisC, b.v / 0.012, cond);
      nI = this.impulseV(nI, this.lbbC, (b.v - 0.008) / 0.024, cond); nI = this.impulseV(nI, this.rbbC, (b.v - 0.008) / 0.026, cond);
      for (let i = 0; i < this.purkC.length && nI < 150; i++) nI = this.impulseV(nI, this.purkC[i], (b.v - 0.03 - 0.004 * hash(i)) / 0.03, cond);
    }
    this.imp.commit(nI);
    // ---- pacing lead grows in from the top; spike at the tip
    const ld = clamp(p.lead); this.leadM.visible = this.tipM.visible = ld > 0.01;
    this.leadM.geometry.setDrawRange(0, Math.floor(this.leadIdx * ld / 6) * 6);
    this.tipM.visible = ld > 0.98; this.leadMat.emissiveIntensity = 0.2 + 1.2 * sp;
    this.spike.setPos(0, this.tipH); this.spike.alpha[0] = ld > 0.98 ? sp : 0; this.spike.size[0] = 0.6 + 2.2 * sp; this.spike.setColor(0, _c1.set('#ffffff'));
    this.spike.setPos(1, this.tipH); this.spike.alpha[1] = ld > 0.98 ? 0.5 * Math.exp(-b.sp / 0.12) * (b.sp < 50 ? 1 : 0) : 0; this.spike.size[1] = 1 + 5 * clamp(b.sp / 0.12); this.spike.setColor(1, _c1.set('#9fd0ff'));
    this.spike.commit(2);
    // ---- left atrial appendage: red cells circle, slow down and clump with stasis
    const st = clamp(p.stasis), showL = p.stasis > 0.001 || p.clot > 0.001;
    if (showL) {
      for (let i = 0; i < this.nL; i++) {
        this.laaA[i] += dt * this.laaS[i] * lerp(3.2, 0.35, st);
        const rr = this.laaR[i] * lerp(1, 0.55, st * st), y = this.laaY[i] * lerp(1, 0.6, st);
        this._t.set(Math.cos(this.laaA[i]) * rr, y + 0.02 * Math.sin(this.laaA[i] * 2), Math.sin(this.laaA[i]) * rr * 0.8).add(this.LAA);
        this.laaPts.setPos(i, this._t); this.laaPts.alpha[i] = 0.85; this.laaPts.size[i] = 0.09 + 0.05 * hash(i);
        this.laaPts.setColor(i, _c1.set('#ff3a3a').lerp(_c2.set('#5a0a10'), st * 0.8));
      }
      this.laaPts.commit(this.nL);
    } else this.laaPts.commit(0);
    const cl = clamp(p.clot); this.clotM.visible = cl > 0.01; this.clotM.scale.setScalar(Math.max(0.01, cl * (1 + 0.04 * Math.sin(t * 2))));
    this.clotM.material.emissiveIntensity = 0.04 + 0.08 * cl * (0.6 + 0.4 * Math.sin(t * 3));
    const em = clamp(p.embolus); this.embM.visible = em > 0.005 && em < 0.995;
    if (this.embM.visible) { this.embC.sample(smooth(em), this.embM.position); this.embM.rotation.set(t * 1.3, t * 0.9, 0); }
    this.embGlow.setPos(0, this.embM.position); this.embGlow.alpha[0] = this.embM.visible ? 0.45 : 0; this.embGlow.commit(1);
    // ---- ejection glints out of the aorta on each beat / compression
    if (dt > 0 && organized && b.v < this.lastV && p.out > 0.02) this.eject(Math.round(26 * p.out * (wide ? 0.8 : 1)));
    this.lastV = b.v;
    if (dt > 0 && cp > 0.6 && this.lastCpr <= 0.6) this.eject(8);
    this.lastCpr = cp;
    let ne = 0;
    for (let i = 0; i < 70; i++) {
      if (this.ejU[i] === -1) continue;
      this.ejU[i] += dt * 0.5; const u = this.ejU[i];
      if (u > 1) { this.ejU[i] = -1; continue; } if (u < 0) continue;
      this.ejCT.sample(u, this._t); this._t.x += Math.sin(i * 3.1) * 0.1; this._t.z += Math.cos(i * 1.7) * 0.1;
      this.ej.setPos(ne, this._t); this.ej.alpha[ne] = 0.9 * (1 - u); this.ej.size[ne] = 0.14; ne++;
    }
    this.ej.commit(ne);
  }
  eject(n) { for (let i = 0; i < n; i++) { this.ejU[this.ejNext] = -i * 0.012 - 0.05; this.ejNext = (this.ejNext + 1) % 70; } }
  impulseV(n, curve, u, cond) {
    if (u < 0 || u > 1) return n;
    curve.getPointAt(clamp(u), this._q); this.vent.localToWorld(this._q); this.heart.worldToLocal(this._q);
    this.imp.setPos(n, this._q); this.imp.alpha[n] = 0.95 * cond; this.imp.size[n] = 0.15; return n + 1;
  }
  ctxCamQ(ctx) {
    // face the camera (billboard) in heart space
    const cam = ctx.camera; if (!cam) return this.blockG.quaternion;
    this.heart.getWorldQuaternion(_qa); return _qb.copy(_qa).invert().multiply(cam.quaternion);
  }
}
const _qa = new THREE.Quaternion(), _qb = new THREE.Quaternion();
registerActor('dyHeart', (c, x) => new DyHeart(c, x));

/* ============================================================ dyRescue */
function padTexture() {
  return canvasTex(256, (g, S) => {
    g.clearRect(0, 0, S, S);
    rrect(g, 8, 8, S - 16, S - 16, 34); g.fillStyle = '#f4f6f8'; g.fill();
    rrect(g, 34, 34, S - 68, S - 68, 22); g.fillStyle = '#a9c6d8'; g.fill();
    g.fillStyle = '#d32f2f'; g.beginPath();
    const cx = S / 2, cy = S / 2;
    g.moveTo(cx + 8, cy - 70); g.lineTo(cx - 34, cy + 8); g.lineTo(cx - 2, cy + 8); g.lineTo(cx - 14, cy + 70); g.lineTo(cx + 34, cy - 10); g.lineTo(cx + 2, cy - 10); g.closePath(); g.fill();
  });
}
class DyRescue extends BaseActor {
  constructor(cfg, ctx) {
    super(cfg, ctx, { chest: 1, pads: 0, hands: 0, arc: 0 });
    const r = this.r = rng(9);
    this.holo = holoMat('#5ad1ff', { base: 0.02, scan: 2.2 });
    const torso = this.torso = new THREE.Group(); this.group.add(torso);
    // torso: lathe profile, flattened front-to-back
    const prof = [[0.01, -11], [7.2, -10.5], [8.4, -6], [8.6, 0], [9.2, 5], [10.2, 8.5], [9.4, 11], [5, 12.3], [2.6, 13], [0.01, 13.2]];
    const tg = new THREE.LatheGeometry(prof.map((q) => new THREE.Vector2(q[0], q[1])), 56); tg.scale(1, 1, 0.62);
    torso.add(new THREE.Mesh(tg, this.holo));
    // ribs + sternum (holo lines)
    this.ribMat = holoMat('#8fe0ff', { base: 0.18, scan: 3 });
    for (let k = 0; k < 7; k++) {
      const y = 7.5 - k * 2.0, w = 8.0 + Math.sin(k * 0.5) * 0.6;
      [-1, 1].forEach((s) => {
        const pts = []; for (let i = 0; i <= 14; i++) { const a = lerp(0.08, 1.45, i / 14); pts.push(new THREE.Vector3(s * Math.sin(a) * w, y - 1.2 * Math.sin(a) + 0.4, Math.cos(a) * w * 0.6 + 0.2)); }
        torso.add(new THREE.Mesh(new THREE.TubeGeometry(curveOf(pts), 40, 0.12, 6, false), this.ribMat));
      });
    }
    torso.add(new THREE.Mesh(new THREE.TubeGeometry(curveOf([[0, 9, 5.35], [0, 4, 5.55], [0, -1.6, 5.3]]), 20, 0.3, 8, false), this.ribMat));
    // pads: right upper chest (patient's right = viewer's left) and left lateral at the apex level
    const padMat = new THREE.MeshBasicMaterial({ map: padTexture(), color: '#b8bcc4', transparent: true, depthWrite: false, side: THREE.DoubleSide });
    this.padMat = padMat;
    const pad = (pos, rotY, rotZ) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 3.4), padMat); m.position.fromArray(pos); m.rotation.set(0, rotY, rotZ); m.renderOrder = 8; this.group.add(m); return m; };
    this.padR = pad([-4.6, 6.0, 4.9], -0.35, 0.1); this.padL = pad([7.6, -2.2, 2.6], 1.05, -0.2);
    const cableMat = new THREE.MeshPhysicalMaterial({ color: '#30343c', roughness: 0.5, transparent: true, depthWrite: false });
    this.cableMat = cableMat;
    this.cables = [curveOf([[-4.6, 6.0, 5.0], [-6.5, 3.5, 7.5], [-9.5, -6, 9], [-11, -14, 8]]), curveOf([[7.6, -2.2, 2.7], [9.5, -5.5, 4.5], [8.5, -10, 7.5], [-4, -15, 9]])].map((c) => { const m = new THREE.Mesh(new THREE.TubeGeometry(c, 60, 0.12, 8, false), cableMat); m.renderOrder = 7; this.group.add(m); return m; });
    // CPR hands: heel of one hand on the lower sternum, the other on top, fingers interlaced
    const skin = this.skin = new THREE.MeshPhysicalMaterial({ color: '#6f7fe8', roughness: 0.4, clearcoat: 0.6, transparent: true, opacity: 0.9, emissive: '#2a3490', emissiveIntensity: 0.7, depthWrite: false, sheen: 0.6, sheenColor: new THREE.Color('#b0c0ff') });
    const hands = this.hands = new THREE.Group(); hands.position.set(0, 0.8, 6.1); hands.scale.setScalar(1.55); this.group.add(hands);
    const palm = (y, z, s) => { const m = new THREE.Mesh(new THREE.SphereGeometry(1, 28, 20), skin); m.scale.set(1.55 * s, 0.55, 1.85 * s); m.position.set(0, y, z); m.rotation.x = 0.25; hands.add(m); return m; };
    palm(0.2, 0, 1); palm(0.85, 0.15, 0.97);
    for (let i = 0; i < 4; i++) { const f = new THREE.Mesh(new THREE.CapsuleGeometry(0.26, 1.2, 6, 12), skin); f.rotation.x = Math.PI / 2 - 0.35; f.position.set(lerp(-1.1, 1.1, i / 3), 0.55, 1.6); hands.add(f); }
    [-1, 1].forEach((s) => { const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 0.75, 5, 20, 1, true), skin); arm.position.set(s * 0.85, 0.3 + 0.62 * 2.6, 0.78 * 2.6); arm.rotation.set(0.9, 0, -s * 0.1); hands.add(arm); });
    hands.traverse((o) => (o.renderOrder = 10));
    this.handsGlow = new GlowPoints(1, ctx, { color: '#9fe0ff', size: 3 }); this.handsGlow.setPos(0, new THREE.Vector3(0, 0.8, 5.4)); this.group.add(this.handsGlow.points);
    // shock arc: jagged current paths from pad to pad through the heart
    this.nArc = 4; this.arcN = 110; this.arc = new GlowPoints(this.nArc * this.arcN, ctx, { color: '#d8ecff', size: 0.3 }); this.arc.points.renderOrder = 11; this.group.add(this.arc.points); this.arcT = 0;
    this.A0 = new THREE.Vector3(-4.4, 6.0, 4.6); this.A1 = new THREE.Vector3(7.2, -2.2, 2.5); this.mid = new THREE.Vector3(0.6, 1.5, 0.3);
    this.anchors.center = new THREE.Vector3(0, 1.5, 0); this.anchors.padR = this.A0.clone(); this.anchors.padL = this.A1.clone();
    this.anchors.hands = new THREE.Vector3(0, 3.0, 8.4); this.anchors.sternum = new THREE.Vector3(0, 1.0, 5.6);
    this._t = new THREE.Vector3(); this._u = new THREE.Vector3();
  }
  update(dt, ctx) {
    const p = this.p, b = beatOf(ctx), t = ctx.time, cp = b.cpr || 0;
    this.holo.uniforms.uAlpha.value = p.chest * 0.9; this.holo.uniforms.uTime.value = t;
    this.ribMat.uniforms.uAlpha.value = p.chest * 0.55; this.ribMat.uniforms.uTime.value = t;
    this.torso.scale.set(1, 1, 1 - 0.07 * cp);
    const pd = clamp(p.pads); this.padR.visible = this.padL.visible = pd > 0.01; this.padMat.opacity = pd;
    this.cableMat.opacity = pd; this.cables.forEach((c) => (c.visible = pd > 0.01));
    this.padR.position.z = 4.9 - 0.4 * cp;
    const hd = clamp(p.hands); this.hands.visible = hd > 0.01; this.skin.opacity = 0.85 * hd;
    this.hands.position.z = 6.3 - 1.9 * cp;
    this.handsGlow.alpha[0] = hd * 0.35 * cp; this.handsGlow.commit(1);
    // arc
    const ar = clamp(p.arc); let n = 0;
    if (ar > 0.01) {
      this.arcT -= dt;
      if (this.arcT <= 0 || !this.arcPts) {
        this.arcT = 0.045; this.arcPts = [];
        for (let k = 0; k < this.nArc; k++) {
          const off = new THREE.Vector3((this.r() - 0.5) * 3, (this.r() - 0.5) * 3, (this.r() - 0.5) * 2);
          const c = new THREE.QuadraticBezierCurve3(this.A0, this.mid.clone().add(off), this.A1), pts = [];
          for (let i = 0; i < this.arcN; i++) { const u = i / (this.arcN - 1); c.getPoint(u, this._t); const jit = Math.sin(u * Math.PI) * 0.9; pts.push(this._t.clone().add(this._u.set((this.r() - 0.5) * jit, (this.r() - 0.5) * jit, (this.r() - 0.5) * jit))); }
          this.arcPts.push(pts);
        }
      }
      for (const pts of this.arcPts) for (let i = 0; i < pts.length; i++) { this.arc.setPos(n, pts[i]); this.arc.alpha[n] = ar * (0.8 + 0.2 * hash(i + n)); this.arc.size[n] = 0.5 + 0.45 * hash(n * 1.3); n++; }
    } else this.arcPts = null;
    this.arc.commit(n);
  }
}
registerActor('dyRescue', (c, x) => new DyRescue(c, x));

export const DyActors = { DyNode, DyHeart, DyRescue };
