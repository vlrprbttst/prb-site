// Il passo "Design": una finta sessione di modellazione, comandata dallo scroll.
// Cubo, blocco, tagli a griglia, il blocco tirato fino alla forma, maglia rifatta, due suddivisioni, superficie liscia, materiale vero.
// La maglia sta nel palco 3D (Cad), i menu e il cursore sono HTML (cadHtml, CadUi). Per chi usa uno screen reader c'e' solo il testo del passo.
import * as THREE from 'three';
import { again, asset, printAxis } from './shoe.js';
import TECH from './tech.json';
import { block, subdivide, spread, quadNormals, GRID } from './quads.js';
import { $, $$, html } from './app.js';
import { RTL } from './root.js';
import { RUN } from './stage.js';

export const CAGED = Object.keys(TECH).filter((id) => TECH[id].cage); // chi ha la sua gabbia (tools/build-design.mjs). Le due TOKYO2 ne hanno due in una: suola e fascetta, che e' troppo sottile per stare nella stessa
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), ss = (x) => { x = clamp(x); return x * x * (3 - 2 * x); }, mix = (a, b, k) => a + (b - a) * k, seg = (t, a, b) => clamp((t - a) / (b - a)), full = (q) => (q >= 1.045 ? 2 : q);
// quando succede cosa (0 = inizio del passo, 1 = fine)
export const BEAT = { stretch: [0.045, 0.125], edit: 0.14, cut: [0.165, 0.275], pull: [0.29, 0.455], remesh: [0.465, 0.555], sub1: [0.57, 0.635], sub2: [0.67, 0.735], smooth: [0.765, 0.81], paint: [0.835, 0.945], close: 0.955 };

const VERT = `attribute vec3 aFrom, aNor; attribute vec2 aUv; attribute vec4 aEdge; uniform float uT, uWave; uniform vec3 uBox, uOff; uniform vec2 uX; varying vec3 vP, vV, vN; varying vec2 vUv; varying vec4 vE; varying float vW;
void main(){ vW = clamp((position.x - uX.x) / (uX.y - uX.x), 0.0, 1.0); float k = clamp((uT - vW * uWave) / (1.0 - uWave), 0.0, 1.0); k = k * k * (3.0 - 2.0 * k); vec3 p = mix(aFrom * uBox + uOff, position, k); vP = p; vUv = aUv; vE = aEdge; vN = normalMatrix * aNor; vec4 v = modelViewMatrix * vec4(p, 1.0); vV = v.xyz; gl_Position = projectionMatrix * v; }`;
const FRAG = `precision highp float; varying vec3 vP, vV, vN; varying vec2 vUv; varying vec4 vE; varying float vW; uniform vec3 uAxis; uniform vec2 uRange, uGrain; uniform float uPrint, uCut, uReveal, uLine, uDots, uSmooth, uPx; uniform sampler2D tGrain;
void main(){
  float q = (dot(vP, uAxis) - uRange.x) / (uRange.y - uRange.x); if (q > uPrint || q < uCut) discard;
  vec3 n = normalize(cross(dFdx(vV), dFdy(vV))), s = normalize(vN); if (!gl_FrontFacing) s = -s; n = normalize(mix(n, s, uSmooth)); float l = 0.5 + 0.5 * dot(n, normalize(vec3(-0.4, 0.8, 0.45)));
  float solid = 0.1 + 0.235 * l * l, clay = 0.13 + 0.55 * pow(l, 1.7) + 0.16 * pow(max(dot(n, normalize(vec3(-0.25, 0.55, 0.8))), 0.0), 26.0); vec3 c = vec3(mix(solid, clay, uSmooth)); c *= mix(1.0, 2.0 * texture2D(tGrain, vec2(gl_FragCoord.x, gl_FragCoord.y - uGrain.y) * uGrain.x).r, mix(0.6, 0.24, uSmooth)); if (!gl_FrontFacing) c *= 0.62;
  vec2 f = fwidth(vUv) * uPx; vec4 d = vec4(vUv.y / f.y, (1.0 - vUv.x) / f.x, (1.0 - vUv.y) / f.y, vUv.x / f.x), e = vE + step(0.0, vE) * vW * 0.12, on = smoothstep(e, e + 0.05, vec4(uReveal)), hot = on * step(0.0, vE) * (1.0 - smoothstep(0.04, 0.2, vec4(uReveal) - e)), a = (1.0 - smoothstep(vec4(0.45) + hot, vec4(1.1) + hot, d)) * on;
  float line = max(max(a.x, a.y), max(a.z, a.w)), h = max(max(a.x * hot.x, a.y * hot.y), max(a.z * hot.z, a.w * hot.w)); c = mix(c, vec3(mix(0.8, 1.0, h)), line * uLine * mix(0.82, 1.0, h));
  if (uDots > 0.0) { vec2 m = min(vUv, 1.0 - vUv) / f; float z = 1.0 / max(f.x, f.y), r = min(2.1, z * 0.13); c = mix(c, vec3(0.96), (1.0 - smoothstep(r - 0.5, r + 0.3, length(m))) * uDots * smoothstep(9.0, 17.0, z)); }
  float g = 1.0 - smoothstep(0.0, 0.014, min(abs(q - uPrint), abs(q - uCut))); gl_FragColor = vec4(mix(c, vec3(1.2), g * g), 1.0);
}`;
const FLOOR = `precision highp float; varying vec2 v; uniform float uA, uPx; uniform vec4 uRect;
float ln(float x, float s){ float w = fwidth(x) * uPx; return 1.0 - smoothstep(0.35, 1.1, abs(fract(x / s - 0.5) - 0.5) * s / w); } float ax(float x){ return 1.0 - smoothstep(0.5, 1.4, abs(x) / (fwidth(x) * uPx)); }
void main(){ vec2 p = gl_FragCoord.xy; if (p.x < uRect.x || p.x > uRect.z || p.y < uRect.y || p.y > uRect.w) discard; float r = 1.0 - smoothstep(0.8, 5.6, length(v)), a = max(ln(v.x, 0.5), ln(v.y, 0.5)) * 0.13; a = max(a, max(ln(v.x, 2.5), ln(v.y, 2.5)) * 0.2); a = max(a, max(ax(v.x), ax(v.y)) * 0.5); gl_FragColor = vec4(vec3(0.95), a * r * uA); }`;

const cages = new Map(), G = block();
export function loadCage(id) {
  if (!cages.has(id)) cages.set(id, again(() => fetch(asset(`models/${id}.cage.bin`)).then((r) => (r.ok ? r.arrayBuffer() : Promise.reject(new Error(r.status))))).then((b) => {
    const [n1, f1] = new Uint16Array(b, 0, 2); let o = 4; const take = (T, n) => { const a = new T(b, o, n); o += n * 2; return a; }, pos = (n) => Float32Array.from(take(Int16Array, n * 3), (x) => x / 16000), q = Uint32Array.from(take(Uint16Array, f1 * 4)), W = pos(G.n), P1 = pos(n1);
    const L1 = { q, k: new Uint8Array(q.length), n: n1 }, L2 = subdivide(L1, 1), P2 = pos(L2.n), L3 = subdivide(L2, 2), P3 = pos(L3.n), old = (k, l) => Float32Array.from(k, (x) => (x === l ? 0.25 : -1)); // le righe nuove di ogni suddivisione compaiono mentre la superficie si assesta
    return { block: mesh(G.q, G.P, W, G.e), one: mesh(L1.q, P1, P1, old(L1.k, 9)), two: mesh(L2.q, spread(P1, L2, L1.n), P2, old(L2.k, 1)), three: mesh(L3.q, spread(P2, L3, L2.n), P3, old(L3.k, 2)), points: P1.filter((_, i) => i % 6 < 3), count: [L1, L2, L3].map((l) => [l.n, l.q.length / 2, l.q.length / 4]) };
  }).catch((e) => { cages.delete(id); throw e; })); return cages.get(id);
}
// ogni quadrato ha i suoi 4 vertici: cosi' ogni bordo sa quanto e' lontano e a che giro e' nato
function mesh(q, from, to, edge) {
  const F = q.length / 4, N = F * 4, g = new THREE.BufferGeometry(), A = new Float32Array(N * 3), B = new Float32Array(N * 3), C = new Float32Array(N * 3), U = new Float32Array(N * 2), E = new Float32Array(N * 4), I = new Uint32Array(F * 6), nor = quadNormals(to, q);
  for (let i = 0; i < N; i++) { const v = q[i] * 3, c = i % 4; for (let t = 0; t < 3; t++) { A[i * 3 + t] = to[v + t]; B[i * 3 + t] = from[v + t]; C[i * 3 + t] = nor[v + t]; } U[i * 2] = c === 1 || c === 2 ? 1 : 0; U[i * 2 + 1] = c > 1 ? 1 : 0; for (let t = 0; t < 4; t++) E[i * 4 + t] = edge[i - c + t]; }
  for (let f = 0; f < F; f++) I.set([0, 1, 2, 0, 2, 3].map((c) => f * 4 + c), f * 6); const at = (n, a, s) => g.setAttribute(n, new THREE.BufferAttribute(a, s)); at('position', A, 3); at('aFrom', B, 3); at('aNor', C, 3); at('aUv', U, 2); at('aEdge', E, 4); g.setIndex(new THREE.BufferAttribute(I, 1)); return g;
}

export class Cad {
  constructor(stage) {
    this.stage = stage; this.g = new THREE.Group(); this.g.visible = false; stage.scene.add(this.g); const one = { uAxis: { value: new THREE.Vector3() }, uRange: { value: new THREE.Vector2(-2, 2) }, uX: { value: new THREE.Vector2(-1.6, 1.6) }, uPx: { value: 1 }, tGrain: stage.grain.t, uGrain: stage.grain.s }; this.u = one;
    const layer = (wave) => { const u = { ...one, ...Object.fromEntries(Object.entries({ uT: 0, uWave: wave, uBox: new THREE.Vector3(1, 1, 1), uOff: new THREE.Vector3(), uPrint: 2, uCut: -1, uReveal: 0, uLine: 1, uDots: 0, uSmooth: 0 }).map(([k, v]) => [k, { value: v }])) }, m = new THREE.Mesh(new THREE.BufferGeometry(), new THREE.ShaderMaterial({ uniforms: u, vertexShader: VERT, fragmentShader: FRAG, side: THREE.DoubleSide })); m.frustumCulled = false; m.visible = false; m.u = Object.fromEntries(Object.entries(u).map(([k, v]) => [k, v])); this.g.add(m); return m; };
    this.block = layer(0.45); this.one = layer(0); this.two = layer(0.3); this.three = layer(0.3);
    this.floor = new THREE.Mesh(new THREE.PlaneGeometry(14, 14), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, uniforms: { uA: { value: 0 }, uPx: one.uPx, uRect: { value: new THREE.Vector4(0, 0, 1e5, 1e5) } }, vertexShader: 'varying vec2 v; void main(){ v = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }', fragmentShader: FLOOR })); this.floor.rotation.x = -Math.PI / 2; this.floor.renderOrder = -2; this.g.add(this.floor);
    this.a = null; this.data = null; this.t = 0; this.pop = 0; this.open = false; this.line = null; this.half = new THREE.Vector3(0.5, 0.5, 0.5);
  }
  use(a) { this.a = a; this.id = a.id; const ax = printAxis(a.id); this.u.uAxis.value.copy(ax); this.ready = Promise.all([loadCage(a.id), a.job ?? this.stage.load(a)]).then(([d]) => { this.data = d; for (const k of ['block', 'one', 'two', 'three']) this[k].geometry = d[k]; this.u.uRange.value.copy(a.u.uRange.value); const b = a.mesh.geometry.boundingBox; this.box = b; this.corners = Float32Array.from([b.min.x, b.max.x].flatMap((x) => [b.min.y, b.max.y].flatMap((y) => [b.min.z, b.max.z].flatMap((z) => [x, y, z])))); this.points = d.points; this.key = null; this.u.uX.value.set(b.min.x, b.max.x); this.floor.position.y = b.min.y; this.stage.dirty = true; }); return this.ready; }
  // t = punto del passo, open = la finestra e' aperta. Restituisce quanto e' stampata la scarpa vera
  set(t, open) {
    const B = BEAT, o = this.open; this.t = t; this.open = open; if (!this.data) return -0.05; const r = -0.05 + ss(seg(t, ...B.remesh)) * 1.1, p = -0.05 + ss(seg(t, ...B.paint)) * 1.1, moving = Math.abs((this.was ?? t) - t) > 1e-5; this.was = t; this.line = open && moving && r > -0.02 && r < 1.02 ? r : null;
    const b = this.box, dims = [(b.max.x - b.min.x) / 2, (b.max.y - b.min.y) / 2, (b.max.z - b.min.z) / 2], [s0, s1] = B.stretch, w = s1 - s0; this.half.set(mix(0.5, dims[0], ss(seg(t, s0, s0 + w * 0.55))), mix(0.5, dims[1], ss(seg(t, s0 + w * 0.6, s1))), mix(0.5, dims[2], ss(seg(t, s0 + w * 0.4, s0 + w * 0.85))));
    const K = this.block, one = this.one, two = this.two, three = this.three, edit = t >= B.edit && t < B.smooth[0] ? 1 : 0; K.visible = r < 1.04; K.u.uBox.value.copy(this.half); K.u.uOff.value.set((b.max.x + b.min.x) / 2, b.min.y + this.half.y, 0); K.u.uReveal.value = seg(t, ...B.cut) * 1.22; K.u.uT.value = seg(t, ...B.pull); K.u.uCut.value = r > -0.03 ? r : -1; K.u.uDots.value = edit;
    one.visible = r > -0.03 && t < B.sub1[0]; one.u.uPrint.value = full(r); one.u.uDots.value = edit; two.visible = t >= B.sub1[0] && t < B.sub2[0]; two.u.uT.value = two.u.uReveal.value = seg(t, ...B.sub1); two.u.uDots.value = edit * 0.7;
    const sm = ss(seg(t, ...B.smooth)); three.visible = t >= B.sub2[0] && p < 1.04; three.u.uT.value = three.u.uReveal.value = seg(t, ...B.sub2); three.u.uLine.value = 0.72 * (1 - sm); three.u.uSmooth.value = sm; three.u.uCut.value = p > -0.03 ? p : -1; return full(p);
  }
  // il modello sta sempre tutto dentro l'area libera. La misura si calcola una volta sola (sul giro piu' ingombrante), cosi' girando non cresce e non cala; il centro invece si segue
  spot(t, rx, ry, area, turns) {
    const key = [this.id, this.stage.w, this.stage.h, ...area].join(); if (this.key !== key) { this.key = key; this.big = [this.corners, this.points].map((p, i) => Math.min(1.24, ...turns.filter(([q]) => (i ? q >= 0.45 : q <= 0.46)).map(([, a, b]) => this.stage.see(p, [a, b, 0], area).s))); }
    const k = ss(seg(t, 0.36, 0.5)), s = mix(this.big[0], this.big[1], k), A = this.stage.see(this.corners, [rx, ry, 0], area, s), B = this.stage.see(this.points, [rx, ry, 0], area, s); return { s, x: mix(A.x, B.x, k), y: mix(A.y, B.y, k) };
  }
  // rect = area di lavoro della finestra sullo schermo, in px dall'alto a sinistra
  frame(dt, still) {
    const st = this.stage, go = this.open ? 1 : 0; this.pop = still ? go : this.pop + (go - this.pop) * (1 - Math.exp(-dt * (go ? 5 : 11))); if (Math.abs(go - this.pop) < 0.002) this.pop = go; this.g.visible = !!this.data && this.pop > 0.01; if (!this.g.visible) return; const s = this.a.slide, dx = s * RUN * st.w; st.place(this.g, this.a.pose, null, s); const dpr = st.r.getPixelRatio(); this.u.uPx.value = dpr;
    const k = this.t < BEAT.edit ? ss(this.pop) : 1; for (const m of [this.block]) { m.scale.setScalar(Math.max(0.001, k)); m.position.y = (1 - k) * this.box.min.y; } for (const m of [this.block, this.one, this.two, this.three]) if (!this.open) m.visible = false; // chiusa la finestra resta solo la scarpa vera
    const f = this.floor.material.uniforms, R = this.rect; f.uA.value = this.pop; if (R) f.uRect.value.set((R[0] + dx) * dpr, (st.h - R[3]) * dpr, (R[2] + dx) * dpr, (st.h - R[1]) * dpr); this.g.updateMatrixWorld(true);
  }
  // numeri veri di quello che si vede
  stats() { const t = this.t, B = BEAT, c = this.data?.count; if (!c) return [8, 12, 6]; if (t < B.remesh[0] + 0.045) { const q = seg(t, ...B.cut) * 1.22, n = [[0, 0.5], [0.5, 0.2], [0.7, 0.3]].map(([a, w], i) => 1 + clamp(Math.floor((q - a) / w * (GRID[i] - 1) + 1e-6) + (q > a ? 1 : 0), 0, GRID[i] - 1)), f = 2 * (n[0] * n[1] + n[1] * n[2] + n[0] * n[2]); return [f + 2, 2 * f, f]; } return t < B.sub1[0] ? c[0] : t < B.sub2[0] ? c[1] : c[2]; }
}

// ---------- la finestra: menu, barra strumenti, pannelli, cursore. Disegno nostro, senza marchi di nessuno
const ic = (d) => `<svg viewBox="0 0 24 24"><path d="${d}"/></svg>`, ball = (d, k) => `<svg viewBox="0 0 24 24" data-ball="${k}"><circle cx="12" cy="12" r="8.5"/><path d="${d}"/></svg>`;
export const cadHtml = (name) => `<div class="cad" aria-hidden="true"><div class="cad-w">
  <div class="cad-t"><i class="cad-o"></i><span>File</span><span>Edit</span><span>Render</span><span>Window</span><span>Help</span><b data-tab="0">Layout</b><b data-tab="1">Modeling</b><b data-tab="2">Sculpting</b><b data-tab="3">UV Editing</b><b data-tab="4">Shading</b></div>
  <div class="cad-h"><b data-mode>Object Mode</b><span>View</span><span>Select</span><span>Add</span><span data-ob>Object</span><em>${ball('M12 3.5v17M3.5 12h17M12 3.5c-6 5-6 12 0 17M12 3.5c6 5 6 12 0 17', 0)}${ball('', 1)}${ball('M12 3.5a8.5 8.5 0 0 1 0 17z', 2)}${ball('M6 14a6.5 6.5 0 0 0 12 0', 3)}</em></div>
  <div class="cad-l">${[ic('M4 4l6 15 2.5-6.500L19 10z'), ic('M12 3v18M3 12h18M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10'), ic('M12 3v18M3 12h18M9 6l3-3 3 3M9 18l3 3 3-3M6 9l-3 3 3 3M18 9l3 3-3 3'), ic('M19 12a7 7 0 1 1-3-5.700M16 2v5h-5'), ic('M4 20V9h11v11zM11 13l9-9M14 4h6v6'), ic('M4 8l8-4 8 4v8l-8 4-8-4zM4 8l8 4 8-4M12 12v8'), ic('M5 5h14v14H5zM12 5v14'), ic('M4 20L15 9M13 5l6 6-3 3-6-6z')].map((s, i) => `<i data-tool="${i}">${s}</i>`).join('')}</div>
  <div class="cad-s"><p>User Perspective</p><p>(1) Collection | <span data-name>Cube</span></p><dl><dt>Vertices</dt><dd data-q="0">8</dd><dt>Edges</dt><dd data-q="1">12</dd><dt>Faces</dt><dd data-q="2">6</dd></dl></div>
  <svg class="cad-g" viewBox="-50 -50 100 100"></svg>
  <div class="cad-r"><p class="cad-p">Scene Collection</p><ul><li>Collection</li><li>Camera</li><li>Light</li><li class="on" data-name>Cube</li></ul>
    <p class="cad-p">Dimensions</p><dl><dt>X</dt><dd data-d="0">100 mm</dd><dt>Y</dt><dd data-d="2">100 mm</dd><dt>Z</dt><dd data-d="1">100 mm</dd></dl>
    <div class="cad-m" data-card="remesh"><p class="cad-p">Remesh</p><p class="cad-f" data-go="remesh"><span>Quads</span><b data-quads>400</b></p></div>
    <div class="cad-m" data-card="sub"><p class="cad-p">Subdivision</p><p class="cad-f" data-go="sub"><span>Levels</span><b data-lev>1</b></p></div></div>
  <div class="cad-k"></div><p class="cad-x">Shade Smooth</p><svg class="cad-c" viewBox="0 0 24 24"><path d="M5 2l14 11-6.500 1L9 20z"/></svg></div></div>`.replace('<b data-quads>400', `<b data-quads>${name}`);

const KEYS = [[0, ['Shift', 'A'], 'Add a cube'], [0.045, ['S'], 'Stretch it'], [0.135, ['Tab'], 'Edit mode'], [0.165, ['Ctrl', 'R'], 'Loop cuts'], [0.288, ['G'], 'Pull it into shape'], [0.462, [], 'Quad remesh'], [0.568, ['Ctrl', '1'], 'Subdivide'], [0.668, ['Ctrl', '2'], 'Subdivide again'], [0.762, [], 'Shade smooth'], [0.832, ['Z'], 'Material preview']];
// dove va il cursore: m = punto della scarpa, e = pezzo della finestra, v = punto dell'area di lavoro
const PATH = [[0, { v: [0.62, 0.3] }], [0.04, { m: [0.5, 0, 0.5] }], [0.105, { m: [1.6, 0, 0.6] }], [0.138, { e: '[data-mode]' }], [0.165, { m: [-1.3, 0.2, 0.7] }], [0.275, { m: [1.3, 0, 0.7] }], [0.295, { m: [-1.1, 0.6, 0.4] }], [0.37, { m: [0.2, 0.75, 0.2] }], [0.45, { m: [1.4, -0.1, 0.4] }], [0.466, { e: '[data-go=remesh]' }], [0.55, { e: '[data-go=remesh]' }], [0.571, { e: '[data-go=sub]' }], [0.735, { e: '[data-go=sub]' }], [0.766, { m: [0.25, 0.35, 0.6] }], [0.81, { m: [0.25, 0.35, 0.6] }], [0.836, { e: '[data-ball="2"]' }], [0.955, { e: '[data-ball="2"]' }]];
const CLICKS = [0.014, 0.138, 0.466, 0.571, 0.671, 0.785, 0.836];

export class CadUi {
  constructor(root, cad, name) { this.root = root; this.cad = cad; this.name = name; this.box = $('.cad-w', root); this.cur = $('.cad-c', root); this.text = new Map(); this.key = -1; this.pts = new Map(); this.giz = $('.cad-g', root); this.gz = [['X', 1, 0, 0], ['Z', 0, 1, 0], ['Y', 0, 0, 1]].map(([n, ...v]) => { const g = html(`<svg xmlns="http://www.w3.org/2000/svg"><g><line/><circle r="11"/><text>${n}</text></g></svg>`).firstElementChild; this.giz.append(g); return { g, v: new THREE.Vector3(...v), l: g.children[0], c: g.children[1], t: g.children[2] }; }); }
  put(sel, v) { if (this.text.get(sel) === v) return; this.text.set(sel, v); $$(sel, this.root).forEach((e) => (e.textContent = v)); }
  flag(sel, i) { const k = '#' + sel; if (this.text.get(k) === i) return; this.text.set(k, i); $$(`[data-${sel}]`, this.root).forEach((e) => e.classList.toggle('on', +e.dataset[sel] === i)); }
  measure() { // l'area di lavoro in px dello schermo quando la sezione e' ferma
    const st = this.root.parentElement.querySelector('#steps'); if (st) this.root.style.setProperty('--ct', `${st.offsetTop + st.firstElementChild.offsetTop}px`); /* dove comincia il testo: sul telefono la finestra si ferma prima */
    this.root.classList.toggle('sm', (this.small = this.box.offsetHeight < 345)); this.root.classList.add('mis'); const inn = this.root.offsetParent?.getBoundingClientRect(), b = this.box.getBoundingClientRect(); if (!inn || !b.width) { this.root.classList.remove('mis'); return (this.area = null); } const y = -inn.top, side = $('.cad-r', this.root), head = $('.cad-h', this.root), sb = side.offsetWidth ? side.getBoundingClientRect() : null, sl = RTL && sb ? sb.right : b.left, sr = !RTL && sb ? sb.left : b.right; /* il pannello dei numeri sta a destra, in arabo a sinistra */ this.at = [b.left, b.top + y]; this.pts.clear(); for (const e of ['[data-mode]', '[data-go=remesh]', '[data-go=sub]', '[data-ball="2"]']) { const el = $(e, this.root), r = el?.getBoundingClientRect(); if (r?.width) this.pts.set(e, [r.left + r.width * 0.6 - b.left, r.top + r.height * 0.6 - b.top]); } this.root.classList.remove('mis');
    this.area = [sl, head.getBoundingClientRect().bottom + y, sr, b.bottom + y]; this.cad.rect = this.area; return this.area;
  }
  point(p) { const [x0, y0, x1, y1] = this.area; if (p.e && this.pts.has(p.e)) return this.pts.get(p.e); if (p.e) p = { m: [0.7, 0.2, 0.5] }; /* telefono: il pannello non c'e', il cursore resta sulla scarpa */ if (p.m && this.cad.data) { const [x, y] = this.cad.stage.at(this.cad, ...p.m); return [x - this.at[0], y - this.at[1]]; } const v = p.v ?? [0.86, 0.12]; return [x0 + (x1 - x0) * v[0] - this.at[0], y0 + (y1 - y0) * v[1] - this.at[1]]; }
  tick(t) {
    if (!this.area) return; const c = this.cad, B = BEAT, edit = t >= B.edit && t < B.smooth[0], n = c.stats(), h = c.half, b = c.box, big = b && t >= B.stretch[1]; this.put('[data-mode]', edit ? 'Edit Mode' : 'Object Mode'); this.put('[data-ob]', edit ? 'Mesh' : 'Object'); this.put('[data-name]', t < B.pull[1] ? 'Cube' : this.name); this.flag('tab', t < B.edit ? 0 : t < B.paint[0] ? 1 : 4); this.flag('ball', t < B.paint[0] ? 1 : 2); this.flag('tool', t < B.edit ? 4 : t < B.pull[0] ? 6 : t < B.remesh[0] ? 2 : 0);
    n.forEach((v, i) => this.put(`[data-q="${i}"]`, v.toLocaleString('en-US'))); [h.x, h.y, h.z].forEach((v, i) => this.put(`[data-d="${i}"]`, `${Math.round((big ? [b.max.x - b.min.x, b.max.y - b.min.y, b.max.z - b.min.z][i] : v * 2) * 100)} mm`)); this.put('[data-lev]', t < B.sub2[0] ? '1' : '2'); this.put('[data-quads]', `${c.data?.count[0][2] ?? 400}`);
    const cards = (t >= B.pull[1] ? 1 : 0) + (t >= B.remesh[1] ? 2 : 0); if (this.cards !== cards) { this.cards = cards; $('[data-card=remesh]', this.root).classList.toggle('on', !!(cards & 1)); $('[data-card=sub]', this.root).classList.toggle('on', !!(cards & 2)); }
    let k = 0; while (k + 1 < KEYS.length && t >= KEYS[k + 1][0]) k++; if (k !== this.key) { this.key = k; $('.cad-k', this.root).innerHTML = `${KEYS[k][1].map((s) => `<kbd>${s}</kbd>`).join('')}<span>${KEYS[k][2]}</span>`; }
    let i = 0; while (i + 2 < PATH.length && t >= PATH[i + 1][0]) i++; const [t0, p0] = PATH[i], [t1, p1] = PATH[i + 1], e = ss(seg(t, t0, t1)), [ax, ay] = this.point(p0), [bx, by] = this.point(p1), x = mix(ax, bx, e), y = mix(ay, by, e) - Math.sin(e * Math.PI) * 10; this.cur.style.translate = `${(x - 5).toFixed(1)}px ${(y - 2).toFixed(1)}px`; const cl = CLICKS.some((q) => t >= q && t < q + 0.012); if (cl !== this.cl) { this.cl = cl; this.cur.classList.toggle('dn', cl); }
    const m = t >= 0.768 && t < 0.812; if (m !== this.mn) { this.mn = m; $('.cad-x', this.root).classList.toggle('on', m); } if (m) $('.cad-x', this.root).style.transform = `translate3d(${(x + 14).toFixed(1)}px,${(y + 10).toFixed(1)}px,0)`;
    const r = c.g.rotation; for (const z of this.gz) { const v = z.v.clone().applyEuler(r), X = (v.x * 34).toFixed(1), Y = (-v.y * 34).toFixed(1); z.l.setAttribute('x2', X); z.l.setAttribute('y2', Y); z.c.setAttribute('cx', X); z.c.setAttribute('cy', Y); z.t.setAttribute('x', X); z.t.setAttribute('y', (+Y + 4.2).toFixed(1)); z.g.style.opacity = (0.6 + 0.4 * v.z).toFixed(2); }
  }
}
