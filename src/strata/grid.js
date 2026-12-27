// "Up close": righe che riempiono tutta la larghezza. Foto e video tengono le loro proporzioni e in ogni riga hanno la stessa altezza, quindi i bordi sono sempre pari.
import { $$ } from './app.js';
const ratio = (e) => parseFloat(e.style.getPropertyValue('--r')) || 0.5625, sum = (L) => L.reduce((a, b) => a + b, 0);

// divide la lista in n righe larghe piu' o meno uguali, senza cambiare l'ordine: prova tutte le divisioni e tiene la piu' pari
function even(R, n) {
  const goal = sum(R) / n, best = Array.from({ length: n + 1 }, () => Array(R.length + 1).fill(null)); best[0][0] = [0, []];
  for (let k = 1; k <= n; k++) for (let j = k; j <= R.length; j++) for (let i = k - 1; i < j; i++) { const b = best[k - 1][i]; if (!b) continue; const c = b[0] + (sum(R.slice(i, j)) - goal) ** 2; if (!best[k][j] || c < best[k][j][0]) best[k][j] = [c, [...b[1], j - i]]; } return best[n][R.length][1];
}
// quante righe: quelle che lasciano ogni riga vicina a tre video affiancati (want = somma delle proporzioni). Una riga troppo alta pesa di piu' di una troppo bassa: non starebbe nello schermo
function best(R, want) {
  let win = null; for (let n = 1; n <= R.length; n++) { const rows = even(R, n); let i = 0, cost = 0; for (const k of rows) { const d = Math.log(sum(R.slice(i, i += k)) / want); cost = Math.max(cost, d < 0 ? -1.5 * d : d); } if (!win || cost < win[0]) win = [cost, rows]; } return win[1];
}
export class Grid {
  constructor(el) { this.el = el; this.cards = $$('.card', el); this.key = ''; this.layout(); }
  layout() {
    const N = this.cards.length, R = this.cards.map(ratio), w = innerWidth, h = innerHeight; if (!N) return;
    const rows = w <= 760 ? [...(N % 2 ? [1] : []), ...Array(Math.floor(N / 2)).fill(2)] : best(R, 1.8 * Math.max(1, w / h / 2)), key = rows.join(); if (key === this.key) return; this.key = key; let i = 0;
    this.el.replaceChildren(...rows.map((n) => { const r = document.createElement('div'), s = sum(R.slice(i, i + n)); r.className = 'd-w'; for (let k = 0; k < n; k++, i++) { const c = this.cards[i], im = c.querySelector('img'); if (im) im.sizes = `${Math.ceil(94 * R[i] / s)}vw`; r.append(c); } return r; }));
  }
}
