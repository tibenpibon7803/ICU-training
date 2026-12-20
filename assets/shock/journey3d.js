/*!
 * Journey3D — a small data-driven "journey through the body" 3D player for ICU Training.
 * ES module, needs Three.js mapped as "three" / "three/addons/" in an <script type="importmap">.
 * No network, no models, no textures: every shape is procedural.
 *
 * USE
 *   import { Journey } from '../../assets/shock/journey3d.js';
 *   const player = Journey.mount(document.getElementById('journey'), window.JOURNEY_DATA.hypovolemic);
 *   player.play() / pause() / next() / prev() / goTo(sceneIndex, seconds) / replay() / getState()
 *   Journey.registerActor('myActor', (cfg, ctx) => new MyActor(cfg, ctx));   // add new 3D "actors"
 *   class MyActor extends Journey.BaseActor { ... }   // helpers for actor modules: Journey.helpers, Journey.THREE
 *   (example of an external actor module: assets/cardio/journey-actors-cardio.js)
 *
 * DATA FORMAT (see journey-hypovolemic-data.js for a full example)
 *   {
 *     id, title,
 *     actors: { <name>: { type:'vesselTree'|'heart'|'tissueCell'|'dust'|<registered>, position:[x,y,z], ...cfg } },
 *     env:    { <param>: default }       // bg, fogColor, fog (FogExp2 density), bloom, exposure, key, rim, head, hemi, alarm,
 *                                        // flash (0..1 white screen flash, e.g. a defibrillator shock)
 *     hud:    { title, init:{hr:80,...}, ecgHeight (px, optional),
 *               fields:[{ key, label, unit, color, help, calc:'bp'|'map'|'pp'|'co', digits, blankWhen:'<vital>' (shows --- while > 0.5),
 *                         meter:{ min, max, log:true|false, mark } (optional bar under the value; mark = threshold tick) }] },
 *             mini ECG: optional vitals st (ST deviation, mm: elevation > 0, with hyperacute T) and vf (0..1 blend to VF)
 *             hud.ecg: optional function (ctx) -> trace value (0 = baseline, ~1 = R wave) replacing the built-in sinus trace;
 *                      sweep speed is 55 px/s × ctx.ecgSpeed (default 1; a rhythm hook can slow it for slow motion)
 *             field texts: ['Sinus', 'AFib', ...] shows texts[round(vitals[key])] as a short text value (rhythm name)
 *     rhythm: optional function (ctx, dt, { idx, t, scene }) called every frame (and while settling) INSTEAD of the default
 *             beat clock (ctx.beat.phase += dt × hr / 60): it owns ctx.beat (phase + any extra fields its actors read),
 *             may set ctx.ecgSpeed and ctx.vitals entries (e.g. a rhythm-name index for a texts field)
 *     scenes: [{
 *       id, title, duration (s), cut:true (fade through black), hold:true (stay, e.g. end card),
 *       caption: 'text' | [{ at: seconds, text }],
 *       chips:   [{ text, help, tone:'good'|'bad'|'warn'|'info', at: seconds }],
 *       labels:  [{ at:'<actor>.<anchor>', text, tone, from: seconds, to?: seconds (hide again), portrait?: false (landscape only) }],
 *       hudShow: ['hr','bp','map', ...],       // monitor rows visible in this scene (carried over if omitted)
 *       camera:  { relativeTo:'<actor>.<anchor>',
 *                  pos:[[x,y,z],...], look:[[x,y,z],...]            // keyframes spread over the scene
 *                | rail:{ actor, curve:'trunk', from, to, lookAhead, offset:[n,b] }   // fly inside a vessel
 *                       (if the actor has railLook(curve) the camera looks at that curve at u + lookAhead instead)
 *                | orbit:{ radius, height, from, to | speed },        // radians; speed = rad/s (endless)
 *                  fov, ease:'inOut'|'linear' },
 *       actors:  { <name>: { <param>: VALUE } },  env: { <param>: VALUE },  vitals: { <key>: VALUE },
 *       endCard: { title, items:[...], links:[{ text, href }] },
 *       still: seconds,                         // frame shown in reduced-motion mode (default 85 %)
 *       narration: 'spoken text' | [{ at: seconds, text, src }]   // narrator lines (src = audio file, optional)
 *     }],
 *     timeScale: 1.7,      // stretches every time in every scene (durations, keys, captions, chips, labels, narration)
 *     narrator: { lang:'en-US', rate:0.95, pause:1.5,            // Web Speech settings; pause = s after the voice ends
 *                 audio: { enabled:true, base:'../../assets/audio/x/', ext:'mp3' } }  // pre-rendered files: <id>-<n>.<ext>
 *   }
 * NARRATION
 *   A scene only advances when its duration has elapsed AND its narration has finished (+ narrator.pause).
 *   Pre-rendered audio files are used when narrator.audio.enabled; if a file fails to load the player falls back to
 *   the browser's speechSynthesis (male en-US voice preferred), else captions only. Browsers block sound until a tap,
 *   so the player opens with a "Tap to play with sound" screen. Speed (0.75/1/1.25x) scales animation + voice.
 *   VALUE = number | '#rrggbb'           -> tween from the previous scene's value (scene.blend s, default 1.4)
 *         | [v0, v1, v2, ...]            -> keyframes spread evenly over the scene
 *         | { to, at:[t0, t1] }          -> tween between t0 and t1 seconds
 *         | { keys:[[t, v], ...] }       -> explicit keyframes (seconds)
 *   Values carry over to later scenes until changed, so every scene can be entered directly (seekable).
 *   Actor params common to all actors: on (0/1 visibility). Each actor documents its own params below.
 */
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';

/* ------------------------------------------------------------------ utils */
const TAU = Math.PI * 2;
const clamp = (x, a = 0, b = 1) => (x < a ? a : x > b ? b : x);
const lerp = (a, b, t) => a + (b - a) * t;
const smooth = (t) => { t = clamp(t); return t * t * (3 - 2 * t); };
const easeIO = (t) => { t = clamp(t); return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };
const easeSine = (t) => -(Math.cos(Math.PI * clamp(t)) - 1) / 2;
const V3 = (a) => new THREE.Vector3(a[0], a[1], a[2]);
function rng(seed) {
  let s = seed | 0;
  return function () {
    s = (s + 0x6D2B79F5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const isColor = (v) => typeof v === 'string' && v[0] === '#';
const _ca = new THREE.Color(), _cb = new THREE.Color();
function mixVal(a, b, t) {
  if (typeof a === 'number' && typeof b === 'number') return a + (b - a) * t;
  if (isColor(a) && isColor(b)) { _ca.set(a); _cb.set(b); _ca.lerp(_cb, t); return '#' + _ca.getHexString(); }
  return t < 1 ? a : b;
}
function randDir(r, out = new THREE.Vector3()) {
  const z = r() * 2 - 1, a = r() * TAU, s = Math.sqrt(1 - z * z);
  return out.set(Math.cos(a) * s, z, Math.sin(a) * s);
}

/* --------------------------------------------------- procedural textures */
function canvasTex(size, draw, repeat) {
  const c = document.createElement('canvas'); c.width = c.height = size;
  const g = c.getContext('2d'); draw(g, size);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  if (repeat) t.repeat.set(repeat[0], repeat[1]);
  t.anisotropy = 4;
  return t;
}
/* soft cobblestone "endothelium" bump, tileable */
function blobTexture(seed, n, rMin, rMax, size = 256) {
  return canvasTex(size, (g, S) => {
    g.fillStyle = '#808080'; g.fillRect(0, 0, S, S);
    const r = rng(seed);
    for (let i = 0; i < n; i++) {
      const x = r() * S, y = r() * S, rad = lerp(rMin, rMax, r()) * S, v = r() > 0.5 ? 255 : 0, a = 0.08 + r() * 0.16;
      for (const dx of [-S, 0, S]) for (const dy of [-S, 0, S]) {
        const gr = g.createRadialGradient(x + dx, y + dy, 0, x + dx, y + dy, rad);
        gr.addColorStop(0, `rgba(${v},${v},${v},${a})`); gr.addColorStop(1, `rgba(${v},${v},${v},0)`);
        g.fillStyle = gr; g.beginPath(); g.arc(x + dx, y + dy, rad, 0, TAU); g.fill();
      }
    }
  });
}
/* muscle fibres: soft diagonal streaks, tileable */
function fibreTexture(seed, size = 256) {
  return canvasTex(size, (g, S) => {
    g.fillStyle = '#808080'; g.fillRect(0, 0, S, S);
    const r = rng(seed);
    g.lineCap = 'round';
    for (let i = 0; i < 420; i++) {
      const x = r() * S, y = r() * S, len = (0.08 + r() * 0.2) * S, v = r() > 0.5 ? 200 : 60;
      g.strokeStyle = `rgba(${v},${v},${v},${0.05 + r() * 0.12})`; g.lineWidth = 1 + r() * 3;
      for (const dx of [-S, 0, S]) for (const dy of [-S, 0, S]) {
        g.beginPath(); g.moveTo(x + dx, y + dy); g.lineTo(x + dx + len * 0.35, y + dy + len); g.stroke();
      }
    }
  });
}
function texClone(t, rx, ry) { const c = t.clone(); c.repeat.set(rx, ry); c.needsUpdate = true; return c; }
function stripeTexture(size = 128) {
  return canvasTex(size, (g, S) => {
    g.fillStyle = '#000'; g.fillRect(0, 0, S, S);
    for (let i = 0; i < 9; i++) {
      const y = (i + 0.5) / 9 * S;
      const gr = g.createLinearGradient(0, y - S / 22, 0, y + S / 22);
      gr.addColorStop(0, 'rgba(255,255,255,0)'); gr.addColorStop(0.5, 'rgba(255,255,255,1)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
      g.fillStyle = gr; g.fillRect(0, y - S / 18, S, S / 9);
    }
  });
}

/* ------------------------------------------- curve lookup (fast sampling) */
export class CurveTable {
  constructor(curve, n = 400) {
    this.curve = curve; this.n = n; this.length = curve.getLength();
    const fr = curve.computeFrenetFrames(n, false);
    this.P = []; for (let i = 0; i <= n; i++) this.P.push(curve.getPointAt(i / n));
    this.T = fr.tangents; this.N = fr.normals; this.B = fr.binormals;
  }
  sample(u, P, N, B, T) {
    u = clamp(u); const f = u * this.n; const i = Math.min(this.n - 1, f | 0); const a = f - i;
    if (P) P.lerpVectors(this.P[i], this.P[i + 1], a);
    if (N) N.lerpVectors(this.N[i], this.N[i + 1], a);
    if (B) B.lerpVectors(this.B[i], this.B[i + 1], a);
    if (T) T.lerpVectors(this.T[i], this.T[i + 1], a);
    return P;
  }
  /* radial direction used by TubeGeometry for tube uv.y = v */
  radial(u, v, out) {
    const N = new THREE.Vector3(), B = new THREE.Vector3();
    this.sample(u, null, N, B);
    const a = v * TAU;
    return out.copy(N).multiplyScalar(-Math.cos(a)).addScaledVector(B, Math.sin(a));
  }
  /* inverse of radial(): tube uv.y whose radial direction is closest to dir */
  angleOf(u, dir) {
    const N = new THREE.Vector3(), B = new THREE.Vector3();
    this.sample(u, null, N, B);
    let v = Math.atan2(dir.dot(B), -dir.dot(N)) / TAU; if (v < 0) v += 1; return v;
  }
}

/* ------------------------------------------------ glow particle sprites */
const PT_VS = `
attribute vec3 aColor; attribute float aSize; attribute float aAlpha;
uniform float uScale;
varying vec3 vColor; varying float vAlpha; varying float vFogDepth;
void main(){
  vec4 mv = modelViewMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = clamp(aSize * uScale / max(0.05, -mv.z), 0.0, 220.0);
  vColor = aColor; vAlpha = aAlpha; vFogDepth = -mv.z;
}`;
const PT_FS = `
uniform float fogDensity; uniform float uBoost;
varying vec3 vColor; varying float vAlpha; varying float vFogDepth;
void main(){
  vec2 c = gl_PointCoord - 0.5; float d = length(c) * 2.0; if (d > 1.0) discard;
  float a = pow(1.0 - d, 1.7);
  float core = pow(max(0.0, 1.0 - d * 1.7), 3.0);
  float f = exp(-fogDensity * fogDensity * vFogDepth * vFogDepth);
  vec3 col = (vColor * a + vec3(1.0) * core * 0.55) * vAlpha * f * uBoost;
  gl_FragColor = vec4(col, a * vAlpha * f);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;
export class GlowPoints {
  constructor(max, ctx, opts = {}) {
    this.max = max;
    const g = new THREE.BufferGeometry();
    this.pos = new Float32Array(max * 3); this.col = new Float32Array(max * 3);
    this.size = new Float32Array(max).fill(opts.size || 0.3); this.alpha = new Float32Array(max).fill(1);
    const dyn = (arr, n) => new THREE.BufferAttribute(arr, n).setUsage(THREE.DynamicDrawUsage);
    g.setAttribute('position', dyn(this.pos, 3)); g.setAttribute('aColor', dyn(this.col, 3));
    g.setAttribute('aSize', dyn(this.size, 1)); g.setAttribute('aAlpha', dyn(this.alpha, 1));
    this.geo = g;
    this.mat = new THREE.ShaderMaterial({
      uniforms: THREE.UniformsUtils.merge([THREE.UniformsLib.fog, { uScale: { value: 500 }, uBoost: { value: opts.boost || 1 } }]),
      vertexShader: PT_VS, fragmentShader: PT_FS, transparent: true, depthWrite: false, fog: true,
      blending: opts.normal ? THREE.NormalBlending : THREE.AdditiveBlending
    });
    ctx.pointMats.push(this.mat);
    this.points = new THREE.Points(g, this.mat); this.points.frustumCulled = false;
    if (opts.color) { const c = new THREE.Color(opts.color); for (let i = 0; i < max; i++) this.setColor(i, c); }
  }
  setColor(i, c) { this.col[i * 3] = c.r; this.col[i * 3 + 1] = c.g; this.col[i * 3 + 2] = c.b; }
  setPos(i, v) { this.pos[i * 3] = v.x; this.pos[i * 3 + 1] = v.y; this.pos[i * 3 + 2] = v.z; }
  commit(n) {
    this.geo.setDrawRange(0, n);
    const a = this.geo.attributes;
    a.position.needsUpdate = a.aAlpha.needsUpdate = a.aSize.needsUpdate = a.aColor.needsUpdate = true;
  }
}

/* ------------------------------------------------------- vessel walls */
/* MeshPhysicalMaterial + shader hooks: radial scale (constriction), travelling pulse wave,
   torn hole (discard + glowing ragged rim), seal patch, fresnel rim, flare at origin, taper at end. */
export function makeWallMaterial(o) {
  const u = {
    uScale: { value: 1 }, uR: { value: o.R }, uLen: { value: o.length }, uPulseAmp: { value: 0.04 }, uPhase: { value: 0 },
    uWaveLen: { value: o.waveLen || 36 }, uFlare: { value: o.flare || 0 }, uTaper: { value: o.taper || 0 },
    uHole: { value: new THREE.Vector4(0, 0, 0.01, 0.05) }, uHoleOpen: { value: 0 }, uSeal: { value: 0 },
    uFresCol: { value: new THREE.Color(o.fres || '#ff2a3c') }, uFresAmt: { value: o.fresAmt ?? 0.7 },
    uPulseGlow: { value: o.pulseGlow ?? 0.5 }, uPulseCol: { value: new THREE.Color(o.pulseCol || '#ff3626') }
  };
  const m = new THREE.MeshPhysicalMaterial({
    color: o.color || '#a0101c', roughness: o.roughness ?? 0.3, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.15,
    sheen: 0.35, sheenColor: new THREE.Color(o.sheen || '#ff4a5a'), sheenRoughness: 0.45,
    emissive: new THREE.Color(o.emissive || '#1c0004'), emissiveIntensity: 1,
    side: o.side ?? THREE.DoubleSide, bumpMap: o.bump || null, bumpScale: o.bumpScale ?? 1.2,
    transparent: o.opacity != null, opacity: o.opacity ?? 1, depthWrite: o.opacity == null, envMapIntensity: o.env ?? 0.9
  });
  m.userData.u = u;
  m.onBeforeCompile = (sh) => {
    Object.assign(sh.uniforms, u);
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', `#include <common>
uniform float uScale, uR, uLen, uPulseAmp, uPhase, uWaveLen, uFlare, uTaper;
varying vec2 vTubeUv; varying float vWave;`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>
vTubeUv = uv;
float wv = sin(uPhase - uv.x * uLen / uWaveLen * 6.2831853);
wv = pow(max(wv, 0.0), 4.0); vWave = wv;
float sc = uScale * (1.0 + uPulseAmp * wv);
sc *= 1.0 + uFlare * exp(-uv.x * uLen / (uR * 1.3));
sc *= 1.0 - uTaper * smoothstep(0.62, 1.0, uv.x);
transformed += normal * uR * (sc - 1.0);`);
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', `#include <common>
uniform vec4 uHole; uniform float uHoleOpen, uSeal, uFresAmt, uPulseGlow; uniform vec3 uFresCol, uPulseCol;
varying vec2 vTubeUv; varying float vWave;`)
      .replace('#include <clipping_planes_fragment>', `#include <clipping_planes_fragment>
float hd = 99.0;
if (uHoleOpen > 0.001 || uSeal > 0.001) {
  vec2 dd = vec2((vTubeUv.x - uHole.x) / uHole.z, (fract(vTubeUv.y - uHole.y + 0.5) - 0.5) / uHole.w);
  float ang = atan(dd.y, dd.x);
  float rag = 1.0 + 0.2 * sin(ang * 5.0 + 1.3) + 0.1 * sin(ang * 11.0 + 0.4);
  hd = length(dd) / rag;
  if (hd < uHoleOpen) discard;
}`)
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
float fr = pow(1.0 - abs(dot(normal, normalize(vViewPosition))), 3.0);
totalEmissiveRadiance += uFresCol * fr * uFresAmt;
totalEmissiveRadiance += uPulseCol * vWave * uPulseGlow;
if (uHoleOpen > 0.001) totalEmissiveRadiance += vec3(1.0, 0.16, 0.08) * (1.0 - smoothstep(uHoleOpen, uHoleOpen + 0.5, hd)) * 1.3;
if (uSeal > 0.001) totalEmissiveRadiance += vec3(1.0, 0.75, 0.35) * (1.0 - smoothstep(0.6, 1.5, hd)) * uSeal * 1.4;`);
  };
  m.customProgramCacheKey = () => 'j3d-wall';
  return m;
}

/* ------------------------------------------------- red blood cells */
function rbcGeometry() {
  // Evans–Fung biconcave profile (normalised): z(r) = 0.5*sqrt(1-r^2)*(c0 + c2 r^2 + c4 r^4)
  const pts = [], N = 14;
  const z = (r) => 0.5 * Math.sqrt(Math.max(0, 1 - r * r)) * (0.207 + 2.003 * r * r - 1.123 * r ** 4) * 1.15 + 0.012;
  for (let i = 0; i <= N; i++) { const r = Math.sin((i / N) * Math.PI / 2); pts.push(new THREE.Vector2(Math.max(0.001, r), z(r))); }
  for (let i = N - 1; i >= 0; i--) { const r = Math.sin((i / N) * Math.PI / 2); pts.push(new THREE.Vector2(Math.max(0.001, r), -z(r))); }
  const g = new THREE.LatheGeometry(pts, 28);
  g.computeVertexNormals();
  return g;
}
export class CellFlow {
  /* o: { table, R, max, geo, mat, scale:[a,b], fill, seed, u0, u1, hue } */
  constructor(o) {
    Object.assign(this, { table: o.table, R: o.R, max: o.max, fill: o.fill ?? 0.78, u0: o.u0 ?? 0, u1: o.u1 ?? 1 });
    this.mesh = new THREE.InstancedMesh(o.geo, o.mat, o.max);
    this.mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage); this.mesh.frustumCulled = false;
    const r = rng(o.seed || 7), n = o.max, sc = o.scale || [0.55, 0.7];
    this.u = new Float32Array(n); this.rf = new Float32Array(n); this.th = new Float32Array(n); this.sf = new Float32Array(n);
    this.sc = new Float32Array(n); this.ang = new Float32Array(n); this.spin = new Float32Array(n); this.ax = [];
    const c = new THREE.Color();
    for (let i = 0; i < n; i++) {
      this.u[i] = lerp(this.u0, this.u1, r()); this.rf[i] = Math.sqrt(lerp(o.core || 0, 1, r())); this.th[i] = r() * TAU;
      this.sf[i] = (1.15 - 0.5 * this.rf[i] * this.rf[i]) * (0.9 + 0.2 * r());
      this.sc[i] = lerp(sc[0], sc[1], r()); this.ang[i] = r() * TAU; this.spin[i] = (r() - 0.5) * 3;
      this.ax.push(randDir(r));
      c.setHSL((o.hue ?? 0.995) + (r() - 0.5) * 0.02, 0.88, 0.3 + r() * 0.1);
      this.mesh.setColorAt(i, c);
    }
    this._P = new THREE.Vector3(); this._N = new THREE.Vector3(); this._B = new THREE.Vector3();
    this._q = new THREE.Quaternion(); this._s = new THREE.Vector3(); this._m = new THREE.Matrix4();
  }
  update(dt, speed, density, radiusScale = 1) {
    const n = Math.max(0, Math.min(this.max, Math.floor(this.max * density)));
    this.mesh.count = n; if (!n) return;
    const L = this.table.length, span = this.u1 - this.u0, P = this._P, N = this._N, B = this._B;
    for (let i = 0; i < n; i++) {
      let u = this.u[i] + dt * speed * this.sf[i] / L;
      if (u > this.u1) u -= span; this.u[i] = u;
      this.th[i] += dt * 0.15 * this.spin[i];
      this.ang[i] += dt * this.spin[i];
      this.table.sample(u, P, N, B);
      const r = this.rf[i] * this.fill * this.R * radiusScale, th = this.th[i];
      P.addScaledVector(N, Math.cos(th) * r).addScaledVector(B, Math.sin(th) * r);
      this._q.setFromAxisAngle(this.ax[i], this.ang[i]);
      const s = this.sc[i]; this._s.set(s, s, s);
      this._m.compose(P, this._q, this._s); this.mesh.setMatrixAt(i, this._m);
    }
    this.mesh.instanceMatrix.needsUpdate = true;
  }
}

/* average normals across duplicated seam/pole vertices (smooth deformed spheres) */
function smoothSeams(g) {
  g.computeVertexNormals();
  const p = g.attributes.position, nrm = g.attributes.normal, map = new Map();
  for (let i = 0; i < p.count; i++) {
    const k = `${p.getX(i).toFixed(4)},${p.getY(i).toFixed(4)},${p.getZ(i).toFixed(4)}`;
    let e = map.get(k); if (!e) { e = { n: new THREE.Vector3(), ids: [] }; map.set(k, e); }
    e.n.x += nrm.getX(i); e.n.y += nrm.getY(i); e.n.z += nrm.getZ(i); e.ids.push(i);
  }
  for (const e of map.values()) { if (e.ids.length < 2) continue; e.n.normalize(); for (const i of e.ids) nrm.setXYZ(i, e.n.x, e.n.y, e.n.z); }
  nrm.needsUpdate = true; return g;
}
function deformSphere(geo, fn) {
  const p = geo.attributes.position, d = new THREE.Vector3(), o = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) { d.fromBufferAttribute(p, i).normalize(); fn(d, o); p.setXYZ(i, o.x, o.y, o.z); }
  return smoothSeams(geo);
}

/* ================================================================ ACTORS */
const ACTORS = {};
export function registerActor(type, factory) { ACTORS[type] = factory; }

class BaseActor {
  constructor(cfg, ctx, defaults) {
    this.cfg = cfg; this.ctx = ctx; this.group = new THREE.Group();
    if (cfg.position) this.group.position.fromArray(cfg.position);
    this.defaults = Object.assign({ on: 0 }, defaults, cfg.defaults || {});
    this.p = Object.assign({}, this.defaults);
    this.anchors = {};
  }
  anchor(id, out) {
    const a = this.anchors[id];
    if (!a) return out.copy(this.group.position);
    return out.copy(typeof a === 'function' ? a() : a).applyMatrix4(this.group.matrixWorld);
  }
}

/* ---------- vesselTree: artery trunk + organ branches + bleeding + IV lines
   params: radius, pulse, density, speed, glow, tear (0..1 hole), bleed (0..1 escaping cells), seal,
           baro (baroreceptor ring), symp (sympathetic sparks), ivBlood, ivFluid (IV lines 0..1),
           '<branch>.glow', '<branch>.radius', '<branch>.flow'
   anchors: center, tear, baro, ivBlood, ivFluid, <branch> (tip), '<branch>Mid' */
class VesselTree extends BaseActor {
  constructor(cfg, ctx) {
    const d = { radius: 1, pulse: 0.05, density: 1, speed: 12, glow: 1, fres: 1, envI: 0.9, tear: 0, bleed: 0, seal: 0, baro: 0, symp: 0, ivBlood: 0, ivFluid: 0 };
    for (const b of cfg.branches || []) { d[b.id + '.glow'] = 1; d[b.id + '.radius'] = 1; d[b.id + '.flow'] = 1; }
    super(cfg, ctx, d);
    const R = this.R = cfg.radius || 3, S = ctx.shared;
    const trunk = new THREE.CatmullRomCurve3(cfg.trunk.map(V3), false, 'centripetal');
    const T = this.trunk = new CurveTable(trunk, 600);
    this.wallMat = makeWallMaterial({ R, length: T.length, color: cfg.color || '#9c0f1c', bump: texClone(S.wallBump, Math.round(T.length / 6), 4), bumpScale: 1.4, flare: 0 });
    const tube = new THREE.Mesh(new THREE.TubeGeometry(trunk, 700, R, 56, false), this.wallMat);
    this.group.add(tube);
    const q = ctx.quality;
    this.flow = new CellFlow({ table: T, R, max: cfg.cells || 700, geo: S.rbcGeo, mat: S.rbcMat, scale: [0.5, 0.62], fill: 0.82, seed: 11, core: 0.14 });
    this.group.add(this.flow.mesh);
    // plasma motes (platelets / glints)
    this.motes = new GlowPoints(260, ctx, { color: '#ffb0a0', size: 0.18 });
    this.moteU = new Float32Array(260); this.moteR = new Float32Array(260); this.moteT = new Float32Array(260);
    { const r = rng(5); for (let i = 0; i < 260; i++) { this.moteU[i] = r(); this.moteR[i] = Math.sqrt(r()) * 0.85; this.moteT[i] = r() * TAU; this.motes.size[i] = 0.08 + r() * 0.16; this.motes.alpha[i] = 0.35 + r() * 0.4; } }
    this.group.add(this.motes.points);
    // branches
    this.branches = [];
    const P = new THREE.Vector3(), Tg = new THREE.Vector3();
    for (const b of cfg.branches || []) {
      T.sample(b.u, P, null, null, Tg);
      const dir = V3(b.dir).normalize(), bend = V3(b.bend || [0, 0, 0]), L = b.length || 26, r = b.radius || 1.4;
      const s = P.clone().addScaledVector(dir, R * 0.55);
      const pts = [s, s.clone().addScaledVector(dir, L * 0.3).addScaledVector(Tg, L * 0.08).addScaledVector(bend, 0.15),
        s.clone().addScaledVector(dir, L * 0.65).addScaledVector(bend, 0.6), s.clone().addScaledVector(dir, L).add(bend)];
      const curve = new THREE.CatmullRomCurve3(pts, false, 'centripetal');
      const tb = new CurveTable(curve, 160);
      const mat = makeWallMaterial({ R: r, length: tb.length, color: cfg.color || '#9c0f1c', bump: texClone(S.wallBump, Math.round(tb.length / 5), 2), bumpScale: 1.2, flare: 0.9, taper: 0.75, waveLen: 26 });
      const mesh = new THREE.Mesh(new THREE.TubeGeometry(curve, 140, r, 28, false), mat);
      this.group.add(mesh);
      // twigs
      const r2 = rng(b.id.length * 31 + 3);
      for (let k = 0; k < 3; k++) {
        const u = 0.5 + k * 0.14; const a = tb.sample(u, new THREE.Vector3());
        const td = randDir(r2).multiplyScalar(0.8).add(dir).normalize();
        const tw = new THREE.CatmullRomCurve3([a, a.clone().addScaledVector(td, 3.5), a.clone().addScaledVector(td, 7).add(randDir(r2).multiplyScalar(1.5))]);
        const twm = makeWallMaterial({ R: r * 0.45, length: tw.getLength(), color: cfg.color || '#9c0f1c', taper: 0.85, flare: 0.6, waveLen: 20 });
        const twMesh = new THREE.Mesh(new THREE.TubeGeometry(tw, 30, r * 0.45, 12, false), twm);
        this.group.add(twMesh); mat.userData.twigs = (mat.userData.twigs || []).concat(twm);
      }
      const flow = new CellFlow({ table: tb, R: r, max: b.cells || 70, geo: S.rbcGeo, mat: S.rbcMat, scale: [0.42, 0.5], fill: 0.6, seed: b.u * 1000 | 0, u0: 0.02, u1: 0.66 });
      this.group.add(flow.mesh);
      const glow = new GlowPoints(1, ctx, { color: b.color || '#ff6070', size: b.glowSize || 16 });
      glow.setPos(0, tb.sample(0.92, new THREE.Vector3())); glow.commit(1); this.group.add(glow.points);
      const base = new THREE.Color(cfg.color || '#9c0f1c');
      this.branches.push({ id: b.id, mat, flow, glow, tb, base, glowCol: new THREE.Color(b.color || '#ff6070') });
      this.anchors[b.id] = tb.sample(0.97, new THREE.Vector3());
      this.anchors[b.id + 'Mid'] = tb.sample(0.45, new THREE.Vector3());
    }
    // tear
    const tr = cfg.tear || { u: 0.5, dir: [0, 0, 1], len: 2.4, wid: 2 };
    const tdir = V3(tr.dir).normalize();
    this.tearU = tr.u; this.tearV = T.angleOf(tr.u, tdir);
    this.wallMat.userData.u.uHole.value.set(tr.u, this.tearV, (tr.len / 2) / T.length, (tr.wid / 2) / (TAU * R));
    this.tearDir = T.radial(tr.u, this.tearV, new THREE.Vector3());
    this.tearP = T.sample(tr.u, new THREE.Vector3());
    this.anchors.tear = () => this._tmpA.copy(this.tearP).addScaledVector(this.tearDir, R * this.p.radius);
    this._tmpA = new THREE.Vector3();
    // escaping cells
    this.escMax = 160;
    this.esc = new THREE.InstancedMesh(S.rbcGeo, S.rbcMat, this.escMax); this.esc.frustumCulled = false;
    this.esc.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.escP = []; this.escV = []; this.escLife = new Float32Array(this.escMax).fill(-1); this.escAx = []; this.escS = new Float32Array(this.escMax);
    { const r = rng(99), c = new THREE.Color(); for (let i = 0; i < this.escMax; i++) { this.escP.push(new THREE.Vector3()); this.escV.push(new THREE.Vector3()); this.escAx.push(randDir(r)); this.escS[i] = 0.55 + r() * 0.2; c.setHSL(0.995, 0.85, 0.3 + r() * 0.08); this.esc.setColorAt(i, c); } }
    this.esc.count = 0; this.escAcc = 0; this.escNext = 0; this.escRng = rng(3);
    this.group.add(this.esc);
    // a soft red haze where blood pools outside the tear
    this.haze = new GlowPoints(1, ctx, { color: '#ff1a1a', size: 22, boost: 0.5 });
    this.haze.setPos(0, this.tearP.clone().addScaledVector(this.tearDir, R * 3)); this.haze.commit(1);
    this.group.add(this.haze.points);
    // baroreceptor ring + sympathetic sparks
    const bu = cfg.baroU ?? 0.25; this.baroU = bu;
    const bP = T.sample(bu, new THREE.Vector3()), bT = new THREE.Vector3(); T.sample(bu, null, null, null, bT);
    this.baroMat = new THREE.MeshStandardMaterial({ color: '#ffd166', emissive: '#ffb020', emissiveIntensity: 0, transparent: true, opacity: 0, roughness: 0.3 });
    this.baro = new THREE.Mesh(new THREE.TorusGeometry(R * 1.12, 0.22, 12, 64), this.baroMat);
    this.baro.position.copy(bP); this.baro.lookAt(bP.clone().add(bT)); this.group.add(this.baro);
    this.anchors.baro = bP.clone().add(new THREE.Vector3(0, R * 1.3, 0));
    this.spark = new GlowPoints(140, ctx, { color: '#ffd84a', size: 0.7 });
    this.sparkU = new Float32Array(140); this.sparkA = new Float32Array(140);
    { const r = rng(21); for (let i = 0; i < 140; i++) { this.sparkU[i] = r(); this.sparkA[i] = r() * TAU; this.spark.size[i] = 0.5 + r() * 0.6; } }
    this.group.add(this.spark.points);
    // IV lines (blood products = red, crystalloid = clear/blue)
    this.iv = [];
    for (const def of cfg.iv || []) {
      const eP = T.sample(def.u, new THREE.Vector3()); const v = T.angleOf(def.u, V3(def.dir).normalize());
      const rd = T.radial(def.u, v, new THREE.Vector3());
      const entry = eP.clone().addScaledVector(rd, R * 0.6), out = V3(def.out);
      const curve = new THREE.CatmullRomCurve3([entry.clone().addScaledVector(out, 16).addScaledVector(rd, R * 4), entry.clone().addScaledVector(rd, R * 3).addScaledVector(out, 4), entry.clone().addScaledVector(rd, R * 1.3), entry.clone()], false, 'centripetal');
      const tb = new CurveTable(curve, 120);
      const mat = new THREE.MeshPhysicalMaterial({ color: '#e8f4ff', roughness: 0.08, transmission: 0, transparent: true, opacity: 0.22, clearcoat: 1, emissive: def.kind === 'blood' ? '#ff2a2a' : '#4ab8ff', emissiveIntensity: 0.15, depthWrite: false, side: THREE.DoubleSide });
      const mesh = new THREE.Mesh(new THREE.TubeGeometry(curve, 80, 0.55, 16, false), mat);
      const g = new THREE.Group(); g.add(mesh);
      let flow = null, pts = null;
      if (def.kind === 'blood') { flow = new CellFlow({ table: tb, R: 0.55, max: 60, geo: S.rbcGeo, mat: S.rbcMat, scale: [0.3, 0.36], fill: 0.35, seed: 77, hue: 0.99 }); g.add(flow.mesh); }
      else { pts = new GlowPoints(90, ctx, { color: '#9fdcff', size: 0.55 }); pts.u = new Float32Array(90).map(() => Math.random()); g.add(pts.points); }
      this.group.add(g);
      this.iv.push({ key: def.kind === 'blood' ? 'ivBlood' : 'ivFluid', g, mat, flow, pts, tb });
      this.anchors[def.kind === 'blood' ? 'ivBlood' : 'ivFluid'] = tb.sample(def.labelU ?? 0.5, new THREE.Vector3());
    }
    // center anchor
    const box = new THREE.Box3().setFromObject(tube); this.anchors.center = box.getCenter(new THREE.Vector3());
    this._v = new THREE.Vector3(); this._q = new THREE.Quaternion(); this._s = new THREE.Vector3(); this._m = new THREE.Matrix4(); this._N = new THREE.Vector3(); this._B = new THREE.Vector3();
  }
  rail() { return this.trunk; }
  reset() { this.escLife.fill(-1); this.escAcc = 0; }
  update(dt, ctx) {
    const p = this.p, q = ctx.quality.cells, ph = ctx.beat.phase * TAU, t = ctx.time;
    const wu = this.wallMat.userData.u;
    wu.uScale.value = p.radius; wu.uPulseAmp.value = p.pulse; wu.uPhase.value = ph;
    wu.uHoleOpen.value = p.tear; wu.uSeal.value = p.seal;
    this.wallMat.emissiveIntensity = p.glow; wu.uPulseGlow.value = 0.5 * p.glow; wu.uFresAmt.value = 0.7 * p.glow * p.fres; this.wallMat.envMapIntensity = p.envI;
    const beatBoost = 1 + 0.35 * Math.pow(Math.max(0, Math.sin(ph)), 4);
    this.flow.update(dt, p.speed * beatBoost, p.density * q, p.radius);
    // motes
    const P = this._v, N = this._N, B = this._B, mn = Math.floor(260 * Math.min(1, p.density * 1.2) * Math.max(0.5, q));
    for (let i = 0; i < mn; i++) {
      this.moteU[i] = (this.moteU[i] + dt * p.speed * 1.1 * beatBoost / this.trunk.length) % 1;
      this.trunk.sample(this.moteU[i], P, N, B); const r = this.moteR[i] * this.R * p.radius;
      P.addScaledVector(N, Math.cos(this.moteT[i]) * r).addScaledVector(B, Math.sin(this.moteT[i]) * r); this.motes.setPos(i, P);
    }
    this.motes.commit(mn);
    // branches
    for (const b of this.branches) {
      const g = p[b.id + '.glow'], rs = p[b.id + '.radius'], fl = p[b.id + '.flow'];
      const u = b.mat.userData.u; u.uScale.value = rs; u.uPulseAmp.value = p.pulse * g; u.uPhase.value = ph - 1.2;
      b.mat.color.copy(b.base).lerp(_ca.set('#2a1418'), (1 - g) * 0.75);
      b.mat.emissiveIntensity = 0.25 + 0.75 * g; u.uPulseGlow.value = 0.6 * g; u.uFresAmt.value = 0.2 + 0.6 * g;
      for (const tw of b.mat.userData.twigs || []) { tw.color.copy(b.mat.color); tw.emissiveIntensity = b.mat.emissiveIntensity; tw.userData.u.uScale.value = rs; tw.userData.u.uFresAmt.value = u.uFresAmt.value; tw.userData.u.uPhase.value = ph - 2; tw.userData.u.uPulseAmp.value = p.pulse * g; }
      b.flow.update(dt, p.speed * 0.6 * (0.3 + 0.7 * g) * beatBoost, fl * p.density * q, rs);
      b.glow.alpha[0] = 0.12 + 0.6 * g * (0.85 + 0.15 * Math.sin(ph)); b.glow.commit(1);
    }
    // escaping cells
    const rr = this.escRng;
    if (p.bleed > 0.01 && dt > 0) {
      this.escAcc += dt * 55 * p.bleed;
      while (this.escAcc >= 1) {
        this.escAcc -= 1; const i = this.escNext; this.escNext = (this.escNext + 1) % this.escMax;
        const hole = this.anchor('tear', this._v); this.group.worldToLocal(hole);
        this.escP[i].copy(hole).addScaledVector(this.tearDir, -0.6).add(randDir(rr).multiplyScalar(0.7));
        this.escV[i].copy(this.tearDir).multiplyScalar(4 + rr() * 6).add(randDir(rr).multiplyScalar(2.6));
        this.trunk.sample(this.tearU, null, null, null, this._N); this.escV[i].addScaledVector(this._N, 2.5);
        this.escLife[i] = 0;
      }
    }
    let ec = 0;
    for (let i = 0; i < this.escMax; i++) {
      if (this.escLife[i] < 0) continue;
      this.escLife[i] += dt; const L = this.escLife[i];
      if (L > 3.2) { this.escLife[i] = -1; continue; }
      this.escV[i].multiplyScalar(1 - dt * 0.6); this.escV[i].y -= dt * 2.2;
      this.escP[i].addScaledVector(this.escV[i], dt);
      const s = this.escS[i] * (L < 0.15 ? L / 0.15 : 1) * (1 - smooth((L - 2.4) / 0.8));
      this._q.setFromAxisAngle(this.escAx[i], L * 3 + i); this._s.set(s, s, s);
      this._m.compose(this.escP[i], this._q, this._s); this.esc.setMatrixAt(ec++, this._m);
    }
    this.esc.count = ec; this.esc.instanceMatrix.needsUpdate = true;
    this.haze.alpha[0] = 0.55 * smooth(p.bleed * 2) * (0.8 + 0.2 * Math.sin(t * 2)); this.haze.commit(1);
    // baroreceptors + sympathetic sparks
    this.baro.visible = p.baro > 0.01;
    this.baroMat.opacity = Math.min(1, p.baro * 1.2); this.baroMat.emissiveIntensity = p.baro * (1.5 + 1.5 * Math.max(0, Math.sin(t * 9)));
    this.baro.scale.setScalar(p.radius);
    const sn = Math.floor(140 * p.symp);
    for (let i = 0; i < sn; i++) {
      this.sparkU[i] += dt * 0.22; if (this.sparkU[i] > 1) this.sparkU[i] -= 1;
      const u = this.baroU + this.sparkU[i] * (1 - this.baroU) * 0.98;
      this.trunk.sample(u, P, N, B); const a = this.sparkA[i] + u * 30, r = this.R * p.radius * 1.12;
      P.addScaledVector(N, Math.cos(a) * r).addScaledVector(B, Math.sin(a) * r); this.spark.setPos(i, P);
      this.spark.alpha[i] = 0.9 * Math.sin(Math.PI * this.sparkU[i]);
    }
    this.spark.commit(sn);
    // IV lines
    for (const iv of this.iv) {
      const v = p[iv.key]; iv.g.visible = v > 0.01;
      if (!iv.g.visible) continue;
      iv.mat.opacity = 0.22 * v;
      if (iv.flow) iv.flow.update(dt, 9, v * Math.max(0.6, q), 1);
      if (iv.pts) {
        const pt = iv.pts, n = Math.floor(90 * v);
        for (let i = 0; i < n; i++) {
          pt.u[i] = (pt.u[i] + dt * 0.5) % 1; iv.tb.sample(pt.u[i], P, N, B);
          const a = i * 2.39, r = 0.25 * ((i * 7) % 5) / 5; P.addScaledVector(N, Math.cos(a) * r).addScaledVector(B, Math.sin(a) * r);
          pt.setPos(i, P); pt.alpha[i] = 0.8;
        }
        pt.commit(n);
      }
    }
  }
}
registerActor('vesselTree', (c, x) => new VesselTree(c, x));

/* ---------- heart: procedural beating heart
   params: fill (diastolic size 0..1.1), amp (contraction 0..1.5), glow, sv (ejection glow 0..1), dusky (0..1 dim/blue tint)
   anchors: center, apex, aorta, lv, rv, ra */
function heartShape(d, out) {
  const y = d.y, phi = Math.atan2(d.z, d.x);
  const top = smooth((y + 1) / 1.35);
  let s = 0.3 + 0.7 * Math.pow(top, 0.7);
  s *= 1 - 0.2 * smooth((y - 0.45) / 0.55);
  const wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));
  const g1 = wrap(phi - (1.25 + 0.32 * y)), g2 = wrap(phi - (-1.75 - 0.2 * y)), gw = 0.15;
  s *= 1 - 0.05 * Math.exp(-(g1 * g1) / (gw * gw)) * smooth((0.9 - Math.abs(y)) / 0.4);
  s *= 1 - 0.035 * Math.exp(-(g2 * g2) / (gw * gw)) * smooth((0.9 - Math.abs(y)) / 0.4);
  s *= 1 + 0.07 * Math.cos(phi - 0.25) * (1 - 0.4 * top);
  s *= 1 + 0.014 * Math.sin(d.x * 7 + d.y * 5) + 0.01 * Math.sin(d.z * 9 - d.y * 6);
  return out.set(d.x * s, y * 1.25, d.z * s * 0.86);
}
function blobShape(seed, sx, sy, sz, amp = 0.06) {
  return (d, out) => {
    const n = 1 + amp * Math.sin(d.x * 5 + seed) * Math.sin(d.y * 4 + seed * 2) + amp * 0.6 * Math.sin(d.z * 7 - seed);
    return out.set(d.x * sx * n, d.y * sy * n, d.z * sz * n);
  };
}
class Heart extends BaseActor {
  constructor(cfg, ctx) {
    super(cfg, ctx, { fill: 1, amp: 1, glow: 1, sv: 1, dusky: 0 });
    const S = ctx.shared;
    const muscleTex = fibreTexture(4); muscleTex.repeat.set(3, 2);
    this.muscle = new THREE.MeshPhysicalMaterial({ color: '#8a1220', roughness: 0.34, clearcoat: 1, clearcoatRoughness: 0.2, sheen: 0.7, sheenColor: new THREE.Color('#ff7080'), sheenRoughness: 0.4, emissive: new THREE.Color('#3a0510'), emissiveIntensity: 1, bumpMap: muscleTex, bumpScale: 2.2, envMapIntensity: 1 });
    this.atriumMat = this.muscle.clone(); this.atriumMat.color.set('#6e0f22'); this.atriumMat.bumpMap = muscleTex;
    const heart = this.heart = new THREE.Group(); heart.rotation.set(0.08, -0.3, 0.04); this.group.add(heart);
    const pivot = new THREE.Group(); pivot.position.set(0, 0.95, 0); pivot.rotation.set(0.15, 0, 0.42); heart.add(pivot);
    const vent = this.vent = new THREE.Mesh(deformSphere(new THREE.SphereGeometry(1, 96, 72), heartShape), this.muscle);
    vent.position.set(0, -0.95, 0); pivot.add(vent); this.vs = 1.12;
    // atria + auricles
    this.atria = new THREE.Group(); heart.add(this.atria);
    const addBlob = (pos, sc, seed) => { const m = new THREE.Mesh(deformSphere(new THREE.SphereGeometry(1, 48, 36), blobShape(seed, sc[0], sc[1], sc[2])), this.atriumMat); m.position.fromArray(pos); this.atria.add(m); return m; };
    addBlob([-0.72, 1.0, 0.0], [0.62, 0.52, 0.6], 1.3);
    addBlob([0.42, 1.12, -0.45], [0.58, 0.44, 0.55], 2.1);
    addBlob([-0.52, 1.1, 0.5], [0.36, 0.2, 0.26], 3.7).rotation.set(0.3, 0.4, 0.4);
    addBlob([0.7, 1.05, 0.28], [0.32, 0.17, 0.22], 4.9).rotation.set(-0.2, -0.5, -0.5);
    // great vessels
    const tube = (pts, r, mat, seg = 80) => { const c = new THREE.CatmullRomCurve3(pts.map(V3)); const m = new THREE.Mesh(new THREE.TubeGeometry(c, seg, r, 24, false), mat); heart.add(m); return { c, m }; };
    const aortaPts = [[-0.1, 0.8, 0.12], [-0.22, 1.7, 0.18], [-0.1, 2.4, -0.05], [0.35, 2.5, -0.5], [0.6, 2.0, -0.95], [0.5, 1.0, -1.3], [0.42, -0.9, -1.35]];
    const ac = new THREE.CatmullRomCurve3(aortaPts.map(V3));
    this.aortaMat = makeWallMaterial({ R: 0.28, length: ac.getLength(), color: '#b0141f', emissive: '#300408', bump: texClone(S.wallBump, 4, 1), bumpScale: 0.6, waveLen: 2.2, pulseGlow: 1.2, side: THREE.FrontSide, fresAmt: 0.5 });
    heart.add(new THREE.Mesh(new THREE.TubeGeometry(ac, 120, 0.28, 32, false), this.aortaMat));
    const vesMat = makeWallMaterial({ R: 0.14, length: 1, color: '#a8121e', emissive: '#300408', side: THREE.FrontSide, fresAmt: 0.4 });
    [[[-0.02, 2.45, -0.1], [-0.1, 3.2, -0.05]], [[0.25, 2.6, -0.3], [0.28, 3.3, -0.35]], [[0.5, 2.5, -0.55], [0.65, 3.2, -0.6]]].forEach((p) => tube([p[0], [lerp(p[0][0], p[1][0], 0.5), lerp(p[0][1], p[1][1], 0.5), p[0][2]], p[1]], 0.12, vesMat, 20));
    const blueMat = makeWallMaterial({ R: 0.3, length: 4, color: '#2a2e7a', emissive: '#06082a', sheen: '#5060c0', fres: '#3040c0', pulseCol: '#3040c0', side: THREE.FrontSide, fresAmt: 0.3, env: 0.5, bump: texClone(S.wallBump, 2, 1), bumpScale: 0.5 });
    tube([[0.2, 0.75, 0.5], [0.28, 1.45, 0.45], [0.32, 1.8, 0.12], [0.8, 1.85, -0.4], [1.25, 1.8, -0.7]], 0.24, blueMat);
    tube([[0.32, 1.78, 0.1], [-0.3, 1.85, -0.45], [-1.0, 1.8, -0.65]], 0.2, blueMat, 40);
    tube([[-0.78, 1.0, -0.1], [-0.82, 1.9, -0.15], [-0.85, 2.9, -0.2]], 0.22, blueMat, 40);
    tube([[-0.62, -0.2, -0.3], [-0.66, -0.9, -0.35], [-0.7, -1.8, -0.4]], 0.22, blueMat, 30);
    // coronary arteries + veins on the ventricle surface
    const corA = new THREE.MeshPhysicalMaterial({ color: '#d0202e', emissive: '#ff1a2a', emissiveIntensity: 0.5, roughness: 0.25, clearcoat: 1 });
    const corV = new THREE.MeshPhysicalMaterial({ color: '#4050c8', emissive: '#2030a0', emissiveIntensity: 0.35, roughness: 0.3, clearcoat: 1 });
    this.corA = corA;
    const surf = (phi, y, lift = 1.015) => { const r = Math.sqrt(Math.max(0, 1 - y * y)); return heartShape(new THREE.Vector3(Math.cos(phi) * r, y, Math.sin(phi) * r), new THREE.Vector3()).multiplyScalar(lift); };
    const coronary = (fn, y0, y1, n, r, mat) => { const pts = []; for (let i = 0; i <= n; i++) { const y = lerp(y0, y1, i / n); pts.push(surf(fn(y, i / n), y)); } vent.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), n * 4, r, 8, false), mat)); };
    coronary((y) => 1.25 + 0.32 * y, 0.8, -0.93, 14, 0.04, corA); // LAD
    coronary((y) => 1.33 + 0.32 * y, 0.75, -0.6, 12, 0.028, corV); // great cardiac vein
    coronary((y, f) => lerp(1.15, 0.35, f), 0.45, -0.35, 10, 0.028, corA); // diagonal 1
    coronary((y, f) => lerp(1.08, 0.45, f), 0.1, -0.7, 10, 0.024, corA); // diagonal 2
    const ring = (y, a0, a1, r, mat, lift) => { const pts = []; for (let i = 0; i <= 16; i++) pts.push(surf(lerp(a0, a1, i / 16), y, lift)); vent.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 64, r, 8, false), mat)); };
    ring(0.74, 1.2, -1.6, 0.04, corA, 1.02); // circumflex
    ring(0.72, 1.45, 3.7, 0.042, corA, 1.02); // RCA
    coronary((y, f) => lerp(2.3, 2.0, f), 0.7, -0.5, 10, 0.026, corA); // acute marginal
    coronary((y, f) => lerp(-0.3, 0.1, f), 0.72, -0.55, 10, 0.026, corA); // obtuse marginal
    // ejection glints leaving through the aorta
    this.ej = new GlowPoints(60, ctx, { color: '#ff5040', size: 0.16 });
    this.ejU = new Float32Array(60).fill(-1); this.ejC = ac; this.ejNext = 0; heart.add(this.ej.points);
    this.anchors.center = new THREE.Vector3(0, 0.6, 0);
    this._t = new THREE.Vector3();
    this.anchors.apex = () => vent.localToWorld(this._t.set(0.0, -1.2, 0.1)).sub(this.group.position);
    this.anchors.aorta = () => heart.localToWorld(this._t.set(0.2, 2.6, -0.3)).sub(this.group.position);
    this.anchors.lv = () => vent.localToWorld(this._t.set(0.55, -0.1, 0.75)).sub(this.group.position);
    this.anchors.ra = () => heart.localToWorld(this._t.set(-1.1, 1.0, 0.3)).sub(this.group.position);
    this.lastPhase = 0;
  }
  anchor(id, out) {
    const a = this.anchors[id]; if (!a) return out.copy(this.group.position);
    this.group.updateMatrixWorld(true);
    if (typeof a === 'function') return out.copy(a()).add(this.group.position);
    return out.copy(a).applyMatrix4(this.group.matrixWorld);
  }
  update(dt, ctx) {
    const p = this.p, ph = ctx.beat.phase;
    const c = smooth(ph / 0.1) * (1 - smooth((ph - 0.2) / 0.25));          // ventricular systole
    const ca = smooth((ph - 0.78) / 0.08) * (1 - smooth((ph - 0.88) / 0.1)); // atrial kick
    const k = 0.12 * p.amp * c, f = p.fill;
    const fv = f * this.vs; this.vent.scale.set(fv * (1 - k), fv * (1 - k * 0.5), fv * (1 - k));
    this.vent.rotation.y = -0.06 * c * p.amp;
    this.atria.scale.setScalar(0.92 + 0.08 * f - 0.1 * ca);
    const dusk = p.dusky;
    this.muscle.color.set('#8a1220').lerp(_ca.set('#40243a'), dusk * 0.6);
    this.muscle.emissiveIntensity = (0.8 + 1.6 * c) * p.glow * (1 - 0.5 * dusk);
    this.atriumMat.emissiveIntensity = (0.8 + 1.2 * ca) * p.glow;
    this.corA.emissiveIntensity = (0.35 + 0.9 * c) * p.glow;
    const au = this.aortaMat.userData.u; au.uPhase.value = ph * TAU * 1.0; au.uPulseAmp.value = 0.1 * p.sv; au.uPulseGlow.value = 1.4 * p.sv;
    // ejection glints
    if (dt > 0 && this.lastPhase > ph) { const n = Math.round(4 + 22 * p.sv); for (let i = 0; i < n; i++) { this.ejU[this.ejNext] = -i * 0.012; this.ejNext = (this.ejNext + 1) % 60; } }
    this.lastPhase = ph;
    let n = 0; const P = this._t;
    for (let i = 0; i < 60; i++) {
      if (this.ejU[i] === -1) continue;
      this.ejU[i] += dt * 0.55; const u = this.ejU[i];
      if (u > 1) { this.ejU[i] = -1; continue; } if (u < 0) continue;
      this.ejC.getPointAt(u, P); P.x += Math.sin(i * 3.1) * 0.12; P.z += Math.cos(i * 1.7) * 0.12;
      this.ej.setPos(n, P); this.ej.alpha[n] = 0.9 * (1 - u); this.ej.size[n] = 0.16; n++;
    }
    this.ej.commit(n);
  }
}
registerActor('heart', (c, x) => new Heart(c, x));

/* ---------- tissueCell: a cell with nucleus + mitochondria fed by a capillary
   params: o2 (0..1 delivery), mito (0..1 energy glow), lactate (0..1), influx (Na+/water 0..1),
           swell (0..1), rupture (neighbour cell 0..1), flow (capillary RBCs 0..1)
   anchors: center, o2, mito, lactate, influx, nucleus, neighbor, capillary */
const MEM_VS = `
uniform float uTime, uWobble, uScale;
varying vec3 vN; varying vec3 vV; varying float vFogDepth;
void main(){
  vec3 p = position;
  float n = sin(p.x * 1.7 + uTime * 1.3) * sin(p.y * 1.9 - uTime * 1.1) * sin(p.z * 1.5 + uTime * 0.9);
  p = p * uScale + normal * n * uWobble;
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); vFogDepth = -mv.z;
  gl_Position = projectionMatrix * mv;
}`;
const MEM_FS = `
uniform vec3 uRim, uCore; uniform float uOpacity, fogDensity;
varying vec3 vN; varying vec3 vV; varying float vFogDepth;
void main(){
  vec3 n = normalize(vN), v = normalize(vV);
  float f = pow(1.0 - abs(dot(n, v)), 2.2);
  vec3 L = normalize(vec3(0.5, 0.8, 0.6)); vec3 H = normalize(L + v);
  float sp = pow(max(dot(n, H), 0.0), 70.0);
  vec3 col = mix(uCore, uRim, f) + vec3(sp) * 0.45;
  float a = (0.07 + 0.8 * f + sp * 0.35) * uOpacity;
  float fg = exp(-fogDensity * fogDensity * vFogDepth * vFogDepth);
  gl_FragColor = vec4(col * fg, a * fg);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;
class TissueCell extends BaseActor {
  constructor(cfg, ctx) {
    super(cfg, ctx, { o2: 1, mito: 1, lactate: 0, influx: 0, swell: 0, wobble: 0.02, rupture: 0, flow: 1 });
    const S = ctx.shared, R = this.R = cfg.radius || 3;
    const r = rng(42);
    const memMat = (rim, core) => new THREE.ShaderMaterial({
      uniforms: THREE.UniformsUtils.merge([THREE.UniformsLib.fog, { uTime: { value: 0 }, uWobble: { value: 0.02 }, uScale: { value: 1 }, uOpacity: { value: 1 }, uRim: { value: new THREE.Color(rim) }, uCore: { value: new THREE.Color(core) } }]),
      vertexShader: MEM_VS, fragmentShader: MEM_FS, transparent: true, depthWrite: false, fog: true
    });
    const nucMat = new THREE.MeshPhysicalMaterial({ color: '#5b3fd0', roughness: 0.3, clearcoat: 1, sheen: 0.8, sheenColor: new THREE.Color('#b0a0ff'), emissive: '#2a1680', emissiveIntensity: 0.8, bumpMap: texClone(S.wallBump, 2, 1), bumpScale: 1.5 });
    this.nucMat = nucMat;
    this.mitoTex = stripeTexture();
    this.mitoMat = new THREE.MeshPhysicalMaterial({ color: '#ff8a3a', roughness: 0.35, clearcoat: 1, emissive: '#ff5a10', emissiveMap: this.mitoTex, emissiveIntensity: 1.2 });
    this.mitoBase = new THREE.Color('#ff8a3a'); this.mitoDead = new THREE.Color('#5a4c48');
    const mitoGeo = new THREE.CapsuleGeometry(0.2, 0.62, 6, 14);
    const makeCell = (pos, rad, nMito, seed) => {
      const g = new THREE.Group(); g.position.fromArray(pos);
      const mem = new THREE.Mesh(new THREE.SphereGeometry(rad, 64, 48), memMat('#ff8fb0', '#3a1030'));
      const inner = new THREE.Mesh(new THREE.SphereGeometry(rad * 0.985, 48, 36), memMat('#ff6a9a', '#12040e'));
      inner.material.side = THREE.BackSide; inner.material.uniforms.uOpacity.value = 0.55;
      const nuc = new THREE.Mesh(deformSphere(new THREE.SphereGeometry(1, 48, 36), blobShape(seed, rad * 0.36, rad * 0.33, rad * 0.35, 0.05)), nucMat);
      nuc.position.set(rad * 0.1, rad * 0.06, -rad * 0.05);
      g.add(nuc); const mitos = [];
      const rr = rng(seed * 13);
      for (let i = 0; i < nMito; i++) {
        const m = new THREE.Mesh(mitoGeo, this.mitoMat);
        let d; do { d = randDir(rr).multiplyScalar(rad * (0.5 + rr() * 0.3)); } while (d.distanceTo(nuc.position) < rad * 0.5);
        m.position.copy(d); m.rotation.set(rr() * 3, rr() * 3, rr() * 3); m.scale.setScalar(rad / 3 * (0.85 + rr() * 0.3));
        g.add(m); mitos.push(m);
      }
      g.add(inner); g.add(mem);
      return { g, mem, inner, nuc, mitos, rad };
    };
    this.main = makeCell([0, 0, 0], R, 9, 3);
    this.group.add(this.main.g);
    this.neighbors = [[-8.2, 1.8, -5], [7.8, -0.4, -5.5], [1.5, 7.2, -8], [-4, -6.5, -7]].map((p, i) => { const c = makeCell(p, R * (0.8 + 0.08 * i), 4, 7 + i); this.group.add(c.g); return c; });
    this.victim = this.neighbors[1];
    // ER / ribosome specks inside main cell
    this.er = new GlowPoints(70, ctx, { color: '#ff9ac0', size: 0.12 });
    for (let i = 0; i < 70; i++) { this.er.setPos(i, randDir(r).multiplyScalar(R * (0.45 + r() * 0.45))); this.er.alpha[i] = 0.5; }
    this.er.commit(70); this.group.add(this.er.points);
    // capillary with RBCs passing by
    const cap = new THREE.CatmullRomCurve3((cfg.capillary || [[-17, -11, 0], [-8, -4.5, 3], [-6.2, 2.5, 3.2], [-8.5, 12, 0]]).map(V3));
    this.capT = new CurveTable(cap, 200);
    this.capMat = makeWallMaterial({ R: 1.05, length: this.capT.length, color: '#c0303c', emissive: '#300008', opacity: 0.42, side: THREE.FrontSide, fresAmt: 1.0, waveLen: 10 });
    this.group.add(new THREE.Mesh(new THREE.TubeGeometry(cap, 160, 1.05, 32, false), this.capMat));
    this.capFlow = new CellFlow({ table: this.capT, R: 1.05, max: 46, geo: S.rbcGeo, mat: S.rbcMat, scale: [0.4, 0.44], fill: 0.2, seed: 8 });
    this.group.add(this.capFlow.mesh);
    // particles
    const mk = (n, col, size) => { const g = new GlowPoints(n, ctx, { color: col, size }); this.group.add(g.points); return g; };
    this.o2 = mk(110, '#8ff4ff', 0.32); this.o2S = []; this.o2E = []; this.o2T = new Float32Array(110);
    const P = new THREE.Vector3();
    for (let i = 0; i < 110; i++) {
      this.capT.sample(0.35 + r() * 0.3, P); this.o2S.push(P.clone().add(randDir(r).multiplyScalar(0.8)));
      const m = this.main.mitos[i % this.main.mitos.length]; this.o2E.push(m.position.clone().add(randDir(r).multiplyScalar(0.3)));
      this.o2T[i] = r();
    }
    this.lac = mk(140, '#d4ff3a', 0.26); this.lacP = [];
    for (let i = 0; i < 140; i++) this.lacP.push(randDir(r).multiplyScalar(R * (0.3 + r() * 0.55)));
    this.na = mk(70, '#c58bff', 0.22); this.h2o = mk(70, '#5ab0ff', 0.38); this.inS = []; this.inT = new Float32Array(70);
    for (let i = 0; i < 70; i++) { const d = randDir(r); d.z = Math.abs(d.z) * 0.6 + 0.3; d.normalize(); this.inS.push(d); this.inT[i] = r(); }
    this.frag = mk(160, '#ff9ab8', 0.2); this.fragD = []; for (let i = 0; i < 160; i++) this.fragD.push(randDir(r));
    this.anchors = {
      center: new THREE.Vector3(), nucleus: this.main.nuc.position.clone(),
      mito: this.main.mitos[2].position.clone(), lactate: new THREE.Vector3(R * 0.45, -R * 0.5, R * 0.6),
      o2: this.capT.sample(0.5, new THREE.Vector3()).lerp(new THREE.Vector3(), 0.35),
      influx: new THREE.Vector3(R * 0.95, R * 0.45, R * 0.6), neighbor: new THREE.Vector3(7.8, 2.0, -5.5),
      capillary: this.capT.sample(0.78, new THREE.Vector3())
    };
    this._v = new THREE.Vector3();
  }
  update(dt, ctx) {
    const p = this.p, t = ctx.time, q = ctx.quality.cells, R = this.R;
    const cu = this.capMat.userData.u; cu.uPhase.value = ctx.beat.phase * TAU; cu.uPulseAmp.value = 0.04;
    this.capFlow.update(dt, 5 * (0.4 + 0.6 * p.flow), p.flow * Math.max(0.5, q), 1);
    const sw = 1 + 0.32 * p.swell, wob = p.wobble + 0.12 * p.swell;
    for (const c of [this.main, ...this.neighbors]) {
      const isMain = c === this.main, isVictim = c === this.victim;
      const s = isMain ? sw : 1 + (isVictim ? 0.25 * p.swell + 0.4 * p.rupture : 0.08 * p.swell);
      for (const m of [c.mem, c.inner]) { const u = m.material.uniforms; u.uTime.value = t + c.rad; u.uScale.value = s; u.uWobble.value = isMain ? wob : 0.03 + (isVictim ? 0.15 * p.swell : 0); }
      if (isVictim) {
        const o = 1 - smooth(p.rupture * 1.6);
        c.mem.material.uniforms.uOpacity.value = o; c.inner.material.uniforms.uOpacity.value = 0.55 * o;
        const ks = Math.max(0.001, 1 - smooth((p.rupture - 0.2) * 1.4)); c.nuc.scale.setScalar(ks); c.mitos.forEach((m) => m.visible = ks > 0.05);
      }
      if (isMain) { c.nuc.scale.setScalar(1 + 0.12 * p.swell); }
    }
    this.mitoMat.emissiveIntensity = 0.15 + 1.4 * p.mito * (0.85 + 0.15 * Math.sin(t * 3));
    this.mitoMat.color.copy(this.mitoDead).lerp(this.mitoBase, p.mito);
    this.main.mitos.forEach((m, i) => { m.position.multiplyScalar(1); m.rotation.x += dt * 0.15 * (i % 2 ? 1 : -1); });
    // O2 from capillary to mitochondria
    const n2 = Math.floor(110 * p.o2), P = this._v;
    for (let i = 0; i < n2; i++) {
      this.o2T[i] = (this.o2T[i] + dt * 0.28) % 1; const f = this.o2T[i];
      P.lerpVectors(this.o2S[i], this.o2E[i], easeSine(f)).multiplyScalar(1).addScaledVector(this.o2E[i], f * (sw - 1));
      P.y += Math.sin(f * Math.PI) * 1.2; this.o2.setPos(i, P); this.o2.alpha[i] = Math.sin(Math.PI * f) * 0.95;
    }
    this.o2.commit(n2);
    // lactate accumulating inside
    const nl = Math.floor(140 * p.lactate);
    for (let i = 0; i < nl; i++) {
      const b = this.lacP[i]; P.copy(b).multiplyScalar(sw);
      P.x += Math.sin(t * 0.9 + i) * 0.15; P.y += Math.cos(t * 0.7 + i * 1.3) * 0.15; this.lac.setPos(i, P); this.lac.alpha[i] = 0.9;
    }
    this.lac.commit(nl);
    // Na+ and water rushing in
    const ni = Math.floor(70 * p.influx);
    for (let i = 0; i < ni; i++) {
      this.inT[i] = (this.inT[i] + dt * 0.35) % 1; const f = this.inT[i], d = this.inS[i];
      const rad = lerp(R * 2.6, R * 0.45, easeSine(f)) * sw;
      P.copy(d).multiplyScalar(rad); this.na.setPos(i, P); this.na.alpha[i] = Math.sin(Math.PI * f);
      P.copy(d).multiplyScalar(rad * 1.08).applyAxisAngle(THREE.Object3D.DEFAULT_UP, 0.25); this.h2o.setPos(i, P); this.h2o.alpha[i] = 0.8 * Math.sin(Math.PI * f);
    }
    this.na.commit(ni); this.h2o.commit(ni);
    // fragments of the dying neighbour
    const rp = p.rupture, nf = rp > 0.02 ? 160 : 0, vc = this.victim;
    for (let i = 0; i < nf; i++) {
      P.copy(this.fragD[i]).multiplyScalar(vc.rad * (1.1 + rp * (1.4 + (i % 7) * 0.25))).add(vc.g.position);
      this.frag.setPos(i, P); this.frag.alpha[i] = 0.9 * Math.sin(Math.PI * clamp(rp * 1.1));
    }
    this.frag.commit(nf);
  }
}
registerActor('tissueCell', (c, x) => new TissueCell(c, x));

/* ---------- dust: drifting specks + soft bokeh for depth.  params: on, alpha */
class Dust extends BaseActor {
  constructor(cfg, ctx) {
    super(cfg, ctx, { alpha: 1 });
    const n = cfg.count || 220, size = cfg.size || 30, r = rng(cfg.seed || 9);
    this.pts = new GlowPoints(n, ctx, { color: cfg.color || '#ff6a7a', size: 0.2 });
    this.base = []; this.ph = new Float32Array(n);
    for (let i = 0; i < n; i++) {
      this.base.push(new THREE.Vector3((r() - 0.5) * size, (r() - 0.5) * size * 0.7, (r() - 0.5) * size));
      const big = r() < 0.12; this.pts.size[i] = big ? 1.2 + r() * 2.2 : 0.06 + r() * 0.14; this.ph[i] = r() * TAU;
      this.pts.alpha[i] = big ? 0.06 + r() * 0.08 : 0.4 + r() * 0.5;
    }
    this.a0 = this.pts.alpha.slice(); this.group.add(this.pts.points); this.n = n;
  }
  update(dt, ctx) {
    const t = ctx.time, P = new THREE.Vector3();
    for (let i = 0; i < this.n; i++) { const b = this.base[i], h = this.ph[i]; P.set(b.x + Math.sin(t * 0.13 + h) * 1.2, b.y + Math.sin(t * 0.17 + h * 2) * 0.9, b.z + Math.cos(t * 0.11 + h) * 1.2); this.pts.setPos(i, P); this.pts.alpha[i] = this.a0[i] * this.p.alpha; }
    this.pts.commit(this.n);
  }
}
registerActor('dust', (c, x) => new Dust(c, x));

/* ================================================================ PLAYER UI */
const STYLE = `
.j3d{position:relative;overflow:hidden;background:#050103;color:#fff;font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;width:100%;height:100%;min-height:300px;-webkit-tap-highlight-color:transparent;isolation:isolate}
.j3d:focus-visible{outline:3px solid #ffd166;outline-offset:-3px}
.j3d button{font:inherit;color:inherit}
.j3d button:focus-visible,.j3d a:focus-visible{outline:3px solid #ffd166;outline-offset:2px}
.j3d-canvas{position:absolute;inset:0;width:100%;height:100%;display:block}
.j3d-vig{position:absolute;inset:0;pointer-events:none;background:radial-gradient(ellipse 75% 70% at 50% 45%,transparent 55%,rgba(0,0,0,.6) 100%)}
.j3d-alarm{position:absolute;inset:0;pointer-events:none;opacity:0;box-shadow:inset 0 0 140px 40px rgba(255,10,30,.85)}
.j3d-fade{position:absolute;inset:0;background:#000;pointer-events:none;opacity:0}
.j3d-flash{position:absolute;inset:0;background:radial-gradient(ellipse at 50% 45%,#fff,#dff4ff 60%,#9fd8ff);pointer-events:none;opacity:0;mix-blend-mode:screen}
.j3d-labels{position:absolute;inset:0;pointer-events:none;overflow:hidden}
.j3d-label{position:absolute;left:0;top:0;width:0;height:0;opacity:0;transition:opacity .5s;color:#fff}
.j3d-label i{position:absolute;left:-4px;top:-4px;width:8px;height:8px;border-radius:50%;background:currentColor;box-shadow:0 0 10px 3px currentColor}
.j3d-label span{position:absolute;bottom:12px;left:0;transform:translateX(-50%);white-space:nowrap;font-size:clamp(11.5px,3vw,15px);font-weight:650;letter-spacing:.01em;padding:3px 10px;border-radius:999px;background:rgba(8,3,6,.8);border:1.5px solid var(--lc,#fff);color:#fff;box-shadow:0 2px 12px rgba(0,0,0,.5)}
.j3d-label span::after{content:"";position:absolute;left:50%;top:100%;width:1px;height:6px;background:var(--lc,#fff)}
.j3d-label.good{--lc:#4be38f;color:#4be38f}.j3d-label.bad{--lc:#ff5468;color:#ff5468}.j3d-label.warn{--lc:#ffc542;color:#ffc542}.j3d-label.info{--lc:#6cc8ff;color:#6cc8ff}.j3d-label.o2{--lc:#8ff4ff;color:#8ff4ff}.j3d-label.lac{--lc:#d4ff3a;color:#d4ff3a}
.j3d-top{position:absolute;top:max(10px,env(safe-area-inset-top));left:12px;right:calc(clamp(136px,34vw,212px) + 22px);display:flex;flex-direction:column;gap:2px;pointer-events:none}
.j3d-top b{font-size:clamp(11px,2.8vw,13px);letter-spacing:.14em;text-transform:uppercase;color:#ff8a98;font-weight:700}
.j3d-top span{font-size:clamp(14px,3.6vw,18px);font-weight:650;text-shadow:0 2px 8px #000}
.j3d-hud{position:absolute;top:max(10px,env(safe-area-inset-top));right:10px;width:clamp(136px,34vw,212px);background:rgba(3,9,10,.8);border:1px solid rgba(90,255,160,.28);border-radius:10px;padding:5px 7px 6px;font-variant-numeric:tabular-nums;box-shadow:0 8px 28px rgba(0,0,0,.55);backdrop-filter:blur(4px);-webkit-backdrop-filter:blur(4px)}
.j3d-hud-head{display:flex;justify-content:space-between;align-items:center;font-size:9.5px;letter-spacing:.14em;color:#8fb3a3;text-transform:uppercase;font-weight:700}
.j3d-hud-head em{font-style:normal;color:#ff3b4e;opacity:0}
.j3d-hud.alarm{animation:j3dalarm .8s steps(2,jump-none) infinite}
.j3d-hud.alarm .j3d-hud-head em{opacity:1}
@keyframes j3dalarm{0%{border-color:#ff2a3d;box-shadow:0 0 22px rgba(255,30,50,.9)}100%{border-color:rgba(255,40,60,.25);box-shadow:0 8px 28px rgba(0,0,0,.55)}}
.j3d-ecg{display:block;width:100%;height:26px;margin:2px 0}
.j3d-row{display:flex;align-items:baseline;gap:4px;width:100%;background:none;border:0;padding:1px 3px;cursor:pointer;border-radius:5px;text-align:left}
.j3d-row:hover{background:rgba(255,255,255,.07)}
.j3d-row[hidden]{display:none}
.j3d-row b{flex:0 0 auto;font-size:10px;color:#9fb0b8;font-weight:700;letter-spacing:.06em;min-width:2.6em}
.j3d-row output{flex:1 1 auto;text-align:right;font-size:clamp(15px,4vw,22px);font-weight:750;color:var(--c,#fff);line-height:1.15;transition:color .3s}
.j3d-row small{font-size:9px;color:#7d8b92;min-width:2.4em}
.j3d-row.m{flex-wrap:wrap;row-gap:0}
.j3d-meter{flex:1 0 100%;height:4px;margin:1px 0 3px;border-radius:3px;background:rgba(255,255,255,.13);position:relative;overflow:hidden}
.j3d-meter i{position:absolute;left:0;top:0;bottom:0;width:0;background:var(--c,#fff);border-radius:3px;box-shadow:0 0 6px var(--c,#fff);transition:width .25s}
.j3d-meter u{position:absolute;top:0;bottom:0;width:2px;margin-left:-1px;background:#fff;opacity:.75}
.j3d-row.hot output{color:#ff4a5c}
.j3d-row.t output{font-size:clamp(12px,3.2vw,15px);white-space:nowrap}
.j3d-tip{position:absolute;left:50%;top:calc(max(10px,env(safe-area-inset-top)) + 54px);transform:translateX(-50%);width:max-content;max-width:min(88%,520px);background:#fff;color:#14181c;padding:9px 14px;border-radius:12px;font-size:clamp(13px,3.5vw,15px);line-height:1.4;box-shadow:0 10px 30px rgba(0,0,0,.6);z-index:5}
.j3d-tip[hidden]{display:none}
.j3d-bottom{position:absolute;left:0;right:0;bottom:0;display:flex;flex-direction:column;align-items:center;gap:10px;padding:40px 10px calc(8px + env(safe-area-inset-bottom));background:linear-gradient(rgba(0,0,0,0),rgba(0,0,0,.72) 45%);pointer-events:none}
.j3d-chips{display:flex;flex-wrap:wrap;justify-content:center;gap:6px;max-width:min(100%,900px)}
.j3d-chip{pointer-events:auto;display:inline-flex;align-items:center;gap:6px;font-size:clamp(12px,3.3vw,15px);font-weight:650;padding:4px 11px;border-radius:999px;background:rgba(18,8,12,.82);border:1px solid rgba(255,255,255,.3);opacity:0;transform:translateY(6px);transition:opacity .45s,transform .45s;cursor:default}
.j3d-chip.on{opacity:1;transform:none}
.j3d-chip.good{border-color:#4be38f}.j3d-chip.bad{border-color:#ff5468}.j3d-chip.warn{border-color:#ffc542}.j3d-chip.info{border-color:#6cc8ff}
.j3d-chip[data-help]{cursor:pointer}
.j3d-chip q{quotes:none;display:inline-grid;place-items:center;width:17px;height:17px;border-radius:50%;background:rgba(255,255,255,.2);font-size:11px;font-weight:800}
.j3d-cap{max-width:min(100%,980px);text-align:center;min-height:2.6em;display:flex;align-items:flex-end;justify-content:center}
.j3d-cap p{margin:0;font-size:clamp(19px,5vw,34px);line-height:1.28;font-weight:750;letter-spacing:-.005em;text-wrap:balance;text-shadow:0 2px 14px rgba(0,0,0,.95),0 0 2px #000;transition:opacity .35s,transform .35s}
.j3d-cap p.in{opacity:0;transform:translateY(8px)}
.j3d mark{background:none;color:#ff6b7c}
.j3d-card mark{color:#ff8a98}
.j3d-ctl{pointer-events:auto;display:flex;align-items:center;gap:6px;width:min(100%,980px)}
.j3d-btn{flex:0 0 auto;width:42px;height:42px;display:grid;place-items:center;border-radius:50%;border:1px solid rgba(255,255,255,.22);background:rgba(255,255,255,.08);cursor:pointer;padding:0}
.j3d-btn:hover{background:rgba(255,255,255,.18)}
.j3d-btn svg{width:20px;height:20px;fill:currentColor}
.j3d-btn.main{width:48px;height:48px;background:#e11d38;border-color:#ff6577}
.j3d-btn.main:hover{background:#f0304a}
.j3d-segs{flex:1 1 auto;display:flex;gap:4px;align-items:center;min-width:0}
.j3d-seg{flex:1 1 0;height:30px;border:0;background:none;padding:0;cursor:pointer;position:relative;min-width:8px}
.j3d-seg::before{content:"";position:absolute;left:0;right:0;top:13px;height:4px;border-radius:2px;background:rgba(255,255,255,.22)}
.j3d-seg i{position:absolute;left:0;top:13px;height:4px;border-radius:2px;background:#ff4d62;width:0}
.j3d-seg[aria-current="step"]::before{background:rgba(255,255,255,.35)}
.j3d-end{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;padding:70px 14px 120px;background:radial-gradient(ellipse at center,rgba(5,0,3,.55),rgba(5,0,3,.88));opacity:0;visibility:hidden;transition:opacity .7s,visibility .7s;overflow:auto}
.j3d-end.on{opacity:1;visibility:visible}
.j3d-card{max-width:620px;width:100%;background:rgba(20,6,12,.82);border:1px solid rgba(255,90,110,.35);border-radius:18px;padding:clamp(16px,4vw,28px);box-shadow:0 20px 60px rgba(0,0,0,.6)}
.j3d-card h2{margin:0 0 12px;font-size:clamp(20px,5.2vw,28px)}
.j3d-card ol{margin:0 0 18px;padding:0;list-style:none;counter-reset:k;display:grid;gap:10px}
.j3d-card li{counter-increment:k;display:grid;grid-template-columns:30px 1fr;gap:10px;font-size:clamp(15px,4vw,18px);line-height:1.4}
.j3d-card li::before{content:counter(k);display:grid;place-items:center;width:28px;height:28px;border-radius:50%;background:#e11d38;font-weight:800;font-size:14px}
.j3d-card .acts{display:flex;flex-wrap:wrap;gap:10px}
.j3d-card a,.j3d-card button{display:inline-flex;align-items:center;gap:8px;padding:11px 18px;border-radius:999px;font-weight:700;text-decoration:none;font-size:16px;cursor:pointer;border:1px solid rgba(255,255,255,.3);background:rgba(255,255,255,.08);color:#fff}
.j3d-card a.primary{background:#e11d38;border-color:#ff6577}
.j3d-nogl{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;text-align:center;padding:90px 24px 200px;background:radial-gradient(ellipse at 50% 40%,#4a0a14,#0a0204 70%);font-size:15px;color:#ffd5da}
.j3d-debug{position:absolute;left:10px;bottom:150px;font:11px/1.3 ui-monospace,monospace;background:rgba(0,0,0,.6);padding:4px 6px;border-radius:4px;pointer-events:none;white-space:pre}
.j3d-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
@media (min-aspect-ratio:1/1) and (min-width:700px){.j3d-bottom{padding-bottom:14px}}
.j3d-btn.txt{font:800 13px/1 system-ui,sans-serif;color:#fff;width:auto;min-width:42px;padding:0 9px;border-radius:21px}
.j3d-btn[aria-pressed="false"].snd{opacity:.65}
.j3d-vol{display:none;width:84px;accent-color:#ff4d62}
@media (min-width:700px){.j3d-vol{display:block}}
@media (max-width:480px){.j3d-ctl{gap:4px}.j3d-btn{width:36px;height:36px}.j3d-btn.main{width:42px;height:42px}.j3d-btn svg{width:18px;height:18px}.j3d-btn.txt{min-width:36px;padding:0 6px;font-size:12px}.j3d-segs{gap:3px}.j3d-seg{min-width:6px}.j3d-seg::after{content:"";position:absolute;inset:-8px -2px}}
@media (max-width:520px){.j3d-nogl{align-items:flex-end;padding:0 24px 230px}.j3d-nogl p{position:relative;z-index:3;max-width:30em}}
.j3d-start{position:absolute;inset:0;z-index:6;display:flex;align-items:center;justify-content:center;padding:20px;background:radial-gradient(ellipse at 50% 45%,rgba(11,37,69,.55),rgba(3,6,14,.9) 75%)}
.j3d-start[hidden]{display:none}
.j3d-start-card{max-width:440px;width:100%;text-align:center;display:flex;flex-direction:column;align-items:center;gap:12px}
.j3d-start-card b{font-size:clamp(11px,2.8vw,13px);letter-spacing:.14em;text-transform:uppercase;color:#ff8a98}
.j3d-start-card h2{margin:0;font-size:clamp(20px,5.6vw,30px);line-height:1.2;text-shadow:0 2px 12px #000}
.j3d-go{display:inline-flex;align-items:center;gap:12px;padding:16px 26px;border-radius:999px;border:2px solid #ff8593;background:#d32f2f;color:#fff;font:800 clamp(17px,4.6vw,21px)/1.1 system-ui,sans-serif;cursor:pointer;box-shadow:0 0 0 0 rgba(255,70,90,.6),0 10px 30px rgba(0,0,0,.5);animation:j3dpulse 2s infinite}
.j3d-go:hover{background:#e53935}
.j3d-go svg{width:30px;height:30px;fill:currentColor;flex:0 0 auto}
@keyframes j3dpulse{0%{box-shadow:0 0 0 0 rgba(255,70,90,.55),0 10px 30px rgba(0,0,0,.5)}70%{box-shadow:0 0 0 16px rgba(255,70,90,0),0 10px 30px rgba(0,0,0,.5)}100%{box-shadow:0 0 0 0 rgba(255,70,90,0),0 10px 30px rgba(0,0,0,.5)}}
.j3d-start-card small{font-size:14px;color:#cfd8e3}
.j3d-mute-go{background:none;border:0;color:#9fc4ff;text-decoration:underline;font-size:15px;cursor:pointer;padding:6px}
@media (prefers-reduced-motion:reduce){.j3d-go{animation:none}}
@media (prefers-reduced-motion:reduce){.j3d-cap p,.j3d-chip,.j3d-end,.j3d-label{transition:none}}
`;
/* Player icons adapted from Material Icons by Google (Apache License 2.0); see assets/vendor/THIRD-PARTY-NOTICES.txt */
const ICON = {
  play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>',
  pause: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 5h4v14H6zm8 0h4v14h-4z"/></svg>',
  prev: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6h2v12H6zm3.5 6 8.5 6V6z"/></svg>',
  next: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M16 6h2v12h-2zM6 18l8.5-6L6 6z"/></svg>',
  sound: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3A4.5 4.5 0 0 0 14 8v8a4.5 4.5 0 0 0 2.5-4zM14 3.2v2.1a7 7 0 0 1 0 13.4v2.1a9 9 0 0 0 0-17.6z"/></svg>',
  mute: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9v6h4l5 5V4L7 9H3zm18.7 3-2.9-2.9-1.4 1.4 2.9 2.9-2.9 2.9 1.4 1.4 2.9-2.9 2.9 2.9 1.4-1.4-2.9-2.9 2.9-2.9-1.4-1.4z" transform="translate(-2 0)"/></svg>',
  replay: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5V1L7 6l5 5V7a6 6 0 1 1-6 6H4a8 8 0 1 0 8-8z"/></svg>'
};
function el(tag, cls, html) { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
/* allow *emphasis* in captions */
const fmtText = (s) => esc(s).replace(/\*(.+?)\*/g, '<mark>$1</mark>');

function webglAvailable() {
  try {                                            // probe, then give the context back right away
    const c = document.createElement('canvas'), gl = window.WebGL2RenderingContext && c.getContext('webgl2');
    if (!gl) return false;
    const x = gl.getExtension('WEBGL_lose_context'); if (x) x.loseContext();
    return true;
  } catch (e) { return false; }
}

const QUALITY = [
  { name: 'minimal', dpr: 0.75, bloom: false, cells: 0.3, msaa: 0 },
  { name: 'low', dpr: 1, bloom: false, cells: 0.5, msaa: 0 },
  { name: 'medium', dpr: 1.5, bloom: true, cells: 0.75, msaa: 2 },
  { name: 'high', dpr: 2, bloom: true, cells: 1, msaa: 4 }
];
const ENV_DEFAULTS = { bg: '#060103', fogColor: '#060103', fog: 0.01, bloom: 0.6, bloomRadius: 0.5, bloomThreshold: 0.55, exposure: 1.05, key: 2.2, rim: 2.2, head: 40, hemi: 0.6, alarm: 0, flash: 0 };

/* ================================================================ MOUNT */
export function mount(container, data, opts = {}) {
  if (!document.getElementById('j3d-style')) { const s = el('style'); s.id = 'j3d-style'; s.textContent = STYLE; document.head.appendChild(s); }
  const qs = new URLSearchParams(location.search);
  const reduced = opts.reducedMotion ?? (qs.get('motion') === 'reduce' || (qs.get('motion') !== 'full' && matchMedia('(prefers-reduced-motion: reduce)').matches));
  const debug = qs.has('debug');
  const scenes = data.scenes, NS = scenes.length;
  const rhythmFn = typeof data.rhythm === 'function' ? data.rhythm : null;

  /* ---- DOM */
  container.classList.add('j3d'); container.tabIndex = 0;
  container.setAttribute('role', 'region');
  container.setAttribute('aria-roledescription', 'animation player');
  container.setAttribute('aria-label', data.title || '3D journey');
  container.innerHTML = '';
  const canvas = el('canvas', 'j3d-canvas'); canvas.setAttribute('aria-hidden', 'true');
  const vig = el('div', 'j3d-vig'), alarmEl = el('div', 'j3d-alarm'), labelsEl = el('div', 'j3d-labels'), fadeEl = el('div', 'j3d-fade'), flashEl = el('div', 'j3d-flash');
  labelsEl.setAttribute('aria-hidden', 'true');
  const top = el('div', 'j3d-top', `<b>${esc(data.kicker || data.title || '')}</b><span></span>`);
  const hud = el('div', 'j3d-hud'); hud.setAttribute('role', 'group'); hud.setAttribute('aria-label', (data.hud && data.hud.title) || 'Monitor');
  hud.innerHTML = `<div class="j3d-hud-head"><span>${esc((data.hud && data.hud.title) || 'Monitor')}</span><em>ALARM</em></div><canvas class="j3d-ecg" aria-hidden="true"></canvas>`;
  const tip = el('div', 'j3d-tip'); tip.hidden = true; tip.setAttribute('role', 'status');
  const bottom = el('div', 'j3d-bottom');
  const chipsEl = el('div', 'j3d-chips');
  const capEl = el('div', 'j3d-cap'); capEl.setAttribute('aria-live', 'polite'); capEl.setAttribute('aria-atomic', 'true');
  const ctl = el('div', 'j3d-ctl');
  const bPrev = el('button', 'j3d-btn', ICON.prev), bPlay = el('button', 'j3d-btn main', ICON.pause), bNext = el('button', 'j3d-btn', ICON.next), bReplay = el('button', 'j3d-btn', ICON.replay);
  bPrev.setAttribute('aria-label', 'Previous scene'); bNext.setAttribute('aria-label', 'Next scene'); bReplay.setAttribute('aria-label', 'Replay from the start');
  [bPrev, bPlay, bNext, bReplay].forEach((b) => (b.type = 'button'));
  const segs = el('div', 'j3d-segs'); segs.setAttribute('role', 'group'); segs.setAttribute('aria-label', 'Scenes');
  const segBtns = scenes.map((s, i) => { const b = el('button', 'j3d-seg', '<i></i>'); b.type = 'button'; b.setAttribute('aria-label', `Scene ${i + 1} of ${NS}: ${s.title || ''}`); b.addEventListener('click', () => goTo(i, 0, true)); segs.appendChild(b); return b; });
  const bSound = el('button', 'j3d-btn snd', ICON.sound), bSpeed = el('button', 'j3d-btn txt', '1×');
  bSound.type = bSpeed.type = 'button';
  bSpeed.setAttribute('aria-label', 'Playback speed 1×. Change speed');
  const volIn = el('input', 'j3d-vol'); volIn.type = 'range'; volIn.min = '0'; volIn.max = '1'; volIn.step = '0.05'; volIn.setAttribute('aria-label', 'Narrator volume');
  ctl.append(bPrev, bPlay, bNext, segs, bReplay, bSound, volIn, bSpeed);
  const startEl = el('div', 'j3d-start', `<div class="j3d-start-card"><b>${esc(data.kicker || '')}</b><h2>${esc(data.title || '')}</h2><button type="button" class="j3d-go">${ICON.sound}<span>Tap to play with sound</span></button><small>${esc((data.narrator && ((data.narrator.audio && data.narrator.audio.enabled && data.narrator.blurbAudio) || data.narrator.blurb)) || 'Narrated · captions on')}</small><button type="button" class="j3d-mute-go">Play without sound (captions only)</button></div>`);
  startEl.setAttribute('role', 'dialog'); startEl.setAttribute('aria-label', 'Start the animation');
  bottom.append(chipsEl, capEl, ctl);
  const endEl = el('div', 'j3d-end'); endEl.setAttribute('aria-hidden', 'true');
  const dbg = debug ? el('div', 'j3d-debug') : null;
  const srText = el('div', 'j3d-sr');
  container.append(canvas, vig, alarmEl, flashEl, labelsEl, fadeEl, top, hud, endEl, bottom, tip, srText, startEl);
  if (dbg) container.append(dbg);

  /* ---- HUD rows */
  const hd = data.hud || { fields: [] };
  const rows = {};
  for (const f of hd.fields) {
    const b = el('button', 'j3d-row', `<b>${esc(f.label)}</b><output>--</output><small>${esc(f.unit || '')}</small>`);
    b.type = 'button'; b.style.setProperty('--c', f.color || '#fff'); b.hidden = true;
    b.setAttribute('aria-label', `${f.label}: explain`);
    b.addEventListener('click', () => showTip(`<b>${esc(f.label)}</b> ${esc(f.help || '')}`));
    let bar = null;
    if (f.meter) {
      const mt = f.meter, fr = (v) => clamp(mt.log ? Math.log(Math.max(v, 1e-6) / mt.min) / Math.log(mt.max / mt.min) : (v - mt.min) / (mt.max - mt.min));
      const m = el('span', 'j3d-meter', `<i></i>${mt.mark != null ? `<u style="left:${(fr(mt.mark) * 100).toFixed(1)}%"></u>` : ''}`);
      m.setAttribute('aria-hidden', 'true'); b.classList.add('m'); b.appendChild(m); bar = { i: m.querySelector('i'), fr, last: -1 };
    }
    if (f.texts) b.classList.add('t');
    hud.appendChild(b); rows[f.key] = { f, b, out: b.querySelector('output'), last: '', bar };
  }
  const ecgC = hud.querySelector('.j3d-ecg'), ecg = ecgC.getContext('2d');
  if (hd.ecgHeight) ecgC.style.height = hd.ecgHeight + 'px';
  let ecgX = 0, ecgY = 0;

  let tipTimer = 0;
  function showTip(html) { tip.innerHTML = html; tip.hidden = false; clearTimeout(tipTimer); tipTimer = setTimeout(() => (tip.hidden = true), 6000); }
  tip.addEventListener('click', () => (tip.hidden = true));

  /* ---- state */
  const st = { idx: 0, t: 0, playing: false, ended: false, started: false };
  const ctx = { time: 0, dt: 0, beat: { phase: 0 }, vitals: {}, quality: null, shared: {}, pointMats: [], env: {} };
  let three = null;
  const hasGL = webglAvailable() && !opts.noWebGL;

  /* ---- timeline (channels) */
  const defaults = {};
  Object.entries(Object.assign({}, ENV_DEFAULTS, data.env || {})).forEach(([k, v]) => (defaults['env.' + k] = v));
  Object.entries((hd.init) || {}).forEach(([k, v]) => (defaults['vitals.' + k] = v));
  let actors = {};
  function flatten(s) {
    const m = new Map();
    if (s.actors) for (const a in s.actors) for (const p in s.actors[a]) m.set(a + '.' + p, s.actors[a][p]);
    if (s.env) for (const p in s.env) m.set('env.' + p, s.env[p]);
    if (s.vitals) for (const p in s.vitals) m.set('vitals.' + p, s.vitals[p]);
    return m;
  }
  function keysOf(spec, start, dur, blend) {
    let k;
    if (Array.isArray(spec)) k = spec.length === 1 ? [[0, spec[0]]] : spec.map((v, i) => [i * dur / (spec.length - 1), v]);
    else if (spec && typeof spec === 'object' && spec.keys) { k = spec.keys.slice(); if (k[0][0] > 0) k.unshift([0, start]); }
    else if (spec && typeof spec === 'object' && 'to' in spec) { const a = spec.at || [0, blend]; k = [[0, start], [a[0], start], [a[1], spec.to]]; }
    else k = [[0, start], [blend, spec]];
    for (const kk of k) if (kk[1] === undefined) kk[1] = k[k.length - 1][1];
    return k;
  }
  function valueAt(k, t) {
    if (t <= k[0][0]) return k[0][1];
    for (let i = 0; i < k.length - 1; i++) {
      const a = k[i], b = k[i + 1];
      if (t <= b[0]) return mixVal(a[1], b[1], smooth((t - a[0]) / ((b[0] - a[0]) || 1)));
    }
    return k[k.length - 1][1];
  }
  /* ---- time scale: stretch every time value of a scene once (data.timeScale, scene.timeScale) */
  function scaleSpec(v, k) {
    if (!v || typeof v !== 'object' || Array.isArray(v)) return;
    if (v.keys) v.keys = v.keys.map((kk) => [kk[0] * k, kk[1]]);
    if (v.at) v.at = v.at.map((x) => x * k);
  }
  function scaleScene(s) {
    const k = s.timeScale ?? data.timeScale ?? 1;
    if (s._scaled) return; s._scaled = true;
    s.duration = s.duration || 6;
    if (s.blend == null) s.blend = Math.min(1.4, s.duration * 0.4);
    if (k === 1) return;
    s.blend *= k; s.camBlend = (s.camBlend ?? 1.6) * k;
    if (s.still != null) s.still *= k;
    s.duration *= k;
    if (Array.isArray(s.caption)) s.caption = s.caption.map((c) => Object.assign({}, c, { at: (c.at || 0) * k }));
    if (s.chips) s.chips = s.chips.map((c) => Object.assign({}, c, { at: (c.at || 0) * k }));
    if (s.labels) s.labels = s.labels.map((c) => Object.assign({}, c, { from: (c.from || 0) * k }, c.to != null ? { to: c.to * k } : {}));
    if (Array.isArray(s.narration)) s.narration = s.narration.map((c) => Object.assign({}, c, { at: (c.at || 0) * k }));
    if (s.camera && s.camera.orbit && s.camera.orbit.speed != null) s.camera.orbit = Object.assign({}, s.camera.orbit, { speed: s.camera.orbit.speed / k });
    for (const grp of [s.actors, s.vitals]) if (grp) for (const a in grp) {
      if (grp === s.actors) for (const p in grp[a]) { const v = grp[a][p]; if (v && typeof v === 'object' && !Array.isArray(v)) { grp[a][p] = Object.assign({}, v); scaleSpec(grp[a][p], k); } }
      else { const v = grp[a]; if (v && typeof v === 'object' && !Array.isArray(v)) { grp[a] = Object.assign({}, v); scaleSpec(grp[a], k); } }
    }
    if (s.env) { s.env = Object.assign({}, s.env); for (const p in s.env) { const v = s.env[p]; if (v && typeof v === 'object' && !Array.isArray(v)) { s.env[p] = Object.assign({}, v); scaleSpec(s.env[p], k); } } }
  }
  let starts = [];
  function buildTimeline() {
    scenes.forEach(scaleScene);
    const cur = Object.assign({}, defaults);
    for (const name in actors) for (const p in actors[name].defaults) { const k = name + '.' + p; if (!(k in cur)) cur[k] = actors[name].defaults[p]; }
    starts = [];
    scenes.forEach((s) => {
      const blend = s.blend;
      starts.push(Object.assign({}, cur));
      s._keys = new Map();
      for (const [k, spec] of flatten(s)) { const kk = (k.endsWith('.on') && typeof spec === 'number') ? [[0, spec]] : keysOf(spec, cur[k], s.duration, blend); s._keys.set(k, kk); cur[k] = kk[kk.length - 1][1]; }
    });
    let show = []; scenes.forEach((s) => { if (s.hudShow) show = s.hudShow; s._hudShow = show; });
  }
  function setChan(k, v) {
    const i = k.indexOf('.'), a = k.slice(0, i), p = k.slice(i + 1);
    if (a === 'env') ctx.env[p] = v; else if (a === 'vitals') ctx.vitals[p] = v; else if (actors[a]) actors[a].p[p] = v;
  }
  function applyChannels(i, t) {
    const s0 = starts[i]; for (const k in s0) setChan(k, s0[k]);
    for (const [k, kk] of scenes[i]._keys) setChan(k, valueAt(kk, t));
  }

  /* ---- three setup */
  let renderer, scene, camera, composer, bloomPass, renderPass, hemi, key, rim, head, qLevel, qLocked = false;
  function setupThree() {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance', alpha: false });
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    scene = new THREE.Scene(); scene.background = new THREE.Color('#060103'); scene.fog = new THREE.FogExp2('#060103', 0.01);
    camera = new THREE.PerspectiveCamera(50, 1, 0.05, 900);
    scene.add(camera);
    ctx.camera = camera;   // read-only for actors (e.g. keep particles off the lens)
    hemi = new THREE.HemisphereLight('#ff9aa4', '#1a0208', 0.6); scene.add(hemi);
    key = new THREE.DirectionalLight('#ffc8c0', 2.2); key.position.set(0.5, 1, 0.8); scene.add(key); scene.add(key.target);
    rim = new THREE.DirectionalLight('#ff4a6a', 2.2); rim.position.set(-0.6, 0.3, -1); scene.add(rim); scene.add(rim.target);
    head = new THREE.PointLight('#ffd8d0', 40, 0, 1.6); camera.add(head); head.position.set(0, 0.4, 0);
    // procedural environment for glossy reflections
    const pm = new THREE.PMREMGenerator(renderer);
    const es = new THREE.Scene();
    const sky = new THREE.Mesh(new THREE.SphereGeometry(50, 32, 16), new THREE.ShaderMaterial({ side: THREE.BackSide, uniforms: {}, vertexShader: 'varying vec3 p; void main(){ p = position; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0);}', fragmentShader: 'varying vec3 p; void main(){ float h = normalize(p).y; gl_FragColor = vec4(mix(vec3(0.05,0.0,0.01), vec3(0.55,0.12,0.16), smoothstep(-0.4,1.0,h)), 1.0);}' }));
    es.add(sky);
    const panel = (pos, w, h, c) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(c[0], c[1], c[2]), side: THREE.DoubleSide })); m.position.fromArray(pos); m.lookAt(0, 0, 0); es.add(m); };
    panel([0, 30, 18], 30, 14, [6, 5, 5]); panel([-35, 8, -10], 12, 26, [3, 1.2, 1.4]); panel([30, -5, 20], 10, 10, [1.4, 1.8, 3]);
    scene.environment = pm.fromScene(es, 0.04).texture; pm.dispose();
    // shared resources
    ctx.shared.wallBump = blobTexture(17, 160, 0.03, 0.09);
    ctx.shared.rbcGeo = rbcGeometry();
    ctx.shared.rbcMat = new THREE.MeshPhysicalMaterial({ color: '#ffffff', roughness: 0.36, clearcoat: 1, clearcoatRoughness: 0.14, sheen: 0.4, sheenColor: new THREE.Color('#ff3040'), sheenRoughness: 0.35, emissive: '#3a0004', emissiveIntensity: 1, envMapIntensity: 1.1 });
    renderPass = new RenderPass(scene, camera);
  }
  function setQuality(level) {
    qLevel = clamp(level, 0, 3); const q = QUALITY[qLevel]; ctx.quality = q;
    if (!renderer) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2, q.dpr);
    renderer.setPixelRatio(dpr);
    if (composer) { composer.dispose(); if (bloomPass) bloomPass.dispose(); }
    composer = null; bloomPass = null;
    if (q.bloom) {
      const rt = new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, samples: q.msaa });
      composer = new EffectComposer(renderer, rt);
      composer.setPixelRatio(dpr);
      composer.addPass(renderPass);
      bloomPass = new UnrealBloomPass(new THREE.Vector2(256, 256), 0.6, 0.5, 0.55);
      composer.addPass(bloomPass); composer.addPass(new OutputPass());
    }
    resize(); dirty = 2; schedule();
  }
  let W = 1, H = 1;
  function resize() {
    const r = container.getBoundingClientRect(); W = Math.max(1, r.width | 0); H = Math.max(1, r.height | 0);
    if (!renderer) return;
    renderer.setSize(W, H, false);
    if (composer) composer.setSize(W, H);
    camera.aspect = W / H; camera.updateProjectionMatrix();
    const dpr = window.devicePixelRatio || 1; ecgC.width = ecgC.clientWidth * Math.min(dpr, 2); ecgC.height = ecgC.clientHeight * Math.min(dpr, 2); ecgX = 0;
    dirty = 2; schedule();
  }

  /* ---- camera */
  const camOut = { pos: new THREE.Vector3(), look: new THREE.Vector3(), fov: 50 }, camPrev = { pos: new THREE.Vector3(), look: new THREE.Vector3(), fov: 50 };
  const _v2 = new THREE.Vector2(), _a = new THREE.Vector3(), _b = new THREE.Vector3(), _n = new THREE.Vector3(), _bn = new THREE.Vector3();
  function anchorPos(ref, out) {
    const [a, id] = ref.split('.'); const act = actors[a];
    if (!act) return out.set(0, 0, 0);
    act.group.updateMatrixWorld(true); return act.anchor(id || 'center', out);
  }
  function pathAt(list, f, out) {
    if (!list) return out.set(0, 0, 0);
    if (typeof list[0] === 'number') return out.fromArray(list);
    if (list.length === 1) return out.fromArray(list[0]);
    const n = list.length - 1, x = clamp(f) * n, i = Math.min(n - 1, Math.floor(x)), u = x - i;
    if (list.length === 2) return out.fromArray(list[0]).lerp(_bn.fromArray(list[1]), u);
    if (!list._curve) list._curve = new THREE.CatmullRomCurve3(list.map(V3), false, 'centripetal');
    return list._curve.getPoint(clamp(f), out);
  }
  function cameraAt(i, t, out) {
    const s = scenes[i], portrait = W / H < 1, dur = s.duration;
    const c0 = s.camera || {}, po = portrait && c0.portrait;
    const c = po ? (c0._p || (c0._p = Object.assign({}, c0, c0.portrait))) : c0;
    const f = c.ease === 'linear' ? clamp(t / dur) : easeSine(t / dur);
    let fov = Array.isArray(c.fov) ? lerp(c.fov[0], c.fov[1], f) : (c.fov || 50);
    if (c.rail) {
      const tb = actors[c.rail.actor].rail(c.rail.curve);
      const u = lerp(c.rail.from, c.rail.to, f), off = c.rail.offset || [0, 0];
      tb.sample(u, out.pos, _n, _bn); out.pos.addScaledVector(_n, off[0]).addScaledVector(_bn, off[1]);
      const lt = actors[c.rail.actor].railLook ? actors[c.rail.actor].railLook(c.rail.curve) : null;   // optional separate look-at curve
      if (lt) lt.sample(clamp(u + (c.rail.lookAhead || 0)), out.look);
      else { tb.sample(u + (c.rail.lookAhead || 0.03), out.look, _n, _bn); out.look.addScaledVector(_n, off[0] * 0.6).addScaledVector(_bn, off[1] * 0.6); }
      actors[c.rail.actor].group.localToWorld(out.pos); actors[c.rail.actor].group.localToWorld(out.look);
      // gentle sway
      out.pos.x += Math.sin(t * 0.7) * 0.15; out.pos.y += Math.sin(t * 0.9 + 1) * 0.12;
      if (portrait) fov = Math.min(95, fov * 1.3);
    } else {
      const base = c.relativeTo ? anchorPos(c.relativeTo, _a) : _a.set(0, 0, 0);
      if (c.orbit) {
        const o = c.orbit, ang = o.speed != null ? (o.from || 0) + o.speed * t : lerp(o.from || 0, o.to || 0, f);
        out.pos.set(Math.sin(ang) * o.radius, Array.isArray(o.height) ? lerp(o.height[0], o.height[1], f) : (o.height || 0), Math.cos(ang) * o.radius).add(base);
      } else pathAt(c.pos, f, out.pos).add(base);
      pathAt(c.look || [0, 0, 0], f, out.look).add(base);
      if (portrait && !po) { const k = clamp(Math.pow(H / W, 0.8) * 0.82, 1, 1.85); out.pos.sub(out.look).multiplyScalar(k).add(out.look); }
      const d = out.pos.distanceTo(out.look) * 0.006;
      out.pos.x += Math.sin(t * 0.5) * d; out.pos.y += Math.sin(t * 0.37 + 2) * d;
    }
    out.fov = fov;
    return out;
  }
  function placeCamera(i, t) {
    cameraAt(i, t, camOut);
    const s = scenes[i];
    if (i > 0 && !s.cut && !reduced) {
      const bl = s.camBlend ?? 1.6;
      if (t < bl) { const pr = scenes[i - 1]; cameraAt(i - 1, pr.duration, camPrev); const e = easeIO(t / bl); camOut.pos.lerpVectors(camPrev.pos, camOut.pos, e); camOut.look.lerpVectors(camPrev.look, camOut.look, e); camOut.fov = lerp(camPrev.fov, camOut.fov, e); }
    }
    camera.position.copy(camOut.pos); camera.lookAt(camOut.look);
    if (camera.fov !== camOut.fov) { camera.fov = camOut.fov; camera.updateProjectionMatrix(); }
  }

  /* ---- scene UI (caption, chips, labels, end card) */
  let capIdx = -1, labelEls = [], chipEls = [];
  function captionAt(s, t) {
    if (!s.caption) return { i: 0, text: '' };
    if (typeof s.caption === 'string') return { i: 0, text: s.caption };
    let r = { i: 0, text: s.caption[0].text };
    s.caption.forEach((c, i) => { if (t >= (c.at || 0)) r = { i, text: c.text }; });
    return r;
  }
  function buildSceneUI(i) {
    const s = scenes[i];
    top.querySelector('span').textContent = `${i + 1}/${NS} · ${s.title || ''}`;
    chipsEl.innerHTML = ''; chipEls = (s.chips || []).map((c) => {
      const b = el(c.help ? 'button' : 'span', 'j3d-chip ' + (c.tone || ''), esc(c.text) + (c.help ? '<q aria-hidden="true">?</q>' : ''));
      if (c.help) { b.type = 'button'; b.dataset.help = '1'; b.setAttribute('aria-label', `${c.text}. Explain`); b.addEventListener('click', () => showTip(esc(c.help))); }
      chipsEl.appendChild(b); return { c, b };
    });
    labelsEl.innerHTML = ''; labelEls = (s.labels || []).map((l) => {
      const e = el('div', 'j3d-label ' + (l.tone || ''), `<i></i><span>${esc(l.text)}</span>`); labelsEl.appendChild(e); return { l, e, on: false };
    });
    capIdx = -1;
    segBtns.forEach((b, k) => { if (k === i) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current'); b.querySelector('i').style.width = k < i ? '100%' : '0'; });
    for (const k in rows) rows[k].b.hidden = !(s._hudShow || []).includes(k);
    if (s.endCard) {
      const e = s.endCard;
      endEl.innerHTML = `<div class="j3d-card" role="group" aria-label="${esc(e.title || 'Summary')}"><h2>${esc(e.title || '')}</h2><ol>${(e.items || []).map((x) => `<li><span>${fmtText(x)}</span></li>`).join('')}</ol><div class="acts">${(e.links || []).map((l) => `<a class="primary" href="${esc(l.href)}" target="${esc(l.target || '_top')}">${esc(l.text)}</a>`).join('')}<button type="button" data-replay>${ICON.replay.replace('<svg', '<svg width="18" height="18" fill="currentColor"')} Replay</button></div></div>`;
      endEl.querySelector('[data-replay]').addEventListener('click', replay);
      endEl.classList.add('on'); endEl.removeAttribute('aria-hidden');
      srText.textContent = '';
    } else { endEl.classList.remove('on'); endEl.setAttribute('aria-hidden', 'true'); }
    bottom.style.display = '';
    capEl.style.visibility = s.endCard ? 'hidden' : '';
  }
  function updateSceneUI(i, t) {
    const s = scenes[i];
    const c = captionAt(s, t);
    if (c.i !== capIdx) {
      capIdx = c.i;
      const p = el('p', 'in'); p.innerHTML = fmtText(c.text); capEl.innerHTML = ''; capEl.appendChild(p);
      requestAnimationFrame(() => p.classList.remove('in'));
    }
    for (const ch of chipEls) ch.b.classList.toggle('on', t >= (ch.c.at || 0) || reduced);
    const e = sceneEnd(i, t), den = e > t + 100 ? Math.max(s.duration, t + 1.5) : e;
    segBtns[i].querySelector('i').style.width = (s.hold ? 100 : clamp(t / den) * 100) + '%';
  }
  function updateLabels(t) {
    if (!three || !labelEls.length) return;
    const cr = container.getBoundingClientRect(), br = chipsEl.getBoundingClientRect(), hr = hud.getBoundingClientRect();
    const maxY = Math.min(H - 60, (chipsEl.childElementCount ? br.top : capEl.getBoundingClientRect().top) - cr.top - 6);
    const hudL = hr.left - cr.left - 8, hudB = hr.bottom - cr.top + 34;
    const tr = top.getBoundingClientRect(), topB = tr.bottom - cr.top + 34, topR = tr.right - cr.left;
    for (const L of labelEls) {
      const show = ((t >= (L.l.from || 0) && (L.l.to == null || t < L.l.to)) || (reduced && L.l.to == null)) && !(L.l.portrait === false && W / H < 1);
      anchorPos(L.l.at, _a);
      _a.project(camera);
      const vis = show && _a.z < 1 && Math.abs(_a.x) < 1.15 && Math.abs(_a.y) < 1.15;
      L.e.style.opacity = vis ? 1 : 0;
      if (vis) {
        const hw = (L.w || (L.w = L.e.querySelector('span').offsetWidth || 120)) / 2 + 8;
        let x = clamp((_a.x * 0.5 + 0.5) * W, hw, W - hw), y = clamp((-_a.y * 0.5 + 0.5) * H, 60, maxY);
        if (y < hudB && x > hudL - 70) { if (W - hudL > 200 && hudB < maxY - 20) y = Math.max(y, hudB); else x = Math.max(hw, Math.min(x, hudL - hw)); }
        if (y < topB && x - hw < topR && topB < maxY) y = topB;   // keep labels off the scene title
        L.e.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`;
      }
    }
  }
  /* ---- HUD */
  function calcField(f) {
    const v = ctx.vitals;
    if (f.blankWhen && (v[f.blankWhen] || 0) > 0.5) return '---';
    switch (f.calc) {
      case 'bp': return `${Math.round(v.sbp)}/${Math.round(v.dbp)}`;
      case 'map': return String(Math.round(v.dbp + (v.sbp - v.dbp) / 3));
      case 'pp': return String(Math.round(v.sbp - v.dbp));
      case 'co': return (v.hr * v.sv / 1000).toFixed(1);
      default: { const x = v[f.key]; if (f.texts) return x == null ? '--' : String(f.texts[clamp(Math.round(x), 0, f.texts.length - 1)]); return x == null ? '--' : Number(x).toFixed(f.digits || 0); }
    }
  }
  function updateHud(dt) {
    for (const k in rows) {
      const r = rows[k]; if (r.b.hidden) continue;
      const txt = calcField(r.f);
      if (txt !== r.last) { r.out.textContent = txt; r.last = txt; }
      if (r.bar) { const w = Math.round(r.bar.fr(ctx.vitals[r.f.key] || 0) * 200) / 2; if (w !== r.bar.last) { r.bar.i.style.width = w + '%'; r.bar.last = w; } }
      if (r.f.hot) { const n = parseFloat(txt); r.b.classList.toggle('hot', (r.f.hot[0] != null && n < r.f.hot[0]) || (r.f.hot[1] != null && n > r.f.hot[1])); }
    }
    hud.classList.toggle('alarm', (ctx.env.alarm || 0) > 0.5);
    // ECG sweep
    if (dt > 0 || ecgY === 0) {
      const w = ecgC.width, h = ecgC.height; if (!w) return;
      const ph = ctx.beat.phase, pxs = 55 * (ctx.ecgSpeed ?? 1) * (w / ecgC.clientWidth || 1);
      const p = ph, qrs = (x) => Math.exp(-(x * x) / 0.00008);
      let wv = 0; const d0 = ((p + 0.5) % 1) - 0.5;
      if (hd.ecg) wv = hd.ecg(ctx); else {
      wv += 1.0 * qrs(d0) - 0.18 * qrs(d0 + 0.02) - 0.25 * qrs(d0 - 0.022);
      // optional ST deviation (vitals.st in mm, ~10 mm = R wave) with hyperacute T, and VF blend (vitals.vf 0..1)
      const stv = (ctx.vitals.st || 0) / 10, stw = stv ? smooth((p - 0.035) / 0.02) * (1 - smooth((p - 0.3) / 0.14)) : 0;
      wv += stv * stw * 0.9 + (0.22 + Math.abs(stv) * 0.25) * Math.exp(-Math.pow(p - 0.3, 2) / (0.003 + Math.abs(stv) * 0.002)) + 0.1 * Math.exp(-Math.pow(p - 0.86, 2) / 0.0012);
      const vfk = ctx.vitals.vf || 0;
      if (vfk > 0) { const tt = ctx.time; const f2 = 0.3 * (Math.sin(tt * 31) + 0.7 * Math.sin(tt * 47 + 1.3) + 0.5 * Math.sin(tt * 19 + 2.1)) * (0.65 + 0.35 * Math.sin(tt * 1.7)); wv = lerp(wv, 0.3 + f2, vfk); }
      }
      const ny = h * 0.75 - wv * h * 0.62, nx = ecgX + Math.max(1, dt * pxs);
      ecg.clearRect(ecgX + 1, 0, 14 * (w / ecgC.clientWidth || 1), h);
      ecg.strokeStyle = '#41ff8a'; ecg.lineWidth = 1.6 * (w / ecgC.clientWidth || 1); ecg.beginPath(); ecg.moveTo(ecgX, ecgY || ny); ecg.lineTo(nx, ny); ecg.stroke();
      ecgX = nx; ecgY = ny; if (ecgX > w) { ecgX = 0; ecgY = 0; ecg.clearRect(0, 0, 16, h); }
    }
  }

  /* ---- environment */
  function applyEnv() {
    const e = ctx.env;
    if (!three) return;
    scene.background.set(e.bg); scene.fog.color.set(e.fogColor || e.bg); scene.fog.density = e.fog;
    renderer.toneMappingExposure = e.exposure;
    hemi.intensity = e.hemi; key.intensity = e.key; rim.intensity = e.rim; head.intensity = e.head;
    if (bloomPass) { bloomPass.strength = e.bloom; bloomPass.radius = e.bloomRadius; bloomPass.threshold = e.bloomThreshold; }
    key.position.copy(camera.position).add(_b.set(6, 10, 8)); key.target.position.copy(camOut.look);
    rim.position.copy(camOut.look).add(_b.copy(camOut.look).sub(camera.position).normalize().multiplyScalar(10)).add(_b.set(-4, 3, 0)); rim.target.position.copy(camOut.look);
  }
  function overlays(i, t) {
    const s = scenes[i]; let fade = 0;
    if (!reduced) {
      if (s.cut && i > 0) fade = Math.max(fade, 1 - smooth(t / 0.55));
      const nx = scenes[i + 1]; if (nx && nx.cut && st.playing && !s.hold) fade = Math.max(fade, smooth((t - (sceneEnd(i, t) - 0.4)) / 0.4));
    }
    fadeEl.style.opacity = fade.toFixed(3);
    const al = ctx.env.alarm || 0;
    const fl = ctx.env.flash || 0; flashEl.style.opacity = fl > 0.01 ? (reduced ? Math.min(0.5, fl) : fl).toFixed(3) : '0';
    alarmEl.style.opacity = al > 0.01 ? (al * (reduced ? 0.6 : 0.45 + 0.45 * Math.max(0, Math.sin(ctx.time * 6)))).toFixed(3) : '0';
  }

  /* ---- narrator (pre-rendered audio files, else Web Speech, else captions only) */
  const NC = Object.assign({ lang: 'en-US', rate: 0.95, pause: 1.5 }, data.narrator || {});
  const AC = NC.audio || {};
  const store = { get(k, d) { try { const v = localStorage.getItem('j3d.' + k); return v == null ? d : v; } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem('j3d.' + k, String(v)); } catch (e) { /* private mode */ } } };
  const SPEEDS = [0.75, 1, 1.25];
  const hasSpeech = typeof window !== 'undefined' && 'speechSynthesis' in window && typeof SpeechSynthesisUtterance !== 'undefined';
  const nr = {
    on: !!data.narrator && store.get('narrator', '1') !== '0',
    vol: clamp(parseFloat(store.get('volume', '1')) || 1),
    speed: SPEEDS.includes(+qs.get('speed')) ? +qs.get('speed') : 1,
    mode: data.narrator ? (AC.enabled ? 'audio' : (hasSpeech ? 'speech' : 'none')) : 'none',
    voice: null, next: 0, cur: -1, busy: false, doneT: null, running: false, token: 0,
    chunks: [], chunk: 0, guard: 0, startWait: 0, log: []
  };
  const audio = nr.mode === 'audio' ? new Audio() : null;
  if (audio) { audio.preload = 'auto'; audio.crossOrigin = null; try { audio.preservesPitch = true; } catch (e) { /* old Safari */ } }
  function segsOf(s) {
    if (s._narr) return s._narr;
    const n = s.narration; let list = [];
    if (typeof n === 'string') list = [{ at: 0.5, text: n }];
    else if (Array.isArray(n)) list = n.map((x) => Object.assign({ at: 0.5 }, x));
    list.forEach((x, k) => { if (!x.src && AC.base) x.src = `${AC.base}${s.id}-${k + 1}.${AC.ext || 'mp3'}`; });
    return (s._narr = list);
  }
  /* voice: male en-US if one exists (names are the only hint browsers give), else any en-US, else any English */
  const MALE = /\b(male|guy|davis|andrew|brian|christopher|eric|roger|steffan|mark|david|alex|daniel|fred|aaron|arthur|evan|nathan|tom|reed|rocko|ralph|gordon|lee|oliver|rishi|james|ryan|joe|john|bryce|norman|en-us-x-iol|en-us-x-iom|en-us-x-tpd)\b/i;
  const FEMALE = /\b(google us english|female|zira|aria|jenny|michelle|ana|emma|ava|samantha|victoria|karen|moira|tessa|fiona|susan|allison|serena|nicky|sonia|libby|en-us-x-iob|en-us-x-iog|en-us-x-sfg|en-us-x-tpc|en-us-x-tpf)\b/i;
  function pickVoice() {
    if (!hasSpeech) return null;
    const vs = speechSynthesis.getVoices() || []; if (!vs.length) return null;
    const lang = (NC.lang || 'en-US').toLowerCase().replace('_', '-');
    const score = (v) => {
      const l = (v.lang || '').toLowerCase().replace('_', '-'), nm = v.name || '';
      let x = 0;
      if (l === lang) x += 40; else if (l.startsWith('en')) x += 20; else return -1;
      if (MALE.test(nm) && !FEMALE.test(nm)) x += 50; else if (FEMALE.test(nm)) x -= 10;
      if (/natural|neural|online|enhanced|premium/i.test(nm)) x += 8;
      if (v.localService) x += 2;
      return x;
    };
    let best = null, bs = -1; for (const v of vs) { const sc = score(v); if (sc > bs) { bs = sc; best = v; } }
    return best;
  }
  if (hasSpeech) { nr.voice = pickVoice(); try { speechSynthesis.addEventListener('voiceschanged', () => { nr.voice = pickVoice(); }); } catch (e) { /* old API */ } }
  const sentences = (t) => (t.match(/[^.!?]+[.!?]+(\s|$)|[^.!?]+$/g) || [t]).map((x) => x.trim()).filter(Boolean);
  const narrOn = () => nr.on && nr.mode !== 'none';
  function narrStop() {
    nr.token++; nr.busy = false; nr.running = false; clearTimeout(nr.guard); clearTimeout(nr.startWait);
    if (audio) { try { audio.pause(); } catch (e) { /* ignore */ } }
    if (hasSpeech && (nr.mode === 'speech' || nr.usedSpeech)) { try { speechSynthesis.cancel(); } catch (e) { /* ignore */ } }
  }
  /* reset the narration for scene i entered at time t */
  function narrReset(i, t) {
    narrStop();
    const L = segsOf(scenes[i]);
    nr.cur = -1; nr.doneT = null;
    nr.next = t > 0.6 ? L.findIndex((x) => x.at >= t - 0.25) : 0;
    if (nr.next < 0) nr.next = L.length;
  }
  function segDone(tok) {
    if (tok !== nr.token) return;
    clearTimeout(nr.guard); nr.busy = false; nr.running = false;
  }
  function speakChunks(tok) {
    if (tok !== nr.token) return;
    if (nr.chunk >= nr.chunks.length) { segDone(tok); return; }
    const text = nr.chunks[nr.chunk];
    const u = new SpeechSynthesisUtterance(text);
    if (nr.voice) u.voice = nr.voice;
    u.lang = (nr.voice && nr.voice.lang) || NC.lang; u.rate = NC.rate * nr.speed; u.pitch = NC.pitch || 0.95; u.volume = nr.vol;
    let started = false;
    u.onstart = () => { started = true; clearTimeout(nr.startWait); };
    u.onend = () => { if (tok !== nr.token) return; clearTimeout(nr.guard); nr.chunk++; speakChunks(tok); };
    u.onerror = (e) => { if (tok !== nr.token || (e && (e.error === 'interrupted' || e.error === 'canceled'))) return; nr.chunk++; speakChunks(tok); };
    // a browser that never starts speaking (no voices, blocked) -> captions only
    clearTimeout(nr.startWait);
    nr.startWait = setTimeout(() => { if (tok === nr.token && !started && !speechSynthesis.speaking) { nr.log.push('speech: no start, captions only'); nr.mode = 'none'; narrStop(); bSound.title = 'No narrator voice on this device: captions only'; } }, 3000);
    // last resort if onend never fires
    clearTimeout(nr.guard);
    const est = (text.split(/\s+/).length / (2.4 * NC.rate * nr.speed)) * 1.8 + 3;
    nr.guard = setTimeout(() => { if (tok !== nr.token) return; if (speechSynthesis.speaking && !speechSynthesis.paused) { nr.guard = setTimeout(() => { if (tok === nr.token) { nr.chunk++; speakChunks(tok); } }, 6000); return; } nr.chunk++; speakChunks(tok); }, est * 1000);
    try { speechSynthesis.speak(u); } catch (e) { nr.mode = 'none'; narrStop(); }
  }
  function startSpeech(k, fromChunk) {
    const seg = segsOf(scenes[st.idx])[k]; if (!seg) return;
    nr.usedSpeech = true;
    if (fromChunk == null) { nr.chunks = sentences(seg.text); nr.chunk = 0; } else nr.chunk = fromChunk;
    try { speechSynthesis.cancel(); } catch (e) { /* ignore */ }
    nr.busy = true; nr.running = true; const tok = nr.token;
    speakChunks(tok);
  }
  function startAudio(k, resume) {
    const seg = segsOf(scenes[st.idx])[k]; if (!seg) return;
    nr.busy = true; nr.running = true; const tok = nr.token;
    const abs = new URL(seg.src, location.href).href;
    if (!resume || audio.src !== abs) { audio.src = seg.src; nr.segT0 = st.t; }
    audio.playbackRate = nr.speed; audio.volume = nr.vol; audio.muted = false;
    audio.onended = () => segDone(tok);
    audio.onerror = () => { if (tok !== nr.token) return; nr.log.push('audio failed: ' + seg.src); fallbackToSpeech(k); };
    // warm the cache for the next line so it starts without a gap
    const L = segsOf(scenes[st.idx]), nx = L[k + 1] || (scenes[st.idx + 1] && segsOf(scenes[st.idx + 1])[0]);
    if (nx && nx.src && !nx._pre) { nx._pre = new Audio(); nx._pre.preload = 'auto'; nx._pre.src = nx.src; }
    const p = audio.play(); if (p && p.catch) p.catch((e) => { if (tok !== nr.token) return; if (e && e.name === 'NotAllowedError') { nr.running = false; nr.blocked = true; } else if (e && e.name !== 'AbortError') fallbackToSpeech(k); });
  }
  function fallbackToSpeech(k) {
    nr.mode = hasSpeech ? 'speech' : 'none';
    narrStop(); nr.cur = k;
    if (nr.mode === 'speech') startSpeech(k); else { nr.busy = false; }
  }
  function narrTick(t) {
    if (!narrOn()) return;
    const L = segsOf(scenes[st.idx]);
    if (!nr.busy && nr.next < L.length && t >= L[nr.next].at) {
      nr.cur = nr.next++; nr.doneT = null;
      if (nr.mode === 'audio') startAudio(nr.cur); else startSpeech(nr.cur);
    }
    if (!nr.busy && nr.next >= L.length && nr.doneT == null) nr.doneT = t;
  }
  /* scene end time: duration, but never before the narration has finished + pause */
  function sceneEnd(i, t) {
    const s = scenes[i];
    if (!narrOn() || !st.started) return s.duration;
    const L = segsOf(s);
    if (nr.busy || nr.next < L.length) return Math.max(s.duration, t + 1e3);
    return Math.max(s.duration, (nr.doneT ?? t) + NC.pause * nr.speed);
  }
  function narrSuspend() {
    if (!nr.busy || !nr.running) return;
    nr.running = false;
    if (nr.mode === 'audio') { try { audio.pause(); } catch (e) { /* ignore */ } }
    else if (nr.mode === 'speech') { nr.token++; clearTimeout(nr.guard); clearTimeout(nr.startWait); try { speechSynthesis.cancel(); } catch (e) { /* ignore */ } }
  }
  function narrResume() {
    if (!nr.busy || nr.running || !narrOn()) return;
    if (nr.mode === 'audio') startAudio(nr.cur, true);
    else if (nr.mode === 'speech') startSpeech(nr.cur, nr.chunk); // restart the interrupted sentence
  }
  const visibleNow = () => !document.hidden && inView;
  function narrSync() {
    if (st.playing && st.started && visibleNow() && narrOn()) narrResume(); else narrSuspend();
  }
  function setNarrator(on) {
    nr.on = !!on && !!data.narrator; store.set('narrator', nr.on ? '1' : '0');
    if (nr.on && nr.mode === 'none' && data.narrator) nr.mode = AC.enabled && !nr.log.length ? 'audio' : (hasSpeech ? 'speech' : 'none');
    bSound.innerHTML = nr.on ? ICON.sound : ICON.mute;
    bSound.setAttribute('aria-pressed', nr.on ? 'true' : 'false');
    bSound.setAttribute('aria-label', nr.on ? 'Narrator on. Turn narrator off' : 'Narrator off. Turn narrator on');
    if (!nr.on) { narrStop(); nr.doneT = st.t; nr.next = segsOf(scenes[st.idx]).length; }
    else {
      // re-enabled mid-scene: replay the line that belongs to the current moment
      narrReset(st.idx, st.t);
      const L = segsOf(scenes[st.idx]); let k = -1; L.forEach((x, j) => { if (x.at <= st.t + 0.25) k = j; });
      if (st.t > 0.6 && k >= 0) nr.next = k;
      if (st.playing && st.started) narrTick(Math.max(st.t, L[nr.next] ? L[nr.next].at : 0));
    }
  }
  function setSpeed(v) {
    nr.speed = v; bSpeed.textContent = v + '×'; bSpeed.setAttribute('aria-label', `Playback speed ${v}×. Change speed`);
    if (audio) audio.playbackRate = v;
    if (nr.mode === 'speech' && nr.busy && nr.running) { nr.token++; startSpeech(nr.cur, nr.chunk); }
  }
  function setVolume(v) {
    nr.vol = clamp(v); store.set('volume', nr.vol); volIn.value = String(nr.vol);
    if (audio) audio.volume = nr.vol;
  }
  bSound.addEventListener('click', () => setNarrator(!nr.on));
  bSpeed.addEventListener('click', () => setSpeed(SPEEDS[(SPEEDS.indexOf(nr.speed) + 1) % SPEEDS.length]));
  volIn.addEventListener('input', () => setVolume(parseFloat(volIn.value)));
  if (!data.narrator) { bSound.hidden = true; volIn.hidden = true; }
  function start(withSound) {
    st.started = true; startEl.hidden = true;
    setNarrator(withSound);
    // unlock audio inside the tap (iOS / autoplay policies)
    if (withSound && nr.mode === 'audio') { const L = segsOf(scenes[0]); if (L[0]) { audio.src = L[0].src; audio.muted = true; const p = audio.play(); if (p && p.catch) p.catch(() => {}); } }
    if (withSound && nr.mode === 'speech') { try { const u = new SpeechSynthesisUtterance(' '); u.volume = 0; speechSynthesis.speak(u); } catch (e) { /* ignore */ } }
    ctx.beat.phase = 0; st.playing = true; enterScene(0, 0, true); setPlaying(true);
    if (withSound) narrTick(Math.max(st.t, segsOf(scenes[0])[0] ? segsOf(scenes[0])[0].at : 0));
    container.focus({ preventScroll: true });
  }
  startEl.querySelector('.j3d-go').addEventListener('click', () => start(true));
  startEl.querySelector('.j3d-mute-go').addEventListener('click', () => start(false));

  /* ---- loop */
  let cpuMs = 0, raf = 0, last = 0, dirty = 2, inView = true, frames = 0, ftAcc = 0, ftN = 0, frameMs = 0, lastQChange = 0, settleFrames = 0;
  const active = () => !document.hidden && inView && (st.playing || dirty > 0);
  function schedule() { if (!raf && active()) raf = requestAnimationFrame(frame); }
  function update(dt) {
    ctx.dt = dt; ctx.time += dt;
    applyChannels(st.idx, st.t);
    if (rhythmFn) rhythmFn(ctx, dt, { idx: st.idx, t: st.t, scene: scenes[st.idx] });
    else { const hr = ctx.vitals.hr || 80; ctx.beat.phase = (ctx.beat.phase + dt * hr / 60) % 1; }
    if (three) {
      placeCamera(st.idx, st.t); applyEnv();
      for (const n in actors) { const a = actors[n]; a.group.visible = a.p.on > 0.5; if (a.group.visible) a.update(dt, ctx); }
      const sc = renderer.getDrawingBufferSize(_v2).y / (2 * Math.tan(THREE.MathUtils.degToRad(camera.fov) / 2));
      for (const m of ctx.pointMats) m.uniforms.uScale.value = sc;
    }
    updateSceneUI(st.idx, st.t); updateLabels(st.t); updateHud(dt); overlays(st.idx, st.t);
  }
  function render() {
    if (!three) return;
    if (composer) composer.render(); else renderer.render(scene, camera);
  }
  function frame(now) {
    raf = 0;
    const raw = last ? (now - last) / 1000 : 0; last = now;
    const dt = Math.min(0.2, raw);
    let adv = 0;
    if (st.playing) {
      adv = dt * nr.speed; st.t += adv;
      // while a narration clip plays, the clip is the master clock: on a slow device (dt capped at 0.2 s)
      // the scene catches up with the voice instead of drifting behind it
      if (nr.mode === 'audio' && nr.busy && nr.running && audio && !audio.paused && nr.segT0 != null && audio.currentTime > 0) {
        const tA = nr.segT0 + audio.currentTime;
        if (tA > st.t) { adv += tA - st.t; st.t = tA; }
      }
      narrTick(st.t);
      const s = scenes[st.idx], end = sceneEnd(st.idx, st.t);
      if (st.t >= end && !s.hold) {
        if (st.idx < NS - 1) { enterScene(st.idx + 1, Math.min(0.2, st.t - end), false); }
        else { st.t = end; setPlaying(false); }
      }
    }
    const c0 = performance.now(); update(adv); cpuMs = cpuMs * 0.9 + (performance.now() - c0) * 0.1; render();
    if (dirty > 0) dirty--;
    // adaptive quality (only while animating; skip warm-up frames)
    if (three && st.playing && raw > 0 && settleFrames-- <= 0) {
      ftAcc += raw * 1000; ftN++;
      if (ftN >= 40 || (ftN >= 6 && ftAcc > 1500)) {
        frameMs = ftAcc / ftN; ftAcc = 0; ftN = 0;
        if (!qLocked && frameMs > 28 && qLevel > 0 && now - lastQChange > 1500) { lastQChange = now; setQuality(qLevel - 1); settleFrames = 10; }
      }
    }
    if (dbg) dbg.textContent = `quality ${ctx.quality && ctx.quality.name}${qLocked ? ' (locked)' : ''}\nframe ${frameMs.toFixed(1)} ms (update ${cpuMs.toFixed(1)} ms)\nscene ${st.idx + 1} t=${st.t.toFixed(1)}`;
    schedule();
  }
  function settle(n) {
    if (!three) return;
    for (let k = 0; k < n; k++) { applyChannels(st.idx, st.t); if (rhythmFn) rhythmFn(ctx, 1 / 30, { idx: st.idx, t: st.t, scene: scenes[st.idx], settle: true }); for (const a in actors) { const A = actors[a]; if (A.p.on > 0.5) A.update(1 / 30, ctx); } ctx.time += 1 / 30; }
  }
  function enterScene(i, t = 0, manual = true) {
    st.idx = clamp(i, 0, NS - 1); st.t = reduced && !st.playing ? (scenes[st.idx].still ?? scenes[st.idx].duration * 0.85) : t;
    buildSceneUI(st.idx);
    applyChannels(st.idx, st.t);
    if (manual) { for (const a in actors) if (actors[a].reset) actors[a].reset(); settle(reduced ? 60 : 24); }
    narrReset(st.idx, st.t);
    if (st.playing && st.started && visibleNow()) narrTick(st.t);
    dirty = 3; schedule();
  }
  function setPlaying(p) {
    st.playing = p; bPlay.innerHTML = p ? ICON.pause : ICON.play;
    bPlay.setAttribute('aria-label', p ? 'Pause' : 'Play'); bPlay.setAttribute('aria-pressed', p ? 'true' : 'false');
    last = 0; settleFrames = 10; dirty = 2; schedule();
    narrSync();
  }
  function goTo(i, t = 0, manual = true) { enterScene(i, t, manual); }
  function play() { if (!st.started) { start(nr.on); return; } if (reduced) { st.t = 0; narrReset(st.idx, 0); } if (st.idx === NS - 1 && !scenes[NS - 1].hold && st.t >= scenes[NS - 1].duration) enterScene(0); setPlaying(true); }
  function pause() { setPlaying(false); }
  function next() { if (st.idx < NS - 1) goTo(st.idx + 1); }
  function prev() { goTo(st.t > 2 && !reduced ? st.idx : st.idx - 1); }
  function replay() { ctx.beat.phase = 0; enterScene(0, 0, true); if (!reduced) setPlaying(true); container.focus({ preventScroll: true }); }

  bPlay.addEventListener('click', () => (st.playing ? pause() : play()));
  bPrev.addEventListener('click', prev); bNext.addEventListener('click', next); bReplay.addEventListener('click', replay);
  const onKey = (e) => {
    const tg = e.target; if (tg && (tg.tagName === 'INPUT' || tg.tagName === 'TEXTAREA' || tg.isContentEditable)) return;
    const onBtn = tg && (tg.tagName === 'BUTTON' || tg.tagName === 'A');
    if ((e.key === ' ' || e.key === 'k') && !onBtn) { e.preventDefault(); st.playing ? pause() : play(); }
    else if (e.key === 'ArrowRight' || e.key === 'l') { e.preventDefault(); next(); }
    else if (e.key === 'ArrowLeft' || e.key === 'j') { e.preventDefault(); prev(); }
    else if (e.key === 'Home' || e.key === 'r') { e.preventDefault(); replay(); }
    else if (e.key === 'Escape') tip.hidden = true;
  };
  (opts.keyboardTarget || document).addEventListener('keydown', onKey);
  document.addEventListener('visibilitychange', () => { last = 0; schedule(); narrSync(); });
  if ('IntersectionObserver' in window) new IntersectionObserver((en) => { inView = en[0].isIntersecting; last = 0; schedule(); narrSync(); }, { threshold: 0.05 }).observe(container);
  window.addEventListener('pagehide', narrStop);
  if ('ResizeObserver' in window) new ResizeObserver(() => resize()).observe(container); else window.addEventListener('resize', resize);

  /* ---- boot */
  if (hasGL) {
    try {
      setupThree();
      for (const name in data.actors) {
        const cfg = data.actors[name], f = ACTORS[cfg.type];
        if (!f) { console.warn('Journey3D: unknown actor type', cfg.type); continue; }
        ctx.quality = ctx.quality || QUALITY[3];
        const a = f(cfg, ctx); actors[name] = a; scene.add(a.group);
      }
      three = true;
    } catch (err) { console.error(err); three = null; }
  }
  if (!three) {
    const ng = el('div', 'j3d-nogl', `<p>${esc(data.noWebGL || '3D view unavailable on this device (WebGL is off). The story still plays below.')}</p>`);
    container.insertBefore(ng, vig);
  }
  const want = qs.get('quality');
  const names = QUALITY.map((q) => q.name);
  if (want && names.includes(want)) { qLocked = true; setQuality(names.indexOf(want)); }
  else {
    const small = Math.min(screen.width, screen.height) < 600 || matchMedia('(pointer: coarse)').matches;
    setQuality(small ? 2 : 3);
  }
  buildTimeline();
  resize();
  setSpeed(nr.speed); setVolume(nr.vol); setNarrator(nr.on);
  enterScene(0, 0, true);
  setPlaying(st.playing);
  if (qs.get('autostart') === '1' || opts.autoStart) start(false);
  container.dataset.journeyReady = '1';

  const api = {
    play, pause, next, prev, replay, goTo,
    setQuality: (n) => { qLocked = true; setQuality(typeof n === 'string' ? names.indexOf(n) : n); },
    start, setNarrator, setSpeed, setVolume,
    getState: () => ({ scene: st.idx, sceneId: scenes[st.idx].id, t: st.t, playing: st.playing, started: st.started, duration: scenes[st.idx].duration, sceneEnd: sceneEnd(st.idx, st.t),
      narrator: { on: nr.on, mode: nr.mode, voice: nr.voice && nr.voice.name, speed: nr.speed, volume: nr.vol, seg: nr.cur, next: nr.next, segs: segsOf(scenes[st.idx]).length, busy: nr.busy, running: nr.running, doneT: nr.doneT, src: audio ? audio.currentSrc : null, audioDur: audio ? audio.duration : null, audioT: audio ? audio.currentTime : null, log: nr.log.slice() }, quality: ctx.quality && ctx.quality.name, qualityLocked: qLocked, frameMs, updateMs: cpuMs, webgl: !!three, reducedMotion: reduced, scenes: NS }),
    renderNow: () => { update(0); render(); },
    three: { renderer, scene, camera }, actors, ctx
  };
  container.journey = api;
  (window.__journeys = window.__journeys || []).push(api);
  return api;
}

export { BaseActor };
export const Journey = { mount, registerActor, BaseActor,
  helpers: { CurveTable, CellFlow, GlowPoints, makeWallMaterial, rbcGeometry, rng, heartShape, blobShape, deformSphere, smoothSeams, canvasTex, blobTexture, fibreTexture, stripeTexture, texClone, randDir, clamp, lerp, smooth, easeIO, mixVal, V3 }, THREE };
if (typeof window !== 'undefined') window.Journey3D = Journey;
export default Journey;
