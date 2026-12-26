// Scarpa PRB in Three.js: caricamento GLB, materiale "stampato" (strati veri lungo l'asse di stampa,
// fessure ZellerMesh, AO cotta), taglio a fette con riempimento, colori zellerFOAM, ombra a terra.
// Unita': 1 = 100 mm. Asse X = lunghezza (punta a +X), Y = alto.
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';

import { asset } from './paths.js';
export { asset };
const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
const cache = new Map();

// Scarpe con la grana (L4NGA, L4NGA SLIDE): la mesh e' liscia, il rilievo vero sta in due texture.
// nor = scarto fra la normale vera e quella liscia (grigio = niente), aux = incavi, zona ZellerMesh, ombre.
const DETAIL = new Set(['l4nga', 'l4nga-slide']), detail = new Map(), dot = (r, g, b) => { const t = new THREE.DataTexture(new Uint8Array([r, g, b, 255]), 1, 1); t.needsUpdate = true; return t; };
const FLAT = dot(128, 128, 128), PLAIN = dot(128, 0, 0), texLoader = new THREE.TextureLoader();
const small = matchMedia('(max-width: 700px)').matches, tex = (id, k) => texLoader.loadAsync(asset(`models/${id}.${k}`)); // telefono: texture a meta'; webp per chi non legge gli avif
const loadDetail = (id) => { if (!detail.has(id)) detail.set(id, Promise.all(['nor', 'aux'].map((k) => tex(id, small ? `${k}-s.avif` : `${k}.avif`).catch(() => again(() => tex(id, `${k}-s.webp`))).then((t) => { t.flipY = false; t.anisotropy = 4; t.colorSpace = THREE.NoColorSpace; return t; }))).then(([nor, aux]) => ({ nor, aux })).catch((e) => { detail.delete(id); throw e; })); return detail.get(id); };

// Angolo di stampa in gradi, dai file di produzione: 120 sneaker, 100 slide e infradito.
export const ANGLE = { 'ja1pur': 120, 'ja1pur-slide': 100, 'marrak3ch': 120, 'l4nga': 120, 'l4nga-slide': 100, 'tokyo2-geta': 100, 'tokyo2-setta': 100 };
export const printAxis = (id) => { const a = THREE.MathUtils.degToRad(ANGLE[id] ?? 120); return new THREE.Vector3(Math.sin(a), Math.cos(a), 0); };

// hex = schiuma, bg = fondo dello stesso tono, deep = parola gigante sul fondo, ink = testo leggibile sul fondo (AA).
export const FOAM = {
  black: { hex: '#343435', bg: '#151517', deep: '#34343a', ink: '#f2f1ee', cap: '#6a6a6e', rough: 0.46, env: 1.9 },
  oat: { hex: '#efdcbe', bg: '#e0c6a1', deep: '#8f6a43', ink: '#1d1208', cap: '#c99a63', rough: 0.6 },
  stone: { hex: '#e2e2de', bg: '#d3d4cf', deep: '#8d8f8a', ink: '#0d0d0f', cap: '#a9aba6', rough: 0.6 },
  yellow: { hex: '#f6cd43', bg: '#f4bd3a', deep: '#a56a00', ink: '#1c1200', cap: '#c98a00', rough: 0.56 },
  lilac: { hex: '#c994ea', bg: '#bf97dd', deep: '#6d3f97', ink: '#160a20', cap: '#8e55bd', rough: 0.56 },
};
export const FOAM_IDS = ['black', 'oat', 'stone', 'yellow', 'lilac'];

export function rangeOf(geo, axis) {
  const p = geo.attributes.position.array; let a = Infinity, b = -Infinity;
  for (let i = 0; i < p.length; i += 3) { const h = p[i] * axis.x + p[i + 1] * axis.y + p[i + 2] * axis.z; if (h < a) a = h; if (h > b) b = h; }
  return new THREE.Vector2(a, b);
}
// un server puo' saltare un colpo (GitHub risponde 503 ogni tanto): riprova due volte prima di arrendersi
export const again = (job, n = 2) => job().catch((e) => (n ? new Promise((r) => setTimeout(r, 700)).then(() => again(job, n - 1)) : Promise.reject(e)));
export function loadGeometry(id, lod = 'lo') {
  const key = `${id}.${lod}`;
  if (!cache.has(key)) cache.set(key, Promise.all([again(() => loader.loadAsync(asset(`models/${key}.glb`))), DETAIL.has(id) && lod !== 'xs' ? loadDetail(id) : null]).catch((e) => { cache.delete(key); throw e; }).then(([g, tex]) => {
    let mesh; g.scene.updateMatrixWorld(true); g.scene.traverse((o) => { if (o.isMesh) mesh = o; });
    const src = mesh.geometry, geo = new THREE.BufferGeometry(), m = mesh.matrixWorld, nm = new THREE.Matrix3().getNormalMatrix(m);
    const p = src.attributes.position, n = src.attributes.normal, N = p.count, P = new Float32Array(N * 3), NN = new Float32Array(N * 3), v = new THREE.Vector3();
    for (let i = 0; i < N; i++) { v.fromBufferAttribute(p, i).applyMatrix4(m).toArray(P, i * 3); v.fromBufferAttribute(n, i).applyMatrix3(nm).normalize().toArray(NN, i * 3); }
    geo.setAttribute('position', new THREE.BufferAttribute(P, 3)); geo.setAttribute('normal', new THREE.BufferAttribute(NN, 3));
    const c = src.attributes.color, uv = src.attributes.uv, D = new Float32Array(N * 4); // AO, zona mesh, coordinate mesh in mm
    for (let i = 0; i < N; i++) { D[i * 4] = c.getX(i); D[i * 4 + 1] = c.getY(i); if (uv) { D[i * 4 + 2] = uv.getX(i); D[i * 4 + 3] = uv.getY(i); } }
    geo.setAttribute('aData', new THREE.BufferAttribute(D, 4)); geo.setIndex(src.index);
    if (tex) { const a = src.attributes.uv1, A = new Float32Array(N * 2); for (let i = 0; i < N; i++) { A[i * 2] = a.getX(i); A[i * 2 + 1] = a.getY(i); } geo.setAttribute('aAtlas', new THREE.BufferAttribute(A, 2)); }
    geo.computeBoundingBox(); geo.computeBoundingSphere();
    const axis = printAxis(id); geo.userData = { id, lod, axis, range: rangeOf(geo, axis), surf: !!uv, tex }; src.dispose(); return geo;
  }));
  return cache.get(key);
}

// Studio: tre softbox su fondo quasi nero, come i render ufficiali.
export function studioEnv(renderer, { fill = 0.24, key = 1 } = {}) {
  const pm = new THREE.PMREMGenerator(renderer), s = new THREE.Scene(); s.background = new THREE.Color().setScalar(fill * 0.35);
  const box = (w, h, x, y, z, i) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color().setScalar(i * key), side: THREE.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); s.add(m); };
  box(10, 7, 1, 8, 2.5, 5.2); box(3.2, 9, -9, 2.2, 3.5, 2.4); box(2.6, 8, 8.5, 2.6, -1.5, 4.4); box(9, 2.4, 0, 2.2, -9, 3.0); box(7, 5, 2, 3, 10, 0.75); box(14, 14, 0, -7, 0, fill * 1.1);
  const rt = pm.fromScene(s, 0.03); pm.dispose(); s.traverse((o) => { o.geometry?.dispose(); o.material?.dispose(); }); return rt.texture;
}

const VERT_HEAD = `#include <common>
attribute vec4 aData; attribute vec2 aAtlas; varying vec2 vAtlas; varying vec3 vNob; varying vec4 vData; varying vec3 vObj; varying vec3 vAxisV; uniform vec3 uAxis;
#ifdef SLICES
attribute float aSlab; varying float vSlabId; varying vec3 vCamO; uniform vec4 uSpread; uniform float uTime; uniform float uCount; uniform vec3 uCutAxis; uniform vec2 uRange;
#endif`;
const VERT_BODY = `#include <begin_vertex>
vData = aData; vAtlas = aAtlas; vNob = normal; vObj = position; vAxisV = normalMatrix * uAxis;
#ifdef SLICES
  vSlabId = aSlab; float mid = (uCount - 1.0) * 0.5; float k = (aSlab - mid) / uCount;
  float wave = sin(uTime * 1.1 + aSlab * 0.55) * uSpread.y;
  vec3 off = uCutAxis * k * uSpread.x + vec3(0.0, wave, 0.0) + vec3(0.0, 0.0, uSpread.z * sin(aSlab * 0.9));
  transformed += off;
  vCamO = (inverse(modelMatrix) * vec4(cameraPosition, 1.0)).xyz - off;
#endif`;
const FRAG_HEAD = `#include <common>
varying vec4 vData; varying vec2 vAtlas; varying vec3 vNob; varying vec3 vObj; varying vec3 vAxisV; uniform sampler2D uNor; uniform sampler2D uAux; uniform float uTex; uniform mat3 normalMatrix; uniform vec3 uAxis; uniform vec3 uCutAxis; uniform vec2 uRange; uniform vec2 uSlab; uniform float uLine; uniform vec3 uLineColor; uniform float uLayers; uniform float uPitch; uniform float uSlit; uniform vec3 uCap; uniform vec3 uRim; uniform float uLineW; uniform vec3 uBounce;
#ifdef SLICES
varying float vSlabId; varying vec3 vCamO; uniform float uCount;
#endif
float prbSlits(vec2 p, out float cover) { // terne di fessure a scacchiera: 1.133 x 7.6 mm, fessura 0.51 x 3.1
  float f = max(fwidth(p.x), fwidth(p.y)); float tri = floor(p.x / 3.4); vec2 q = vec2(fract(p.x / 1.1333) - 0.5, fract(p.y / 7.6 + 0.5 * mod(tri, 2.0)) - 0.5) * vec2(1.1333, 7.6);
  float w = clamp(f, 0.05, 0.6); float a = 1.0 - smoothstep(0.255 - w * 0.5, 0.255 + w * 0.5, abs(q.x)); float b = 1.0 - smoothstep(1.55 - w * 0.5, 1.55 + w * 0.5, abs(q.y));
  cover = smoothstep(0.55, 1.5, f); float block = b * 0.45; return mix(a * b, mix(block, 0.19, smoothstep(2.0, 5.0, f)), cover); }
float prbGyroid(vec3 p) { return dot(sin(p), cos(p.yzx)); }`;

export function foamMaterial(id, color = 'oat', { slices = false, layers = 1, pitch = 0.0085, line = '#ffffff' } = {}) {
  const f = FOAM[color], axis = printAxis(id);
  const m = new THREE.MeshStandardMaterial({ color: f.hex, roughness: f.rough, metalness: 0, side: THREE.DoubleSide, envMapIntensity: f.env ?? 1 });
  const u = m.userData.u = {
    uAxis: { value: axis }, uCutAxis: { value: axis.clone() }, uRange: { value: new THREE.Vector2(-2, 2) }, uSlab: { value: new THREE.Vector2(-9, 9) },
    uLine: { value: -9 }, uLineW: { value: 0.02 }, uLineColor: { value: new THREE.Color(line) }, uLayers: { value: layers }, uPitch: { value: pitch }, uSlit: { value: 1 },
    uCap: { value: new THREE.Color(f.cap) }, uRim: { value: new THREE.Color(f.hex) }, uBounce: { value: new THREE.Color(f.bg) }, uSpread: { value: new THREE.Vector4() }, uTime: { value: 0 }, uCount: { value: 1 },
    uNor: { value: FLAT }, uAux: { value: PLAIN }, uTex: { value: 0 },
  };
  m.onBeforeRender = (r, sc, cam, geo) => { const t = geo.userData.tex; u.uNor.value = t ? t.nor : FLAT; u.uAux.value = t ? t.aux : PLAIN; u.uTex.value = t ? 1 : 0; };
  if (slices) m.defines = { ...m.defines, SLICES: '' };
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, u);
    s.vertexShader = s.vertexShader.replace('#include <common>', VERT_HEAD).replace('#include <begin_vertex>', VERT_BODY);
    s.fragmentShader = s.fragmentShader.replace('#include <common>', FRAG_HEAD)
      .replace('#include <clipping_planes_fragment>', `
        float prbQ = (dot(vObj, uCutAxis) - uRange.x) / (uRange.y - uRange.x);
        if (prbQ < uSlab.x || prbQ > uSlab.y) discard;
        #ifdef SLICES
        float s0 = vSlabId / uCount, s1 = (vSlabId + 1.0) / uCount; if (prbQ < s0 || prbQ > s1) discard;
        #endif`)
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
        vec3 aux = vec3(0.502, vData.y, 1.0);
        if (uTex > 0.0) { // normale liscia + scarto, nello spazio della scarpa: vale a ogni misura. Dove le mipmap fondono i puntini la normale si accorcia: li' diventa solo piu' opaca, senza scintille
          vec2 at = vAtlas / 0.9985; float on = step(vAtlas.x, 0.9995); aux = mix(vec3(0.502, vData.y, vData.x), texture2D(uAux, at).rgb, on); vec3 no = normalize(vNob) + on * (texture2D(uNor, at).rgb * 255.0 - 128.0) / 127.0; float nl = clamp(length(no), 0.05, 1.0);
          normal = normalize(normalMatrix * no) * (gl_FrontFacing ? 1.0 : -1.0); roughnessFactor = sqrt(roughnessFactor * roughnessFactor + 0.55 * (1.0 - nl)); }
        float zm = uTex > 0.0 ? aux.g : vData.y;
        float hh = dot(vObj, uAxis) / uPitch, fwh = fwidth(hh), fade = (1.0 - smoothstep(0.24, 0.7, fwh)) * uLayers;
        vec3 ax = normalize(vAxisV), tg = ax - normal * dot(ax, normal); float tl = length(tg), ph = hh * 6.2831853;
        normal = normalize(normal - tg * cos(ph) * 0.42 * fade * (1.0 - 0.5 * zm));
        float cov = 0.0, slit = zm > 0.02 ? prbSlits(vData.zw, cov) * smoothstep(0.4, 0.7, zm) * uSlit : 0.0;
        if (uTex > 0.0) { vec2 du = dFdx(vData.zw), dv = dFdy(vData.zw); vec3 pu = dFdx(vObj) * 100.0, pv = dFdy(vObj) * 100.0; float real = length(cross(pu, pv)); slit *= smoothstep(0.3, 0.55, abs(du.x * dv.y - du.y * dv.x) / max(real, 1e-6)); } // dove il disegno si stira troppo (tallone) la fessura sparisce`)
      .replace('#include <opaque_fragment>', `
        float ao = clamp(uTex > 0.0 ? aux.b : vData.x, 0.0, 1.0); vec3 al = diffuseColor.rgb;
        vec3 aoc = max(vec3(ao), ((ao * (2.0404 * al - 0.3324) + (-4.7951 * al + 0.6417)) * ao + (2.7552 * al + 0.6903)) * ao);
        outgoingLight *= aoc * mix(1.0, ao, 0.3); outgoingLight *= clamp(1.0 + (aux.r - 0.502) * 1.5, 0.35, 1.25); // incavi piu' scuri, cime piu' chiare
        float up = inverseTransformDirection(normal, viewMatrix).y; outgoingLight += al * uBounce * (0.5 - 0.5 * up) * (0.5 - 0.5 * up) * 0.42 * ao; // rimbalzo del fondo
        float lum = dot(outgoingLight, vec3(0.299, 0.587, 0.114)); outgoingLight *= mix(pow(al / max(max(al.r, al.g), max(al.b, 0.001)), vec3(0.45)), vec3(1.0), smoothstep(0.05, 0.7, lum)); // ombre calde, solo tinta
        float fres = pow(1.0 - abs(dot(normalize(vViewPosition), normal)), 3.0); outgoingLight += (uRim * 0.10 + 0.012) * fres * ao;
        outgoingLight *= 1.0 - 0.13 * fade * (0.5 + 0.5 * sin(ph)); outgoingLight *= 1.0 - 0.8 * slit;
        if (!gl_FrontFacing) {
          vec3 cap = uCap;
          #ifdef SLICES
            vec3 dir = normalize(vObj - vCamO); float dn = dot(dir, uCutAxis); float target = dn > 0.0 ? s0 : s1; float hp = mix(uRange.x, uRange.y, target);
            vec3 hit = vCamO + dir * ((hp - dot(vCamO, uCutAxis)) / dn); float g = prbGyroid(hit * 46.0); float aw = clamp(fwidth(g), 0.02, 0.9);
            float ink = 1.0 - smoothstep(0.34 - aw, 0.34 + aw, abs(g)); cap = mix(uCap * 0.5, uCap * 1.15, ink);
          #endif
          outgoingLight = cap;
        }
        float glow = 1.0 - smoothstep(0.0, uLineW, abs(prbQ - uLine)); outgoingLight = mix(outgoingLight, uLineColor * 1.35, glow * glow);
        #include <opaque_fragment>`);
  };
  m.customProgramCacheKey = () => (slices ? 'prb-foam-s' : 'prb-foam');
  m.userData.id = id; m.userData.color = color; return m;
}
export function setFoam(mat, color, gsap, dur = 0.8) {
  const f = FOAM[color], u = mat.userData.u; mat.userData.color = color;
  const set = [[mat.color, f.hex], [u.uRim.value, f.hex], [u.uCap.value, f.cap], [u.uBounce.value, f.bg]];
  if (!gsap || !dur) { set.forEach(([c, h]) => c.set(h)); mat.roughness = f.rough; mat.envMapIntensity = f.env ?? 1; return; }
  const o = { duration: dur, ease: 'power2.inOut', overwrite: 'auto' }, t = new THREE.Color();
  set.forEach(([c, h]) => { t.set(h); gsap.to(c, { r: t.r, g: t.g, b: t.b, ...o }); }); gsap.to(mat, { roughness: f.rough, envMapIntensity: f.env ?? 1, ...o });
}
function bindRange(mesh) { const u = mesh.material.userData.u; u.uRange.value.copy(mesh.geometry.userData.range); }

export async function makeShoe(id, color, { lod = 'lo', ...opt } = {}) {
  const geo = await loadGeometry(id, lod), mesh = new THREE.Mesh(geo, foamMaterial(id, color, opt)); mesh.name = id; bindRange(mesh); return mesh;
}
export async function upgrade(mesh, id = mesh.name, lod = 'hi') { const g = await loadGeometry(id, lod); if (mesh.name === id) mesh.geometry = g; return mesh; }
export async function swapShoe(mesh, id, lod = 'lo') { // stessa mesh, altra scarpa
  const g = await loadGeometry(id, lod), u = mesh.material.userData.u; mesh.name = id; mesh.geometry = g; const ax = printAxis(id); u.uAxis.value.copy(ax); u.uCutAxis.value.copy(ax); u.uRange.value.copy(g.userData.range); mesh.material.userData.id = id; return mesh;
}

// Fette: una sola geometria, un solo draw call; ogni triangolo ripetuto nelle fette che tocca, il resto lo scarta lo shader.
const sliceCache = new Map();
export async function sliceGeometry(id, count = 22, lod = 'lo') {
  const key = `${id}.${lod}.${count}`; if (sliceCache.has(key)) return sliceCache.get(key);
  const g = await loadGeometry(id, lod), p = g.attributes.position.array, n = g.attributes.normal.array, d = g.attributes.aData.array, ix = g.index.array, ax = g.userData.axis, [h0, h1] = g.userData.range.toArray();
  const q = new Float32Array(p.length / 3); for (let i = 0; i < q.length; i++) q[i] = (p[i * 3] * ax.x + p[i * 3 + 1] * ax.y + p[i * 3 + 2] * ax.z - h0) / (h1 - h0) * count;
  const T = g.attributes.aAtlas?.array, P = [], N = [], D = [], S = [], I = [], A = [], maps = Array.from({ length: count }, () => new Map());
  for (let t = 0; t < ix.length; t += 3) {
    const v = [ix[t], ix[t + 1], ix[t + 2]], a = Math.max(0, Math.floor(Math.min(q[v[0]], q[v[1]], q[v[2]]))), b = Math.min(count - 1, Math.floor(Math.max(q[v[0]], q[v[1]], q[v[2]])));
    for (let k = a; k <= b; k++) for (const w of v) { let r = maps[k].get(w); if (r === undefined) { r = S.length; maps[k].set(w, r); P.push(p[w * 3], p[w * 3 + 1], p[w * 3 + 2]); N.push(n[w * 3], n[w * 3 + 1], n[w * 3 + 2]); D.push(d[w * 4], d[w * 4 + 1], d[w * 4 + 2], d[w * 4 + 3]); S.push(k); if (T) A.push(T[w * 2], T[w * 2 + 1]); } I.push(r); }
  }
  const o = new THREE.BufferGeometry(); o.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); o.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); o.setAttribute('aData', new THREE.Float32BufferAttribute(D, 4)); o.setAttribute('aSlab', new THREE.Float32BufferAttribute(S, 1)); o.setIndex(I); if (T) o.setAttribute('aAtlas', new THREE.Float32BufferAttribute(A, 2));
  o.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 12); o.boundingBox = g.boundingBox.clone(); o.userData = { ...g.userData, count }; sliceCache.set(key, o); return o;
}
export async function makeSlices(id, color, count = 22, lod = 'lo') {
  const geo = await sliceGeometry(id, count, lod), mesh = new THREE.Mesh(geo, foamMaterial(id, color, { slices: true })); mesh.name = id; mesh.frustumCulled = false; bindRange(mesh); mesh.material.userData.u.uCount.value = count; return mesh;
}

// Ombra morbida a terra: sagoma vista da sotto, sfocata una volta sola.
const shCache = new Map();
export function contactShadow(renderer, geo, size = 5, res = 256) {
  const key = geo.userData.id; if (shCache.has(key)) return shCache.get(key);
  const y = geo.boundingBox.min.y, cam = new THREE.OrthographicCamera(-size / 2, size / 2, size / 2, -size / 2, 0, 1.2); cam.position.set(0, y - 0.001, 0); cam.up.set(0, 0, 1); cam.lookAt(0, y + 1, 0);
  const s = new THREE.Scene(), mat = new THREE.ShaderMaterial({ side: THREE.DoubleSide, vertexShader: 'varying float h; void main(){ h = position.y; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }', fragmentShader: `varying float h; void main(){ gl_FragColor = vec4(vec3(1.0 - smoothstep(${y.toFixed(3)}, ${(y + 0.9).toFixed(3)}, h)), 1.0); }` });
  s.add(new THREE.Mesh(geo, mat));
  let a = new THREE.WebGLRenderTarget(res, res, { type: THREE.HalfFloatType }), b = a.clone(); const old = renderer.getRenderTarget(), cc = renderer.getClearColor(new THREE.Color()).clone(), ca = renderer.getClearAlpha();
  renderer.setClearColor(0x000000, 1); renderer.setRenderTarget(a); renderer.clear(); renderer.render(s, cam);
  const q = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ uniforms: { t: { value: null }, d: { value: new THREE.Vector2() } }, vertexShader: 'varying vec2 v; void main(){ v = uv; gl_Position = vec4(position.xy,0.0,1.0); }', fragmentShader: 'varying vec2 v; uniform sampler2D t; uniform vec2 d; void main(){ float s=0.0,w=0.0; for(int i=-7;i<=7;i++){ float k=exp(-float(i*i)/22.0); s+=texture2D(t,v+d*float(i)).r*k; w+=k; } gl_FragColor=vec4(vec3(s/w),1.0); }' })), qs = new THREE.Scene(), qc = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1); qs.add(q);
  for (const r of [1, 2.4, 1.2]) for (const d of [[r / res, 0], [0, r / res]]) { q.material.uniforms.t.value = a.texture; q.material.uniforms.d.value.set(...d); renderer.setRenderTarget(b); renderer.render(qs, qc); [a, b] = [b, a]; }
  renderer.setRenderTarget(old); renderer.setClearColor(cc, ca); b.dispose(); mat.dispose(); shCache.set(key, a.texture); return a.texture;
}
export function shadowPlane(tex, { size = 5, color = '#000', opacity = 0.6 } = {}) {
  const m = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { t: { value: tex }, c: { value: new THREE.Color(color) }, o: { value: opacity } }, vertexShader: 'varying vec2 v; void main(){ v = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }', fragmentShader: 'varying vec2 v; uniform sampler2D t; uniform vec3 c; uniform float o; void main(){ gl_FragColor = vec4(c, texture2D(t, v).r * o); }' });
  const p = new THREE.Mesh(new THREE.PlaneGeometry(size, size), m); p.rotation.x = -Math.PI / 2; p.renderOrder = -1; return p;
}

// Renderer con risoluzione che si adatta da sola ai PC lenti.
export function makeRenderer(canvas, { alpha = true, max = 1.5 } = {}) {
  const r = new THREE.WebGLRenderer({ canvas, alpha, antialias: true, powerPreference: 'high-performance', stencil: true });
  r.toneMapping = THREE.NeutralToneMapping; r.toneMappingExposure = 1; let dpr = Math.min(devicePixelRatio || 1, max), acc = 0, n = 0, last = 0, cool = 0; r.setPixelRatio(dpr);
  r.userData = { tick(now) { const dt = now - last; last = now; if (dt > 0 && dt < 200) { acc += dt; n++; } if (n >= 40) { const ms = acc / n; acc = n = 0; if (cool > 0) { cool--; return dpr; } if (ms > 27 && dpr > 0.6) { dpr = Math.max(0.6, dpr * 0.85); r.setPixelRatio(dpr); cool = 1; } else if (ms < 17.6 && dpr < Math.min(devicePixelRatio || 1, max)) { dpr = Math.min(Math.min(devicePixelRatio || 1, max), dpr * 1.08); r.setPixelRatio(dpr); cool = 4; } } return dpr; }, get dpr() { return dpr; } };
  return r;
}
export const hasWebGL = () => { try { const c = document.createElement('canvas'); return !!(window.WebGL2RenderingContext && c.getContext('webgl2')); } catch { return false; } };
