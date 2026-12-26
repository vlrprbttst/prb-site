// Il corridoio infinito: pareti piatte con un portale, una scarpa dentro ogni stanza, e dietro un altro portale.
// La camera va sempre avanti; dopo l'ultima stanza c'e' di nuovo la prima.
import * as THREE from 'three';
import { loadGeometry, foamMaterial, printAxis, setFoam, studioEnv, makeRenderer, makeSlices, asset } from '../core/shoe.js';
import { GATES, inside } from './gates.js';

const FOV = 40, K = 2 * Math.tan(THREE.MathUtils.degToRad(FOV / 2)), DZ = 0.34, Q = 0.066, SHOE_Z = 3.3;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), ss = (a, b, x) => { x = clamp((x - a) / (b - a)); return x * x * (3 - 2 * x); }, lerp = (a, b, t) => a + (b - a) * t;
const shapeOf = (pts, s = 1) => { const p = pts.map(([x, y]) => new THREE.Vector2(x * s, y * s)); return p; };

function patch(pts) { // chiazza di luce: la sagoma del portale di prima, con bordo morbido
  const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d'); x.fillStyle = '#000'; x.fillRect(0, 0, 256, 256); x.globalCompositeOperation = 'lighter'; const n = 18; x.fillStyle = `rgba(255,255,255,${1 / n})`;
  for (let i = 0; i < n; i++) { const s = (1.16 - 0.32 * i / n) * 128 / 3; x.beginPath(); pts.forEach(([a, b], k) => (k ? x.lineTo(128 + a * s, 128 - b * s) : x.moveTo(128 + a * s, 128 - b * s))); x.closePath(); x.fill(); }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.NoColorSpace; return t;
}
// sui muri con testo scuro l'ombra si ferma dove il contrasto resta sopra 4,5
const shade = (color, amt) => { const c = new THREE.Color(color), l = 0.2126 * c.r + 0.7152 * c.g + 0.0722 * c.b; return l > 0.186 ? Math.min(amt, Math.max(0, (1 - 0.203 / l) / 0.3)) : amt; };
const flat = (color, tex, amt) => new THREE.ShaderMaterial({ toneMapped: false, side: THREE.DoubleSide, uniforms: { c: { value: new THREE.Color(color) }, t: { value: tex }, a: { value: shade(color, amt) }, k: { value: 0 } }, vertexShader: 'varying vec2 p; void main(){ p = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
  fragmentShader: `uniform vec3 c; uniform sampler2D t; uniform float a; varying vec2 p; float h(vec2 q){ return fract(sin(dot(q, vec2(12.9898, 78.233))) * 43758.5453); }
  void main(){ vec2 uv = (p + vec2(-0.55, 0.5)) / 14.5 + 0.5; float m = (uv.x > 0.0 && uv.x < 1.0 && uv.y > 0.0 && uv.y < 1.0) ? texture2D(t, uv).r : 0.0; float g = mix(1.0, mix(0.70, 1.05, m), a) * (1.0 + (h(gl_FragCoord.xy) - 0.5) * 0.03); gl_FragColor = vec4(c * g, 1.0);
  #include <colorspace_fragment>
  }` });

export class World {
  constructor(canvas, stations) {
    this.S = stations; this.N = stations.length; this.r = makeRenderer(canvas, { alpha: false, max: 1.5 }); this.scene = new THREE.Scene(); this.scene.background = new THREE.Color('#ecebe6'); this.scene.environment = studioEnv(this.r); this.cam = new THREE.PerspectiveCamera(FOV, 1, 0.05, 400);
    const key = new THREE.DirectionalLight(0xffffff, 1.6); key.position.set(-3, 6, 6); this.scene.add(key);
    this.s = 0; this.m = 0; this.kick = 0; this.time = 0; this.mouse = { x: 0, y: 0 }; this.eye = { x: 0, y: 0 }; this.pose = { x: 0, y: 0, s: 1, rx: 0.16, ry: -0.6, rz: 0 }; this.cur = { ...this.pose }; this.tunnel = 0; this.tX = this.tY = this.tZ = 0; this.tR = Math.PI / 6; this.cover = false; this.niche = { x: 0, y: 0 }; this.quiet = false; this.spin = 0;
    this.G = stations.map((st, i) => this.build(st, i)); this.resize();
  }
  build(st, i) {
    const prev = this.S[(i - 1 + this.N) % this.N], pts = GATES[st.gate], g = new THREE.Group(), cols = [prev.room, ...st.rings], tex = patch(GATES[prev.gate]), jam = { p: [], c: [], i: [] }, L = new THREE.Vector2(-0.45, 0.9).normalize();
    cols.forEach((c, j) => {
      const hole = shapeOf(pts, 1 - Q * j), sh = new THREE.Shape(j ? shapeOf(pts, 1.5) : [[-70, -70], [70, -70], [70, 70], [-70, 70]].map(([x, y]) => new THREE.Vector2(x, y))); sh.holes.push(new THREE.Path(hole.slice().reverse()));
      const m = new THREE.Mesh(new THREE.ShapeGeometry(sh), flat(c, tex, j ? 0.12 : 1)); m.position.z = -j * DZ; g.add(m);
      const base = new THREE.Color(c), n = hole.length, o = jam.p.length / 3;
      for (let k = 0; k < n; k++) { const a = hole[k], b = hole[(k + 1) % n], nx = -(b.y - a.y), ny = b.x - a.x, l = Math.hypot(nx, ny) || 1, f = 0.56 + 0.52 * Math.max(0, (nx * L.x + ny * L.y) / l); for (const [q, z] of [[a, 0], [b, 0], [b, -1], [a, -1]]) { jam.p.push(q.x, q.y, -j * DZ + z * DZ); jam.c.push(base.r * f, base.g * f, base.b * f); } const v = o + k * 4; jam.i.push(v, v + 1, v + 2, v, v + 2, v + 3); }
    });
    const jg = new THREE.BufferGeometry(); jg.setAttribute('position', new THREE.Float32BufferAttribute(jam.p, 3)); jg.setAttribute('color', new THREE.Float32BufferAttribute(jam.c, 3)); jg.setIndex(jam.i); g.add(new THREE.Mesh(jg, new THREE.MeshBasicMaterial({ vertexColors: true, toneMapped: false, side: THREE.DoubleSide })));
    const door = new THREE.Mesh(new THREE.ShapeGeometry(new THREE.Shape(shapeOf(pts, 1 - Q * (cols.length - 1) + 0.004))), flat(prev.room, tex, 0.55)); door.position.z = -cols.length * DZ + 0.02; door.visible = false; g.add(door);
    const holder = new THREE.Group(), body = new THREE.Group(); holder.add(body); g.add(holder); this.scene.add(g);
    const G = { st, g, door, holder, body, open: 0, cols, hole: pts, dir: i % 2 ? 1 : -1, lod: null }; this.fill(G); return G;
  }
  fill(G) {
    const { st, body } = G, mat = (id, c) => { const m = foamMaterial(id, c); m.userData.u.uBounce.value.set(st.room); m.userData.u.uSlab.value.set(-9, 9); return m; };
    if (st.shoe) { const [id, color] = st.shoe; G.mesh = new THREE.Mesh(new THREE.BufferGeometry(), mat(id, color)); G.mesh.visible = false; G.color = color; body.add(G.mesh); body.scale.setScalar(1.14); }
    else if (st.kind === 'slices') { G.job = makeSlices(st.slices, st.color, 24, 'lo').then((m) => { G.slices = m; m.quaternion.setFromUnitVectors(printAxis(st.slices), new THREE.Vector3(0, 0, -1)); m.material.userData.u.uBounce.value.set(st.room); m.material.userData.u.uSpread.value.set(0.9, 0, 0, 0); body.add(m); }); }
    else if (st.kind === 'cards') { const tl = new THREE.TextureLoader(); G.cards = st.cards.map((n, k) => { const t = tl.load(asset(`media/reel/${n}.webp`)); t.colorSpace = THREE.SRGBColorSpace; const m = new THREE.Mesh(new THREE.PlaneGeometry(1.24, 2.2), new THREE.MeshBasicMaterial({ map: t, toneMapped: false, side: THREE.DoubleSide })); body.add(m); m.userData.k = k; return m; }); }
    else if (st.kind === 'family') { G.kids = st.family.map(([id, c], k) => { const m = new THREE.Mesh(new THREE.BufferGeometry(), mat(id, c)); m.scale.setScalar(0.5); m.userData.k = k; loadGeometry(id, 'xs').then((geo) => { m.geometry = geo; }); body.add(m); return m; }); }
  }
  lod(G, l) { if (!G.mesh || G.lod === l || (G.lod === 'hi' && l === 'lo')) return; G.lod = l; loadGeometry(G.st.shoe[0], l).then((geo) => { if (G.lod !== l && G.mesh.visible) return; G.mesh.geometry = geo; const u = G.mesh.material.userData.u; u.uRange.value.copy(geo.userData.range); G.mesh.visible = true; }); }
  resize() { const w = innerWidth, h = innerHeight, a = w / h; this.w = w; this.h = h; this.tall = a < 1.1; this.r.setSize(w, h, false); this.cam.aspect = a; this.cam.updateProjectionMatrix(); this.D = Math.max(this.tall ? 7.6 : 5.35, (this.tall ? 4.5 : 0) / a) / K; this.R = Math.max(this.tall ? 0 : 4.5, 4 / a) / K; this.L = this.D + SHOE_Z + 0.35 + Math.max(0, this.R - this.D + 1.2); }
  color(G, c, gsap) { G.color = c; if (!G.mesh) return; const u = G.mesh.material.userData.u, k = u.uBounce.value.clone(); setFoam(G.mesh.material, c, gsap, 0.5); if (gsap) gsap.killTweensOf(u.uBounce.value); u.uBounce.value.copy(k).set(G.st.room); }
  idx(j) { return j + this.N * Math.round((this.s + 1.4 - j) / this.N); }
  // dove finisce sullo schermo la parete della stazione j (per far viaggiare anche il testo)
  wall(j) { const z = -this.idx(j) * this.L, d = this.cam.position.z - z, k = this.idx(j) - this.s; if (d < 0.2) return null; const f = this.h / (K * this.zoom * d), r = -this.cam.rotation.z, x = -this.cam.position.x * f, y = this.cam.position.y * f; return { rel: k, scale: this.D / d / this.zoom, x: x * Math.cos(r) - y * Math.sin(r), y: x * Math.sin(r) + y * Math.cos(r), rot: r }; }
  // colore visto in un punto dello schermo (il menu cambia tinta da solo)
  at(px, py) {
    const nx = (px / this.w * 2 - 1) * this.w / this.h * K * this.zoom / 2, ny = (1 - py / this.h * 2) * K * this.zoom / 2, r = this.cam.rotation.z, dx = nx * Math.cos(r) - ny * Math.sin(r), dy = nx * Math.sin(r) + ny * Math.cos(r); let last = null; const c = this.cam.position;
    const list = this.G.map((G, j) => ({ G, k: this.idx(j) })).filter((o) => o.k * this.L > -c.z + 0.05).sort((a, b) => a.k - b.k).slice(0, 4);
    for (const { G, k } of list) { const d0 = c.z + k * this.L; for (let j = 0; j < G.cols.length; j++) { const d = d0 + j * DZ, x = c.x + dx * d, y = c.y + dy * d, s = 1 - Q * j; last = G.st.room; if (!inside(G.hole, x / s, y / s)) return G.cols[j]; } if (G.door.visible && G.door.scale.x > 0.6) return G.cols[0]; }
    return last;
  }
  frame(dt, vel = 0) {
    this.time += dt; const t = this.time, { D, L, R, s, m, cam } = this, e = 1 - Math.exp(-dt * 6); this.eye.x += (this.mouse.x - this.eye.x) * e; this.eye.y += (this.mouse.y - this.eye.y) * e; this.kick += (clamp(Math.abs(vel) * 0.16, 0, 0.35) - this.kick) * (1 - Math.exp(-dt * 5)); this.zoom = 1 + this.kick; cam.zoom = 1 / this.zoom; cam.updateProjectionMatrix();
    const fr = s - Math.floor(s), sway = Math.sin(Math.PI * fr) ** 2, way = Math.floor(s) % 2 ? 1 : -1; const dep = (i) => this.G[((i % this.N) + this.N) % this.N].cols.length * DZ + 0.12, past = lerp(dep(Math.floor(s)), dep(Math.floor(s) + 1), fr); cam.position.set(this.eye.x * 0.42 * (1 - m * 0.4), -this.eye.y * 0.3 * (1 - m * 0.4), lerp(-s * L + D, -s * L - past, m)); cam.rotation.set(0, 0, way * sway * 0.22 * (1 - m)); cam.updateMatrixWorld();
    let far = -1, bg = null; for (const k in this.pose) this.cur[k] += (this.pose[k] - this.cur[k]) * (1 - Math.exp(-dt * 7)); const P = this.cur, vh = R * K, vw = vh * this.w / this.h;
    this.G.forEach((G, j) => {
      const k = this.idx(j), rel = k - s, vis = rel > -1.2 && rel < 4.5; G.g.visible = vis; if (!vis) return; if (k > far) { far = k; bg = G.st.room; } G.g.position.z = -k * L; const po = clamp(this.G[(j - 1 + this.N) % this.N].open * 2 - 1), dw = cam.position.z + k * L; G.door.visible = po > 0.01; if (G.door.visible) { G.door.scale.setScalar(po * (this.cover ? 1.5 : 1)); G.door.position.z = this.cover ? 0.04 : -G.cols.length * DZ + 0.02; } const nq = m * po, nh = K * this.zoom * Math.max(dw, 0); G.g.position.x = nq * this.niche.x * nh * this.w / this.h / 2; G.g.position.y = nq * this.niche.y * nh / 2; const sc = this.tall && G.st.gate === 'prb' ? 0.86 : 1; G.g.scale.set(sc, sc, 1); if (this.tunnel > 0.4 && !G.slices) G.g.visible = false;
      const o = G.open, hz = lerp(SHOE_Z, R + dep(j), o), dist = cam.position.z + k * L + hz, dodge = ss(4.4, 1.0, dist) * (1 - this.tunnel), live = o > 0.5; G.holder.position.z = -hz; G.holder.visible = dist > 0.25 && !(this.quiet && o > 0.02) || this.tunnel > 0; const b = G.body, f = Math.sin(t * 0.7 + j) * 0.05;
      if (G.st.shoe) {
        this.lod(G, Math.abs(rel) < 1.5 || live ? (live || (Math.abs(rel) < 0.12 && Math.abs(vel) < 0.05 && !this.lite) ? 'hi' : 'lo') : 'xs');
        const hx = G.dir * dodge * 0.9, hy = f + dodge * 3.3, ry = -0.62 + rel * 1.35 + Math.sin(t * 0.45 + j) * 0.16, rx = 0.17 - dodge * 1.25; b.position.set(lerp(hx, P.x * vw / 2 + hx, o), lerp(hy, P.y * vh / 2 + hy, o), 0); b.rotation.set(lerp(rx, P.rx, o), lerp(ry, P.ry, o) + (live ? this.spin : 0), lerp(-G.dir * 0.06, P.rz, o), 'XYZ'); b.scale.setScalar(1.14 * lerp(1, P.s, o));
      } else if (G.slices) { const u = G.slices.material.userData.u, T = this.tunnel; u.uTime.value = t; u.uSpread.value.set(lerp(0.75 + 0.55 * Math.sin(t * 0.8), 24, T), 0, 0, 0); if (T > 0) { b.position.set(lerp(0, this.tX, T), lerp(0, this.tY, T), lerp(0, this.tZ, T)); b.rotation.set(0, 0, lerp(0, this.tR, T)); b.scale.setScalar(lerp(1.1, 2.6, T)); G.slices.quaternion.setFromUnitVectors(printAxis(G.st.slices), new THREE.Vector3(0, 0, -1)); } else { b.position.set(0, f + dodge * 3.4, 0); b.scale.setScalar(1.1); b.rotation.set(0.2, 0.9 + rel * 1.2 + t * 0.16, 0); G.slices.rotation.set(0, 0, 0); } }
      else if (G.cards) { b.position.set(0, dodge * 3.6, 0); b.rotation.y = t * 0.22 + rel * 1.4; G.cards.forEach((c, i) => { const a = i / G.cards.length * Math.PI * 2; c.position.set(Math.sin(a) * 1.28, Math.sin(t * 0.8 + i * 1.7) * 0.1, Math.cos(a) * 1.28); c.rotation.y = a; }); }
      else if (G.kids) { b.position.set(0, dodge * 3.6, 0); b.rotation.set(0.1, 0, 0); G.kids.forEach((c, i) => { const a = i / G.kids.length * Math.PI * 2 + t * 0.35 + rel; c.position.set(Math.sin(a) * 1.05, Math.cos(a) * 1.32, 0.2 * Math.sin(a * 2)); c.rotation.set(0.25, -0.6 + t * 0.5 + i, 0.1); }); }
    });
    if (this.tunnel > 0.4) bg = this.G.find((G) => G.slices)?.st.room || bg; if (bg) this.scene.background.set(bg); this.r.render(this.scene, this.cam);
  }
}
