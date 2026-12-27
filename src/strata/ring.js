// Carosello 3D. Le scarpe stanno su un piatto visto un po' dall'alto: davanti la scelta, le altre attorno.
// Frecce, tastiera, trascinamento. Sopra ogni scarpa c'e' un link vero (quindi si apre anche con Tab e Invio), sotto il suo logo.
import { $, $$, t, status, isTouch } from './app.js';
import { path } from './root.js';
const TAU = Math.PI * 2, wrap = (a) => ((a + Math.PI) % TAU + TAU) % TAU - Math.PI, mod = (a, n) => ((a % n) + n) % n, clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

export const ringHtml = (order, marks, pic) => `<div class="cx" role="group" aria-roledescription="${t('carousel')}" aria-label="${t('collection')}">
  <h2 class="sr">${t('collection')}</h2>
  <button type="button" class="ar cx-a" data-dir="-1" aria-label="${t('prev')}"><svg viewBox="0 0 64 64" aria-hidden="true"><path d="M38 14L20 32l18 18"/></svg></button>
  <ul class="cx-l">${order.map((p, i) => `<li class="cx-i" data-i="${i}"><a href="${path.shoe(p.id)}" draggable="false">${pic ? pic(p) : ''}<span class="cx-c"><span class="cx-m" aria-hidden="true" style="--rt:${Math.sqrt(marks[i].ar).toFixed(3)}">${marks[i].svg}</span><span class="sr">${p.name}, </span><span class="cx-s">${status(p)}</span></span></a></li>`).join('')}</ul>
  <button type="button" class="ar cx-a" data-dir="1" aria-label="${t('next')}"><svg viewBox="0 0 64 64" aria-hidden="true"><path d="M26 14l18 18-18 18"/></svg></button>
  <p class="sr" aria-live="polite" data-say></p></div>`;

// dove si fermano le scarpe (radianti). Le misure sono prese con 7 scarpe: con un altro numero si leggono sulla stessa curva. waves = le onde che portano dal giro regolare a quelle fermate
const stops = (rest, n) => { const P = [[0, 0], ...rest.map((g, j) => [(j + 1) * 360 / 7, g]), [180, 180]]; return Array.from({ length: Math.floor((n - 1) / 2) }, (_, j) => { const a = (j + 1) * 360 / n, i = P.findIndex(([x]) => x >= a - 1e-6), [x0, y0] = P[i - 1], [x1, y1] = P[i]; return (y0 + (y1 - y0) * (a - x0) / (x1 - x0)) * Math.PI / 180; }); };
const waves = (rest, n) => { const step = TAU / n; return rest.map((_, k) => 4 / n * rest.reduce((s, g, j) => s + (g - (j + 1) * step) * Math.sin((k + 1) * (j + 1) * step), 0)); };

export class Ring {
  constructor(root, stage, order) {
    this.root = root; this.stage = stage; this.order = order; this.n = order.length; this.step = TAU / this.n; this.sel = 0; this.rot = 0; this.v = 0; this.on = false; this.hover = -1; this.items = $$('.cx-i', root); this.drag = null; this.moved = false; this.calm = 1; // 1 = fermo: i nomi si leggono; mentre gira si spengono
    $$('.cx-a', root).forEach((b) => { b.addEventListener('click', () => this.go(+b.dataset.dir)); b.addEventListener('focus', () => b.matches(':focus-visible') && this.onfocus?.()); });
    this.items.forEach((e, i) => { if (!isTouch) { e.addEventListener('pointerenter', () => (this.hover = i)); e.addEventListener('pointerleave', () => this.hover === i && (this.hover = -1)); } $('a', e).addEventListener('focus', () => { if ($('a', e).matches(':focus-visible')) { this.center(i); this.onfocus?.(); } }); });
    addEventListener('keydown', (e) => { if (!this.on || e.altKey || e.ctrlKey || e.metaKey || /^(INPUT|TEXTAREA|VIDEO)$/.test(document.activeElement?.tagName)) return; const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (d) { e.preventDefault(); this.go(d); } });
    root.addEventListener('pointerdown', (e) => { if (!this.on || e.button || e.target.closest('.cx-a')) return; this.drag = { x: e.clientX, y: e.clientY, rot: this.rot, last: e.clientX, t: e.timeStamp, v: 0 }; this.moved = false; });
    addEventListener('pointermove', (e) => { const d = this.drag; if (!d) return; const dx = e.clientX - d.x; if (!this.moved && Math.abs(dx) > 7) { this.moved = true; document.body.classList.add('grab'); } if (!this.moved) return; d.v = 0.7 * d.v + 0.3 * (e.clientX - d.last) / Math.max(1, e.timeStamp - d.t); d.last = e.clientX; d.t = e.timeStamp; this.rot = d.rot - dx / this.pull; }, { passive: true });
    const up = () => { const d = this.drag; if (!d) return; this.drag = null; document.body.classList.remove('grab'); if (this.moved) { this.v = 0; this.set(Math.round(this.rot - clamp(d.v * 190 / this.pull, -1.4, 1.4))); setTimeout(() => (this.moved = false), 40); } }; addEventListener('pointerup', up); addEventListener('pointercancel', up);
    root.addEventListener('click', (e) => { if (this.moved) { e.preventDefault(); e.stopPropagation(); } }, true); root.addEventListener('dragstart', (e) => e.preventDefault());
  }
  get index() { return mod(this.sel, this.n); }
  get product() { return this.order[this.index]; }
  set(sel) { const was = this.index; this.sel = sel; if (this.index !== was) { $('[data-say]', this.root).textContent = `${this.product.name}, ${status(this.product)}`; this.onturn?.(this.product); } }
  go(d) { this.set(Math.round(this.sel) + d); }
  center(i, now) { const k = wrap((i - this.sel) * this.step) / this.step; this.set(this.sel + Math.round(k)); if (now) { this.rot = this.sel; this.v = 0; } }
  // misure del piatto: x e y in mezze larghezze e mezze altezze, davanti in basso.
  // out = quanto si spostano di lato le scarpe di destra: viste di fianco sono piu' lunghe, sul telefono rientrano per non uscire dallo schermo
  // rest = dove si fermano sull'ellisse le tre scarpe di ogni lato (gradi): come in prospettiva, quelle lontane si stringono verso il centro
  layout() {
    const { w, h, tall, fit, unit } = this.stage, squat = clamp((2.1 - w / h) / 0.6), thin = clamp((w / h - 0.47) / 0.09), low = clamp((720 - h) / 140), tiny = clamp((520 - h) / 130), pad = clamp((w / h - 0.58) / 0.17); this.root.classList.toggle('tall', tall); this.L = tall ? { x: 0.55 + 0.02 * thin + 0.04 * pad, y: -0.4 - 0.02 * thin, dy: 1.07 + 0.05 * thin, s: 0.96 - 0.12 * thin - 0.1 * pad, w: [0.56, 0.288], rest: [84.6, 130.6, 161.7], k: 0.27, c: 1.32, out: -0.12 * (1 - pad), rx: 0.24 } : { x: 0, y: -0.42 + 0.07 * low + 0.13 * tiny, dy: 0.86 - 0.17 * tiny, s: 0.78 - 0.18 * squat - 0.05 * tiny, w: [-0.102, -0.06], rest: [57.5, 136, 167], k: 0.31, c: 0.98, out: 0.055, rx: 0.23 };
    const L = this.L, bw = 2.75 * L.s * fit * unit, rest = stops(L.rest, this.n); L.c3 = waves(rest, this.n); if (!tall) L.x = Math.min(0.79, 0.96 * bw / (w / 2) / Math.sin(rest[0] ?? 1)); // largo quanto serve alle scarpe, non alla finestra
    this.pull = (tall ? 0.427 : 0.553) * w / 2; this.bw = bw; this.bh = bw * 0.52; this.root.style.setProperty('--bw', `${bw.toFixed(1)}px`); this.root.style.setProperty('--bh', `${this.bh.toFixed(1)}px`); this.root.style.setProperty('--ay', `${(h / 2 - this.L.y * h / 2 + (tall ? Math.max(68, w * 0.165) : clamp(h * 0.14, 54, 160))).toFixed(0)}px`);
  }
  // th = posto sull'ellisse, r = quanto e' girata la scarpa; la misura cala in fretta appena si esce dal centro
  slot(a) { const L = this.L, th = a + L.c3.reduce((s, c, k) => s + c * Math.sin((k + 1) * a), 0), r = a + Math.sin(a) * (L.w[0] + L.w[1] * Math.cos(a)), d = (1 - Math.cos(th)) / 2; return { r, x: L.x * Math.sin(th) + L.out * Math.max(0, Math.sin(th)) * (1 - d), y: L.y + L.dy * d, s: L.s * (L.k + (1 - L.k) * Math.exp(-L.c * (Math.sqrt(a * a + 0.05) - 0.2236))), d, th, a }; }
  at(i, swirl = 0) { return this.slot(wrap((i - this.rot) * this.step) + swirl); }
  tick(dt) { const s = Math.abs(this.rot - (this.was ?? this.rot)) / Math.max(dt, 0.001); this.was = this.rot; this.calm += (1 - clamp((s - 0.25) / 0.9) - this.calm) * (1 - Math.exp(-dt * 14)); if (this.drag && this.moved) return; const h = Math.min(dt, 0.033); this.v += ((this.sel - this.rot) * 62 - this.v * 14.5) * h; this.rot += this.v * h; if (Math.abs(this.sel - this.rot) < 0.0004 && Math.abs(this.v) < 0.002) { this.rot = this.sel; this.v = 0; } }
  // posa di una scarpa sul piatto: appoggiata a terra, girata un po' con il piatto
  pose(a, i, swirl = 0) { const S = this.at(i, swirl), st = this.stage; return { S, x: S.x, y: S.y - a.base * S.s * st.fit / (st.vh / 2) * Math.cos(this.L.rx), d: S.d * 7, z: 0, s: S.s, rx: this.L.rx, ry: -0.62 + S.r * (S.r > 0 ? 0.3 : 0.5) + (S.r > 2.2 ? (S.r - 2.2) * -1.2 : 0), rz: 0, sh: 1, lift: 1 }; }
  // link e loghi seguono le scarpe vere, molla compresa
  sync(actors) {
    const { w, h, fit, vh } = this.stage; for (let i = 0; i < this.n; i++) { const a = actors[i], P = a.pose, S = a.g.visible ? { x: P.x, y: P.y + a.base * P.s * fit / (vh / 2) * Math.cos(P.rx), s: P.s, d: P.d / 7 } : this.at(i), k = S.s / this.L.s, e = this.items[i], front = Math.abs(wrap((i - this.rot) * this.step)) < 0.3, fy = h / 2 - S.y * h / 2; if (a.g.visible) { const b = a.mesh.geometry.boundingBox, low = Math.max(...[b.min.x, b.max.x].flatMap((x) => [b.min.z, b.max.z].map((z) => this.stage.at(a, x, b.min.y, z)[1]))); e.style.setProperty('--gap', `${(((low - fy) * 0.66 + (front ? 14 : 5)) / k).toFixed(1)}px`); } e.style.transform = `translate3d(${(w / 2 + S.x * w / 2 - this.bw / 2).toFixed(1)}px,${(fy - this.bh).toFixed(1)}px,0) scale(${k.toFixed(4)})`; e.style.zIndex = Math.round(40 - S.d * 30); e.style.setProperty('--k', k.toFixed(3)); e.style.setProperty('--o', ((1 - 0.62 * Math.pow(Math.max(0, S.d), 0.6)) * this.calm).toFixed(3)); e.classList.toggle('front', front); e.classList.toggle('far', S.d > 0.5); }
  }
}
