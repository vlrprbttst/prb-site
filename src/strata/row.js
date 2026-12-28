// "Next one", l'ultima schermata della scheda: le altre scarpe in fila, la prossima al centro. Stesso aspetto del carosello principale, ma dritto e con le foto.
// Dito, mouse, rotella di lato, frecce, tastiera: gira all'infinito. Ogni scarpa e' un link alla sua scheda.
import { $, $$, t, status, asset, calm } from './app.js';
import LOW from './row.json';
import { path } from './root.js';
const mod = (a, n) => ((a % n) + n) % n, clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), ss = (x) => { x = clamp(x); return x * x * (3 - 2 * x); }, bell = (x) => 1 / Math.cosh(x) ** 2;
const FAR = 0.5, SOFT = 0.55, TICKS = 20; // misura delle scarpe lontane, quanto in fretta ci si arriva, tacche fra una scarpa e l'altra

// Come sono fatte le foto (tools/build-row.mjs): la scena vera, vista della scheda. px = pixel per unita' di scarpa, cx e floor = dove poggia (in parti della foto), eye = distanza della camera nelle due serie, computer e telefono.
export const SHOT = { w: 1080, h: 680, px: 280.32, cx: 0.495, floor: 0.7, rx: 0.18, ry: -0.62, eye: [3688.7, 7377.3] };
export const shotOf = (img) => ({ ...SHOT, eye: SHOT.eye[/-m\.[\w.]*webp$/.test(img.currentSrc) ? 1 : 0] });
const pic = (id, c, kind = '') => asset(`media/row/${id}-${c}${kind}.webp`); // kind = '-m' quella del telefono

// foto diverse per telefono e computer. LOW (row.json) = dove finisce la suola in ognuna, in parti dell'altezza della foto
const SMALL = '(max-width: 760px), (max-aspect-ratio: 9/10)', small = matchMedia(SMALL);
const arrow = (d) => `<button type="button" class="ar rw-a" data-dir="${d}" aria-label="${t(d < 0 ? 'prev' : 'next')}"><svg viewBox="0 0 64 64" aria-hidden="true"><path d="${d < 0 ? 'M38 14L20 32l18 18' : 'M26 14l18 18-18 18'}"/></svg></button>`;
export const rowHtml = (list, mark, hue) => `<section class="d-n" aria-labelledby="nx-t"><h2 class="d-nt" id="nx-t">${t('otherShoe')}</h2><div class="rw" role="group" aria-roledescription="${t('carousel')}" aria-labelledby="nx-t" data-lenis-prevent-horizontal><canvas class="rw-f" aria-hidden="true"></canvas>
  ${arrow(-1)}<ul>${list.map((p, i) => `<li class="rw-i" data-i="${i}"><a href="${path.shoe(p.id)}" draggable="false"><picture><source media="${SMALL}" srcset="${pic(p.id, hue(p), '-m')}"><img src="${pic(p.id, hue(p))}" width="${SHOT.w}" height="${SHOT.h}" alt="" loading="lazy" decoding="async" draggable="false"></picture><span class="rw-c"><span class="cx-m" aria-hidden="true" style="--rt:${Math.sqrt(mark(p).ar).toFixed(3)}">${mark(p).svg}</span><span class="sr">${p.name}, </span><span class="rw-s">${status(p)}</span></span></a></li>`).join('')}</ul>${arrow(1)}
  <p class="sr" aria-live="polite" data-say></p></div></section>`;

export class Row {
  // onturn(i): quale scarpa sta al centro, da quando la fila e' vicina allo schermo
  constructor(root, list, onturn) {
    this.root = root; this.list = list; this.n = list.length; this.items = $$('.rw-i', root); this.floor = $('.rw-f', root); this.sel = 0; this.x = 0; this.v = 0; this.was = null; this.drag = null; this.moved = false; this.until = 0; this.seen = false; this.hot = -1; this.heat = list.map(() => 0); this.onturn = onturn; this.off = new AbortController(); const { signal } = this.off;
    $$('.rw-a', root).forEach((b) => b.addEventListener('click', () => this.go(+b.dataset.dir)));
    this.items.forEach((e, i) => $('a', e).addEventListener('focus', (ev) => ev.target.matches(':focus-visible') && this.center(i)));
    this.items.forEach((e, i) => { e.addEventListener('pointerenter', (ev) => ev.pointerType === 'mouse' && (this.hot = i)); e.addEventListener('pointerleave', () => this.hot === i && (this.hot = -1)); });
    root.addEventListener('keydown', (e) => { const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (!d || e.altKey || e.ctrlKey || e.metaKey) return; e.preventDefault(); this.go(d); if (e.target.closest('.rw-i')) $('a', this.items[this.index]).focus({ preventScroll: true }); });
    root.addEventListener('pointerdown', (e) => { if (e.button || e.target.closest('.rw-a')) return; this.drag = { id: e.pointerId, from: e.clientX, x: this.x, last: e.clientX, t: e.timeStamp, v: 0 }; this.moved = false; });
    addEventListener('pointermove', (e) => { const d = this.drag; if (d?.id !== e.pointerId) return; const dx = e.clientX - d.from; if (!this.moved && Math.abs(dx) > 7) { this.moved = true; d.from = e.clientX; d.x = this.x; document.body.classList.add('grab'); return; } if (!this.moved) return; d.v = 0.7 * d.v + 0.3 * (e.clientX - d.last) / Math.max(1, e.timeStamp - d.t); d.last = e.clientX; d.t = e.timeStamp; this.x = d.x - dx / this.pull; }, { passive: true, signal });
    const up = (e) => { const d = this.drag; if (d?.id !== e.pointerId) return; this.drag = null; if (!this.moved) return; document.body.classList.remove('grab'); this.v = 0; this.land(this.x - (e.timeStamp - d.t > 90 ? 0 : clamp(d.v * 190 / this.pull, -1.7, 1.7))); setTimeout(() => (this.moved = false), 40); }; addEventListener('pointerup', up, { signal }); addEventListener('pointercancel', up, { signal });
    root.addEventListener('wheel', (e) => { const dx = e.deltaX || (e.shiftKey ? e.deltaY : 0); if (!dx || (!e.shiftKey && Math.abs(dx) < Math.abs(e.deltaY))) return; e.preventDefault(); this.v = 0; this.until = performance.now() + 130; this.x += dx * (e.deltaMode ? 30 : 1) / this.pull; }, { passive: false });
    root.addEventListener('click', (e) => { if (this.moved) { e.preventDefault(); e.stopPropagation(); } }, true); root.addEventListener('dragstart', (e) => e.preventDefault());
    $$('.rw-i img', root).forEach((m, i) => m.addEventListener('error', () => { const { id, color } = list[i]; m.previousElementSibling.srcset = pic(id, color, '-m'); m.src = pic(id, color); }, { once: true })); // da app, senza connessione: se la foto nel colore scelto non c'e', va bene quella di partenza
    this.eye = new IntersectionObserver(([e]) => { this.seen = e.isIntersecting; if (this.seen) this.onturn?.(this.index); }, { rootMargin: '70% 0px' }); this.eye.observe(root); this.floor.addEventListener('contextrestored', () => (this.was = null), { signal }); /* il telefono in sottofondo l'ha cancellata: si ridisegna */ this.layout();
  }
  end() { this.off.abort(); this.eye.disconnect(); if (this.drag) document.body.classList.remove('grab'); }
  get index() { return mod(this.sel, this.n); }
  set(sel) { const was = this.index; this.sel = sel; if (this.index === was) return; const p = this.list[this.index]; $('[data-say]', this.root).textContent = `${p.name}, ${status(p)}`; this.onturn?.(this.index); }
  go(d) { this.until = 0; this.set(this.sel + d); }
  center(i) { this.set(this.sel + this.near(i - this.sel)); }
  near(d) { return mod(d + this.n / 2, this.n) - this.n / 2; }
  // dove ci si ferma: basta una spinta piccola per passare alla scarpa dopo
  land(x) { const d = x - this.sel; this.set(this.sel + (Math.abs(d) < 0.16 ? 0 : Math.sign(d) * Math.max(1, Math.round(Math.abs(d))))); }
  // d = a quante scarpe dal centro. La misura cala in fretta appena si esce dal centro e lo spazio fra una e l'altra cala con lei
  size(d) { return FAR + (1 - FAR) * bell(d / SOFT); }
  pos(d) { return this.gap * (FAR * d + (1 - FAR) * SOFT * Math.tanh(d / SOFT)); }
  // quanto si vede: meno, piu' e' lontana (tranne quella sotto il mouse); prima di passare da un capo all'altro e' gia' sparita
  seenAt(d, heat) { const far = 0.36 + 0.64 * bell(d / 1.15); return (far + (1 - far) * heat) * (1 - ss((Math.abs(d) - 2.15) / 0.6)); }
  layout() { const W = this.W = this.root.clientWidth, H = this.items[0].offsetHeight; this.sunk = this.list.map((p) => ((LOW[p.id]?.[small.matches ? 1 : 0] ?? SHOT.floor) - SHOT.floor) * H); const shoe = this.items[0].offsetWidth * 0.72; this.gap = 1.02 * shoe + 1.31 * W * (W < 700 ? 0.016 : 0.034); this.pull = this.pos(1); const r = this.res = Math.min(devicePixelRatio || 1, 2); this.floor.width = Math.round(W * r); this.floor.height = 12 * r; this.was = null; this.draw(); }
  tick(dt) {
    if (!this.seen || this.still) return; const h = Math.min(dt, 0.033); if (this.drag && this.moved) { /* comanda la mano */ } else if (performance.now() < this.until) { /* comanda la rotella */ } else {
      if (this.until) { this.until = 0; this.land(this.x); } if (calm.on) this.x = this.sel; this.v += ((this.sel - this.x) * 62 - this.v * 14.5) * h; this.x += this.v * h; if (Math.abs(this.sel - this.x) < 0.0004 && Math.abs(this.v) < 0.004) { this.x = this.sel; this.v = 0; } }
    this.heat.forEach((v, i) => { const to = i === this.hot && !this.moved ? 1 : 0; if (v === to) return; this.heat[i] = calm.on || Math.abs(to - v) < 0.01 ? to : v + (to - v) * (1 - Math.exp(-h * 11)); this.was = null; });
    if (this.x !== this.was) this.draw();
  }
  draw() {
    this.was = this.x; this.items.forEach((e, i) => { const d = this.near(i - this.x), k = this.size(d), o = this.seenAt(d, this.heat[i]), s = e.style; e.classList.toggle('on', Math.abs(d) < 0.5); e.classList.toggle('far', Math.abs(d) > 1.5); s.transform = `translate3d(${this.pos(d).toFixed(2)}px,0,0) scale(${k.toFixed(4)})`; s.zIndex = 20 - Math.round(Math.abs(d) * 4); e.classList.toggle('off', o < 0.08); s.setProperty('--k', k.toFixed(4)); s.setProperty('--up', `${(-this.sunk[i] * ss(Math.abs(d) / 0.75)).toFixed(2)}px`); /* la suola davanti copre la riga; quelle di lato sono trasparenti e ci poggiano sopra */ s.setProperty('--o', o.toFixed(3)); s.setProperty('--c', clamp(1 - Math.abs(d) * 1.4).toFixed(3)); });
    // il pavimento: la stessa riga con le tacche del carosello, tirata dritta
    const g = this.floor.getContext('2d'), r = this.res, W = this.W; g.setTransform(r, 0, 0, r, 0, 0); g.clearRect(0, 0, W, 12); g.fillStyle = '#f2f1ee'; for (let n = Math.ceil((this.x - 3) * TICKS), end = (this.x + 3) * TICKS, last = null; n <= end; n++) { const d = n / TICKS - this.x, x = W / 2 + this.pos(d), a = bell(d / 1.5); if (last !== null && x > 0 && last < W) { g.globalAlpha = 0.07 + 0.27 * a; g.fillRect(last, 0, x - last, 1); g.globalAlpha = 0.05 + 0.2 * a; g.fillRect(x - 0.5, 1, 1, 4 + 5 * a); } last = x; }
  }
}
