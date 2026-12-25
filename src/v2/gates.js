// I portali. Ogni citta' ha la sua apertura: punti chiusi, centro 0,0, alti circa 4. Servono al 3D, alle maschere CSS e al menu.
const bez = (p0, p1, p2, p3, n = 18) => Array.from({ length: n }, (_, i) => { const t = (i + 1) / n, u = 1 - t; return [0, 1].map((k) => u * u * u * p0[k] + 3 * u * u * t * p1[k] + 3 * u * t * t * p2[k] + t * t * t * p3[k]); });
const mirror = (half) => [...half, ...half.slice(1, -1).reverse().map(([x, y]) => [-x, y])]; // dal basso destra alla punta, poi specchio
const closed = (half) => { const m = half.slice(0, -1).reverse().map(([x, y]) => [-x, y]); return [...half, ...m]; };
const arcTo = (a, b, bulge, n = 14) => { // arco fra due punti che gonfia verso fuori
  const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, dx = b[0] - a[0], dy = b[1] - a[1], c = Math.hypot(dx, dy), h = c * bulge, r = (c * c / 4 + h * h) / (2 * h), nx = dy / c, ny = -dx / c, ox = mx + nx * (h - r), oy = my + ny * (h - r); let t0 = Math.atan2(a[1] - oy, a[0] - ox), t1 = Math.atan2(b[1] - oy, b[0] - ox); while (t1 < t0) t1 += Math.PI * 2;
  return Array.from({ length: n }, (_, i) => { const t = t0 + (t1 - t0) * (i + 1) / n; return [ox + r * Math.cos(t), oy + r * Math.sin(t)]; });
};
const smooth = (P, n = 9) => { const o = [], N = P.length; for (let i = 0; i < N; i++) { const a = P[(i - 1 + N) % N], b = P[i], c = P[(i + 1) % N], d = P[(i + 2) % N]; for (let k = 0; k < n; k++) { const t = k / n; o.push([0, 1].map((q) => 0.5 * (2 * b[q] + (c[q] - a[q]) * t + (2 * a[q] - 5 * b[q] + 4 * c[q] - d[q]) * t * t + (3 * b[q] - a[q] - 3 * c[q] + d[q]) * t * t * t))); } } return o; };

function cusp() { // arco polilobato di Jaipur
  const A = [[1.62, 0], ...bez([1.62, 0], [1.6, 1.15], [0.75, 1.55], [0, 2.12], 60)], at = (u) => A[Math.round(u * 60)], cut = [0, 0.24, 0.45, 0.64, 0.82]; let half = [[1.62, -2], [1.62, 0]];
  for (let i = 0; i < cut.length; i++) { const a = at(cut[i]), b = i + 1 < cut.length ? at(cut[i + 1]) : null; if (b) half.push(...arcTo(a, b, 0.42)); else half.push(...bez(a, [a[0] + 0.1, a[1] + 0.2], [0.12, 1.93], [0, 2.2], 14)); }
  return closed(half);
}
const ogee = () => closed([[1.55, -2], [1.55, -0.15], ...bez([1.55, -0.15], [1.55, 1.1], [0.32, 1.12], [0, 2.2], 34)]);
const kato = () => closed([[1.86, -2], ...bez([1.86, -2], [1.5, -1.25], [1.36, -0.6], [1.42, 0.25]), ...bez([1.42, 0.25], [1.48, 0.95], [1.16, 1.42], [0.8, 1.46]), ...bez([0.8, 1.46], [0.52, 1.5], [0.24, 1.62], [0, 2.12])]);
const moon = () => Array.from({ length: 120 }, (_, i) => { const a = -Math.PI / 2 + i / 120 * Math.PI * 2; return [2 * Math.cos(a), 2 * Math.sin(a)]; });
const horseshoe = () => closed([[1.22, -2], [1.22, -0.62], [1.32, -0.62], ...bez([1.32, -0.62], [1.68, -0.4], [1.86, 0], [1.83, 0.42], 20), ...bez([1.83, 0.42], [1.78, 1.25], [0.86, 1.72], [0, 2.2], 30)]);
const wave = () => Array.from({ length: 240 }, (_, i) => { const a = i / 240 * Math.PI * 2, c = Math.cos(a), s = Math.sin(a), n = 4.4, r = Math.pow(Math.pow(Math.abs(c) / 1.62, n) + Math.pow(Math.abs(s) / 1.94, n), -1 / n) + 0.105 * Math.sin(16 * a); return [r * c, r * s]; });
function tide() { const y0 = -1.02, R = 1.98, a0 = Math.asin(y0 / R), o = []; for (let i = 0; i <= 90; i++) { const a = a0 + (Math.PI - 2 * a0) * i / 90; o.push([R * Math.cos(a), R * Math.sin(a) + 0.02]); } const w = R * Math.cos(a0); for (let i = 1; i < 90; i++) { const x = -w + 2 * w * i / 90; o.push([x, y0 - 0.13 * Math.sin(i / 90 * Math.PI * 10) * Math.min(1, i / 8, (90 - i) / 8)]); } return o; }
const capsule = (w, h, r = w / 2) => { const o = [], q = 14, c = [[w / 2 - r, -h / 2 + r, -Math.PI / 2], [w / 2 - r, h / 2 - r, 0], [-w / 2 + r, h / 2 - r, Math.PI / 2], [-w / 2 + r, -h / 2 + r, Math.PI]]; for (const [x, y, a] of c) for (let i = 0; i <= q; i++) { const t = a + i / q * Math.PI / 2; o.push([x + r * Math.cos(t), y + r * Math.sin(t)]); } return o; };
const foot = () => smooth([[0.05, -2.1], [0.6, -1.9], [0.84, -1.35], [0.8, -0.55], [0.9, 0.25], [1.16, 0.95], [1.1, 1.6], [0.66, 2.02], [0.05, 2.12], [-0.5, 1.98], [-0.9, 1.52], [-0.98, 0.9], [-0.74, 0.2], [-0.52, -0.5], [-0.66, -1.3], [-0.5, -1.86]].map(([x, y]) => [x * 1.06, y]));

export const GATES = { prb: [[-2.38, -2], [1.42, -2], [2.38, 2], [-1.42, 2]], cusp: cusp(), ogee: ogee(), kato: kato(), moon: moon(), horseshoe: horseshoe(), wave: wave(), tide: tide(), slit: capsule(1.9, 4.1), phone: capsule(2.5, 4.2, 0.42), foot: foot() };
export const pathOf = (k, m = 0) => 'M' + GATES[k].map(([x, y]) => `${((x + 2.5 + m) * 20).toFixed(1)} ${((2.5 + m - y) * 20).toFixed(1)}`).join('L') + 'Z';
export const icon = (k) => `<svg viewBox="0 0 100 100" aria-hidden="true"><path d="${pathOf(k)}"/></svg>`;
export const maskUrl = (k) => { // ritagliata al bordo, cosi' la maschera riempie il suo riquadro
  const xs = GATES[k].map((p) => p[0]), ys = GATES[k].map((p) => p[1]), a = Math.min(...xs), b = Math.max(...xs), c = Math.min(...ys), d = Math.max(...ys), w = (b - a) * 100, h = (d - c) * 100;
  return { url: `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 ${w.toFixed(0)} ${h.toFixed(0)}' preserveAspectRatio='none'><path d='M${GATES[k].map(([x, y]) => `${((x - a) * 100).toFixed(0)} ${((d - y) * 100).toFixed(0)}`).join('L')}Z'/></svg>`)}")`, ar: (w / h).toFixed(3) };
};
export const inside = (pts, x, y) => { let c = false; for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) { const [xi, yi] = pts[i], [xj, yj] = pts[j]; if (yi > y !== yj > y && x < (xj - xi) * (y - yi) / (yj - yi) + xi) c = !c; } return c; };
