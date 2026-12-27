// Caricamento: da 0 a 100%. La riga e' un filo steso da un ugello che corre su un binario, come il riempimento di una stampa 3D.
// Il filo esce bianco e si raffredda in grigio; al 100% si tende e diventa una riga dritta.
export function makeLoader(el, { still = false, quick = false } = {}) {
  const cv = el.querySelector('canvas'), x = cv.getContext('2d'), num = el.querySelector('[data-n]'), big = el.querySelector('b'); let Y = 0, W = 0, H = 0, D = 1, amp = 1, shown = 0, goal = 0, t0 = performance.now(), last = t0, raf = 0, over = false;
  const size = () => { D = Math.min(2, devicePixelRatio || 1); W = el.clientWidth; H = el.clientHeight; cv.width = W * D; cv.height = H * D; Y = Math.round(big.getBoundingClientRect().top - (W < 700 ? 44 : 66)); }; size(); addEventListener('resize', size);
  const MIN = still ? 0 : quick ? 450 : 1700; // quick: si e' solo cambiata la lingua. Se no abbastanza da vedere la riga, mai di piu' se i file ci sono gia'
  // cammino dell'ugello: colonne inclinate come il logo, unite da curve
  const path = (s, A, P, sl, y0) => { const c = s / P, i = Math.floor(c), f = c - i, up = i % 2 === 0, u = Math.min(1, f / 0.62), k = f > 0.62 ? (f - 0.62) / 0.38 : 0, v = up ? u : 1 - u, bow = Math.sin(k * Math.PI) * P * 0.2 * (up ? 1 : -1); return [i * P + k * P + (v - 0.5) * A * sl * 2, y0 - (v - 0.5) * 2 * A - bow]; };
  function draw() {
    const small = W < 700, A = (small ? 17 : 27) * amp, P = small ? 9 : 13, y0 = Y, head = shown * (W + 40) - 20; x.setTransform(D, 0, 0, D, 0, 0); x.clearRect(0, 0, W, H); if (shown <= 0) return;
    const hot = small ? 110 : 260, g = x.createLinearGradient(head - hot, 0, head, 0); g.addColorStop(0, amp < 0.5 ? '#f2f1ee' : '#5b5b60'); g.addColorStop(1, '#ffffff'); x.strokeStyle = g; x.lineWidth = small ? 2.6 : 3.4; x.lineJoin = x.lineCap = 'round'; x.beginPath();
    const st = P / 9; let pt; for (let s = 0; s <= head; s += st) { pt = path(s, A, P, 0.24, y0); s ? x.lineTo(...pt) : x.moveTo(...pt); } x.stroke(); if (!pt) return;
    // binario e testina
    const a = Math.max(0, Math.min(1, (amp - 0.15) / 0.5)); if (a > 0) { const [hx, hy] = pt, b = head; x.globalAlpha = a; x.fillStyle = 'rgba(242,241,238,.2)'; x.save(); x.translate(b, y0); x.transform(1, 0, -0.24, 1, 0, 0); x.fillRect(-0.5, -H, 1, H * 2); x.restore(); const r = small ? 6 : 8.5; x.fillStyle = '#fff'; x.beginPath(); x.moveTo(hx - r + r * 0.24, hy - r); x.lineTo(hx + r + r * 0.24, hy - r); x.lineTo(hx + r - r * 0.24, hy + r); x.lineTo(hx - r - r * 0.24, hy + r); x.closePath(); x.fill(); const l = x.createRadialGradient(hx, hy, 0, hx, hy, r * 5); l.addColorStop(0, 'rgba(255,255,255,.34)'); l.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = l; x.fillRect(hx - r * 5, hy - r * 5, r * 10, r * 10); x.globalAlpha = 1; }
  }
  let done; const full = new Promise((r) => (done = r));
  function tick(now) { raf = requestAnimationFrame(tick); const dt = Math.min(0.05, (now - last) / 1000); last = now; const cap = MIN ? Math.min(1, (now - t0) / MIN) : 1, aim = Math.min(goal, cap); shown += Math.max(0, aim - shown) * (1 - Math.exp(-dt * 12)); if (aim - shown < 0.004) shown = Math.max(shown, aim); num.textContent = Math.round(shown * 100); draw(); if (shown >= 0.999 && !over) { over = true; shown = 1; num.textContent = 100; done(); } }
  raf = requestAnimationFrame(tick);
  return { set(p) { goal = Math.max(goal, p); }, full, tense(v) { amp = v; }, stop() { cancelAnimationFrame(raf); removeEventListener('resize', size); } };
}
