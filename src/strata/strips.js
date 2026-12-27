// Le strisce di reel. Sono contenitori che scorrono davvero in orizzontale: dito, trackpad, maiusc + rotella e tastiera li muove il browser.
// Qui si aggiungono: trascinamento col mouse con la spinta, frecce, e il passo lento che le muove mentre scorri la pagina.
import gsap from 'gsap';
import { $, $$, t, calm, reel, STRIPS } from './app.js';
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

const label = (i) => t('strip', { n: i + 1, of: STRIPS.length });
export const stripHtml = (list, i) => `<div class="mo-w"><div class="mo-r" data-dir="${i % 2 ? 1 : -1}" data-lenis-prevent-horizontal role="group" aria-label="${label(i)}"><div class="mo-t">${(i % 2 ? [...list].reverse() : list).map(reel).join('')}</div></div>${[-1, 1].map((d) => `<button type="button" class="ar mo-a" data-go="${d}" aria-label="${t(d < 0 ? 'reelsPrev' : 'reelsNext')}, ${label(i)}"><svg viewBox="0 0 64 64" aria-hidden="true"><path d="${d < 0 ? 'M38 14L20 32l18 18' : 'M26 14l18 18-18 18'}"/></svg></button>`).join('')}</div>`;

export class Strip {
  constructor(box) {
    const el = this.el = $('.mo-r', box); this.dir = +el.dataset.dir; this.x = 0; this.put = null; this.v = 0; this.rest = 0; this.drag = null; this.moved = false; this.arrows = $$('.mo-a', box); this.max = 0; this.measure();
    this.arrows.forEach((b) => b.addEventListener('click', () => { const x = clamp(this.x + +b.dataset.go * el.clientWidth * 0.62, 0, this.max); this.v = 0; this.rest = 1.2; gsap.killTweensOf(this); if (calm.on) this.x = x; else gsap.to(this, { x, duration: 1, ease: 'expo.out' }); }));
    el.addEventListener('pointerdown', (e) => { this.stop(); if (e.pointerType === 'touch' || e.button) return; this.drag = { x: e.clientX, from: this.x, last: e.clientX, t: e.timeStamp }; this.moved = false; });
    addEventListener('pointermove', (e) => { const d = this.drag; if (!d) return; const dx = e.clientX - d.x; if (!this.moved && Math.abs(dx) > 6) { this.moved = true; document.body.classList.add('grab'); } if (!this.moved) return; const dt = Math.max(1, e.timeStamp - d.t); this.v = 0.65 * this.v + 0.35 * (d.last - e.clientX) / dt * 1000; d.last = e.clientX; d.t = e.timeStamp; this.x = clamp(d.from - dx, 0, this.max); }, { passive: true });
    const up = (e) => { const d = this.drag; if (!d) return; this.drag = null; document.body.classList.remove('grab'); if (!this.moved || calm.on || e.timeStamp - d.t > 90) this.v = 0; this.rest = 1.2; setTimeout(() => (this.moved = false), 40); }; addEventListener('pointerup', up); addEventListener('pointercancel', up);
    el.addEventListener('click', (e) => { if (this.moved) { e.preventDefault(); e.stopPropagation(); } }, true); el.addEventListener('dragstart', (e) => e.preventDefault());
  }
  stop() { this.v = 0; gsap.killTweensOf(this); }
  // porta un reel al centro, subito: serve quando si chiude quello a tutto schermo
  reveal(card) { this.stop(); const b = this.el.getBoundingClientRect(), r = card.getBoundingClientRect(); if (r.left >= b.left && r.right <= b.right) return; this.x = clamp(this.x + r.left - b.left - (b.width - r.width) / 2, 0, this.max); this.el.scrollLeft = this.x; this.put = this.el.scrollLeft; this.rest = 1.2; }
  measure() { const max = Math.max(0, this.el.scrollWidth - this.el.clientWidth), k = this.max ? this.x / this.max : this.dir < 0 ? 0 : 1; this.max = max; this.x = k * max; this.el.scrollLeft = this.x; this.put = this.el.scrollLeft; }
  // dy = di quanto e' scesa la pagina da un fotogramma all'altro
  tick(dt, dy) {
    const el = this.el, now = el.scrollLeft; if (Math.abs(now - this.put) > 1.5 && !this.drag) { this.stop(); this.x = this.put = now; this.rest = 1.2; } // l'ha mossa qualcun altro: dito, rotella, tastiera
    if (this.drag) { /* comanda il mouse */ } else if (Math.abs(this.v) > 6) { this.x = clamp(this.x + this.v * dt, 0, this.max); this.v *= Math.exp(-dt * 4); if (this.x <= 0 || this.x >= this.max) this.v = 0; } else if (this.rest > 0) this.rest -= dt; else if (dy && !calm.on) this.x = clamp(this.x - this.dir * dy * 0.3, 0, this.max);
    if (Math.abs(this.x - this.put) > 0.05) { el.scrollLeft = this.x; this.put = el.scrollLeft; } this.arrows.forEach((b) => { const off = (+b.dataset.go < 0 ? this.x <= 1 : this.x >= this.max - 1).toString(); if (b.getAttribute('aria-disabled') !== off) b.setAttribute('aria-disabled', off); });
  }
}
