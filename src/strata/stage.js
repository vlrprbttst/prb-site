// Il palco: carta nera con la grana dei poster, una scritta gigante consumata, sette scarpe.
// Ogni scarpa ha una posa e la raggiunge con una molla: le scene (splash, carosello, scheda...) decidono solo dove deve stare.
import * as THREE from 'three';
import { again, asset, foamMaterial, setFoam, altFoam, loadGeometry, printAxis, studioEnv, contactShadow, dropShadows, shadowPlane, makeRenderer, PAPER } from './shoe.js';
import grainUrl from '../assets/grain.webp';
import wearUrl from '../assets/wear.webp';
export { asset };

const FOV = 20, DIST = 14, WORLD_H = 2 * DIST * Math.tan(THREE.MathUtils.degToRad(FOV / 2)), { smoothstep, clamp } = THREE.MathUtils;
// telefono: modelli piu' leggeri
export const lite = matchMedia('(max-width: 700px)').matches || (navigator.deviceMemory && navigator.deviceMemory <= 3);

const BG = `precision highp float;
uniform vec2 uRes, uLP, uLN, uPar; uniform float uDpr, uTime, uVel, uGrain, uW, uSw, uInk, uLine, uRot, uRing; uniform sampler2D tGrain, tWear, tW; uniform vec4 uS, uHalo, uEl; uniform vec3 uWT, uWB, uPaper, uWarp;
float hash(float n){ return fract(sin(n * 91.345) * 47453.5453); }
void main(){
  vec2 px = gl_FragCoord.xy / uDpr, p = px - uRes * 0.5; float g = texture2D(tGrain, vec2(px.x, px.y - uRes.y) / uGrain).r;
  vec3 c = uPaper; vec2 h = (p - uHalo.xy) * vec2(1.0, 1.45); c += uHalo.w * exp(-dot(h, h) / (uHalo.z * uHalo.z)) * vec3(0.128, 0.128, 0.13); c *= 2.0 * g;
  if (uRing > 0.0) {
    vec2 q = (p - uEl.xy) / uEl.zw; float l = length(q), d = (l - 1.0) / max(length(q / uEl.zw) / max(l, 1e-4), 1e-5), s = atan(q.x, -q.y), a = s, near = 0.5 - 0.5 * q.y / max(l, 1e-4); if (abs(d) < 14.0) for (int i = 0; i < 4; i++) a -= (a + uWarp.x * sin(a) + uWarp.y * sin(2.0 * a) + uWarp.z * sin(3.0 * a) - s) / max(1.0 + uWarp.x * cos(a) + 2.0 * uWarp.y * cos(2.0 * a) + 3.0 * uWarp.z * cos(3.0 * a), 0.3); a -= uRot;
    float ln = 1.0 - smoothstep(0.4, 1.3, abs(d)), t = abs(fract(a * 22.2817) - 0.5) * 2.0, tk = smoothstep(0.86, 0.95, t) * step(d, 9.0 * (0.4 + 0.6 * near)) * step(0.0, d);
    c += (ln * 0.34 + tk * 0.2) * (0.25 + 0.75 * near) * uRing; }
  if (uInk > 0.0) {
    vec2 q = p + uPar - uS.xy, uv = q / uS.zw + 0.5; float r = floor(uv.y * 34.0); uv.x += (hash(r + 3.0) - 0.5) * uVel;
    float e = (q.x - q.y * 0.24) / (uS.z + uS.w * 0.24) + 0.5, f = uW * 1.12 - 0.06, in1 = step(0.0, uv.y) * step(uv.y, 1.0);
    if (uv.x > 0.0 && uv.x < 1.0 && in1 > 0.0) { float k = texture2D(tW, uv).r * uInk * (1.0 - 0.9 * texture2D(tWear, q / 512.0).r) * (uSw > 0.5 ? 1.0 - smoothstep(-0.7, 0.7, dot(p - uLP, uLN)) : 1.0 - smoothstep(f - 0.002, f, e)); c = mix(c, mix(uWB, uWT, smoothstep(0.02, 0.9, uv.y)) * (0.84 + 0.32 * g), k); }
    if (uW < 1.0 && uW > 0.0 && uSw < 0.5) { float d = abs(e - f) * uS.z, v = 1.0 - smoothstep(0.5, 0.62, abs(uv.y - 0.5)); c = mix(c, vec3(1.0), (exp(-d / 1.3) + exp(-d / 24.0) * 0.28) * v * uInk); } }
  if (uLine > 0.0) { float d = abs(dot(p - uLP, uLN)); c = mix(c, vec3(1.0), clamp(exp(-d / 1.4) * 0.8 + exp(-d / 26.0) * 0.2, 0.0, 1.0) * uLine); }
  gl_FragColor = vec4(c, 1.0);
}`;

const MARKS = import.meta.glob('../assets/marks/*.svg', { query: '?raw', import: 'default' }), CORE = import.meta.glob('../assets/marks/{prb,zellerfeld}.svg', { query: '?raw', import: 'default', eager: true });
export const markSvg = async (n) => { const k = `../assets/marks/${n}.svg`; return CORE[k] ?? again(MARKS[k]); };
export const RUN = 1.25, SPIN = 0.9; // la fila di Process: quanto corre la scarpa rispetto al testo (la finestra di disegno usa 125vw in style.css), quanto gira in uno schermo
export const POSE = { x: 0, y: 0, d: 0, z: 0, s: 1, rx: 0.17, ry: -0.6, rz: 0, sh: 1, lift: 1 }, KEYS = Object.keys(POSE);

export class Stage {
  constructor(canvas) {
    this.canvas = canvas; this.r = makeRenderer(canvas, { alpha: false, max: matchMedia('(max-width: 700px)').matches ? 2 : 1.5 }); this.scene = new THREE.Scene(); this.scene.environment = studioEnv(this.r); this.cam = new THREE.PerspectiveCamera(FOV, 1, 0.1, 60); this.cam.position.z = DIST;
    const key = new THREE.DirectionalLight(0xffffff, 1.7); key.position.set(3, 6, 5); this.scene.add(key);
    this.blank = new THREE.DataTexture(new Uint8Array([0, 0, 0, 255]), 1, 1); this.blank.needsUpdate = true; const mid = new THREE.DataTexture(new Uint8Array([128, 128, 128, 255]), 1, 1); mid.needsUpdate = true;
    const v2 = () => new THREE.Vector2(), v4 = (...a) => new THREE.Vector4(...a), v3 = (h) => { const c = new THREE.Color(h).convertLinearToSRGB(); return new THREE.Vector3(c.r, c.g, c.b); }; this.rgb = v3;
    const u = this.u = Object.fromEntries(Object.entries({ uRes: v2(), uLP: v2(), uLN: new THREE.Vector2(1, 0), uPar: v2(), uDpr: 1, uTime: 0, uVel: 0, uGrain: 512, uW: 0, uSw: 0, uInk: 0, uLine: 0, uRot: 0, uRing: 0, tGrain: mid, tWear: this.blank, tW: this.blank, uS: v4(0, 0, 1, 1), uHalo: v4(0, 0, 400, 0), uEl: v4(0, 0, 1, 1), uWarp: new THREE.Vector3(), uWT: v3('#34343a'), uWB: v3('#34343a'), uPaper: new THREE.Vector3(...PAPER) }).map(([k, v]) => [k, { value: v }]));
    const q = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ uniforms: u, depthTest: false, depthWrite: false, toneMapped: false, vertexShader: 'void main(){ gl_Position = vec4(position.xy, 0.0, 1.0); }', fragmentShader: BG })); q.frustumCulled = false; q.renderOrder = -10; this.scene.add(q);
    this.grain = { t: u.tGrain, s: { value: v2() }, res: u.uRes, dpr: u.uDpr, halo: u.uHalo }; this.actors = new Map(); this.words = new Map(); this.time = 0; this.visible = true; this.lead = null; this.glow = 1; /* quanto si vede la riga di luce sullo sfondo */ this.wordKind = 'hero'; this.wd = null; this.zoom = 1; this.sweep = null; this.resize(); canvas.addEventListener('webglcontextrestored', () => this.relight());
  }
  // in sottofondo il telefono puo' svuotare la memoria grafica. Al ritorno Three ricarica scarpe e immagini, ma la luce dello studio e le ombre erano state disegnate li' dentro: senza rifarle le scarpe restano al buio. Le scritte giganti stavano in un canvas, svuotato anche quello: Three ricaricherebbe un foglio nero, quindi si ridisegnano dagli SVG
  relight() { this.scene.environment = studioEnv(this.r); dropShadows(); for (const a of this.actors.values()) if (a.ready) a.shadow.material.uniforms.t.value = contactShadow(this.r, a.mesh.geometry); this.redraw(); this.dirty = true; }
  // prima la scritta in scena, poi le altre
  async redraw() { const all = [...this.words.keys()]; this.words.clear(); if (this.wordName) await this.setWord(this.wordName, this.wordAs).catch(() => {}); for (const n of all) await this.word(n).catch(() => {}); }
  // grana e consumo della stampa: la stessa grana del CSS, alla stessa misura
  async paper() { const L = new THREE.TextureLoader(), [g, w] = await Promise.all([grainUrl, wearUrl].map((x) => again(() => L.loadAsync(x)))); for (const t of [g, w]) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.NoColorSpace; } g.generateMipmaps = false; g.minFilter = THREE.LinearFilter; this.u.tGrain.value = g; this.u.tWear.value = w; }
  // l'altezza e' quella del canvas (100lvh): sul telefono la barra del browser va e viene senza far saltare la scena
  resize() {
    const w = this.canvas.clientWidth || innerWidth, h = this.canvas.clientHeight || innerHeight; this.w = w; this.h = h; this.r.setSize(w, h, false); this.cam.aspect = w / h; this.cam.updateProjectionMatrix(); this.unit = h / WORLD_H; this.vw = WORLD_H * w / h; this.vh = WORLD_H; this.tall = w / h < 0.9;
    this.fit = this.tall ? this.vw * 0.86 / 3.15 : Math.min(this.vw * 0.56, this.vh * 0.98, 5.4) / 3.15; this.u.uRes.value.set(w, h); this.u.uGrain.value = devicePixelRatio > 1.7 ? 384 : 512; this.sizeWord();
  }
  // ---------- scarpe
  actor(id, color) {
    let a = this.actors.get(id); if (a) return a; const g = new THREE.Group(), m = new THREE.Mesh(new THREE.BufferGeometry(), foamMaterial(id, color, { grain: this.grain })), s = shadowPlane(this.blank, { opacity: 0 }); g.visible = false; g.add(m, s); this.scene.add(g);
    a = { id, g, slide: 0, turn: { q: new THREE.Quaternion(), e: new THREE.Quaternion(), mix: 0, to: 0, k: 1, dy: 0, rest: null, area: null }, mesh: m, shadow: s, u: m.material.userData.u, color, pose: { ...POSE }, v: { ...POSE }, target: { ...POSE }, print: -0.05, tPrint: -0.05, cut: -0.05, tCut: -0.05, pace: 2.4, dim: 1, tDim: 1, ready: false, lod: null, base: 0, soft: 0 }; KEYS.forEach((k) => (a.v[k] = 0)); this.actors.set(id, a); return a;
  }
  load(a, lod = 'lo') {
    const rank = { xs: 0, lo: 1, hi: 2 }; if (a.lod && rank[a.lod] >= rank[lod]) return a.job; a.lod = lod;
    const job = loadGeometry(a.id, lod).then((geo) => { if (a.lod !== lod && a.ready) return; a.mesh.geometry = geo; a.u.uRange.value.copy(geo.userData.range); a.base = geo.boundingBox.min.y; a.top = geo.boundingBox.max.y; if (!a.ready) { a.shadow.material.uniforms.t.value = contactShadow(this.r, geo); a.shadow.position.y = a.base; } a.ready = true; this.dirty = true; });
    job.catch(() => { if (a.lod === lod) a.lod = a.ready ? 'lo' : null; }); a.job = a.job ? Promise.all([a.job, job]) : job; return a.job;
  }
  // colore nuovo stampato sopra il vecchio; se la scarpa non si vede cambia e basta
  paint(a, color, gsap, dur = 1.1) {
    a.want = color; if (a.painting) return; if (a.color === color) return; const now = !gsap || !a.g.visible || a.print < 0.02; if (now) { setFoam(a.mesh.material, color); a.color = color; return; }
    a.painting = true; const p = altFoam(a.mesh.material, color); a.color = color; gsap.to(p, { x: 1.03, duration: dur, ease: 'power1.inOut', onComplete: () => { setFoam(a.mesh.material, color); a.painting = false; if (a.want !== color) this.paint(a, a.want, gsap, dur); } });
  }
  // R = quanto l'ha girata la persona nella scheda (hand): si somma alla posa. s = posto nella fila di Process (0 al suo posto, 1 uno schermo piu' a destra): segue lo scroll senza molla, corre piu' del testo e intanto la scarpa gira
  place(g, P, R, s = 0) { const k = (DIST + P.d) / DIST; g.position.set((P.x + s * 2 * RUN) * this.vw / 2 * k, P.y * this.vh / 2 * k, P.z - P.d); g.scale.setScalar(P.s * this.fit * k); g.rotation.set(P.rx, P.ry + s * SPIN, P.rz); if (R?.mix) { g.quaternion.premultiply(R.e); g.scale.multiplyScalar(R.k); g.position.y += R.dy; } g.updateMatrixWorld(true); }
  // scarpa girata a mano: gira attorno al suo centro; se in quella posizione non sta nel suo riquadro (px) si rimpicciolisce o si sposta quel poco che serve
  hand(a, h) {
    const R = a.turn; R.mix += (R.to - R.mix) * (1 - Math.exp(-h * 7)); if (Math.abs(R.to - R.mix) < 0.0005) R.mix = R.to; R.k = 1; R.dy = 0; if (!R.mix) return; R.e.identity().slerp(R.q, R.mix); const L = Math.abs(R.q.w) < 0.99999 && R.rest && this.points(a); if (!L) return;
    const P = R.rest, m = new THREE.Matrix4().makeRotationFromQuaternion(new THREE.Quaternion().setFromEuler(new THREE.Euler(P.rx, P.ry, P.rz)).premultiply(R.q)).elements, [x0, y0, x1, y1] = R.area, X = P.x * this.vw / 2, Y = P.y * this.vh / 2, box = (s) => { const f = P.s * this.fit * s; let a0 = 1e9, a1 = -1e9, b0 = 1e9, b1 = -1e9; for (let i = 0; i < L.length; i += 3) { const x = L[i], y = L[i + 1], z = L[i + 2], k = DIST / (DIST - (m[2] * x + m[6] * y + m[10] * z) * f) * this.unit, u = this.w / 2 + (X + (m[0] * x + m[4] * y + m[8] * z) * f) * k, v = this.h / 2 - (Y + (m[1] * x + m[5] * y + m[9] * z) * f) * k; a0 = Math.min(a0, u); a1 = Math.max(a1, u); b0 = Math.min(b0, v); b1 = Math.max(b1, v); } return [a0, a1, b0, b1]; };
    let b = box(1); const k = Math.min(1, (x1 - x0) / (b[1] - b[0]), (y1 - y0) / (b[3] - b[2])); if (k < 1) b = box(k); const dy = b[2] < y0 ? y0 - b[2] : b[3] > y1 ? y1 - b[3] : 0, m1 = R.mix * smoothstep(2 * Math.acos(Math.min(1, Math.abs(R.q.w))), 0, 0.45); R.k = 1 + (k - 1) * m1; R.dy = -dy / this.unit * m1; // m1: i primi gradi non la spostano, poi si sistema poco a poco
  }
  snap(a) { Object.assign(a.pose, a.target); KEYS.forEach((k) => (a.v[k] = 0)); }
  // quanto e' larga e alta (px, a misura 1) una scarpa girata cosi'
  extent(a, rx, ry) { const b = a.mesh.geometry.boundingBox, e = new THREE.Euler(rx, ry, 0), v = new THREE.Vector3(); if (!b) return { w: 460, h: 260, cy: 0 }; let x0 = 9, x1 = -9, y0 = 9, y1 = -9; for (const x of [b.min.x, b.max.x]) for (const y of [b.min.y, b.max.y]) for (const z of [b.min.z, b.max.z]) { v.set(x, y, z).applyEuler(e); x0 = Math.min(x0, v.x); x1 = Math.max(x1, v.x); y0 = Math.min(y0, v.y); y1 = Math.max(y1, v.y); } const k = this.fit * this.unit; return { w: (x1 - x0) * k, h: (y1 - y0) * k, cy: (y0 + y1) / 2 * k }; }
  // posa che sta tutta fra due altezze dello schermo (px): misurata sui punti veri, prospettiva compresa
  within(a, [rx, ry, rz, max], top, bot) {
    const P = a.mesh.geometry.attributes.position, key = [a.id, rx, ry, this.w, this.h, top, bot].join(), C = (this.poses ||= new Map()); if (C.has(key)) return C.get(key); if (!P || P.count < 500) return { s: max * 0.85, y: 0.16 };
    const e = new THREE.Euler(rx, ry, rz), step = Math.max(1, Math.floor(P.count / 2400)), pts = []; for (let i = 0; i < P.count; i += step) pts.push(new THREE.Vector3().fromBufferAttribute(P, i).applyEuler(e));
    let s = max, y = 0; for (let n = 0; n < 7; n++) { let q0 = 1e9, q1 = -1e9; const f = s * this.fit; for (const p of pts) { const q = this.h / 2 - (y + p.y * f) * DIST / (DIST - p.z * f) * this.unit; q0 = Math.min(q0, q); q1 = Math.max(q1, q); } s = Math.min(max, s * (bot - top) / (q1 - q0)); y += ((q0 + q1) / 2 - (top + bot) / 2) / this.unit; }
    const r = { s, y: y / (this.vh / 2) }; C.set(key, r); return r;
  }
  // un punto ogni tanto della scarpa vera: basta a misurarla
  points(a) { const g = a.mesh.geometry, P = g.attributes.position; if (!P || P.count < 500) return null; if (a.pts?.id === g.id) return a.pts.p; const step = Math.max(1, Math.floor(P.count / 1500)), p = []; for (let i = 0; i < P.count; i += step) p.push(P.getX(i), P.getY(i), P.getZ(i)); a.pts = { id: g.id, p: Float32Array.from(p) }; return a.pts.p; }
  // i bordi della scarpa in quella posa, in px dello schermo: il destro, e quello alto guardando solo i punti a destra di x0
  edges(a, P, x0 = 0, side = 1) { const L = this.points(a); if (!L) return { left: this.w, right: 0, top: 1e9 }; const m = new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(P.rx, P.ry, P.rz)).elements, f = P.s * this.fit, X = P.x * this.vw / 2, Y = P.y * this.vh / 2; let left = this.w / 2, right = left, top = 1e9; for (let i = 0; i < L.length; i += 3) { const x = L[i], y = L[i + 1], z = L[i + 2], k = DIST / (DIST - (m[2] * x + m[6] * y + m[10] * z) * f) * this.unit, u = this.w / 2 + (X + (m[0] * x + m[4] * y + m[8] * z) * f) * k; left = Math.min(left, u); right = Math.max(right, u); if ((u - x0) * side > 0) top = Math.min(top, this.h / 2 - (Y + (m[1] * x + m[5] * y + m[9] * z) * f) * k); } return { left, right, top }; }
  // misura e posto con cui i punti P, girati cosi', riempiono un riquadro dello schermo (px), prospettiva compresa. Con s data cerca solo il centro
  see(P, [rx, ry, rz], [x0, y0, x1, y1], fixed) {
    const m = new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(rx, ry, rz)).elements; let s = fixed ?? 1, x = 0, y = 0;
    for (let n = 0; n < (fixed ? 3 : 6); n++) { const f = s * this.fit; let a0 = 1e9, a1 = -1e9, b0 = 1e9, b1 = -1e9; for (let i = 0; i < P.length; i += 3) { const X = P[i], Y = P[i + 1], Z = P[i + 2], k = DIST / (DIST - (m[2] * X + m[6] * Y + m[10] * Z) * f) * this.unit, u = this.w / 2 + (x + (m[0] * X + m[4] * Y + m[8] * Z) * f) * k, v = this.h / 2 - (y + (m[1] * X + m[5] * Y + m[9] * Z) * f) * k; a0 = Math.min(a0, u); a1 = Math.max(a1, u); b0 = Math.min(b0, v); b1 = Math.max(b1, v); } if (!fixed) s *= Math.min((x1 - x0) / (a1 - a0), (y1 - y0) / (b1 - b0)); x -= ((a0 + a1) / 2 - (x0 + x1) / 2) / this.unit; y += ((b0 + b1) / 2 - (y0 + y1) / 2) / this.unit; }
    return { s, x: x / (this.vw / 2), y: y / (this.vh / 2) };
  }
  // la posa piu' grande che sta nel riquadro con tutte le rotazioni date
  spot(a, turns, area, max = 1.3) {
    const key = [a.id, a.mesh.geometry.id, this.w, this.h, max, ...turns.flat(), ...area].join(), C = (this.spots ||= new Map()); if (C.has(key)) return C.get(key); const P = this.points(a); if (!P) return null; if (C.size > 80) C.clear();
    const s = Math.min(max, ...turns.map((r) => this.see(P, r, area).s)), q = turns.map((r) => this.see(P, r, area, s)), mid = (k) => q.reduce((t, v) => t + v[k], 0) / q.length, r = { s, x: mid('x'), y: mid('y') }; C.set(key, r); return r;
  }
  // posa con cui la scarpa, a misura s e poggiata in quel punto (px), si vede come nella foto S (row.js): di lato la camera la guarda da un'altra angolazione, quindi va girata quel tanto
  like(a, S, gx, gy, px) {
    const s = px / (this.fit * this.unit), D = DIST * this.unit, x = gx - this.w / 2, y = this.h / 2 - gy, up = -a.base * s * this.fit * Math.cos(S.rx), to = (X, Y) => new THREE.Vector3(-X, -Y, D).normalize(), k = px / S.px, was = new THREE.Vector3(-(S.cx - 0.5) * S.w, -((0.5 - S.floor) * S.h + up * this.unit / k), S.eye).normalize();
    const e = new THREE.Euler().setFromQuaternion(new THREE.Quaternion().setFromUnitVectors(was, to(x, y + up * this.unit)).multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(S.rx, S.ry, 0)))), wide = 1 / Math.cos(Math.atan(x / D)); return { x: 2 * x / this.w, y: 2 * y / this.h + up / (this.vh / 2), s: s / Math.sqrt(wide), rx: e.x, ry: e.y, rz: e.z };
  }
  // punto sullo schermo (px dall'alto a sinistra) di un punto della scarpa
  at(a, x, y, z = 0) { const v = new THREE.Vector3(x, y, z).applyMatrix4(a.g.matrixWorld).project(this.cam); return [(v.x + 1) / 2 * this.w, (1 - v.y) / 2 * this.h]; }
  // ---------- scritta gigante
  word(name) {
    if (this.words.has(name)) return this.words.get(name);
    const job = (async () => { const svg = (await markSvg(name)).replace(/currentColor/g, '#fff'), vb = svg.match(/viewBox="([^"]+)"/)[1].split(/\s+/).map(Number), W = 2048, H = Math.round(W * vb[3] / vb[2]), img = new Image(); img.src = 'data:image/svg+xml;utf8,' + encodeURIComponent(svg.replace('<svg ', `<svg width="${W}" height="${H}" `)); await img.decode(); const t = new THREE.CanvasTexture(await again(async () => { const c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d'); x.fillStyle = '#000'; x.fillRect(0, 0, W, H); x.drawImage(img, 0, 0, W, H); if (x.isContextLost?.()) throw new Error('canvas'); /* memoria grafica non ancora tornata: verrebbe vuoto, si riprova */ return c; })); t.anisotropy = 4; return { t, ar: W / H, name }; })();
    this.words.set(name, job); job.catch(() => this.words.get(name) === job && this.words.delete(name)); return job;
  }
  async setWord(name, kind) { this.wordName = name; this.wordAs = kind; const job = this.word(name), w = await job; if (this.wordName !== name || this.words.get(name) !== job) return; this.wd = w; this.wordKind = kind; this.u.tW.value = w.t; const [a, b] = kind === 'hero' ? ['#c9c7c3', '#2a2a2c'] : ['#3e3e40', '#303032']; this.u.uWT.value.copy(this.rgb(a)); this.u.uWB.value.copy(this.rgb(b)); this.sizeWord(); }
  sizeWord() { if (!this.wd) return; const W = this.w, H = this.h, T = this.tall, hero = this.wordKind === 'hero'; let w = W * (T ? 0.94 : hero ? 0.9 : 0.86), h = w / this.wd.ar; const mh = H * (T ? 0.34 : hero ? 0.74 : 0.56); if (h > mh) { h = mh; w = h * this.wd.ar; } this.u.uS.value.set(0, H * (T ? 0.2 : hero ? 0.055 : 0.1), w * this.zoom, h * this.zoom); }
  // ---------- ogni fotogramma
  frame(dt, vel) {
    if (this.sweep && this.lead !== this.sweep.a.id) this.passed(); this.time += dt; const h = Math.min(dt, 0.033), u = this.u, dpr = this.r.getPixelRatio(); let line = 0;
    for (const a of this.actors.values()) {
      const P = a.pose, T = a.target, V = a.v, seen = a.g.visible, was = a.print;
      // molla. soft = appena partita verso la scheda: morbida e senza rimbalzo, poi torna pronta come sempre
      const w = a.soft > 0 ? 4.9 + 3.5 * smoothstep(1 - a.soft, 0.42, 1) : 0, pull = w ? w * w : 70, drag = w ? 2 * w : 15; if (a.soft > 0) a.soft = Math.max(0, a.soft - h / 1.9); if (!seen) this.snap(a); else for (const k of KEYS) { V[k] += ((T[k] - P[k]) * pull - V[k] * drag) * h; P[k] += V[k] * h; }
      // passata unica: comanda la riga che attraversa lo schermo, la scarpa e' stampata fin dove quella e' arrivata
      const sw = this.sweep?.a === a ? this.sweep : null; if (sw) { this.place(a.g, P, a.turn, a.slide); const q = this.cross(a, sw.t); a.print = a.last = q < -0.02 ? -0.05 : q > 1.02 ? 2 : q; this.aim(a, q); if (sw.t > 0 && sw.t < 1) line = 1; } else a.print += clamp(a.tPrint - a.print, -a.pace * h, a.pace * h); a.cut += clamp(a.tCut - a.cut, -a.pace * h, a.pace * h); a.dim += (a.tDim - a.dim) * (1 - Math.exp(-h * 7)); if (Math.abs(a.tDim - a.dim) < 0.003) a.dim = a.tDim;
      const on = a.ready && a.print > -0.02 && a.dim < 0.985 && a.cut < 1.03; a.g.visible = on; if (!on) continue;
      this.hand(a, h); this.place(a.g, P, a.turn, a.slide); const up = a.g.matrixWorld.elements[5] / a.g.scale.y, tilt = a.turn.mix * (1 - smoothstep(up, 0.6, 0.93)), sole = tilt * smoothstep(-a.g.matrixWorld.elements[6] / a.g.scale.y, 0.3, 0.9); // tilt: girata a mano, non poggia piu' a terra. sole: guarda la suola, che resta fuori dalla luce
      a.u.uPrint.value = a.print >= 1.02 ? 2 : a.print; a.u.uCut.value = a.cut > -0.03 ? a.cut : -1; a.u.uDim.value = a.dim; const up1 = (c) => P.lift * (c === 'black' ? 1 + 0.3 * tilt + 0.55 * sole : 1); a.u.uLift.value = up1(a.mesh.material.userData.color); a.u.uLiftB.value = up1(a.color); /* il colore che se ne va e quello che arriva: ognuno la sua luce */ a.shadow.material.uniforms.o.value = P.sh * (1 - tilt) * 0.75 * (1 - a.dim) * smoothstep(a.print, 0.1, 0.9) * (1 - smoothstep(a.cut, 0.1, 0.9));
      // la riga di luce attraversa tutto lo schermo mentre la scarpa principale si stampa
      if (this.lead === a.id && !sw) { const paint = a.u.uAltP.value.x, q = paint > -0.02 && paint < 1.02 ? paint : a.print; if (q > -0.02 && q < 1.02 && (paint > -0.02 || Math.abs(a.print - (a.last ?? was)) > 0.0004)) { line = 1; this.aim(a, q); } a.last = a.print; }
    }
    if (this.cad) { this.cad.frame(h, this.still); if (this.cad.g.visible && this.cad.line !== null) { line = 1; this.aim(this.cad, this.cad.line); } }
    u.uSw.value = this.sweep ? 1 : 0; u.uLine.value += (line * this.glow - u.uLine.value) * (1 - Math.exp(-h * (line ? 22 : 9))); if (u.uLine.value < 0.004) u.uLine.value = 0;
    u.uTime.value = this.time; u.uDpr.value = dpr; this.grain.s.value.set(1 / (u.uGrain.value * dpr), this.h * dpr); u.uVel.value += (clamp(vel * 0.00006, -0.14, 0.14) - u.uVel.value) * 0.18; if (Math.abs(u.uVel.value) < 0.0004) u.uVel.value = 0;
    if (this.visible && this.changed()) this.r.render(this.scene, this.cam);
  }
  // se non e' cambiato niente non si ridisegna: scheda grafica ferma, batteria e PC ringraziano
  changed() {
    const u = this.u, c = this.cad, L = [this.w, this.h, this.r.getPixelRatio(), u.uW.value, u.uSw.value, u.uInk.value, u.uLine.value, u.uRot.value, u.uRing.value, u.uVel.value, u.tW.value.id, u.tGrain.value.id]; for (const k of ['uS', 'uHalo', 'uEl', 'uPar', 'uWT', 'uWarp', 'uLP']) L.push(...u[k].value.toArray()); for (const a of this.actors.values()) { if (!a.g.visible) { L.push(-1); continue; } for (const k of KEYS) L.push(a.pose[k]); L.push(a.slide); if (a.turn.mix) L.push(...a.g.quaternion.toArray(), a.g.scale.x, a.g.position.y); L.push(a.print, a.cut, a.dim, a.u.uAltP.value.x, a.mesh.material.color.getHex(), a.mesh.geometry.id); } if (c) L.push(c.g.visible ? 1 : 0, c.pop, c.t, ...(c.g.visible ? c.g.matrixWorld.elements : []));
    const O = this.last, same = O && O.length === L.length && !this.dirty && L.every((v, i) => Math.abs(v - O[i]) <= 1e-4 * Math.max(1, Math.min(40, Math.abs(v)))); if (same) { this.rest = (this.rest || 0) + 1; return this.rest < 3; } this.last = L; this.dirty = false; this.rest = 0; return true;
  }
  // passata unica: una riga sola attraversa lo schermo, e dove e' passata restano la scritta gigante e la scarpa a. Se intanto si va altrove finisce subito
  pass(a, gsap, dur) { this.passed(); a.print = a.last = -0.05; const s = this.sweep = { a, t: 0 }; s.tw = gsap.to(s, { t: 1, duration: dur, ease: 'sine.inOut', onComplete: () => this.passed() }); }
  passed() { const s = this.sweep; if (!s) return; s.tw.kill(); this.sweep = null; s.a.print = s.a.last = s.a.tPrint; this.u.uW.value = 1; }
  // la direzione di stampa della scarpa vista sullo schermo: c = centro, n = verso, k = px per unita'
  axis(a) {
    const g = a.g, ax = printAxis(a.id), [r0, r1] = a.u.uRange.value.toArray(), o = new THREE.Vector3().applyMatrix4(g.matrixWorld).project(this.cam), e = ax.multiplyScalar(0.5).applyMatrix4(g.matrixWorld).project(this.cam), c = new THREE.Vector2(o.x * this.w / 2, o.y * this.h / 2), n = new THREE.Vector2(e.x * this.w / 2, e.y * this.h / 2).sub(c); let k = n.length() / 0.5; n.normalize(); if (k < 40) { n.set(0.97, -0.24); k = this.unit * g.scale.x; } return { c, n, k, r0, r1 };
  }
  aim(a, q) { const { c, n, k, r0, r1 } = this.axis(a), raw = r0 + (r1 - r0) * q; this.u.uLP.value.set(c.x + n.x * raw * k, c.y + n.y * raw * k); this.u.uLN.value.copy(n); }
  // a che punto della stampa sta la riga quando ha fatto t del suo viaggio, da appena fuori da un lato dello schermo a appena fuori dall'altro
  cross(a, t) { const { c, n, k, r0, r1 } = this.axis(a), X = this.w / 2 + 30, Y = this.h / 2, e = [[-X, -Y], [X, -Y], [-X, Y], [X, Y]].map(([x, y]) => (((x - c.x) * n.x + (y - c.y) * n.y) / k - r0) / (r1 - r0)); return THREE.MathUtils.lerp(Math.min(...e), Math.max(...e), t); }
}
