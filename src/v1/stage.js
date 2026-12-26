// Palco WebGL della versione STRATA: fondo-poster + scarpa. Una linea laser, orientata come l'asse di stampa vero,
// attraversa tutto lo schermo e "ristampa" il poster successivo sopra quello vecchio.
import * as THREE from 'three';
import { again, FOAM, foamMaterial, loadGeometry, printAxis, studioEnv, contactShadow, shadowPlane, setFoam, makeSlices, makeRenderer, asset } from '../core/shoe.js';

const FOV = 20, DIST = 14, WORLD_H = 2 * DIST * Math.tan(THREE.MathUtils.degToRad(FOV / 2));
const BG_FRAG = `precision highp float;
uniform vec2 uRes; uniform float uDpr; uniform vec3 uA, uB, uDA, uDB; uniform sampler2D tA, tB; uniform vec4 uSA, uSB; uniform float uOA, uOB;
uniform vec2 uLP, uLN; uniform float uLineOn, uVel, uTime, uBand; uniform vec3 uS[5]; uniform vec3 uGlow; uniform vec2 uPar;
float hash(float n){ return fract(sin(n * 91.345) * 47453.5453); }
float ez(float x){ x = clamp(x, 0.0, 1.0); return x < 0.5 ? 8.0*x*x*x*x : 1.0 - pow(-2.0*x + 2.0, 4.0) * 0.5; }
float word(sampler2D t, vec4 S, vec2 p){ vec2 uv = (p - S.xy) / S.zw + 0.5; float r = floor(uv.y * 34.0); uv.x += (hash(r + 3.0) - 0.5) * uVel + sin(r * 0.7 + uTime * 0.6) * 0.0016; if (uv.x < 0.0 || uv.x > 1.0 || uv.y < 0.0 || uv.y > 1.0) return 0.0; return texture2D(t, uv).r; }
void main(){
  vec2 p = gl_FragCoord.xy / uDpr - uRes * 0.5; float d = dot(p - uLP, uLN); bool b = uLineOn > 1.5 && d < 0.0; float s = 0.0;
  if (uBand > 0.0) { s = (p.x + p.y * 0.24) / (uRes.x + uRes.y * 0.24) + 0.5; b = s < ez(uBand * 1.4 - 0.4) * 1.02; }
  vec3 c = b ? uB : uA; vec3 dc = b ? uDB : uDA; float w = b ? (uOB > 0.0 ? word(tB, uSB, p + uPar) * uOB : 0.0) : (uOA > 0.0 ? word(tA, uSA, p + uPar) * uOA : 0.0);
  c = mix(c, dc, w);
  if (uBand > 0.0 && !b) { for (int k = 0; k < 5; k++) { float e = ez(uBand * 1.4 - float(k) * 0.08) * 1.02; if (s < e) c = uS[k]; } }
  if (uLineOn > 0.5) { float fresh = d < 0.0 && uLineOn > 1.5 ? exp(d / 90.0) : 0.0; c = mix(c, c * (0.86 + 0.14 * step(0.5, fract(d / 7.0))), fresh); float g = exp(-abs(d) / 1.6) + exp(-abs(d) / 26.0) * 0.35; c = mix(c, uGlow, clamp(g, 0.0, 1.0)); }
  c *= 1.0 + (hash(dot(gl_FragCoord.xy, vec2(0.0129, 0.7823)) + 0.13) - 0.5) * 0.045; gl_FragColor = vec4(c, 1.0);
  #include <colorspace_fragment>
}`;
const c3 = (h) => new THREE.Color(h);

export class Stage {
  constructor(canvas) {
    this.canvas = canvas; this.r = makeRenderer(canvas, { alpha: false, max: 1.5 }); this.scene = new THREE.Scene(); this.scene.environment = studioEnv(this.r); this.cam = new THREE.PerspectiveCamera(FOV, 1, 0.1, 60); this.cam.position.z = DIST;
    const key = new THREE.DirectionalLight(0xffffff, 1.7); key.position.set(3, 6, 5); this.scene.add(key);
    this.blank = new THREE.DataTexture(new Uint8Array([0, 0, 0, 255]), 1, 1); this.blank.needsUpdate = true;
    const u = this.u = { uRes: { value: new THREE.Vector2(1, 1) }, uDpr: { value: 1 }, uA: { value: c3(FOAM.yellow.bg) }, uB: { value: c3(FOAM.yellow.bg) }, uDA: { value: c3(FOAM.yellow.deep) }, uDB: { value: c3(FOAM.yellow.deep) }, tA: { value: this.blank }, tB: { value: this.blank }, uSA: { value: new THREE.Vector4(0, 0, 1, 1) }, uSB: { value: new THREE.Vector4(0, 0, 1, 1) }, uOA: { value: 0 }, uOB: { value: 0 }, uLP: { value: new THREE.Vector2() }, uLN: { value: new THREE.Vector2(1, 0) }, uLineOn: { value: 0 }, uVel: { value: 0 }, uTime: { value: 0 }, uBand: { value: 0 }, uS: { value: ['black', 'oat', 'stone', 'yellow', 'lilac'].map((k) => c3(FOAM[k].hex)) }, uGlow: { value: c3('#ffffff') }, uPar: { value: new THREE.Vector2() } };
    const q = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ uniforms: u, depthTest: false, depthWrite: false, toneMapped: false, vertexShader: 'void main(){ gl_Position = vec4(position.xy, 0.0, 1.0); }', fragmentShader: BG_FRAG })); q.frustumCulled = false; q.renderOrder = -10; this.scene.add(q);
    this.group = new THREE.Group(); this.scene.add(this.group); this.slot = { A: this.makeSlot(), B: this.makeSlot() }; this.slices = new Map(); this.words = new Map(); this.sweep = 0; this.spin = 0; this.punch = 0; this.fade = 1; this.time = 0; this.cur = { A: null, B: null };
    this.pose = { x: 0, y: 0, s: 1, rx: 0.16, ry: -0.6, rz: 0, spread: 0, wave: 0, print: 9, sh: 1 }; this.v = Object.fromEntries(Object.keys(this.pose).map((k) => [k, 0])); this.target = { ...this.pose }; this.stiff = 70; this.damp = 15; this.visible = true; this.resize();
  }
  makeSlot() {
    const m = new THREE.Mesh(new THREE.BufferGeometry(), foamMaterial('ja1pur', 'yellow')); m.visible = false; m.material.userData.u.uRange.value.set(0, 1); m.material.userData.u.uLineW.value = 0.05;
    const s = shadowPlane(this.blank, { opacity: 0 }); s.visible = false; this.group.add(m, s); return { mesh: m, shadow: s, id: null, color: null, ready: false };
  }
  resize() { const w = innerWidth, h = innerHeight; this.w = w; this.h = h; this.r.setSize(w, h, false); this.cam.aspect = w / h; this.cam.updateProjectionMatrix(); this.unit = h / WORLD_H; this.vw = WORLD_H * w / h; this.vh = WORLD_H; this.u.uRes.value.set(w, h); this.fit = Math.min(this.vw * 0.56, this.vh * 0.98, 5.4) / 3.15; if (w / h < 0.8) this.fit = this.vw * 0.86 / 3.15; ['A', 'B'].forEach((k) => this.sizeWord(k)); }
  async word(name) {
    if (!name) return null; if (this.words.has(name)) return this.words.get(name);
    const job = (async () => { const svg = (await markSvg(name)).replace(/currentColor/g, '#fff'); const vb = svg.match(/viewBox="([^"]+)"/)[1].split(/\s+/).map(Number), W = 2048, H = Math.round(W * vb[3] / vb[2]); const img = new Image(); img.src = 'data:image/svg+xml;utf8,' + encodeURIComponent(svg.replace('<svg ', `<svg width="${W}" height="${H}" `)); await img.decode(); const c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d'); x.fillStyle = '#000'; x.fillRect(0, 0, W, H); x.drawImage(img, 0, 0, W, H); const t = new THREE.CanvasTexture(c); t.generateMipmaps = true; t.minFilter = THREE.LinearMipmapLinearFilter; t.anisotropy = 4; return { t, ar: W / H }; })();
    this.words.set(name, job); job.catch(() => this.words.delete(name)); return job;
  }
  sizeWord(k) { const s = this.slot?.[k]; if (!s?.wd) return; const W = this.w, H = this.h, tall = W / H < 0.8; let w = W * (tall ? 0.94 : s.big ? 0.9 : 0.86), h = w / s.wd.ar; const q = this.squat, mh = H * (tall ? 0.34 : s.up ? 0.58 - 0.06 * q : 0.74); if (h > mh) { h = mh; w = h * s.wd.ar; } this.u['uS' + k].value.set(0, H * (tall ? 0.2 : s.up ? 0.095 + 0.03 * q : 0.055), w, h); }
  // finestre poco larghe: nella scheda scarpa e scritta salgono, cosi' non finiscono sotto i testi
  get squat() { return Math.max(0, Math.min(1, (1.95 - this.w / this.h) / 0.3)); }
  // cambia cosa c'e' nello slot (A = sotto, B = quello che si sta stampando)
  fill(k, g, force) {
    const s = this.slot[k]; if (s.key === g.key && !force) return s.job; s.key = g.key; const f = FOAM[g.bg]; this.u['u' + k].value.set(f.bg); this.u['uD' + k].value.set(f.deep); this.u['uO' + k].value = 0; s.wd = null; s.bg = g.bg; s.up = g.up; s.ghost = g.ghost ?? 1;
    if (g.word) this.word(g.word).then((w) => { if (s.key !== g.key) return; s.wd = w; this.u['t' + k].value = w.t; this.u['uO' + k].value = g.ghost ?? 1; this.sizeWord(k); }).catch(() => {});
    if (!g.id) { s.id = null; s.mesh.visible = s.shadow.visible = false; s.job = Promise.resolve(); return s.job; }
    const had = s.id; s.id = g.id; if (had !== g.id) s.mesh.visible = s.shadow.visible = false; setFoam(s.mesh.material, g.color); s.color = g.color;
    s.job = loadGeometry(g.id, 'lo').then((geo) => { if (s.key !== g.key) return; if (!(s.mesh.geometry.userData?.id === g.id && s.mesh.geometry.userData.lod === 'hi')) s.mesh.geometry = geo; const u = s.mesh.material.userData.u, ax = printAxis(g.id); u.uAxis.value.copy(ax); u.uBounce.value.set(f.bg); s.mesh.visible = true; s.shadow.material.uniforms.t.value = contactShadow(this.r, geo); s.shadow.material.uniforms.c.value.set(g.bg === 'black' ? '#000' : f.deep); s.shadow.position.y = geo.boundingBox.min.y; s.shadow.visible = true; s.ready = true; if (!lite) loadGeometry(g.id, 'hi').then((hi) => { if (s.key === g.key) s.mesh.geometry = hi; }); }); return s.job;
  }
  swap() { [this.slot.A, this.slot.B] = [this.slot.B, this.slot.A]; for (const [a, b] of [['uA', 'uB'], ['uDA', 'uDB'], ['uSA', 'uSB']]) { const t = this.u[a].value.clone(); this.u[a].value.copy(this.u[b].value); this.u[b].value.copy(t); } [this.u.tA.value, this.u.tB.value] = [this.u.tB.value, this.u.tA.value]; [this.u.uOA.value, this.u.uOB.value] = [this.u.uOB.value, this.u.uOA.value]; }
  // coppia di poster in scena e punto della ristampa (0 = tutto A, 1 = tutto B)
  pair(a, b, sweep) {
    if (this.slot.A.key !== a.key) { if (this.slot.B.key === a.key) this.swap(); else this.fill('A', a); }
    if (b && this.slot.B.key !== b.key) this.fill('B', b); this.sweep = b ? sweep : 0;
  }
  // colore del fondo in un punto dello schermo: il menu cambia tinta al passaggio del laser
  bgAt(x, y) {
    const u = this.u, px = x - this.w / 2, py = this.h / 2 - y, A = this.slot.A.bg, B = this.slot.B.bg;
    if (u.uBand.value > 0) { const q = (px + py * 0.24) / (this.w + this.h * 0.24) + 0.5, z = Math.max(0, Math.min(1, u.uBand.value * 1.4 - 0.4)), e = z < 0.5 ? 8 * z ** 4 : 1 - (-2 * z + 2) ** 4 / 2; return q < e * 1.02 ? B : A; }
    if (u.uLineOn.value > 1.5) return (px - u.uLP.value.x) * u.uLN.value.x + (py - u.uLP.value.y) * u.uLN.value.y < 0 ? B : A;
    return this.sweep >= 0.9995 ? B : A;
  }
  async slab(id, color) { const k = id; if (!this.slices.has(k)) this.slices.set(k, makeSlices(id, color, 24, 'lo').then((m) => { m.visible = false; this.group.add(m); return m; })); const m = await this.slices.get(k); this.slice = m; return m; }
  color(c, gsap) { const s = this.slot.A; s.color = c; if (gsap) setFoam(s.mesh.material, c, gsap); }
  frame(dt, vel) {
    this.time += dt; const P = this.pose, T = this.target, V = this.v; const h = Math.min(dt, 0.033);
    for (const k in P) { if (k === 'print' || k === 'spread') { P[k] += (T[k] - P[k]) * (1 - Math.exp(-h * 9)); continue; } const a = (T[k] - P[k]) * this.stiff - V[k] * this.damp; V[k] += a * h; P[k] += V[k] * h; }
    const g = this.group; g.position.set(P.x * this.vw / 2, P.y * this.vh / 2, 0); g.scale.setScalar(P.s * this.fit * (1 + this.punch)); g.rotation.set(P.rx, P.ry + this.spin, P.rz, 'XYZ'); g.updateMatrixWorld(true);
    const u = this.u; u.uTime.value = this.time; u.uDpr.value = this.r.getPixelRatio(); u.uVel.value += (Math.max(-0.14, Math.min(0.14, vel * 0.00006)) - u.uVel.value) * 0.18; if (Math.abs(u.uVel.value) < 0.0004) u.uVel.value = 0;
    const f0 = this.slot.A.wd ? this.fade * (this.slot.A.ghost ?? 1) : 0; if (this.slot.A.wd) u.uOA.value += (f0 - u.uOA.value) * 0.2; const A = this.slot.A, B = this.slot.B, ma = A.mesh.material.userData.u, mb = B.mesh.material.userData.u; let line = -9; const on = this.sweep > 0.0005 && this.sweep < 0.9995;
    const ax = this.axis = printAxis(A.id || B.id || 'ja1pur'); ma.uCutAxis.value.copy(ax); mb.uCutAxis.value.copy(ax);
    const printing = !on && P.print < 2.2 && P.print > -2.1 && Math.abs(T.print - P.print) > 0.0005; if (this.sweep > 0.0005 || printing) {
      const o = new THREE.Vector3(0, 0, 0).applyMatrix4(g.matrixWorld).project(this.cam), e = ax.clone().multiplyScalar(0.5).applyMatrix4(g.matrixWorld).project(this.cam), c = new THREE.Vector2(o.x * this.w / 2, o.y * this.h / 2), n = new THREE.Vector2(e.x * this.w / 2, e.y * this.h / 2).sub(c); let k = n.length() / 0.5; n.normalize(); if (k < 40) { n.set(0.97, -0.24); k = this.unit * g.scale.x; }
      let lo = 1e9, hi = -1e9; for (const x of [-1, 1]) for (const y of [-1, 1]) { const d = (x * this.w / 2 - c.x) * n.x + (y * this.h / 2 - c.y) * n.y; lo = Math.min(lo, d); hi = Math.max(hi, d); }
      const d = printing ? P.print * k : lo - 70 + (hi - lo + 140) * this.sweep; if (!printing) line = d / k; u.uLP.value.set(c.x + n.x * d, c.y + n.y * d); u.uLN.value.copy(n);
    }
    u.uLineOn.value = on ? 2 : printing ? 1 : 0; u.uGlow.value.set((on ? (this.sweep > 0.5 ? B : A) : A).bg === 'black' ? '#ffdf6b' : '#ffffff'); ma.uLineColor.value.copy(u.uGlow.value); mb.uLineColor.value.copy(u.uGlow.value); const open = P.spread > 0.004 && this.slice && this.slice.name === (this.sweep > 0.5 ? B.id : A.id);
    const only = this.sweep >= 0.9995; ma.uSlab.value.set(this.sweep > 0.0005 ? line : -9, P.print); mb.uSlab.value.set(-9, on ? Math.min(line, P.print) : only ? P.print : -9.5); ma.uLine.value = on ? line : P.print < 2.4 ? P.print : -9; mb.uLine.value = on ? line : only && P.print < 2.4 ? P.print : -9;
    A.mesh.visible = !!A.id && A.ready && !only && !open; B.mesh.visible = !!B.id && B.ready && this.sweep > 0.0005 && !open; const fa = 1 - THREE.MathUtils.smoothstep(this.sweep, 0.35, 0.65), sh = P.sh * 0.62 * Math.max(0, 1 - P.spread * 1.2); A.shadow.visible = !!A.id && A.ready; B.shadow.visible = !!B.id && B.ready; A.shadow.material.uniforms.o.value = sh * fa; B.shadow.material.uniforms.o.value = sh * (1 - fa);
    for (const m of [this.slice]) if (m) { m.visible = !!open; const su = m.material.userData.u; su.uSpread.value.set(P.spread * 3.4, P.wave * 0.05, P.spread * 0.1, 0); su.uTime.value = this.time; const act = this.sweep > 0.5 ? B : A; if (act.color && m.material.userData.color !== act.color) setFoam(m.material, act.color); }
    if (this.visible) this.r.render(this.scene, this.cam);
  }
}
const CORE = import.meta.glob('../assets/marks/{prb,zellerfeld}.svg', { query: '?raw', import: 'default', eager: true }), MARKS = import.meta.glob(['../assets/marks/*.svg', '!**/prb.svg', '!**/zellerfeld.svg'], { query: '?raw', import: 'default' });
export const markSvg = async (n) => { const k = `../assets/marks/${n}.svg`; return CORE[k] ?? again(MARKS[k]); };
const lite = matchMedia('(max-width: 700px)').matches || (navigator.deviceMemory && navigator.deviceMemory <= 3);
