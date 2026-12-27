// Measure: i quadratini delle taglie, come quelli della pagina di Zellerfeld. E' una simulazione che gira da sola: un cursore disegnato sceglie una taglia dopo l'altra, chi guarda non deve cliccare niente.
// Per chi usa uno screen reader non c'e': la stessa cosa la dice il testo del passo.
import { $, $$, t } from './app.js';
const SIZES = Array.from({ length: 35 }, (_, i) => 4 + i / 2), WALK = [9, 11.5, 6.5, 13, 8, 10.5, 5, 12, 7]; // da 4 a 21, mezza taglia alla volta. WALK = in che ordine il cursore le prova
const STEP = 1.75, GO = 0.62, HIT = 0.15; // secondi: una scelta, il viaggio del cursore, il clic
// se lo spazio non basta si toglie qualcosa, dal meno importante: [file di quadratini, unita' di misura, riquadro "Custom size", scritta sotto ai millimetri]. 9 = tutte le file
const WIDE = [[9, 1, 1, 1], [9, 1, 1, 0], [9, 1, 0, 0], [9, 0, 0, 0], [2, 0, 0, 0], [0, 0, 0, 0]], TALL = [[9, 1, 0, 1], [9, 1, 0, 0], [4, 1, 0, 0], [3, 1, 0, 0], [2, 1, 0, 0], [2, 0, 0, 0], [1, 0, 0, 0], [0, 0, 0, 0]];
const ss = (x) => { x = Math.min(1, Math.max(0, x)); return x * x * (3 - 2 * x); };
export const sizesHtml = () => `<div class="sz" aria-hidden="true"><p class="sz-t"><b class="on">US-M</b><b>US-W</b><b>UK</b><b>EU</b></p><div class="sz-g">${SIZES.map((s) => `<b><span>${s}</span></b>`).join('')}</div><p class="sz-c"><b><svg viewBox="0 0 20 20"><circle cx="10" cy="10" r="8.200"/><path d="M10 9v5.200M10 5.600v1.800"/></svg>${t('custom')}</b><span>${t('customX')}</span></p><svg class="cad-c" viewBox="0 0 24 24"><path d="M5 2l14 11-6.500 1L9 20z"/></svg></div>`;

export class Sizes {
  constructor(el) { this.el = el; this.cells = $$('.sz-g b', el); this.cur = $('.cad-c', el); this.on = -1; this.spots = []; this.walk = []; this.h = 0; }
  // riempie la larghezza x0-x1 e sta appoggiato a bottom (px). top = da dove puo' cominciare la scarpa, min = quanto dev'essere alta almeno. Torna lo spazio che resta alla scarpa
  measure({ x0, x1, top, bottom, min, tall, box: may }) {
    const el = this.el, w = x1 - x0, cols = w >= 600 ? 12 : w >= 450 ? 9 : 7; /* 7 per 5: un rettangolo pieno */ el.style.cssText += `;left:${x0}px;width:${w}px;--n:${cols}`;
    for (const [rows, tabs, box, note] of tall ? TALL : WIDE) {
      if (box && !may) continue; const n = Math.min(35, rows * cols); el.hidden = !n; el.classList.toggle('nt', !tabs); el.classList.toggle('nb', !box); el.classList.toggle('few', rows > 1 && n < 35); this.cells.forEach((c, i) => (c.hidden = i >= n));
      this.h = n ? el.offsetHeight + (tall ? 12 : 20) : 0; this.box = !!box; this.note = !!note; this.room = [x0, top, x1, bottom - this.h - (note ? 84 : 62)]; this.count = n; if (this.room[3] - top >= (rows < 3 ? min * 0.78 : min)) break; // schermi piccoli: meglio una scarpa un po' piu' piccola che niente taglie
    }
    el.style.top = `${bottom - el.offsetHeight}px`; this.spots = this.cells.map((c) => [c.offsetLeft + c.offsetWidth * 0.77, c.offsetTop + c.offsetHeight * 0.64]); this.walk = WALK.map((s) => (s - 4) * 2).filter((i) => i < this.count); this.pick(this.on >= 0 && this.on < this.count ? this.on : this.walk[0]); this.tick(0); return this.room;
  }
  pick(i) { if (i === this.on) return; this.cells[this.on]?.classList.remove('on'); this.cells[i]?.classList.add('on'); this.on = i; }
  // s = da quanti secondi gira
  tick(s) {
    const L = this.walk; if (!L.length || this.s === s) return; this.s = s; const k = Math.floor(s / STEP), u = s - k * STEP, a = L[k % L.length], b = L[(k + 1) % L.length], e = ss(u / GO), [ax, ay] = this.spots[a], [bx, by] = this.spots[b]; this.pick(u >= GO + 0.04 ? b : a);
    this.cur.style.translate = `${(ax + (bx - ax) * e - 4).toFixed(1)}px ${(ay + (by - ay) * e - Math.sin(e * Math.PI) * 9 - 2).toFixed(1)}px`; this.cur.classList.toggle('dn', u >= GO && u < GO + HIT);
  }
}
