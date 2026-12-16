/*!
 * Shock actors for Journey3D (assets/shock/journey3d.js). ES module: import it AFTER the engine, before mounting a journey
 * that uses them:
 *   import('../../assets/shock/journey3d.js').then((m) => import('../../assets/shock/journey-actors-shock.js').then(() => m))
 * Procedural only (no models, no textures from the network). Illustrative, not to scale.
 * APPEND-ONLY: each shock journey adds its own block-scoped section ({ ... }) below and registers its actors with
 * Journey.registerActor. Shared imports live here at the top; use type names prefixed per journey (e.g. cs* = cardiogenic).
 */
import * as THREE from 'three';
import { Journey } from './journey3d.js';

/* =====================================================================================================================
 * CARDIOGENIC SHOCK actors ("Cardiogenic shock: when the pump fails": assets/shock/journey-cardiogenic-data.js)
 * (block-scoped so other shock journeys can append their own sections to this file)
 *   csAkinesis   grey, mottled, akinetic patch (LAD territory: anterior wall + apex) lining the inside of an lvChamber
 *                actor at the same position. cfg: dir [x,y,z] (patch centre on the unit sphere), radius (rad), inset
 *                params: akin (0..1 opacity), amp, dilate (copy the lvChamber values so the patch beats with the wall)
 *                anchors: center, patch, apex
 *   csSpiral     the "death spiral": a glowing conical helix that sinks into a dark vortex; particles run down it; five
 *                nodes pop up along it (label them with scene labels). params: reveal (0..1 how much of the spiral is
 *                drawn), speed (particle flow), glow, spin (rad/s), sink (vortex motes)
 *                anchors: center, top, bottom, n1..n5
 *   csInfusion   two IV bags with tubing: norepinephrine → an artery segment whose smooth-muscle rings tighten,
 *                dobutamine → the heart (put an acsHeart at the same position). params: bags (0..1 fade in), ne, dob
 *                (0..1 drip particle flow), tone (0..1 arterial constriction)
 *                anchors: center, ne, dob, artery, heart
 *   csMcs        cut-away left ventricle + aorta with a microaxial flow pump (Impella-type) across the aortic valve and an
 *                intra-aortic balloon pump in the descending thoracic aorta, timed to the beat (inflates at the dicrotic
 *                notch = diastole, deflates just before systole); coronary flow augmentation glints.
 *                params: amp (LV squeeze), unload (0..1 LV shrinks), flow (native forward flow), impella (0..1 insertion;
 *                back to 0 = withdrawn), iflow (0..1 pump flow), iabp (0..1 insertion), pump (0..1 balloon cycling),
 *                cor (0..1 coronary flow glints), badge (0..1 IABP timing tag)
 *                anchors: center, lv, valve, inlet, outlet, balloon, tip, subclavian, renal, coronary, arch
 * ===================================================================================================================*/
{
  const { BaseActor, registerActor, helpers: H } = Journey;
  const { GlowPoints, CurveTable, rng, clamp, lerp, smooth, deformSphere, fibreTexture, V3 } = H;
  const TAU = Math.PI * 2;
  const sysOf = (ph) => smooth(ph / 0.1) * (1 - smooth((ph - 0.2) / 0.25));
  const FONT = 'system-ui, -apple-system, Segoe UI, Roboto, sans-serif';
  const _c = new THREE.Color();
  function badge(w, h) {
    const c = document.createElement('canvas'); c.width = w; c.height = h;
    const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false, depthTest: false, toneMapped: false }));
    sp.renderOrder = 10; return { c, tex, sp, g: c.getContext('2d'), last: '' };
  }
  function pill(b, text, sub, col) {
    const key = text + '|' + sub + '|' + col; if (key === b.last) return; b.last = key;
    const g = b.g, W = b.c.width, Hh = b.c.height; g.clearRect(0, 0, W, Hh);
    g.fillStyle = 'rgba(8,4,12,0.8)'; g.strokeStyle = col; g.lineWidth = 6;
    g.beginPath(); if (g.roundRect) g.roundRect(6, 6, W - 12, Hh - 12, (Hh - 12) / 2); else g.rect(6, 6, W - 12, Hh - 12); g.fill(); g.stroke();
    g.fillStyle = col; g.textAlign = 'center'; g.textBaseline = 'middle';
    if (sub) { g.font = `800 ${Math.round(Hh * 0.34)}px ${FONT}`; g.fillText(text, W / 2, Hh * 0.38); g.fillStyle = '#ffffff'; g.font = `600 ${Math.round(Hh * 0.22)}px ${FONT}`; g.fillText(sub, W / 2, Hh * 0.7); }
    else { g.font = `800 ${Math.round(Hh * 0.42)}px ${FONT}`; g.fillText(text, W / 2, Hh / 2 + 2); }
    b.tex.needsUpdate = true;
  }
  // translucent "ghost" shell: fresnel rim, fog-aware
  const GH_VS = `varying vec3 vN; varying vec3 vV; varying float vFogDepth;
void main(){ vec4 mv = modelViewMatrix * vec4(position, 1.0); vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); vFogDepth = -mv.z; gl_Position = projectionMatrix * mv; }`;
  const GH_FS = `uniform vec3 uCore, uRim; uniform float uOpacity, uPow, uBoost, fogDensity;
varying vec3 vN; varying vec3 vV; varying float vFogDepth;
void main(){
  float f = pow(1.0 - abs(dot(normalize(vN), normalize(vV))), uPow);
  vec3 col = mix(uCore, uRim, f) * uBoost;
  float a = (0.08 + 0.9 * f) * uOpacity;
  float fg = exp(-fogDensity * fogDensity * vFogDepth * vFogDepth);
  gl_FragColor = vec4(col * fg, a * fg);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;
  function ghostMat(core, rim, opacity, pow = 2.2) {
    return new THREE.ShaderMaterial({
      uniforms: THREE.UniformsUtils.merge([THREE.UniformsLib.fog, { uCore: { value: new THREE.Color(core) }, uRim: { value: new THREE.Color(rim) }, uOpacity: { value: opacity }, uPow: { value: pow }, uBoost: { value: 1 } }]),
      vertexShader: GH_VS, fragmentShader: GH_FS, transparent: true, depthWrite: false, side: THREE.DoubleSide, fog: true
    });
  }
  const curve = (pts, closed = false) => new THREE.CatmullRomCurve3(pts.map((p) => (p.isVector3 ? p : V3(p))), closed, 'centripetal');

  /* ============================================================ csAkinesis */
  class CsAkinesis extends BaseActor {
    constructor(cfg, ctx) {
      super(cfg, ctx, { akin: 1, amp: 0.3, dilate: 1 });
      const RX = 6, RY = 8.5, inset = cfg.inset || 0.972;
      // same chamber shape as lvChamber (assets/cardio/journey-actors-cardio.js)
      const shape = (d, out) => {
        const y = d.y, phi = Math.atan2(d.z, d.x);
        const tw = Math.sin(phi * 11 + y * 2.4 + 0.9 * Math.sin(y * 5 + phi * 3));
        const ridge = Math.pow(Math.abs(tw), 5) * (1 - smooth((y - 0.35) / 0.4)) * smooth((y + 0.98) / 0.2);
        const cross = Math.pow(Math.abs(Math.sin(phi * 5 - y * 9)), 9) * 0.5 * (1 - smooth((y - 0.2) / 0.4));
        const w = (0.72 + 0.28 * smooth((y + 1) / 1.1)) * (1 - 0.075 * ridge - 0.04 * cross);
        return out.set(d.x * RX * w, y * RY * (y > 0.8 ? 0.97 : 1), d.z * RX * w);
      };
      const geo = new THREE.SphereGeometry(1, 160, 120), pa = geo.attributes.position, n = pa.count;
      const col = new Float32Array(n * 4), C = V3(cfg.dir || [-0.8, -0.42, 0.42]).normalize(), a0 = cfg.radius || 1.0, soft = 0.22;
      const d = new THREE.Vector3();
      for (let i = 0; i < n; i++) {
        d.fromBufferAttribute(pa, i).normalize();
        const ang = Math.acos(clamp(d.dot(C), -1, 1)), az = Math.atan2(d.z, d.x);
        const wob = 0.13 * Math.sin(az * 5 + d.y * 4) + 0.07 * Math.sin(az * 11 - d.y * 7);
        let m = 1 - smooth((ang - a0 + soft + wob) / (2 * soft));
        m = Math.max(m, smooth((-d.y - 0.74 + 0.05 * Math.sin(az * 6)) / 0.12));      // the apex
        const v = 0.5 + 0.07 * Math.sin(d.x * 13 + d.y * 7) * Math.sin(d.z * 11 - d.y * 5) + 0.05 * Math.sin(d.x * 31 + d.z * 27 + d.y * 9);
        col.set([v * 0.62, v * 0.64, v * 0.76, clamp(m * 1.15)], i * 4);
      }
      geo.setAttribute('color', new THREE.BufferAttribute(col, 4));
      deformSphere(geo, (dd, out) => shape(dd, out).multiplyScalar(inset));
      const fib = fibreTexture(31); fib.repeat.set(6, 3);
      this.mat = new THREE.MeshStandardMaterial({ color: '#ffffff', vertexColors: true, transparent: true, depthWrite: false, roughness: 0.8, metalness: 0, side: THREE.DoubleSide, bumpMap: fib, bumpScale: 1.6, emissive: '#15171f', envMapIntensity: 0.35 });
      this.beat = new THREE.Group(); this.group.add(this.beat);
      this.mesh = new THREE.Mesh(geo, this.mat); this.beat.add(this.mesh);
      const cp = shape(C.clone().add(new THREE.Vector3(0, 0.38, 0)).normalize(), new THREE.Vector3()).multiplyScalar(0.9);
      this.anchors.center = new THREE.Vector3(0, 0, 0);
      this.anchors.patch = cp;
      this.anchors.apex = new THREE.Vector3(0, -RY * 0.86, 0);
    }
    update(dt, ctx) {
      const p = this.p, k = 0.1 * p.amp * sysOf(ctx.beat.phase), dd = p.dilate * 0.995;
      this.beat.scale.set(dd * (1 - k), dd * (1 - 0.45 * k), dd * (1 - k));
      this.mat.opacity = clamp(p.akin);
      this.mesh.visible = p.akin > 0.01;
    }
  }
  registerActor('csAkinesis', (c, x) => new CsAkinesis(c, x));

  /* ============================================================ csSpiral */
  class CsSpiral extends BaseActor {
    constructor(cfg, ctx) {
      super(cfg, ctx, { reveal: 1, speed: 1, glow: 1, spin: 0.12, sink: 1 });
      const turns = cfg.turns || 2.3, N = 260, R0 = cfg.r0 || 7.2, R1 = cfg.r1 || 1.3, Y0 = 6.5, Y1 = -6.5;
      const pts = [];
      for (let i = 0; i <= N; i++) { const f = i / N, a = f * turns * TAU, r = lerp(R0, R1, Math.pow(f, 0.85)); pts.push(new THREE.Vector3(Math.cos(a) * r, lerp(Y0, Y1, f), Math.sin(a) * r)); }
      const cv = curve(pts); this.T = new CurveTable(cv, 900);
      this.spin = new THREE.Group(); this.group.add(this.spin);
      const tubeSeg = 700, rad = 12;
      const g = new THREE.TubeGeometry(cv, tubeSeg, 0.3, rad, false), gg = new THREE.TubeGeometry(cv, tubeSeg, 0.62, rad, false);
      const cA = new THREE.Color('#ff9a3c'), cB = new THREE.Color('#e8203a'), cC = new THREE.Color('#5a0826');
      const paint = (geo) => {
        const uv = geo.attributes.uv, c = new Float32Array(uv.count * 3), t = new THREE.Color();
        for (let i = 0; i < uv.count; i++) { const u = uv.getX(i); if (u < 0.5) t.copy(cA).lerp(cB, u * 2); else t.copy(cB).lerp(cC, (u - 0.5) * 2); c.set([t.r, t.g, t.b], i * 3); }
        geo.setAttribute('color', new THREE.BufferAttribute(c, 3));
      };
      paint(g); paint(gg);
      this.core = new THREE.Mesh(g, new THREE.MeshPhysicalMaterial({ color: '#ffffff', vertexColors: true, roughness: 0.3, clearcoat: 1, emissive: '#2a0408', emissiveIntensity: 1 }));
      this.haloMat = new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, opacity: 0.22, blending: THREE.AdditiveBlending, depthWrite: false });
      this.halo = new THREE.Mesh(gg, this.haloMat);
      this.spin.add(this.core, this.halo); this.idx = g.index.count; this.idxH = gg.index.count;
      // vertex-colour emissive: drive with a second additive pass so the tube glows warm at the top and dark at the bottom
      this.glowMat = new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending, depthWrite: false });
      this.glowCore = new THREE.Mesh(g, this.glowMat); this.spin.add(this.glowCore);
      // flow particles running down the spiral
      const r = rng(cfg.seed || 41), NP = this.NP = 240;
      this.pts = new GlowPoints(NP, ctx, { size: 0.3 }); this.spin.add(this.pts.points);
      this.pu = new Float32Array(NP); this.po = []; this.pc = [];
      for (let i = 0; i < NP; i++) { this.pu[i] = r(); this.po.push(new THREE.Vector3((r() - 0.5) * 0.5, (r() - 0.5) * 0.5, (r() - 0.5) * 0.5)); this.pts.size[i] = 0.22 + 0.3 * r(); }
      // vortex motes sinking through the cone
      const NV = this.NV = 200; this.vx = new GlowPoints(NV, ctx, { color: '#ff4a64', size: 0.16 }); this.spin.add(this.vx.points);
      this.vy = new Float32Array(NV); this.va = new Float32Array(NV); this.vr = new Float32Array(NV);
      for (let i = 0; i < NV; i++) { this.vy[i] = r(); this.va[i] = r() * TAU; this.vr[i] = Math.sqrt(r()); this.vx.size[i] = 0.08 + 0.18 * r(); }
      this.Y0 = Y0; this.Y1 = Y1; this.R0 = R0; this.R1 = R1;
      // nodes
      this.nodeU = cfg.nodes || [0.05, 0.25, 0.45, 0.65, 0.85];
      const nodeCols = cfg.nodeColors || ['#ffd166', '#ff9f43', '#ff5468', '#c86bff', '#ff3046'];
      this.nodes = this.nodeU.map((u, k) => {
        const m = new THREE.Mesh(new THREE.SphereGeometry(0.62, 28, 20), new THREE.MeshPhysicalMaterial({ color: nodeCols[k % nodeCols.length], emissive: nodeCols[k % nodeCols.length], emissiveIntensity: 0.8, roughness: 0.2, clearcoat: 1 }));
        this.T.sample(u, m.position); this.spin.add(m); return m;
      });
      this.ember = new GlowPoints(1, ctx, { color: '#ff1a3a', size: 7 }); this.ember.setPos(0, new THREE.Vector3(0, Y1 - 1.2, 0)); this.spin.add(this.ember.points);
      this._v = new THREE.Vector3(); this._w = new THREE.Vector3(); this._col = new THREE.Color();
      this.anchors.center = new THREE.Vector3(0, 0, 0);
      this.anchors.top = new THREE.Vector3(0, Y0 + 0.8, 0);
      this.anchors.bottom = new THREE.Vector3(0, Y1 - 1.2, 0);
      this.nodes.forEach((m, k) => { this.anchors['n' + (k + 1)] = () => this._v.copy(m.position).applyEuler(this.spin.rotation).add(this._w.set(0, 0.75, 0)); });
    }
    update(dt, ctx) {
      const p = this.p, t = ctx.time, rv = clamp(p.reveal);
      this.spin.rotation.y += dt * p.spin;
      const cut = (n) => Math.floor(n * rv / 6) * 6;
      this.core.geometry.setDrawRange(0, cut(this.idx)); this.halo.geometry.setDrawRange(0, cut(this.idxH));
      this.glowMat.opacity = 0.22 * p.glow; this.haloMat.opacity = 0.1 * p.glow * (0.85 + 0.15 * Math.sin(t * 2.4));
      const P = this._v, A = this._col, cA = _c;
      let n = 0;
      for (let i = 0; i < this.NP; i++) {
        let u = this.pu[i] + dt * p.speed * (0.035 + 0.03 * this.pu[i]); if (u > 1) u -= 1; this.pu[i] = u;
        if (u > rv) continue;
        this.T.sample(u, P); P.add(this.po[i]); this.pts.setPos(n, P);
        if (u < 0.5) A.set('#ffd08a').lerp(cA.set('#ff4058'), u * 2); else A.set('#ff4058').lerp(cA.set('#8a1040'), (u - 0.5) * 2);
        this.pts.setColor(n, A); this.pts.alpha[n] = 0.85 * smooth((rv - u) / 0.03) * (1 - 0.5 * u); this.pts.size[n] = 0.42 - 0.2 * u; n++;
      }
      this.pts.commit(n);
      let m = 0;
      for (let i = 0; i < this.NV; i++) {
        let y = this.vy[i] - dt * 0.05 * p.sink; if (y < 0) y += 1; this.vy[i] = y;
        this.va[i] += dt * (0.4 + 1.6 * (1 - y));
        const f = 1 - y, R = lerp(this.R0, this.R1, Math.pow(f, 0.85)) * 0.8 * this.vr[i];
        P.set(Math.cos(this.va[i]) * R, lerp(this.Y0, this.Y1, f), Math.sin(this.va[i]) * R);
        this.vx.setPos(m, P); this.vx.alpha[m] = 0.45 * p.sink * smooth(y / 0.1) * smooth((1 - y) / 0.15); m++;
      }
      this.vx.commit(m);
      this.nodes.forEach((nd, k) => { const s = smooth((rv - this.nodeU[k]) / 0.04); nd.visible = s > 0.01; nd.scale.setScalar(Math.max(0.01, s * (1 + 0.12 * Math.sin(t * 4 + k)))); nd.material.emissiveIntensity = 0.6 + 0.6 * Math.max(0, Math.sin(t * 3 - k * 0.9)); });
      this.ember.alpha[0] = 0.5 * rv * (0.75 + 0.25 * Math.sin(t * 2.2)); this.ember.commit(1);
    }
  }
  registerActor('csSpiral', (c, x) => new CsSpiral(c, x));

  /* ============================================================ csInfusion */
  class CsInfusion extends BaseActor {
    constructor(cfg, ctx) {
      super(cfg, ctx, { bags: 1, ne: 0, dob: 0, tone: 0 });
      const r = rng(cfg.seed || 61);
      const bagMat = new THREE.MeshPhysicalMaterial({ color: '#dfe9f5', transparent: true, opacity: 0.32, roughness: 0.12, clearcoat: 1, depthWrite: false, side: THREE.DoubleSide, envMapIntensity: 1.2 });
      const tubeMat = new THREE.MeshPhysicalMaterial({ color: '#e8f0ff', transparent: true, opacity: 0.4, roughness: 0.2, clearcoat: 1, depthWrite: false });
      this.lines = [];
      const mk = (o) => {
        const g = new THREE.Group(); g.position.fromArray(o.bag); this.group.add(g);
        const shell = new THREE.Mesh(new THREE.CapsuleGeometry(1.0, 1.9, 8, 24), bagMat); shell.scale.set(1, 1, 0.42); g.add(shell);
        const liq = new THREE.Mesh(new THREE.CapsuleGeometry(0.86, 1.4, 8, 24), new THREE.MeshPhysicalMaterial({ color: o.color, emissive: o.color, emissiveIntensity: 0.35, transparent: true, opacity: 0.85, roughness: 0.2, clearcoat: 1 }));
        liq.scale.set(1, 1, 0.36); liq.position.y = -0.25; g.add(liq);
        const port = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.7, 16), tubeMat); port.position.y = -2.25; g.add(port);
        const drip = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 1.0, 20), bagMat); drip.position.y = -3.0; g.add(drip);
        const lab = badge(512, 150); pill(lab, o.label, o.sub, o.color); lab.sp.scale.set(5.2, 1.52, 1); lab.sp.position.set(0, 2.6, 0); g.add(lab.sp);
        const start = V3(o.bag).add(new THREE.Vector3(0, -3.5, 0));
        const c = curve([start].concat(o.via.map(V3)).concat([V3(o.to)])); const T = new CurveTable(c, 300);
        const tube = new THREE.Mesh(new THREE.TubeGeometry(c, 160, 0.09, 8, false), tubeMat); this.group.add(tube);
        const NP = 70, pts = new GlowPoints(NP, ctx, { color: o.color, size: 0.3 }); this.group.add(pts.points);
        const u = new Float32Array(NP); for (let i = 0; i < NP; i++) u[i] = r();
        const L = { g, liq, lab, T, pts, u, NP, key: o.key, drop: new GlowPoints(1, ctx, { color: o.color, size: 0.5 }), dropT: r(), tube, color: o.color };
        g.add(L.drop.points); this.lines.push(L); return L;
      };
      mk({ key: 'ne', bag: cfg.neBag || [-10, 6.5, -1], color: '#ffb347', label: 'Norepinephrine', sub: 'α₁: vessels squeeze', via: cfg.neVia || [[-11.5, 1.5, 0.5], [-11.2, -2, 0.8]], to: cfg.neTo || [-10, -3.9, 0.6] });
      mk({ key: 'dob', bag: cfg.dobBag || [10, 6.5, -1], color: '#5ee0ff', label: 'Dobutamine', sub: 'β₁: stronger squeeze', via: cfg.dobVia || [[9.5, 1.5, 1.6], [5.5, 0.6, 3.0]], to: cfg.dobTo || [2.4, 0.4, 3.0] });
      // artery segment (resistance vessel) with smooth-muscle rings
      const A0 = V3(cfg.artFrom || [-14, -4.6, 0]), A1 = V3(cfg.artTo || [-5.5, -4.6, 0]), Ra = 1.25, len = A0.distanceTo(A1);
      this.art = new THREE.Group(); this.art.position.copy(A0).add(A1).multiplyScalar(0.5); this.art.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), A1.clone().sub(A0).normalize()); this.group.add(this.art);
      this.artBody = new THREE.Group(); this.art.add(this.artBody);
      this.artBody.add(new THREE.Mesh(new THREE.CylinderGeometry(Ra, Ra, len, 48, 1, true), ghostMat('#5a0410', '#ff5a64', 0.85, 1.6)));
      this.ringMat = new THREE.MeshPhysicalMaterial({ color: '#d0653a', emissive: '#ff7a2a', emissiveIntensity: 0.15, roughness: 0.35, clearcoat: 0.8 });
      for (let k = 0; k < 8; k++) { const ring = new THREE.Mesh(new THREE.TorusGeometry(Ra * 1.02, 0.11, 10, 48), this.ringMat); ring.rotation.x = Math.PI / 2; ring.position.y = lerp(-len / 2 + 0.6, len / 2 - 0.6, k / 7); this.artBody.add(ring); }
      const NB = 90; this.blood = new GlowPoints(NB, ctx, { color: '#ff3a4a', size: 0.35 }); this.art.add(this.blood.points);
      this.by = new Float32Array(NB); this.br = new Float32Array(NB); this.ba = new Float32Array(NB);
      for (let i = 0; i < NB; i++) { this.by[i] = r(); this.br[i] = Math.sqrt(r()) * 0.8; this.ba[i] = r() * TAU; }
      this.len = len; this.Ra = Ra;
      this._v = new THREE.Vector3();
      this.anchors.center = new THREE.Vector3(0, 0, 0);
      this.anchors.ne = () => this._v.copy(this.lines[0].g.position).add(new THREE.Vector3(0, 3.6, 0));
      this.anchors.dob = () => this._v.copy(this.lines[1].g.position).add(new THREE.Vector3(0, 3.6, 0));
      this.anchors.artery = () => this._v.copy(this.art.position).add(new THREE.Vector3(0, Ra * (1 - 0.35 * this.p.tone) + 0.4, 0.6));
      this.anchors.heart = V3(cfg.dobTo || [2.4, 0.4, 3.0]).add(new THREE.Vector3(0, 0.6, 0.4));
    }
    update(dt, ctx) {
      const p = this.p, t = ctx.time, P = this._v;
      for (const L of this.lines) {
        const rate = clamp(L.key === 'ne' ? p.ne : p.dob);
        L.g.scale.setScalar(Math.max(0.01, smooth(p.bags)));
        L.lab.sp.material.opacity = smooth(p.bags); L.tube.visible = p.bags > 0.05;
        let n = 0;
        for (let i = 0; i < L.NP; i++) {
          L.u[i] = (L.u[i] + dt * (0.12 + 0.22 * rate)) % 1;
          if (i / L.NP > rate) continue;
          L.T.sample(L.u[i], P); L.pts.setPos(n, P); L.pts.alpha[n] = 0.9 * smooth(L.u[i] / 0.05) * (1 - smooth((L.u[i] - 0.9) / 0.1)); L.pts.size[n] = 0.28; n++;
        }
        L.pts.commit(n);
        // drip chamber droplet
        L.dropT = (L.dropT + dt * (0.6 + 2.2 * rate)) % 1; P.set(0, -2.6 - 0.7 * L.dropT * L.dropT, 0); L.drop.setPos(0, P); L.drop.alpha[0] = rate > 0.02 ? 0.9 : 0; L.drop.commit(1);
      }
      // artery tone
      const s = 1 - 0.38 * smooth(p.tone);
      this.artBody.scale.set(s, 1, s);
      this.ringMat.emissiveIntensity = 0.15 + 1.1 * p.tone * (0.8 + 0.2 * Math.sin(t * 3));
      const v = 0.12 + 0.12 * p.tone;
      for (let i = 0; i < this.by.length; i++) {
        this.by[i] = (this.by[i] + dt * v) % 1; this.ba[i] += dt * 0.3;
        const rr = this.br[i] * this.Ra * s; P.set(Math.cos(this.ba[i]) * rr, lerp(-this.len / 2, this.len / 2, this.by[i]), Math.sin(this.ba[i]) * rr);
        this.blood.setPos(i, P); this.blood.alpha[i] = 0.7 * smooth(this.by[i] / 0.1) * smooth((1 - this.by[i]) / 0.1);
      }
      this.blood.commit(this.by.length);
    }
  }
  registerActor('csInfusion', (c, x) => new CsInfusion(c, x));

  /* ============================================================ csMcs */
  class CsMcs extends BaseActor {
    constructor(cfg, ctx) {
      super(cfg, ctx, { amp: 0.4, unload: 0, flow: 0.5, impella: 0, iflow: 0, iabp: 0, pump: 0, cor: 0.3, badge: 0 });
      const r = rng(cfg.seed || 73);
      // ---- left ventricle (cut-away: solid back wall + ghost front)
      const piv = this.piv = new THREE.Group(); piv.rotation.z = -0.36; this.group.add(piv);
      const beat = this.beat = new THREE.Group(); piv.add(beat);
      const LVC = new THREE.Vector3(0, -4.15, 0), LR = [2.9, 4.3, 2.9];
      const fib = fibreTexture(52); fib.repeat.set(4, 3);
      const back = new THREE.Mesh(new THREE.SphereGeometry(1, 64, 48, Math.PI, Math.PI), new THREE.MeshPhysicalMaterial({ color: '#7d1020', roughness: 0.4, clearcoat: 0.8, sheen: 0.6, sheenColor: new THREE.Color('#ff6a78'), emissive: '#2a040c', side: THREE.DoubleSide, bumpMap: fib, bumpScale: 2.0 }));
      back.scale.fromArray(LR); back.position.copy(LVC); beat.add(back); this.backMat = back.material;
      const front = new THREE.Mesh(new THREE.SphereGeometry(1.03, 64, 48), ghostMat('#3a0610', '#ff5a6e', 0.75, 2.4)); front.scale.fromArray(LR); front.position.copy(LVC); beat.add(front);
      this.lvFront = front;
      const ring = new THREE.Mesh(new THREE.TorusGeometry(1.05, 0.13, 12, 48), new THREE.MeshPhysicalMaterial({ color: '#f0c0b0', emissive: '#ff6040', emissiveIntensity: 0.3, roughness: 0.4, clearcoat: 0.8 }));
      ring.rotation.x = Math.PI / 2; ring.position.set(0, -0.05, 0); piv.add(ring); this.valveMat = ring.material;
      const lvLocal = (x, y, z) => { piv.updateMatrix(); return new THREE.Vector3(x, y, z).applyMatrix4(piv.matrix); };
      this.lvLocal = lvLocal;
      // ---- aorta
      const AP = cfg.aorta || [[0, 0, 0], [0.25, 1.6, 0.15], [0.5, 3.6, 0.1], [1.2, 5.6, -0.4], [2.8, 6.8, -1.2], [4.6, 6.7, -1.8], [5.8, 5.1, -2.2], [6.2, 2.9, -2.3], [6.2, -1, -2.3], [6.2, -5, -2.3], [6.2, -10.5, -2.3]];
      const ac = curve(AP); this.TA = new CurveTable(ac, 700); this.AR = 1.05;
      this.group.add(new THREE.Mesh(new THREE.TubeGeometry(ac, 260, this.AR, 40, false), ghostMat('#40060e', '#ff6a70', 0.8, 2.0)));
      const stub = (a, b, rad) => { const c = curve([a, lerp3(a, b, 0.5), b]); this.group.add(new THREE.Mesh(new THREE.TubeGeometry(c, 24, rad, 16, false), ghostMat('#40060e', '#ff6a70', 0.7, 2.0))); };
      const lerp3 = (a, b, f) => [lerp(a[0], b[0], f), lerp(a[1], b[1], f) + 0.2, lerp(a[2], b[2], f)];
      stub([1.6, 6.1, -0.6], [1.3, 9.3, -0.5], 0.48); stub([3.0, 6.9, -1.3], [3.1, 9.6, -1.4], 0.38); stub([4.5, 6.8, -1.8], [4.9, 9.6, -2.0], 0.42);   // arch branches (last = left subclavian)
      stub([6.2, -6.2, -2.3], [8.7, -6.6, -2.3], 0.4); stub([6.2, -6.0, -2.3], [3.9, -6.4, -2.3], 0.4);   // renal arteries
      // ---- coronaries (LAD down the front of the LV, RCA stub)
      const lad = curve([[0.5, 0.35, 0.85], [0.7, -0.4, 2.0], [0.2, -2.0, 2.95], [-0.8, -4.0, 3.05], [-1.9, -6.1, 2.6], [-2.7, -7.6, 1.6]]);
      const rca = curve([[-0.55, 0.3, 0.8], [-1.6, 0.0, 1.6], [-2.8, -1.2, 1.8], [-3.6, -2.8, 1.2]]);
      this.corMat = new THREE.MeshPhysicalMaterial({ color: '#c8303a', emissive: '#ff4050', emissiveIntensity: 0.4, roughness: 0.3, clearcoat: 1 });
      this.cors = [lad, rca].map((c) => { this.group.add(new THREE.Mesh(new THREE.TubeGeometry(c, 80, 0.2, 10, false), this.corMat)); return new CurveTable(c, 200); });
      this.corPts = new GlowPoints(70, ctx, { color: '#ffb0a0', size: 0.28 }); this.group.add(this.corPts.points);
      this.corU = new Float32Array(70); this.corK = new Uint8Array(70); for (let i = 0; i < 70; i++) { this.corU[i] = r(); this.corK[i] = i % 3 === 0 ? 1 : 0; }
      // ---- aortic blood
      const NA = this.NA = 300; this.ab = new GlowPoints(NA, ctx, { color: '#ff4656', size: 0.3 }); this.group.add(this.ab.points);
      this.au = new Float32Array(NA); this.aR = new Float32Array(NA); this.aT = new Float32Array(NA);
      for (let i = 0; i < NA; i++) { this.au[i] = r(); this.aR[i] = Math.sqrt(r()) * 0.78; this.aT[i] = r() * TAU; this.ab.size[i] = 0.2 + 0.2 * r(); }
      // LV blood swirl
      const NL = this.NL = 110; this.lb = new GlowPoints(NL, ctx, { color: '#ff3a4c', size: 0.32 }); beat.add(this.lb.points);
      this.lr = new Float32Array(NL); this.ly = new Float32Array(NL); this.la = new Float32Array(NL);
      for (let i = 0; i < NL; i++) { this.lr[i] = Math.sqrt(r()) * 0.82; this.ly[i] = lerp(-0.9, 0.85, r()); this.la[i] = r() * TAU; }
      this.LVC = LVC; this.LR = LR;
      // ---- microaxial pump (Impella-type): catheter from the femoral end up the aorta, across the valve, pigtail in the LV
      const N = new THREE.Vector3(), B = new THREE.Vector3(), P = new THREE.Vector3(), cp = [];
      for (let i = 0; i <= 40; i++) { const u = lerp(1, 0.07, i / 40); this.TA.sample(u, P, N, B); cp.push(P.clone().addScaledVector(B, 0.42)); }
      this.uOut = 0.16;
      const valveIn = [lvLocal(0.05, -1.2, 0), lvLocal(0.1, -2.6, 0), lvLocal(0.1, -3.9, 0)];
      const tipC = lvLocal(0.65, -4.75, 0); const pig = [];
      for (let k = 0; k <= 10; k++) { const a = Math.PI + k / 10 * 1.75 * Math.PI; pig.push(tipC.clone().add(lvLocal(Math.cos(a) * 0.55, Math.sin(a) * 0.55, 0).sub(lvLocal(0, 0, 0)))); }
      cp.push(new THREE.Vector3(0.02, 0.2, 0)); valveIn.forEach((v) => cp.push(v)); pig.forEach((v) => cp.push(v));
      const cc = curve(cp); this.catG = new THREE.TubeGeometry(cc, 400, 0.1, 8, false); this.catIdx = this.catG.index.count;
      this.cat = new THREE.Mesh(this.catG, new THREE.MeshPhysicalMaterial({ color: '#e8eef6', roughness: 0.35, clearcoat: 1, emissive: '#30343a', transparent: true, opacity: 1 })); this.group.add(this.cat);
      // cannula (outlet in the ascending aorta → inlet in the LV) + motor housing
      const outP = this.TA.sample(this.uOut, new THREE.Vector3()), inP = lvLocal(0.1, -3.7, 0);
      const can = curve([outP, this.TA.sample(0.08, new THREE.Vector3()), new THREE.Vector3(0.02, 0.1, 0), lvLocal(0.05, -1.4, 0), lvLocal(0.08, -2.6, 0), inP]);
      this.impG = new THREE.Group(); this.group.add(this.impG);
      this.impMat = new THREE.MeshPhysicalMaterial({ color: '#c3ccd8', metalness: 0.55, roughness: 0.28, clearcoat: 1, emissive: '#1a2a3a', transparent: true, opacity: 1 });
      this.impG.add(new THREE.Mesh(new THREE.TubeGeometry(can, 90, 0.3, 16, false), this.impMat));
      const motor = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.36, 1.1, 24), this.impMat); motor.position.copy(this.TA.sample(this.uOut + 0.03, new THREE.Vector3())); motor.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), this.TA.T[Math.round((this.uOut + 0.03) * this.TA.n)].clone()); this.impG.add(motor);
      this.portMat = new THREE.MeshBasicMaterial({ color: '#7ff0ff', transparent: true, opacity: 0.8, toneMapped: false });
      const port = (pos, dir) => { const m = new THREE.Mesh(new THREE.TorusGeometry(0.34, 0.07, 8, 32), this.portMat); m.position.copy(pos); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), dir.clone().normalize()); this.impG.add(m); };
      port(outP, this.TA.T[Math.round(this.uOut * this.TA.n)]); port(inP, lvLocal(0, -1, 0).sub(lvLocal(0, 0, 0)));
      this.outP = outP; this.inP = inP;
      // impella flow paths: LV interior → inlet → cannula → outlet → ascending aorta
      this.jets = [];
      for (let k = 0; k < 6; k++) {
        const a = k / 6 * TAU, st = lvLocal(Math.cos(a) * 1.8, -4.6 - 1.2 * Math.sin(a * 2), Math.sin(a) * 1.6);
        const up = this.TA.sample(0.3 + 0.04 * k, new THREE.Vector3()).add(new THREE.Vector3(Math.cos(a) * 0.4, 0, Math.sin(a) * 0.4));
        this.jets.push(new CurveTable(curve([st, lvLocal(0.1, -4.2, 0), inP, lvLocal(0.08, -2.6, 0), new THREE.Vector3(0.02, 0.1, 0), outP, up]), 200));
      }
      const NJ = this.NJ = 90; this.jp = new GlowPoints(NJ, ctx, { color: '#7ff0ff', size: 0.3 }); this.group.add(this.jp.points);
      this.ju = new Float32Array(NJ); this.jk = new Uint8Array(NJ); for (let i = 0; i < NJ; i++) { this.ju[i] = r(); this.jk[i] = i % 6; }
      // ---- IABP: balloon in the descending thoracic aorta, tip just below the left subclavian, above the renals
      const bx = 5.95, bz = -1.95, bTop = 2.6, bBot = -3.4, bc = (bTop + bBot) / 2, bl = bTop - bBot;
      this.iabpG = new THREE.Group(); this.group.add(this.iabpG);
      const prof = []; for (let i = 0; i <= 24; i++) { const f = i / 24, y = (f - 0.5) * bl; const rr = Math.pow(Math.sin(Math.PI * clamp(f * 1.12 - 0.06)), 0.35); prof.push(new THREE.Vector2(Math.max(0.001, rr), y)); }
      this.balloonMat = new THREE.MeshPhysicalMaterial({ color: '#e6f1ff', transparent: true, opacity: 0.78, roughness: 0.15, clearcoat: 1, emissive: '#4a90ff', emissiveIntensity: 0.06, depthWrite: false });
      this.balloon = new THREE.Mesh(new THREE.LatheGeometry(prof, 40), this.balloonMat); this.balloon.position.set(bx, bc, bz); this.iabpG.add(this.balloon);
      const icG = curve([[bx, -10.5, bz], [bx, -6, bz], [bx, bBot, bz], [bx, bTop, bz]]);
      this.icGeo = new THREE.TubeGeometry(icG, 120, 0.09, 8, false); this.icIdx = this.icGeo.index.count;
      this.iabpG.add(new THREE.Mesh(this.icGeo, new THREE.MeshPhysicalMaterial({ color: '#f4f6fa', roughness: 0.35, clearcoat: 1, emissive: '#303438' })));
      this.tipM = new THREE.Mesh(new THREE.SphereGeometry(0.16, 16, 12), new THREE.MeshBasicMaterial({ color: '#ffe680', toneMapped: false })); this.tipM.position.set(bx, bTop + 0.05, bz); this.iabpG.add(this.tipM);
      this.bTop = bTop; this.bBot = bBot; this.bx = bx; this.bz = bz;
      this.tag = badge(512, 150); this.tag.sp.scale.set(4.6, 1.35, 1); this.tag.sp.position.set(bx + 3.9, bc + 2.6, bz + 1.5); this.group.add(this.tag.sp);
      // ---- anchors
      this._v = new THREE.Vector3(); this._w = new THREE.Vector3(); this._n = new THREE.Vector3(); this._b = new THREE.Vector3();
      this.anchors.center = new THREE.Vector3(1.5, -1.5, 0);
      this.anchors.lv = () => this._v.copy(lvLocal(-1.2, -5.2, 2.4));
      this.anchors.valve = () => this._v.set(-0.4, 0.2, 1.1);
      this.anchors.inlet = () => this._v.copy(this.inP).add(this._w.set(-0.2, -0.3, 0.9));
      this.anchors.outlet = () => this._v.copy(this.outP).add(this._w.set(-0.6, 0.2, 1.0));
      this.anchors.balloon = () => this._v.set(bx, bBot - 0.2, bz + 1.0);
      this.anchors.tip = () => this._v.set(bx, bTop + 0.3, bz + 0.6);
      this.anchors.subclavian = () => this._v.set(4.9, 9.4, -1.6);
      this.anchors.renal = () => this._v.set(8.4, -6.4, -1.6);
      this.anchors.coronary = () => this._v.set(0.6, -0.5, 2.4);
      this.anchors.arch = () => this._v.set(2.8, 7.5, -1.0);
    }
    update(dt, ctx) {
      const p = this.p, ph = ctx.beat.phase, t = ctx.time, sys = sysOf(ph);
      // LV
      const k = 0.11 * p.amp * sys, s = 1 - 0.13 * smooth(p.unload);
      this.beat.scale.set(s * (1 - k), s * (1 - 0.5 * k), s * (1 - k));
      this.backMat.emissiveIntensity = 0.8 + 1.5 * sys * p.amp;
      this.valveMat.emissiveIntensity = 0.2 + 1.2 * sys * p.flow;
      // IABP timing: inflate at the dicrotic notch (aortic valve closure, early diastole), deflate just before systole
      const env = smooth((ph - 0.36) / 0.05) * (1 - smooth((ph - 0.87) / 0.06));
      const iOn = smooth((p.iabp - 0.85) / 0.15), infl = env * p.pump * iOn;
      // impella visibility
      const imp = clamp(p.impella), iVis = smooth((imp - 0.9) / 0.1);
      this.catG.setDrawRange(0, Math.floor(this.catIdx * imp / 6) * 6); this.cat.visible = imp > 0.01;
      this.impG.visible = iVis > 0.01; this.impMat.opacity = iVis; this.impMat.transparent = iVis < 0.999; this.portMat.opacity = 0.85 * iVis * (0.6 + 0.4 * p.iflow);
      const iflow = p.iflow * iVis;
      // balloon
      this.iabpG.visible = p.iabp > 0.01; this.icGeo.setDrawRange(0, Math.floor(this.icIdx * clamp(p.iabp) / 6) * 6);
      const br = lerp(0.2, 0.86, infl);
      this.balloon.visible = iOn > 0.01; this.balloon.scale.set(br * iOn, 1, br * iOn); this.balloonMat.emissiveIntensity = 0.06 + 0.32 * infl;
      this.tipM.visible = iOn > 0.01;
      // timing tag
      const tagA = clamp(p.badge) * iOn * (p.pump > 0.2 ? 1 : 0);
      this.tag.sp.visible = tagA > 0.01; this.tag.sp.material.opacity = tagA;
      if (tagA > 0.01) { if (infl > 0.5) pill(this.tag, 'INFLATE', 'diastole: coronary flow ↑', '#7fc8ff'); else pill(this.tag, 'DEFLATE', 'before systole: afterload ↓', '#ffc542'); }
      // aortic blood: pulsatile native flow + continuous pump flow; balloon displaces blood both ways in diastole
      const P = this._v, N = this._n, B = this._b, T = this.TA;
      const uB0 = 0.73, uB1 = 0.9;   // balloon span on the aorta curve (approx.)
      const base = (0.012 + 0.2 * sys * p.amp * p.flow) + 0.07 * iflow;
      let n = 0;
      for (let i = 0; i < this.NA; i++) {
        let u = this.au[i], du = base * (0.8 + 0.4 * this.aR[i]);
        if (infl > 0.05) { if (u < uB0) du -= 0.16 * infl * (u > 0.12 ? 1 : 0.4); else du += 0.12 * infl; }
        u += du * dt; if (u > 1) u -= 1; if (u < 0.02) u += 0.25; this.au[i] = u;
        T.sample(u, P, N, B); this.aT[i] += dt * 0.4;
        const rr = this.aR[i] * this.AR * (u > uB0 - 0.02 && u < uB1 + 0.02 && iOn > 0.01 ? lerp(1, 0.55, infl) : 1);
        P.addScaledVector(N, Math.cos(this.aT[i]) * rr).addScaledVector(B, Math.sin(this.aT[i]) * rr);
        if (u > uB0 && u < uB1 && iOn > 0.01) { P.x += (P.x - this.bx) * infl * 0.5; P.z += (P.z - this.bz) * infl * 0.5; }
        this.ab.setPos(n, P); this.ab.alpha[n] = 0.55 + 0.3 * sys * p.flow; n++;
      }
      this.ab.commit(n);
      // LV blood
      for (let i = 0; i < this.NL; i++) {
        this.la[i] += dt * (0.3 + 0.9 * iflow);
        const y = this.ly[i], rr = this.lr[i] * Math.sqrt(Math.max(0, 1 - y * y)) * (1 - 0.6 * iflow * smooth((-y - 0.1) / 0.6) * 0);
        P.set(Math.cos(this.la[i]) * rr * this.LR[0], y * this.LR[1], Math.sin(this.la[i]) * rr * this.LR[2]).add(this.LVC);
        this.lb.setPos(i, P); this.lb.alpha[i] = 0.55;
      }
      this.lb.commit(this.NL);
      // impella jets
      let m = 0;
      for (let i = 0; i < this.NJ; i++) {
        if (i / this.NJ > iflow) continue;
        this.ju[i] = (this.ju[i] + dt * 0.28 * (0.5 + iflow)) % 1; const u = this.ju[i];
        this.jets[this.jk[i]].sample(u, P); this.jp.setPos(m, P); this.jp.alpha[m] = 0.9 * smooth(u / 0.08) * (1 - smooth((u - 0.85) / 0.15)); this.jp.size[m] = 0.3; m++;
      }
      this.jp.commit(m);
      // coronary flow (augmented by balloon inflation)
      const cv = p.cor * (0.35 + 0.65 * Math.max(sys * 0.3, 0)) + infl * 1.1;
      this.corMat.emissiveIntensity = 0.25 + 0.9 * clamp(p.cor * 0.5 + infl);
      let q = 0;
      for (let i = 0; i < 70; i++) {
        this.corU[i] = (this.corU[i] + dt * (0.06 + 0.5 * cv)) % 1;
        if (i / 70 > clamp(0.25 + p.cor * 0.6 + infl)) continue;
        this.cors[this.corK[i]].sample(this.corU[i], P); this.corPts.setPos(q, P); this.corPts.alpha[q] = 0.9 * (1 - smooth((this.corU[i] - 0.8) / 0.2)); q++;
      }
      this.corPts.commit(q);
    }
  }
  registerActor('csMcs', (c, x) => new CsMcs(c, x));
}

/* =====================================================================================================================
 * OBSTRUCTIVE SHOCK actors ("Obstructive shock: blocked pipes": assets/shock/journey-obstructive-data.js)
 * (block-scoped; type names prefixed ob*)
 *   obCircuit    schematic circulation: right heart → pulmonary loop (lungs) → left heart → systemic loop (body) → back,
 *                with glowing flow particles and the three obstructive "blocks". params: flow (particle speed 0..1),
 *                amp (heart beat), b1 (pericardial fluid around the heart), b2 (air pocket + kinked vena cava),
 *                b3 (clot in the pulmonary artery)            anchors: center, heart, lungs, body, b1, b2, b3
 *   obTamponade  heart (RA, RV, LV, LA + great vessels) inside a pericardial sac that fills with blood; the thin-walled
 *                RA/RV collapse in diastole; subxiphoid pericardiocentesis needle + syringe.
 *                params: fluid (0..1 effusion), collapse (0..1 diastolic RA/RV collapse), press (0..1 squeeze arrows),
 *                amp, needle (0..1 insertion), suck (0..1 drainage flow), syringe (0..1 fill)
 *                anchors: center, sac, fluid, rv, ra, lv, needle, syringe
 *   obArtLine    screen-anchored arterial-line strip (top-left, under the title) drawn from vitals.sbp/dbp/hr with a
 *                respiratory trace; params: paradox (0..1 → inspiratory SBP drop 0..18 mmHg), mark (0..1 bracket +
 *                text), alpha. No anchors (it follows the camera).
 *   obChest      coronal chest cut-away: ribs, lungs, heart, trachea, SVC/IVC. Right-sided tension pneumothorax:
 *                params: leak (0..1 air bubbles through a one-way flap on each breath), air (0..1 pleural air),
 *                collapse (0..1 right lung), shift (0..1 mediastinal shift to the left), kink (0..1 caval kinking),
 *                needle (0..1 needle decompression), vent (0..1 air rushing out), tube (0..1 chest tube), breath
 *                anchors: center, rlung, llung, air, tear, trachea, heart, svc, ivc, needle, tube
 *   obPePath     leg vein → IVC → RA → RV → pulmonary artery → both lungs; a DVT breaks loose and lodges as a saddle
 *                embolus; thrombolytic sparks lyse it. params: clot (0..1 travel, ≥ 0.98 = lodged), lyse (0..1),
 *                tpa (0..1 drug sparks), perf (0..1 lung perfusion glow), flow (0..1 blood), rv (0..1 RV dilation)
 *                anchors: center, clot, dvt, ra, rv, pa, saddle, lungL, lungR, leg, heart
 *   obShortAxis  short-axis slice of the ventricles (echo view): RV dilates, septum flattens / bows into the LV
 *                (D sign), LV underfills. params: rv (0..1 RV pressure overload), amp, press (0..1 arrows)
 *                anchors: center, rv, lv, septum
 * ===================================================================================================================*/
{
  const { BaseActor, registerActor, helpers: H } = Journey;
  const { GlowPoints, CurveTable, rng, clamp, lerp, smooth, deformSphere, blobShape, fibreTexture, blobTexture, V3 } = H;
  const TAU = Math.PI * 2;
  const sysOf = (ph) => smooth(ph / 0.1) * (1 - smooth((ph - 0.2) / 0.25));
  const FONT = 'system-ui, -apple-system, Segoe UI, Roboto, sans-serif';
  // breathing: period 4.5 s, inspiration = first 42 %
  const RESP = 4.5, INSP = 0.42;
  const respPh = (t) => (((t / RESP) % 1) + 1) % 1;
  const lungVol = (t) => { const r = respPh(t); return r < INSP ? smooth(r / INSP) : 1 - smooth((r - INSP) / (1 - INSP)); };
  // translucent shell with a fresnel rim; uBase = how "filled" the centre looks
  const OG_VS = `varying vec3 vN; varying vec3 vV; varying float vFogDepth;
void main(){ vec4 mv = modelViewMatrix * vec4(position, 1.0); vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); vFogDepth = -mv.z; gl_Position = projectionMatrix * mv; }`;
  const OG_FS = `uniform vec3 uCore, uRim; uniform float uOpacity, uPow, uBase, fogDensity;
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
    const m = new THREE.ShaderMaterial({
      uniforms: THREE.UniformsUtils.merge([THREE.UniformsLib.fog, { uCore: { value: new THREE.Color(core) }, uRim: { value: new THREE.Color(rim) }, uOpacity: { value: opacity }, uPow: { value: pow }, uBase: { value: base } }]),
      vertexShader: OG_VS, fragmentShader: OG_FS, transparent: true, depthWrite: false, side: THREE.DoubleSide, fog: true
    });
    return m;
  }
  const crv = (pts, closed = false) => new THREE.CatmullRomCurve3(pts.map((p) => (p.isVector3 ? p : V3(p))), closed, 'centripetal');
  const ellipsoid = (sx, sy, sz, seed = 1, amp = 0.04, seg = 48) => deformSphere(new THREE.SphereGeometry(1, seg, Math.round(seg * 0.75)), blobShape(seed, sx, sy, sz, amp));
  // tube with a radius profile rfn(u) (1 = nominal radius)
  function tubeR(cv, seg, radius, radial, rfn) {
    const g = new THREE.TubeGeometry(cv, seg, radius, radial, false);
    if (rfn) {
      const pa = g.attributes.position, P = new THREE.Vector3(), v = new THREE.Vector3();
      for (let i = 0; i <= seg; i++) {
        cv.getPointAt(i / seg, P); const f = rfn(i / seg);
        for (let j = 0; j <= radial; j++) { const k = i * (radial + 1) + j; v.fromBufferAttribute(pa, k).sub(P).multiplyScalar(f).add(P); pa.setXYZ(k, v.x, v.y, v.z); }
      }
      pa.needsUpdate = true;
    }
    return g;
  }
  function tagSprite(w, h) {
    const c = document.createElement('canvas'); c.width = w; c.height = h;
    const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false, depthTest: false, toneMapped: false }));
    sp.renderOrder = 10; return { c, tex, sp, g: c.getContext('2d'), last: '' };
  }
  function pill(b, text, col) {
    const key = text + '|' + col; if (key === b.last) return; b.last = key;
    const g = b.g, W = b.c.width, Hh = b.c.height; g.clearRect(0, 0, W, Hh);
    g.fillStyle = 'rgba(6,6,14,0.82)'; g.strokeStyle = col; g.lineWidth = 6;
    g.beginPath(); if (g.roundRect) g.roundRect(6, 6, W - 12, Hh - 12, (Hh - 12) / 2); else g.rect(6, 6, W - 12, Hh - 12); g.fill(); g.stroke();
    g.fillStyle = col; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `800 ${Math.round(Hh * 0.44)}px ${FONT}`; g.fillText(text, W / 2, Hh / 2 + 2);
    b.tex.needsUpdate = true;
  }
  const muscleMat = (color, emissive, rep = [3, 2], seed = 61) => {
    const fib = fibreTexture(seed); fib.repeat.set(rep[0], rep[1]);
    return new THREE.MeshPhysicalMaterial({ color, roughness: 0.38, clearcoat: 0.9, clearcoatRoughness: 0.2, sheen: 0.6, sheenColor: new THREE.Color('#ff7a8a'), sheenRoughness: 0.4, emissive, emissiveIntensity: 1, bumpMap: fib, bumpScale: 1.8, envMapIntensity: 0.9 });
  };
  const steelMat = () => new THREE.MeshPhysicalMaterial({ color: '#d6dde6', metalness: 0.85, roughness: 0.22, clearcoat: 1, emissive: '#20262e' });
  const _c1 = new THREE.Color();
  const at = (parent, mesh, x, y, z) => { mesh.position.set(x, y, z); parent.add(mesh); return mesh; };

  /* ============================================================ obCircuit */
  class ObCircuit extends BaseActor {
    constructor(cfg, ctx) {
      super(cfg, ctx, { flow: 1, amp: 0.6, b1: 0, b2: 0, b3: 0 });
      const r = rng(cfg.seed || 41);
      // heart: right side (venous, violet) + left side (arterial, red)
      this.hg = new THREE.Group(); this.group.add(this.hg);
      this.rMat = muscleMat('#5a2a86', '#2a0f5a', [2, 2], 62); this.lMat = muscleMat('#a0182a', '#3a0510', [2, 2], 63);
      this.rH = new THREE.Mesh(ellipsoid(1.25, 1.65, 1.15, 2.1), this.rMat); this.rH.position.set(-1.05, 0, 0); this.hg.add(this.rH);
      this.lH = new THREE.Mesh(ellipsoid(1.3, 1.7, 1.2, 3.4), this.lMat); this.lH.position.set(1.05, -0.05, -0.1); this.hg.add(this.lH);
      // loops (each drawn as two coloured halves; particles use the whole loop)
      const PUL = [[-0.8, 1.3, 0], [-1.5, 3.0, 0.3], [-2.7, 5.2, 0.2], [-1.6, 6.9, 0], [0, 7.3, 0], [1.6, 6.9, 0], [2.7, 5.2, 0.2], [1.5, 3.0, 0.3], [0.8, 1.3, 0]];
      const SYS = [[0.8, -1.3, 0], [1.6, -3.1, 0.3], [2.8, -5.4, 0.2], [1.6, -7.2, 0], [0, -7.6, 0], [-1.6, -7.2, 0], [-2.8, -5.4, 0.2], [-1.6, -3.1, 0.3], [-0.8, -1.3, 0]];
      const blueG = ghost('#0c1450', '#7a8cff', 0.9, 1.8, 0.16), redG = ghost('#50060e', '#ff6a74', 0.9, 1.8, 0.16);
      const half = (pts, mat) => this.group.add(new THREE.Mesh(new THREE.TubeGeometry(crv(pts), 90, 0.34, 16, false), mat));
      half(PUL.slice(0, 5), blueG); half(PUL.slice(4), redG); half(SYS.slice(0, 5), redG); half(SYS.slice(4), blueG);
      this.loops = [{ T: new CurveTable(crv(PUL), 300), venousFirst: true }, { T: new CurveTable(crv(SYS), 300), venousFirst: false }];
      // lungs + body
      const lungG = ghost('#4a1022', '#ff9ab0', 0.85, 2.0, 0.12);
      [-1.95, 1.95].forEach((x, k) => { const m = new THREE.Mesh(ellipsoid(1.7, 1.35, 1.0, 5 + k), lungG); m.position.set(x, 6.5, -0.7); this.group.add(m); });
      const bodyG = ghost('#3a1a06', '#ffb070', 0.8, 2.0, 0.1);
      const body = new THREE.Mesh(ellipsoid(3.1, 1.15, 1.2, 7), bodyG); body.position.set(0, -7.75, -0.8); this.group.add(body);
      // particles
      const N = this.N = 240;
      this.pts = new GlowPoints(N * 2, ctx, { size: 0.3 }); this.group.add(this.pts.points);
      this.u = new Float32Array(N * 2); this.off = [];
      for (let i = 0; i < N * 2; i++) { this.u[i] = r(); this.off.push(new THREE.Vector3((r() - 0.5) * 0.36, (r() - 0.5) * 0.36, (r() - 0.5) * 0.36)); this.pts.size[i] = 0.22 + 0.16 * r(); }
      // blocks
      this.b1M = new THREE.Mesh(ellipsoid(2.75, 2.35, 1.9, 9, 0.05), ghost('#4a0618', '#c77dff', 0.9, 1.4, 0.3)); this.hg.add(this.b1M);
      this.airM = new THREE.Mesh(ellipsoid(1.15, 1.0, 0.9, 11, 0.08), ghost('#062430', '#8ff4ff', 0.9, 1.5, 0.22)); this.group.add(this.airM);
      const kinkP = this.loops[1].T.sample(0.86, new THREE.Vector3()), kinkT = this.loops[1].T.T[Math.round(0.86 * 300)].clone();
      this.airM.position.copy(kinkP).add(new THREE.Vector3(-1.45, -0.1, 0.3));
      this.ring = new THREE.Mesh(new THREE.TorusGeometry(0.5, 0.11, 10, 40), new THREE.MeshBasicMaterial({ color: '#8ff4ff', transparent: true, toneMapped: false }));
      this.ring.position.copy(kinkP); this.ring.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), kinkT.normalize()); this.group.add(this.ring);
      const clotP = this.loops[0].T.sample(0.13, new THREE.Vector3());
      this.clot = new THREE.Mesh(ellipsoid(0.55, 0.42, 0.45, 13, 0.18, 24), new THREE.MeshPhysicalMaterial({ color: '#3a0608', roughness: 0.75, emissive: '#2a0204', bumpMap: blobTexture(17, 40, 0.03, 0.08), bumpScale: 3 }));
      this.clot.position.copy(clotP); this.group.add(this.clot);
      this.halo = new GlowPoints(3, ctx, { color: '#ff4058', size: 3 }); this.group.add(this.halo.points);
      this.haloP = [new THREE.Vector3(-1.9, 1.3, 1.4), this.airM.position.clone().add(new THREE.Vector3(0.4, 0, 0.5)), clotP.clone()];
      this._v = new THREE.Vector3(); this.kinkP = kinkP; this.clotP = clotP;
      this.anchors.center = new THREE.Vector3(0, 0, 0);
      this.anchors.heart = new THREE.Vector3(0, -0.4, 1.4);
      this.anchors.lungs = new THREE.Vector3(0, 7.9, 0);
      this.anchors.body = new THREE.Vector3(0, -8.9, 0);
      this.anchors.b1 = new THREE.Vector3(-2.1, 1.7, 1.4);
      this.anchors.b2 = this.airM.position.clone().add(new THREE.Vector3(-0.3, 0.9, 0.6));
      this.anchors.b3 = clotP.clone().add(new THREE.Vector3(-0.2, 0.55, 0.5));
    }
    update(dt, ctx) {
      const p = this.p, ph = ctx.beat.phase, t = ctx.time, sys = sysOf(ph);
      const squeeze = 1 - 0.16 * smooth(p.b1), k = 0.09 * p.amp * sys * (1 - 0.5 * p.b1);
      this.rH.scale.setScalar(squeeze * (1 - k)); this.lH.scale.setScalar(squeeze * (1 - k * 0.8));
      this.rMat.emissiveIntensity = 0.7 + 1.2 * sys * p.amp; this.lMat.emissiveIntensity = 0.7 + 1.4 * sys * p.amp;
      // blocks
      const b1 = smooth(p.b1), b2 = smooth(p.b2), b3 = smooth(p.b3);
      this.b1M.visible = b1 > 0.01; this.b1M.material.uniforms.uOpacity.value = 0.85 * b1; this.b1M.scale.setScalar(0.92 + 0.08 * b1 + 0.015 * Math.sin(t * 3));
      this.airM.visible = b2 > 0.01; this.airM.scale.setScalar(Math.max(0.01, b2) * (1 + 0.05 * Math.sin(t * 2.4)));
      this.ring.visible = b2 > 0.01; this.ring.material.opacity = b2; this.ring.scale.setScalar(lerp(1.05, 0.62, b2));
      this.clot.visible = b3 > 0.01; this.clot.scale.setScalar(Math.max(0.01, b3)); this.clot.rotation.y = t * 0.3;
      const bs = [b1, b2, b3];
      for (let i = 0; i < 3; i++) { this.halo.setPos(i, this.haloP[i]); this.halo.alpha[i] = 0.35 * bs[i] * (0.7 + 0.3 * Math.sin(t * 4 + i)); this.halo.size[i] = 3.2; }
      this.halo.commit(3);
      // flow
      const P = this._v, sp = 0.075 * p.flow;
      for (let L = 0; L < 2; L++) {
        const loop = this.loops[L];
        for (let j = 0; j < this.N; j++) {
          const i = L * this.N + j;
          let u = this.u[i] + dt * sp * (0.85 + 0.3 * ((j * 7) % 10) / 10); if (u > 1) u -= 1; this.u[i] = u;
          loop.T.sample(u, P); P.add(this.off[i]); this.pts.setPos(i, P);
          const ven = loop.venousFirst ? u < 0.5 : u >= 0.5;
          _c1.set(ven ? '#7f8cff' : '#ff4a5a'); this.pts.setColor(i, _c1);
          let a = 0.85;
          if (L === 0 && u > 0.15 && u < 0.6) a *= 1 - 0.85 * b3;          // clot in the PA: little blood reaches the lungs
          if (L === 1 && u > 0.88) a *= 1 - 0.85 * b2;                     // kinked cava: little venous return
          a *= 1 - 0.35 * b1;
          this.pts.alpha[i] = a;
        }
      }
      this.pts.commit(this.N * 2);
    }
  }
  registerActor('obCircuit', (c, x) => new ObCircuit(c, x));

  /* ============================================================ obTamponade */
  class ObTamponade extends BaseActor {
    constructor(cfg, ctx) {
      super(cfg, ctx, { fluid: 0, collapse: 0, press: 0, amp: 0.8, needle: 0, suck: 0, syringe: 0 });
      const r = rng(cfg.seed || 23);
      const egg = (sx, sy, sz, taper) => (d, out) => { const k = 1 - taper * smooth((-d.y + 0.2) / 1.2); const n = 1 + 0.025 * Math.sin(d.x * 6 + d.y * 4) * Math.sin(d.z * 5 - d.y * 3); return out.set(d.x * sx * k * n, d.y * sy, d.z * sz * k * n); };
      this.lvMat = muscleMat('#8e1424', '#320510', [3, 2], 64);
      this.rvMat = muscleMat('#8a2848', '#2e0a20', [3, 2], 65);
      this.raMat = muscleMat('#6e2048', '#260a1c', [2, 2], 66);
      this.laMat = muscleMat('#7a1226', '#26040c', [2, 2], 67);
      const mk = (geo, mat, pos, rotZ = 0) => { const g = new THREE.Group(); g.position.fromArray(pos); g.rotation.z = rotZ; const m = new THREE.Mesh(geo, mat); g.add(m); this.group.add(g); return g; };
      this.lv = mk(deformSphere(new THREE.SphereGeometry(1, 72, 54), egg(1.75, 2.5, 1.7, 0.45)), this.lvMat, [0.95, -0.5, -0.4], 0.42);
      this.rv = mk(deformSphere(new THREE.SphereGeometry(1, 72, 54), egg(1.7, 2.1, 1.05, 0.5)), this.rvMat, [-0.55, -0.45, 1.05], 0.5);
      this.ra = mk(ellipsoid(1.0, 0.95, 0.9, 4.2, 0.05), this.raMat, [-2.05, 1.25, 0.25]);
      this.la = mk(ellipsoid(0.95, 0.75, 0.85, 5.1, 0.05), this.laMat, [1.1, 1.45, -1.2]);
      // great vessels
      const vMat = (c, e) => new THREE.MeshPhysicalMaterial({ color: c, emissive: e, roughness: 0.45, clearcoat: 0.35, clearcoatRoughness: 0.4, sheen: 0.3, sheenColor: new THREE.Color('#ffb0c0') });
      const tube = (pts, rad, mat) => this.group.add(new THREE.Mesh(new THREE.TubeGeometry(crv(pts), 60, rad, 20, false), mat));
      tube([[0.35, 0.9, -0.35], [0.25, 2.6, -0.25], [0.9, 3.7, -0.7], [2.1, 3.5, -1.3], [2.6, 1.5, -1.6], [2.65, -0.5, -1.7]], 0.45, vMat('#b0141f', '#3a0408'));
      tube([[-0.35, 1.0, 0.75], [-0.05, 2.5, 0.6], [0.8, 3.15, 0.35], [1.7, 3.0, 0.2]], 0.42, vMat('#5a3a9a', '#1a0c40'));
      tube([[-2.15, 1.9, 0.2], [-2.2, 3.4, 0.1], [-2.25, 5.0, 0.0]], 0.42, vMat('#3a3a9a', '#0c0c40'));
      tube([[-2.0, 0.6, 0.15], [-1.95, -1.6, -0.1], [-1.9, -4.2, -0.3]], 0.46, vMat('#3a3a9a', '#0c0c40'));
      // pericardial sac + effusion
      this.sacC = new THREE.Vector3(-0.1, 0.15, 0.1); this.sacR = new THREE.Vector3(3.65, 4.0, 3.05);
      const sacGeo = ellipsoid(this.sacR.x, this.sacR.y, this.sacR.z, 8.3, 0.03, 64);
      this.sac = new THREE.Mesh(sacGeo, ghost('#24100c', '#ffd9b0', 0.7, 2.4, 0.04)); this.sac.position.copy(this.sacC); this.group.add(this.sac);
      this.eff = new THREE.Mesh(sacGeo, ghost('#5a0010', '#ff2a40', 0, 1.2, 0.2)); this.eff.position.copy(this.sacC); this.eff.scale.setScalar(0.985); this.group.add(this.eff);
      const NF = this.NF = 220; this.fp = new GlowPoints(NF, ctx, { color: '#ff3a4e', size: 0.22 }); this.group.add(this.fp.points);
      this.fd = []; this.fr = new Float32Array(NF); this.fa = new Float32Array(NF);
      for (let i = 0; i < NF; i++) { this.fd.push(H.randDir(r)); this.fr[i] = lerp(0.8, 0.96, r()); this.fa[i] = (r() - 0.5) * 0.6; this.fp.size[i] = 0.14 + 0.18 * r(); }
      // squeeze arrows (pericardial pressure on the RA / RV)
      const arMat = new THREE.MeshBasicMaterial({ color: '#ffc542', transparent: true, toneMapped: false });
      this.arrows = [[[-3.85, 1.3, 0.4], [1, 0, 0]], [[-0.6, -0.4, 3.0], [0, 0, -1]], [[-2.4, -1.6, 2.2], [0.6, 0.2, -0.75]], [[-2.9, 2.6, 1.3], [0.7, -0.5, -0.5]]].map(([pos, dir]) => {
        const g = new THREE.Group(); const c = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.55, 18), arMat); c.position.y = 0.28; const s = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.55, 10), arMat); s.position.y = -0.2; g.add(c, s);
        g.position.fromArray(pos); g.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), V3(dir).normalize()); this.group.add(g); return g;
      });
      this.arMat = arMat;
      // needle (subxiphoid, aimed at the left shoulder) + syringe
      this.T = new THREE.Vector3(0.15, -3.05, 1.25); this.E = new THREE.Vector3(0.9, -8.4, 3.9);
      this.dir = this.T.clone().sub(this.E).normalize();
      const ng = this.ng = new THREE.Group(); this.group.add(ng);
      const L = 4.2, sm = steelMat();
      const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, L, 12), sm); shaft.position.y = -L / 2; ng.add(shaft);
      const tip = new THREE.Mesh(new THREE.ConeGeometry(0.055, 0.25, 12), sm); tip.position.y = 0.12; ng.add(tip);
      const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.12, 0.5, 16), new THREE.MeshPhysicalMaterial({ color: '#58c0ff', roughness: 0.3, clearcoat: 1, transparent: true, opacity: 0.9 })); hub.position.y = -L - 0.2; ng.add(hub);
      const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 2.4, 24, 1, true), ghost('#101820', '#dff4ff', 0.95, 1.4, 0.2)); barrel.position.y = -L - 1.65; ng.add(barrel);
      this.fill = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.36, 2.3, 20), new THREE.MeshPhysicalMaterial({ color: '#7a0614', emissive: '#4a0008', roughness: 0.3, clearcoat: 1 }));
      this.fillG = new THREE.Group(); this.fillG.position.y = -L - 0.5; this.fill.position.y = -1.15; this.fillG.add(this.fill); ng.add(this.fillG);
      const plunger = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 2.2, 8), new THREE.MeshPhysicalMaterial({ color: '#e8eef4', roughness: 0.4 })); plunger.position.y = -L - 3.1; ng.add(plunger); this.plunger = plunger;
      ng.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), this.dir); this.L = L;
      const ND = this.ND = 60; this.dp = new GlowPoints(ND, ctx, { color: '#ff3a4e', size: 0.2 }); this.group.add(this.dp.points); this.du = new Float32Array(ND); for (let i = 0; i < ND; i++) this.du[i] = r();
      this._v = new THREE.Vector3(); this._w = new THREE.Vector3();
      this.anchors.center = new THREE.Vector3(0, 0.2, 0);
      this.anchors.sac = new THREE.Vector3(-2.7, 2.9, 1.7);
      this.anchors.fluid = new THREE.Vector3(-2.5, -2.3, 1.9);
      this.anchors.rv = new THREE.Vector3(-0.75, -0.3, 2.15);
      this.anchors.ra = new THREE.Vector3(-2.55, 1.6, 0.95);
      this.anchors.lv = new THREE.Vector3(2.15, -0.7, 0.6);
      this.anchors.needle = () => this._v.copy(this.T).addScaledVector(this.dir, -1.6).add(this._w.set(0.35, 0, 0.3));
      this.anchors.syringe = () => this._v.copy(this.T).addScaledVector(this.dir, -this.L - 1.6).add(this._w.set(0.6, 0, 0.3));
    }
    update(dt, ctx) {
      const p = this.p, ph = ctx.beat.phase, t = ctx.time, sys = sysOf(ph), dia = 1 - sys;
      const c = clamp(p.collapse), fl = clamp(p.fluid);
      // ventricles: systolic squeeze; RV (diastole) + RA (late diastole/early systole) collapse when the sac is tight
      const rvIn = smooth((ph - 0.3) / 0.12) * (1 - smooth((ph - 0.8) / 0.12));
      const raIn = Math.pow(0.5 + 0.5 * Math.cos(TAU * (ph - 0.97)), 2);
      const kL = 0.1 * p.amp * sys * (1 - 0.4 * c);
      this.lv.scale.set((1 - kL) * (1 - 0.07 * c), (1 - kL * 0.5), (1 - kL) * (1 - 0.07 * c));
      const kR = 0.1 * p.amp * sys, rvF = 1 + 0.05 * dia * (1 - c) - 0.36 * c * rvIn - 0.07 * c;
      this.rv.scale.set((1 - kR) * rvF, 1 - kR * 0.4 - 0.05 * c, (1 - kR) * (1 + 0.05 * dia * (1 - c) - 0.5 * c * rvIn - 0.08 * c));
      const raF = 1 - 0.34 * c * raIn - 0.06 * c;
      this.ra.scale.set(raF, 1 - 0.12 * c * raIn, raF);
      this.lvMat.emissiveIntensity = 0.7 + 1.3 * sys * p.amp;
      this.rvMat.emissiveIntensity = (0.7 + 1.1 * sys * p.amp) * (1 - 0.35 * c * rvIn);
      this.raMat.emissiveIntensity = 0.8 * (1 - 0.4 * c * raIn);
      // sac + effusion
      this.sac.scale.setScalar(1 + 0.04 * fl);
      this.eff.visible = fl > 0.01; this.eff.material.uniforms.uOpacity.value = 0.72 * fl; this.eff.scale.setScalar((0.985 + 0.04 * fl) * (1 + 0.004 * Math.sin(t * 2)));
      const P = this._v;
      const nF = Math.floor(this.NF * fl);
      for (let i = 0; i < nF; i++) {
        const d = this.fd[i], a = t * 0.12 * (1 + this.fa[i]) + i, ca = Math.cos(a * 0.2), sa = Math.sin(a * 0.2);
        const x = d.x * ca - d.z * sa, z = d.x * sa + d.z * ca, rr = this.fr[i] * (1 + 0.04 * fl);
        P.set(x * this.sacR.x * rr, d.y * this.sacR.y * rr, z * this.sacR.z * rr).add(this.sacC);
        this.fp.setPos(i, P); this.fp.alpha[i] = 0.7 * fl;
      }
      this.fp.commit(nF);
      // squeeze arrows
      const pr = clamp(p.press);
      this.arMat.opacity = pr * (0.65 + 0.35 * Math.sin(t * 5));
      this.arrows.forEach((g, i) => { g.visible = pr > 0.01; g.scale.setScalar(0.8 + 0.25 * Math.sin(t * 5 + i)); });
      // needle
      const nd = clamp(p.needle);
      this.ng.visible = nd > 0.01;
      this.ng.position.copy(this.T).addScaledVector(this.dir, -4.5 * (1 - smooth(nd)));
      this.fillG.scale.y = Math.max(0.001, clamp(p.syringe)); this.fill.visible = p.syringe > 0.01;
      this.plunger.position.y = -this.L - 3.1 - 1.6 * clamp(p.syringe);
      let m = 0;
      const sk = clamp(p.suck);
      for (let i = 0; i < this.ND; i++) {
        this.du[i] = (this.du[i] + dt * 0.5) % 1; if (i / this.ND > sk) continue;
        const u = this.du[i];
        if (u < 0.3) { const d = this.fd[i]; P.set(d.x * 1.4, -0.3 + d.y * 0.4, d.z * 1.2).multiplyScalar(1 - u / 0.3).add(this.T); }
        else P.copy(this.T).addScaledVector(this.dir, -((u - 0.3) / 0.7) * (this.L + 0.6));
        this.dp.setPos(m, P); this.dp.alpha[m] = 0.9; this.dp.size[m] = 0.2; m++;
      }
      this.dp.commit(m);
    }
  }
  registerActor('obTamponade', (c, x) => new ObTamponade(c, x));

  /* ============================================================ obArtLine */
  class ObArtLine extends BaseActor {
    constructor(cfg, ctx) {
      super(cfg, ctx, { paradox: 0, mark: 0, alpha: 1 });
      const W = 1024, Hh = 400;
      this.c = document.createElement('canvas'); this.c.width = W; this.c.height = Hh; this.g = this.c.getContext('2d');
      this.tex = new THREE.CanvasTexture(this.c); this.tex.colorSpace = THREE.SRGBColorSpace;
      this.mat = new THREE.MeshBasicMaterial({ map: this.tex, transparent: true, depthTest: false, depthWrite: false, toneMapped: false, fog: false });
      this.mesh = new THREE.Mesh(new THREE.PlaneGeometry(1, Hh / W), this.mat); this.mesh.renderOrder = 30; this.mesh.frustumCulled = false;
      this.group.add(this.mesh); this.W = W; this.Hh = Hh; this.lastKey = '';
      this.anchors.center = new THREE.Vector3(0, 0, 0);
    }
    draw(ctx) {
      const g = this.g, W = this.W, Hh = this.Hh, p = this.p, v = ctx.vitals, t = ctx.time;
      const sbp = v.sbp || 110, dbp = v.dbp || 70, hr = v.hr || 80, par = clamp(p.paradox), drop = 14 * par;
      g.clearRect(0, 0, W, Hh);
      g.fillStyle = 'rgba(3,9,12,0.86)'; g.strokeStyle = 'rgba(255,90,106,0.55)'; g.lineWidth = 4;
      g.beginPath(); if (g.roundRect) g.roundRect(4, 4, W - 8, Hh - 8, 26); else g.rect(4, 4, W - 8, Hh - 8); g.fill(); g.stroke();
      g.font = `800 34px ${FONT}`; g.textBaseline = 'middle'; g.textAlign = 'left'; g.fillStyle = '#ff8f9b'; g.fillText('ART LINE', 30, 42);
      g.textAlign = 'right'; g.fillStyle = '#ff5a6a'; g.fillText(`${Math.round(sbp)}/${Math.round(dbp)}`, W - 30, 42);
      const x0 = 30, x1 = W - 30, y0 = 78, y1 = 300, win = 6.5;
      const pmin = dbp - 14, pmax = sbp + 10, Y = (mm) => y1 - (mm - pmin) / (pmax - pmin) * (y1 - y0);
      // inspiration bands
      for (let x = x0; x < x1; x += 4) {
        const tt = t - win * (1 - (x - x0) / (x1 - x0));
        if (respPh(tt) < INSP) { g.fillStyle = 'rgba(110,200,255,0.13)'; g.fillRect(x, y0 - 6, 4, Hh - y0 - 14); }
      }
      // "INSP" tags at the start of each inspiration
      g.font = `700 24px ${FONT}`; g.textAlign = 'left'; g.fillStyle = '#8fd4ff';
      let prevIn = false;
      for (let x = x0; x < x1; x += 4) { const tt = t - win * (1 - (x - x0) / (x1 - x0)); const inn = respPh(tt) < INSP; if (inn && !prevIn && x < x1 - 70) g.fillText('INSP', x + 4, y0 + 4); prevIn = inn; }
      // reference lines
      g.setLineDash([10, 10]); g.lineWidth = 2; g.strokeStyle = 'rgba(255,255,255,0.35)';
      g.beginPath(); g.moveTo(x0, Y(sbp)); g.lineTo(x1, Y(sbp)); g.stroke();
      if (p.mark > 0.02 && drop > 2) { g.strokeStyle = `rgba(255,197,66,${0.8 * p.mark})`; g.beginPath(); g.moveTo(x0, Y(sbp - drop)); g.lineTo(x1, Y(sbp - drop)); g.stroke(); }
      g.setLineDash([]);
      // waveform (stateless: recomputed for the whole window every frame)
      const ph0 = ctx.beat.phase, f = hr / 60;
      const shape = (q) => q < 0.09 ? smooth(q / 0.09) : Math.max(0, 0.82 * Math.exp(-(q - 0.09) / 0.17) + 0.18 * (1 - q)) + 0.1 * Math.exp(-Math.pow((q - 0.36) / 0.035, 2));
      g.strokeStyle = '#ff4a5c'; g.lineWidth = 5; g.lineJoin = 'round'; g.shadowColor = '#ff2040'; g.shadowBlur = 10;
      g.beginPath();
      for (let x = x0; x <= x1; x += 3) {
        const back = win * (1 - (x - x0) / (x1 - x0)), tt = t - back;
        const q = (((ph0 - back * f) % 1) + 1) % 1;
        const rp = respPh(tt), dr = rp < 0.5 ? drop * Math.sin(Math.PI * rp / 0.5) : 0;
        const mm = dbp - 2 * (dr / 14) + (sbp - dr - dbp) * shape(q);
        if (x === x0) g.moveTo(x, Y(mm)); else g.lineTo(x, Y(mm));
      }
      g.stroke(); g.shadowBlur = 0;
      // respiration trace
      const ry0 = 318, ry1 = 362;
      g.strokeStyle = '#6cc8ff'; g.lineWidth = 3; g.beginPath();
      for (let x = x0; x <= x1; x += 4) { const tt = t - win * (1 - (x - x0) / (x1 - x0)); const yy = ry1 - lungVol(tt) * (ry1 - ry0); if (x === x0) g.moveTo(x, yy); else g.lineTo(x, yy); }
      g.stroke();
      g.font = `700 22px ${FONT}`; g.fillStyle = '#6cc8ff'; g.textAlign = 'right'; g.fillText('RESP', x1, ry0 - 4);
      // bracket + text
      if (p.mark > 0.02 && drop > 2) {
        g.globalAlpha = clamp(p.mark);
        const bx = x1 - 54; g.strokeStyle = '#ffc542'; g.lineWidth = 5;
        g.beginPath(); g.moveTo(bx - 14, Y(sbp)); g.lineTo(bx, Y(sbp)); g.lineTo(bx, Y(sbp - drop)); g.lineTo(bx - 14, Y(sbp - drop)); g.stroke();
        g.font = `800 34px ${FONT}`; g.fillStyle = '#ffc542'; g.textAlign = 'right';
        g.fillText(`↓ ${Math.round(drop)} mmHg`, bx - 22, (Y(sbp) + Y(sbp - drop)) / 2 + 2);
        g.textAlign = 'left'; g.font = `800 30px ${FONT}`; g.fillText('Pulsus paradoxus: SBP ↓ > 10 on inspiration', x0, Hh - 26);
        g.globalAlpha = 1;
      } else { g.textAlign = 'left'; g.font = `700 26px ${FONT}`; g.fillStyle = '#8fa3ad'; g.fillText('Arterial pressure + breathing', x0, Hh - 26); }
      this.tex.needsUpdate = true;
    }
    update(dt, ctx) {
      const cam = ctx.camera; if (!cam) return;
      this.group.position.set(0, 0, 0); this.group.quaternion.identity(); this.group.updateMatrixWorld();
      const d = 6, h = 2 * d * Math.tan(THREE.MathUtils.degToRad(cam.fov) / 2), w = h * cam.aspect, port = cam.aspect < 1;
      // landscape: top-left under the title; portrait: full width under the monitor
      const pw = w * (port ? 0.94 : 0.37), phh = pw * this.Hh / this.W;
      const x = -w / 2 + w * (port ? 0.03 : 0.018) + pw / 2, y = h / 2 - h * (port ? 0.335 : 0.125) - phh / 2;
      this.mesh.scale.set(pw, pw, 1);
      this.mesh.position.set(x, y, -d).applyQuaternion(cam.quaternion).add(cam.position);
      this.mesh.quaternion.copy(cam.quaternion);
      this.mat.opacity = clamp(this.p.alpha);
      this.draw(ctx);
    }
  }
  registerActor('obArtLine', (c, x) => new ObArtLine(c, x));

  /* ============================================================ obChest */
  class ObChest extends BaseActor {
    constructor(cfg, ctx) {
      super(cfg, ctx, { leak: 0, air: 0, collapse: 0, shift: 0, kink: 0, needle: 0, vent: 0, tube: 0, breath: 1 });
      const r = rng(cfg.seed || 57);
      // ribcage, sternum, spine
      const bone = new THREE.MeshPhysicalMaterial({ color: '#efe2cc', roughness: 0.6, emissive: '#2a2418', transparent: true, opacity: 0.22, depthWrite: false });
      const A = [4.6, 5.7, 6.4, 6.9, 7.1, 7.0, 6.6, 6.0];
      for (let k = 0; k < 8; k++) {
        const y = 6.0 - k * 1.5, a = A[k], b = 4.0 + 0.1 * k;
        for (const side of [-1, 1]) {
          const pts = []; for (let i = 0; i <= 14; i++) { const ph = lerp(0.1, Math.PI - 0.42, i / 14); pts.push(new THREE.Vector3(side * a * Math.sin(ph), y - 1.1 * (1 - Math.cos(ph)) / 2, -b * Math.cos(ph) * 0.92)); }
          this.group.add(new THREE.Mesh(new THREE.TubeGeometry(crv(pts), 40, 0.17, 8, false), bone));
        }
      }
      for (let k = 0; k < 13; k++) { const v = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.62, 16), bone); v.position.set(0, 7.2 - k * 1.15, -4.2); this.group.add(v); }
      // skin + diaphragm
      at(this.group, new THREE.Mesh(ellipsoid(7.9, 9.0, 4.8, 2.7, 0.02), ghost('#0a0a14', '#9fb8ff', 0.4, 2.6, 0.02)), 0, 0.3, 0);
      const dia = new THREE.Mesh(new THREE.SphereGeometry(1, 48, 16, 0, TAU, 0, Math.PI / 2), ghost('#3a0a12', '#ff8070', 0.7, 1.8, 0.1)); dia.scale.set(6.8, 2.0, 4.0); dia.position.set(0, -7.6, 0); this.group.add(dia);
      // lungs
      const lungShape = (side, sx, sy, sz) => (d, out) => {
        const med = d.x * side < 0 ? 0.62 : 1, top = 0.62 + 0.38 * smooth((1 - d.y) / 1.1);
        const n = 1 + 0.03 * Math.sin(d.x * 7 + d.y * 5) * Math.sin(d.z * 6 - d.y * 4);
        return out.set(d.x * sx * med * top * n, d.y * sy * (d.y < -0.6 ? 0.92 : 1), d.z * sz * top * n);
      };
      const lungMat = () => new THREE.MeshPhysicalMaterial({ color: '#e08a98', roughness: 0.62, emissive: '#4a1420', emissiveIntensity: 1, transparent: true, opacity: 0.8, depthWrite: true, bumpMap: blobTexture(29, 160, 0.01, 0.04), bumpScale: 2.4, sheen: 0.5, sheenColor: new THREE.Color('#ffc0cc') });
      this.rLungMat = lungMat(); this.lLungMat = lungMat();
      this.rLung = new THREE.Mesh(deformSphere(new THREE.SphereGeometry(1, 64, 48), lungShape(-1, 2.7, 4.7, 2.9)), this.rLungMat); this.group.add(this.rLung);
      this.lLung = new THREE.Mesh(deformSphere(new THREE.SphereGeometry(1, 64, 48), lungShape(1, 2.5, 4.7, 2.9)), this.lLungMat); this.group.add(this.lLung);
      this.rL0 = new THREE.Vector3(-3.55, 0.5, 0); this.lL0 = new THREE.Vector3(3.65, 0.5, 0);
      // pleural air (right hemithorax)
      this.airMat = ghost('#05202c', '#8ff4ff', 0, 1.3, 0.3);
      this.airM = new THREE.Mesh(deformSphere(new THREE.SphereGeometry(1, 64, 48), lungShape(-1, 3.25, 5.4, 3.4)), this.airMat); this.group.add(this.airM);
      const NB = this.NB = 150; this.bub = new GlowPoints(NB, ctx, { color: '#9ff6ff', size: 0.25 }); this.group.add(this.bub.points);
      this.bd = []; this.bph = new Float32Array(NB); for (let i = 0; i < NB; i++) { this.bd.push(H.randDir(r)); this.bph[i] = r(); this.bub.size[i] = 0.12 + 0.3 * r(); }
      const NL = this.NL = 40; this.lk = new GlowPoints(NL, ctx, { color: '#d8fdff', size: 0.24 }); this.group.add(this.lk.points); this.lkU = new Float32Array(NL); this.lkD = [];
      for (let i = 0; i < NL; i++) { this.lkU[i] = r(); this.lkD.push(new THREE.Vector3(-0.7 - r() * 0.8, (r() - 0.3) * 1.6, (r() - 0.2) * 1.2)); }
      this.flap = new THREE.Mesh(new THREE.CircleGeometry(0.34, 24), new THREE.MeshBasicMaterial({ color: '#8ff4ff', transparent: true, toneMapped: false, side: THREE.DoubleSide })); this.group.add(this.flap);
      // alveolar glints
      const NA = this.NAl = 160; this.alv = new GlowPoints(NA, ctx, { color: '#ffd0da', size: 0.16 }); this.group.add(this.alv.points); this.ad = []; for (let i = 0; i < NA; i++) this.ad.push(H.randDir(r).multiplyScalar(0.25 + 0.65 * Math.cbrt(r())));
      // heart
      this.heartMat = muscleMat('#9a1626', '#36060e', [3, 2], 68);
      this.heart = new THREE.Mesh(ellipsoid(2.0, 2.25, 1.75, 6.6, 0.05), this.heartMat); this.group.add(this.heart);
      this.h0 = new THREE.Vector3(0.75, -2.15, 0.9);
      // trachea + cavae (rebuilt when the mediastinum moves)
      this.trMat = new THREE.MeshPhysicalMaterial({ color: '#d6d0e4', emissive: '#24223a', roughness: 0.55, clearcoat: 0.2, transparent: true, opacity: 0.85, bumpMap: H.stripeTexture(), bumpScale: 1.5 });
      this.trMat.bumpMap.repeat.set(1, 6);
      this.cavaMat = new THREE.MeshPhysicalMaterial({ color: '#3a46b0', emissive: '#101860', roughness: 0.45, clearcoat: 0.3, clearcoatRoughness: 0.4, sheen: 0.4, sheenColor: new THREE.Color('#8090ff') });
      this.tr = new THREE.Mesh(new THREE.BufferGeometry(), this.trMat); this.group.add(this.tr);
      this.svc = new THREE.Mesh(new THREE.BufferGeometry(), this.cavaMat); this.ivc = new THREE.Mesh(new THREE.BufferGeometry(), this.cavaMat); this.group.add(this.svc, this.ivc);
      this.key = '';
      const NV = this.NV = 120; this.vp = new GlowPoints(NV, ctx, { color: '#7f8cff', size: 0.24 }); this.group.add(this.vp.points); this.vu = new Float32Array(NV); for (let i = 0; i < NV; i++) this.vu[i] = r();
      // needle decompression (2nd ICS, midclavicular line, patient's right)
      const sm = steelMat();
      this.nG = new THREE.Group(); this.group.add(this.nG); this.nEntry = new THREE.Vector3(-4.6, 3.7, 4.0); this.nDir = new THREE.Vector3(0.55, -0.12, -1).normalize();
      const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 4.0, 12), sm); shaft.position.y = 2.0; this.nG.add(shaft);
      const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.22, 0.9, 16), new THREE.MeshPhysicalMaterial({ color: '#ffb347', emissive: '#6a3a00', roughness: 0.35, clearcoat: 1 })); hub.position.y = -0.45; this.nG.add(hub);
      this.nG.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), this.nDir);
      const NJ = this.NJ = 110; this.jet = new GlowPoints(NJ, ctx, { color: '#8ff4ff', size: 0.3 }); this.group.add(this.jet.points); this.ju = new Float32Array(NJ); this.jo = []; for (let i = 0; i < NJ; i++) { this.ju[i] = r(); this.jo.push(new THREE.Vector3((r() - 0.5), (r() - 0.5), 0)); }
      // chest tube (4th–5th ICS, mid-axillary line, aimed up toward the apex)
      const tc = crv([[-11.5, -3.0, 1.2], [-8.6, -2.0, 0.8], [-7.2, -1.5, 0.5], [-5.6, -0.6, 0.4], [-4.6, 1.8, 0.3], [-4.1, 4.4, 0.2]]);
      this.tubeT = new CurveTable(tc, 200);
      this.tubeG = new THREE.TubeGeometry(tc, 160, 0.26, 14, false); this.tubeIdx = this.tubeG.index.count;
      this.tubeM = new THREE.Mesh(this.tubeG, new THREE.MeshPhysicalMaterial({ color: '#f2f8ff', roughness: 0.15, clearcoat: 1, transparent: true, opacity: 0.6, emissive: '#203040', depthWrite: false })); this.group.add(this.tubeM);
      this._v = new THREE.Vector3(); this._w = new THREE.Vector3(); this._q = new THREE.Vector3(); this._tq = new THREE.Vector3();
      this.anchors.center = new THREE.Vector3(0, 0, 0);
      this.anchors.rlung = () => this._v.copy(this.rLung.position).add(this._w.set(0.1, -1.6 * this.rLung.scale.y, 2.2 * this.rLung.scale.z));
      this.anchors.llung = () => this._v.copy(this.lLung.position).add(this._w.set(0.8, 1.8, 2.2));
      this.anchors.air = () => this._v.set(-5.9, 4.4, 2.2);
      this.anchors.tear = () => this.tearPos(this._v).add(this._w.set(-0.2, 0.1, 0.3));
      this.anchors.trachea = () => this._v.copy(this.carina || V3([0, 3.4, 0.4])).add(this._w.set(0.3, 1.6, 0.6));
      this.anchors.heart = () => this._v.copy(this.heart.position).add(this._w.set(0.6, -0.4, 1.8));
      this.anchors.svc = () => this._v.copy(this.svcK || V3([-1.4, 4, 0.3])).add(this._w.set(-0.2, 0, 0.6));
      this.anchors.ivc = () => this._v.copy(this.ivcK || V3([-1.2, -5, 0.3])).add(this._w.set(-0.2, 0, 0.6));
      this.anchors.needle = () => this._v.copy(this.nEntry).add(this._w.set(-1.0, 1.3, 0.6));
      this.anchors.tube = () => this._v.set(-8.2, -1.6, 1.4);
    }
    tearPos(out) { const s = this.rLung.scale.x; return out.copy(this.rLung.position).add(this._tq.set(-2.0 * s, 1.1 * s, 1.0 * s)); }
    rebuild(sh, kink) {
      const key = sh.toFixed(3) + '|' + kink.toFixed(3); if (key === this.key) return; this.key = key;
      const hx = this.h0.x + 2.4 * sh;
      // trachea (neck fixed; carina pulled toward the patient's left)
      const car = this.carina = new THREE.Vector3(1.5 * sh, 3.3, 0.5);
      const rH = new THREE.Vector3(-1.7 + 1.0 * sh, 1.4, 0.2), lH = new THREE.Vector3(1.9 + 1.5 * sh, 1.5, 0.2);
      const trC = crv([[0, 9.6, 0.7], [0, 7.4, 0.7], [0.45 * sh, 5.4, 0.6], car]);
      const g0 = new THREE.TubeGeometry(trC, 48, 0.55, 18, false);
      const g1 = new THREE.TubeGeometry(crv([car, car.clone().lerp(rH, 0.5).add(new THREE.Vector3(0, 0.25, 0)), rH]), 24, 0.36, 12, false);
      const g2 = new THREE.TubeGeometry(crv([car, car.clone().lerp(lH, 0.5).add(new THREE.Vector3(0, 0.25, 0)), lH]), 24, 0.36, 12, false);
      const merged = mergeGeos([g0, g1, g2]); this.tr.geometry.dispose(); this.tr.geometry = merged;
      this.rHilum = rH; this.lHilum = lH;
      // cavae: fixed far ends; the RA end follows the heart → kinks
      const ra = new THREE.Vector3(hx - 1.75, this.h0.y + 0.95, 0.6), rai = new THREE.Vector3(hx - 1.65, this.h0.y - 0.8, 0.5);
      const svcTop = new THREE.Vector3(-1.5, 9.0, 0.2), ivcBot = new THREE.Vector3(-1.2, -8.2, -0.2);
      const sK = this.svcK = new THREE.Vector3(lerp(-1.5, -1.55, sh), lerp(3.6, 2.4, sh), 0.4);
      const iK = this.ivcK = new THREE.Vector3(lerp(-1.3, -1.4, sh), lerp(-4.8, -5.4, sh), 0.3);
      this.svcC = crv([svcTop, new THREE.Vector3(-1.5, 5.6, 0.3), sK, ra]);
      this.ivcC = crv([ivcBot, new THREE.Vector3(-1.25, -6.6, 0.1), iK, rai]);
      const pinch = (u0) => (u) => 1 - 0.62 * kink * Math.exp(-Math.pow((u - u0) / 0.09, 2));
      this.svc.geometry.dispose(); this.svc.geometry = tubeR(this.svcC, 60, 0.5, 14, pinch(0.72));
      this.ivc.geometry.dispose(); this.ivc.geometry = tubeR(this.ivcC, 60, 0.55, 14, pinch(0.7));
    }
    update(dt, ctx) {
      const p = this.p, t = ctx.time, ph = ctx.beat.phase, sys = sysOf(ph);
      const sh = smooth(clamp(p.shift)), kink = clamp(p.kink), col = clamp(p.collapse), air = clamp(p.air);
      this.rebuild(sh, kink);
      const br = lungVol(t) * clamp(p.breath);
      // heart
      this.heart.position.copy(this.h0).add(this._w.set(2.4 * sh, 0.2 * sh, 0));
      this.heart.scale.setScalar(1 - 0.07 * sys); this.heartMat.emissiveIntensity = 0.6 + 1.2 * sys;
      // lungs
      const rs = 1 - 0.64 * col, rHil = this.rHilum;
      this.rLung.position.copy(this.rL0).lerp(rHil, 0.62 * col); this.rLung.scale.setScalar(rs * (1 + 0.035 * br * (1 - col)));
      this.rLungMat.emissive.set('#4a1420').lerp(_c1.set('#20101a'), col);
      this.lLung.position.copy(this.lL0).add(this._w.set(1.0 * sh, 0, 0));
      this.lLung.scale.set((1 - 0.24 * sh) * (1 + 0.035 * br), 1 + 0.03 * br, 1 + 0.035 * br);
      // pleural air shell (pushes medially as it builds)
      this.airM.visible = air > 0.01; this.airMat.uniforms.uOpacity.value = 0.95 * air;
      this.airM.position.set(-3.75 + 0.9 * sh, 0.45, 0); this.airM.scale.set(0.86 + 0.14 * air + 0.12 * sh, 0.92 + 0.08 * air, 0.92 + 0.08 * air);
      const P = this._v;
      const nB = Math.floor(this.NB * air);
      for (let i = 0; i < nB; i++) {
        const d = this.bd[i]; this.bph[i] = (this.bph[i] + dt * 0.05) % 1;
        P.set(d.x * 2.9, d.y * 4.6 + Math.sin(this.bph[i] * TAU) * 0.3, d.z * 2.9).multiply(this.airM.scale).add(this.airM.position);
        if (P.distanceTo(this.rLung.position) < 2.0 * rs + 0.4) P.x -= 1.4 * rs;
        this.bub.setPos(i, P); this.bub.alpha[i] = 0.7 * air;
      }
      this.bub.commit(nB);
      // leak through the one-way flap: only during inspiration
      const rp = respPh(t), insp = rp < INSP ? Math.sin(Math.PI * rp / INSP) : 0, lk = clamp(p.leak);
      const tp = this.tearPos(this._q.set(0, 0, 0)).clone();
      this.flap.visible = lk > 0.01; this.flap.position.copy(tp); this.flap.lookAt(tp.x - 3, tp.y + 0.6, tp.z + 2);
      this.flap.material.color.set(insp > 0.2 ? '#8ff4ff' : '#ffc542'); this.flap.material.opacity = lk * (0.55 + 0.45 * insp); this.flap.scale.setScalar(0.6 + 0.6 * insp);
      let m = 0;
      for (let i = 0; i < this.NL; i++) {
        this.lkU[i] = (this.lkU[i] + dt * 0.45) % 1;
        const tEmit = t - this.lkU[i] / 0.45, rpe = respPh(tEmit);
        if (lk < 0.05 || rpe >= INSP) continue;
        P.copy(tp).addScaledVector(this.lkD[i], this.lkU[i] * 2.6);
        this.lk.setPos(m, P); this.lk.alpha[m] = lk * (1 - this.lkU[i]); this.lk.size[m] = 0.26; m++;
      }
      this.lk.commit(m);
      // alveolar glints (both lungs)
      for (let i = 0; i < this.NAl; i++) {
        const L = i % 2 ? this.lLung : this.rLung, d = this.ad[i];
        P.set(d.x * 2.4, d.y * 4.2, d.z * 2.5).multiply(L.scale).add(L.position); this.alv.setPos(i, P);
        this.alv.alpha[i] = (i % 2 ? 0.55 : 0.55 * (1 - 0.8 * col)) * (0.6 + 0.4 * Math.sin(t * 2 + i));
      }
      this.alv.commit(this.NAl);
      // venous return particles (slow + sparse when kinked)
      const vr = 1 - 0.88 * kink; let n = 0;
      for (let i = 0; i < this.NV; i++) {
        this.vu[i] = (this.vu[i] + dt * 0.16 * vr) % 1;
        if ((i % 10) / 10 > 0.15 + 0.85 * vr) continue;
        const C = i % 2 ? this.svcC : this.ivcC; C.getPointAt(this.vu[i], P);
        this.vp.setPos(n, P); this.vp.alpha[n] = 0.85 * smooth(this.vu[i] / 0.08); n++;
      }
      this.vp.commit(n);
      // needle + jet of escaping air
      const nd = clamp(p.needle);
      this.nG.visible = nd > 0.01; this.nG.position.copy(this.nEntry).addScaledVector(this.nDir, -4.2 * (1 - smooth(nd)) + 0.0);
      const vent = clamp(p.vent); let q = 0;
      for (let i = 0; i < this.NJ; i++) {
        this.ju[i] = (this.ju[i] + dt * 1.3) % 1; if (i / this.NJ > vent) continue;
        const u = this.ju[i]; P.copy(this.nEntry).addScaledVector(this.nDir, -0.4 - u * 5.0).addScaledVector(this.jo[i], u * 2.2);
        this.jet.setPos(q, P); this.jet.alpha[q] = 0.75 * (1 - u * 0.8); this.jet.size[q] = 0.22 + 0.4 * u; q++;
      }
      this.jet.commit(q);
      // chest tube
      const tb = clamp(p.tube);
      this.tubeM.visible = tb > 0.01; this.tubeG.setDrawRange(0, Math.floor(this.tubeIdx * tb / 6) * 6);
    }
  }
  function mergeGeos(list) {
    let nv = 0, ni = 0; list.forEach((g) => { nv += g.attributes.position.count; ni += g.index.count; });
    const pos = new Float32Array(nv * 3), nrm = new Float32Array(nv * 3), uv = new Float32Array(nv * 2), idx = new Uint32Array(ni);
    let ov = 0, oi = 0;
    list.forEach((g) => {
      pos.set(g.attributes.position.array, ov * 3); nrm.set(g.attributes.normal.array, ov * 3); uv.set(g.attributes.uv.array, ov * 2);
      const ia = g.index.array; for (let i = 0; i < ia.length; i++) idx[oi + i] = ia[i] + ov;
      ov += g.attributes.position.count; oi += ia.length; g.dispose();
    });
    const m = new THREE.BufferGeometry();
    m.setAttribute('position', new THREE.BufferAttribute(pos, 3)); m.setAttribute('normal', new THREE.BufferAttribute(nrm, 3)); m.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
    m.setIndex(new THREE.BufferAttribute(idx, 1)); return m;
  }
  registerActor('obChest', (c, x) => new ObChest(c, x));

  /* ============================================================ obPePath */
  class ObPePath extends BaseActor {
    constructor(cfg, ctx) {
      super(cfg, ctx, { clot: 0, lyse: 0, tpa: 0, perf: 1, flow: 1, rv: 0, amp: 0.7 });
      const r = rng(cfg.seed || 91);
      const MAIN = [[-1.6, -18, 0.8], [-1.45, -14, 0.6], [-1.15, -10, 0.3], [-0.85, -6.4, 0], [-1.15, -3.8, 0.2], [-1.75, -1.5, 0.5], [-1.2, -0.5, 1.3], [-0.15, -0.75, 1.85], [0.6, 0.5, 1.7], [0.65, 2.1, 1.0], [0.3, 3.2, 0.2]];
      const BL = [[0.3, 3.2, 0.2], [1.8, 3.75, -0.2], [3.6, 3.6, -0.6], [5.3, 3.0, -0.8]], BR = [[0.3, 3.2, 0.2], [-1.4, 3.8, -0.2], [-3.2, 3.6, -0.6], [-4.9, 3.0, -0.8]];
      this.mainC = crv(MAIN); this.TM = new CurveTable(this.mainC, 600); this.TL = new CurveTable(crv(BL), 120); this.TR = new CurveTable(crv(BR), 120);
      const veinG = ghost('#0a1442', '#7a90ff', 0.9, 1.7, 0.16), paG = ghost('#1c0c44', '#a68cff', 0.9, 1.7, 0.16);
      this.group.add(new THREE.Mesh(tubeR(this.mainC, 300, 0.5, 18, (u) => (u < 0.6 ? 1 : 1 + 0.25 * smooth((u - 0.6) / 0.2))), veinG));
      [this.TL, this.TR].forEach((T) => this.group.add(new THREE.Mesh(tubeR(T.curve, 60, 0.42, 14, (u) => 1 - 0.45 * u), paG)));
      // heart, RV, lungs, leg (ghosts)
      at(this.group, new THREE.Mesh(ellipsoid(2.7, 2.6, 2.2, 3.3), ghost('#3a0610', '#ff6a78', 0.75, 2.0, 0.08)), -0.3, -0.6, 0.5);
      this.rvM = new THREE.Mesh(ellipsoid(1.25, 1.05, 0.85, 4.4), ghost('#1e0c40', '#b49aff', 0.9, 1.6, 0.18)); this.rvM.position.set(-0.15, -0.8, 1.7); this.group.add(this.rvM);
      this.lungG = []; this.lungIn = [];
      [[5.3, 3.4, -1.0], [-4.9, 3.4, -1.0]].forEach((pos, k) => {
        const g = new THREE.Mesh(ellipsoid(2.6, 4.0, 2.3, 8 + k), ghost('#3a1020', '#ffa0b8', 0.9, 2.0, 0.1)); g.position.fromArray(pos); this.group.add(g);
        const inner = new THREE.Mesh(ellipsoid(2.2, 3.5, 1.9, 10 + k), new THREE.MeshBasicMaterial({ color: '#ff7090', transparent: true, opacity: 0.25, depthWrite: false, toneMapped: false })); inner.position.fromArray(pos); this.group.add(inner);
        this.lungIn.push(inner);
      });
      // small pulmonary arterial twigs inside each lung (perfusion)
      this.twigs = [];
      const twMat = ghost('#2a0c3a', '#d0a0ff', 0.8, 1.6, 0.14);
      [1, -1].forEach((sd) => {
        const o = sd > 0 ? [5.3, 3.0, -0.8] : [-4.9, 3.0, -0.8];
        [[1.0, 3.2, -0.1], [2.0, 1.0, -0.2], [1.2, -1.8, -0.2], [-0.6, 2.6, 0.1], [0.2, -2.6, 0]].forEach((dd, k) => {
          const e = [o[0] + sd * dd[0], o[1] + dd[1], o[2] + dd[2]], mid = [o[0] + sd * dd[0] * 0.45, o[1] + dd[1] * 0.55 + 0.2, o[2] + dd[2] * 0.5 + 0.2];
          const c = crv([o, mid, e]); this.group.add(new THREE.Mesh(tubeR(c, 30, 0.22, 8, (u) => 1 - 0.6 * u), twMat)); this.twigs.push(new CurveTable(c, 60));
        });
      });
      const leg = new THREE.Mesh(ellipsoid(2.4, 8.0, 2.2, 6.1, 0.03), ghost('#1a0c10', '#ffb0a0', 0.5, 2.6, 0.02)); leg.position.set(-1.7, -15.5, 0.2); this.group.add(leg);
      // clot: chain of blobs (worm-like DVT cast)
      this.clotMat = new THREE.MeshPhysicalMaterial({ color: '#4a0710', roughness: 0.75, emissive: '#200206', bumpMap: blobTexture(37, 50, 0.03, 0.08), bumpScale: 3, clearcoat: 0.3, transparent: true, opacity: 1 });
      this.K = 16; this.blobs = [];
      for (let i = 0; i < this.K + 10; i++) { const m = new THREE.Mesh(ellipsoid(1, 0.85, 0.9, 20 + i, 0.15, 20), this.clotMat); this.group.add(m); this.blobs.push(m); }
      // blood particles: main path (venous) + both branches
      const NB = this.NB = 200; this.bp = new GlowPoints(NB + 160 + 120, ctx, { color: '#7f8cff', size: 0.24 }); this.group.add(this.bp.points);
      this.bu = new Float32Array(NB + 280); this.bo = []; for (let i = 0; i < NB + 280; i++) { this.bu[i] = r(); this.bo.push(new THREE.Vector3((r() - 0.5) * 0.5, (r() - 0.5) * 0.5, (r() - 0.5) * 0.5)); }
      // thrombolytic sparks
      const NT = this.NT = 90; this.tp = new GlowPoints(NT, ctx, { color: '#ffd166', size: 0.3 }); this.group.add(this.tp.points); this.tu = new Float32Array(NT); for (let i = 0; i < NT; i++) this.tu[i] = r();
      this._v = new THREE.Vector3(); this._w = new THREE.Vector3();
      this.anchors.center = new THREE.Vector3(0, -4, 0);
      this.anchors.clot = () => this.TM.sample(this.headU(), this._v).add(this._w.set(0.4, 0.5, 0.6));
      this.anchors.dvt = () => this.TM.sample(0.14, this._v).add(this._w.set(0.5, 0.4, 0.6));
      this.anchors.ra = new THREE.Vector3(-2.6, -1.4, 1.2);
      this.anchors.rv = new THREE.Vector3(0.1, -1.4, 2.7);
      this.anchors.pa = new THREE.Vector3(1.2, 1.9, 1.4);
      this.anchors.saddle = new THREE.Vector3(0.35, 3.9, 0.8);
      this.anchors.lungL = new THREE.Vector3(5.6, 6.2, 0);
      this.anchors.lungR = new THREE.Vector3(-5.2, 6.2, 0);
      this.anchors.leg = new THREE.Vector3(-3.6, -13.5, 1.2);
      this.anchors.heart = new THREE.Vector3(-0.3, -0.6, 0.5);
    }
    headU() { return lerp(0.15, 0.995, smooth(clamp(this.p.clot))); }
    update(dt, ctx) {
      const p = this.p, t = ctx.time, ph = ctx.beat.phase, sys = sysOf(ph), P = this._v;
      const hu = this.headU(), lodged = smooth((p.clot - 0.94) / 0.06), ly = clamp(p.lyse), shrink = 1 - 0.92 * smooth(ly);
      // clot chain
      const du = 3.6 / this.TM.length / this.K;
      for (let i = 0; i < this.K; i++) {
        const m = this.blobs[i], u = hu - i * du * (1 - 0.3 * lodged);
        this.TM.sample(u, P); m.position.copy(P);
        const rad = 0.4 * (1 - 0.35 * i / this.K) * (1 + 0.12 * Math.sin(i * 2.3)) * shrink;
        m.scale.set(rad, rad * 1.15, rad); m.rotation.set(i, i * 1.7 + t * 0.2 * (1 - lodged), 0); m.visible = rad > 0.02;
      }
      // saddle arms into both branches
      for (let k = 0; k < 10; k++) {
        const m = this.blobs[this.K + k], T = k < 5 ? this.TL : this.TR, u = 0.04 + (k % 5) * 0.06;
        T.sample(u, P); m.position.copy(P); const rad = 0.36 * (1 - 0.15 * (k % 5)) * lodged * shrink; m.scale.setScalar(Math.max(0.001, rad)); m.visible = rad > 0.02;
      }
      this.clotMat.opacity = 1 - 0.6 * smooth((ly - 0.6) / 0.4);
      // RV dilation
      const rv = clamp(p.rv); this.rvM.scale.set((1 + 0.55 * rv) * (1 - 0.08 * sys * (1 - rv)), 1 + 0.35 * rv, 1 + 0.45 * rv);
      // lungs: perfusion glow
      this.lungIn.forEach((m) => { m.material.opacity = 0.05 + 0.3 * clamp(p.perf); m.material.color.set('#5a6a8a').lerp(_c1.set('#ff7090'), clamp(p.perf)); });
      // blood
      const block = lodged * (1 - ly), sp = 0.035 * p.flow;
      let n = 0;
      for (let i = 0; i < this.NB; i++) {
        let u = this.bu[i] + dt * sp * (1 - 0.85 * block * smooth((this.bu[i] - (hu - 0.16)) / 0.12)) * (0.85 + 0.3 * ((i * 7) % 10) / 10);
        if (u > 1) u -= 1; this.bu[i] = u;
        if (block > 0.5 && u > hu) { this.bu[i] = 0.02; continue; }
        if (!lodged && Math.abs(u - hu) < 0.01) continue;
        this.TM.sample(u, P).add(this.bo[i]); this.bp.setPos(n, P); this.bp.alpha[n] = 0.8 * smooth(u / 0.05); this.bp.size[n] = 0.24; n++;
      }
      for (let i = this.NB; i < this.NB + 160; i++) {
        let u = this.bu[i] + dt * sp * 3 * (1 - 0.9 * block); if (u > 1) u -= 1; this.bu[i] = u;
        const T = i % 2 ? this.TL : this.TR; T.sample(u, P).add(this._w.copy(this.bo[i]).multiplyScalar(0.6));
        this.bp.setPos(n, P); this.bp.alpha[n] = 0.85 * (1 - block) * (1 - smooth((u - 0.85) / 0.15)); this.bp.size[n] = 0.22; n++;
      }
      const pf = clamp(p.perf) * (1 - block);
      for (let i = this.NB + 160; i < this.NB + 280; i++) {
        let u = this.bu[i] + dt * sp * 4 * (0.3 + 0.7 * pf); if (u > 1) u -= 1; this.bu[i] = u;
        if (pf < 0.05) continue;
        this.twigs[i % this.twigs.length].sample(u, P); this.bp.setPos(n, P); this.bp.alpha[n] = 0.85 * pf * (1 - smooth((u - 0.8) / 0.2)); this.bp.size[n] = 0.2; n++;
      }
      this.bp.commit(n);
      // thrombolytic sparks: ride the vein up and swarm the clot
      const tpa = clamp(p.tpa); let m = 0;
      for (let i = 0; i < this.NT; i++) {
        this.tu[i] = (this.tu[i] + dt * 0.22) % 1; if (i / this.NT > tpa) continue;
        const u = this.tu[i];
        if (u < 0.6) this.TM.sample(lerp(0.4, hu - 0.02, u / 0.6), P).add(this.bo[i]);
        else { const k = i % 26, b = this.blobs[k]; P.copy(b.position).add(this._w.set(Math.sin(t * 3 + i), Math.cos(t * 2.6 + i * 1.3), Math.sin(t * 2.2 + i * 0.7)).multiplyScalar(0.35 + b.scale.x)); }
        this.tp.setPos(m, P); this.tp.alpha[m] = 0.95; this.tp.size[m] = 0.3; m++;
      }
      this.tp.commit(m);
    }
  }
  registerActor('obPePath', (c, x) => new ObPePath(c, x));

  /* ============================================================ obShortAxis */
  class ObShortAxis extends BaseActor {
    constructor(cfg, ctx) {
      super(cfg, ctx, { rv: 0, amp: 0.8, press: 0 });
      this.myo = muscleMat('#8c1828', '#300610', [0.25, 0.25], 69); this.myo.clearcoat = 0.1; this.myo.roughness = 0.7; this.myo.sheen = 0.2;
      this.lvBlood = new THREE.MeshStandardMaterial({ color: '#c8203a', emissive: '#7a0818', emissiveIntensity: 0.8, roughness: 0.6, bumpMap: blobTexture(44, 60, 0.02, 0.06), bumpScale: 1.2 });
      this.rvBlood = new THREE.MeshStandardMaterial({ color: '#4a2a80', emissive: '#24104e', emissiveIntensity: 0.8, roughness: 0.6, bumpMap: blobTexture(43, 60, 0.02, 0.06), bumpScale: 1.2 });
      this.cx = 1.4;
      this.mLvMyo = new THREE.Mesh(new THREE.BufferGeometry(), this.myo); this.mLvB = new THREE.Mesh(new THREE.BufferGeometry(), this.lvBlood);
      this.mRvMyo = new THREE.Mesh(new THREE.BufferGeometry(), this.myo); this.mRvB = new THREE.Mesh(new THREE.BufferGeometry(), this.rvBlood);
      this.lvG = new THREE.Group(); this.lvG.position.x = this.cx; this.lvG.add(this.mLvMyo, this.mLvB); this.group.add(this.lvG);
      this.rvG = new THREE.Group(); this.rvG.add(this.mRvMyo, this.mRvB); this.group.add(this.rvG);
      const arMat = this.arMat = new THREE.MeshBasicMaterial({ color: '#ffc542', transparent: true, toneMapped: false });
      this.arrows = [-1.1, 0, 1.1].map((y) => { const g = new THREE.Group(); const c = new THREE.Mesh(new THREE.ConeGeometry(0.26, 0.6, 18), arMat); c.position.y = 0.3; const s = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.7, 10), arMat); s.position.y = -0.3; g.add(c, s); g.rotation.z = -Math.PI / 2; g.userData.y = y; this.group.add(g); return g; });
      this.key = ''; this._v = new THREE.Vector3(); this.rebuild(0);
      this.anchors.center = new THREE.Vector3(0, 0, 0);
      this.anchors.lv = () => this._v.set(this.cx + 0.6, 0.4, 1.4);
      this.anchors.rv = () => this._v.set(this.rvCx - 0.6, 0.6, 1.2);
      this.anchors.septum = () => this._v.set(this.sepX, 1.9, 1.2);
    }
    contours(d) {
      const n = 120, Re = 1.9 * (1 - 0.2 * d), Rp = 3.05 * (1 - 0.04 * d), th = 1.15 - 0.1 * d;
      // septal plane (relative to LV centre): flattens and bows into the LV with RV pressure
      const xsE = -Re * (1 - 0.62 * d), bow = 0.5 * d;
      const flat = (x, y, xs, R) => { if (x < xs) { const k = 1 - Math.pow(clamp(y / R, -1, 1), 2); return xs + bow * k * smooth(d * 1.5); } return x; };
      const endo = [], epi = [];
      for (let i = 0; i < n; i++) {
        const a = i / n * TAU, c = Math.cos(a), s = Math.sin(a);
        let x = c * Re, y = s * Re * (1 - 0.05 * d); endo.push(new THREE.Vector2(flat(x, y, xsE, Re), y));
        x = c * Rp; y = s * Rp; epi.push(new THREE.Vector2(flat(x, y, xsE - th, Rp), y));
      }
      // RV: ellipse wrapping the septal side, clipped by the LV epicardium (points inside it are moved onto its border)
      const rvC = -Rp * 0.78 - 1.1 * d, ax = 2.2 + 1.55 * d, by = 3.0 + 0.75 * d, tw = 0.42;
      const epiAt = (a) => new THREE.Vector2(flat(Math.cos(a) * Rp, Math.sin(a) * Rp, xsE - th, Rp), Math.sin(a) * Rp);
      const clipOut = (x, y) => { const e = epiAt(Math.atan2(y, x)); return x * x + y * y < e.x * e.x + e.y * e.y ? e : new THREE.Vector2(x, y); };
      const dedup = (arr) => arr.filter((v, i) => v.distanceTo(arr[(i + arr.length - 1) % arr.length]) > 0.01);
      const rvIn = [], rvOut = [];
      for (let i = 0; i < n; i++) {
        const a = i / n * TAU, c = Math.cos(a), s = Math.sin(a);
        rvIn.push(clipOut(rvC + c * ax, s * by)); rvOut.push(clipOut(rvC + c * (ax + tw), s * (by + tw)));
      }
      return { endo, epi, rvIn: dedup(rvIn), rvOut: dedup(rvOut), rvC, xsE };
    }
    rebuild(d) {
      const key = d.toFixed(3); if (key === this.key) return; this.key = key;
      const C = this.contours(d), ex = (shape, depth, z) => { const g = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: true, bevelThickness: 0.14, bevelSize: 0.1, bevelSegments: 3, steps: 1 }); g.translate(0, 0, z - depth / 2); return g; };
      const lvMyo = new THREE.Shape(C.epi); lvMyo.holes.push(new THREE.Path(C.endo.slice().reverse()));
      const set = (mesh, g) => { mesh.geometry.dispose(); mesh.geometry = g; };
      set(this.mLvMyo, ex(lvMyo, 1.6, 0)); set(this.mLvB, ex(new THREE.Shape(C.endo), 1.1, 0.05));
      // RV shapes are in LV-centred coordinates too: put them in rvG shifted by cx
      set(this.mRvMyo, ex(new THREE.Shape(C.rvOut), 1.2, -0.15)); set(this.mRvB, ex(new THREE.Shape(C.rvIn), 1.1, 0.0));
      this.rvG.position.x = this.cx; this.rvCx = this.cx + C.rvC; this.sepX = this.cx + C.xsE - 0.55;
      // keep the blood scale origins at the cavity centres
      this.lvBc = (C.xsE + 1.9) / 2;
    }
    update(dt, ctx) {
      const p = this.p, ph = ctx.beat.phase, t = ctx.time, sys = sysOf(ph), d = clamp(p.rv);
      this.rebuild(Math.round(d * 100) / 100);
      const kl = 0.16 * p.amp * sys * (1 - 0.3 * d);
      this.mLvB.scale.set(1 - kl, 1 - kl, 1); this.mLvB.position.x = this.lvBc * kl;
      this.mLvMyo.scale.set(1 - 0.03 * p.amp * sys, 1 - 0.03 * p.amp * sys, 1);
      const kr = 0.1 * p.amp * sys * (1 - 0.75 * d); this.mRvB.scale.set(1 - kr, 1 - kr, 1); this.mRvMyo.scale.set(1 - kr * 0.6, 1 - kr * 0.6, 1);
      this.myo.emissiveIntensity = 0.6 + 1.0 * sys * p.amp;
      const pr = clamp(p.press); this.arMat.opacity = pr * (0.65 + 0.35 * Math.sin(t * 5));
      this.arrows.forEach((g, i) => { g.visible = pr > 0.01; g.position.set((this.sepX || 0) - 1.1 + 0.15 * Math.sin(t * 5 + i), g.userData.y, 1.3); });
    }
  }
  registerActor('obShortAxis', (c, x) => new ObShortAxis(c, x));
}
