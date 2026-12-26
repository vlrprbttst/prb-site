// Suddivisione a quadrati, la stessa per chi costruisce la maglia (tools/build-design.mjs) e per il sito:
// ogni faccia diventa 4. Vertici: prima i vecchi, poi uno a meta' di ogni bordo, poi uno al centro di ogni faccia.
// k = livello in cui e' nato ognuno dei 4 bordi di una faccia (0 = gabbia di partenza): serve a far comparire le righe una generazione alla volta.
export function subdivide({ q, k, n }, level) {
  const F = q.length / 4, edge = new Map(), mid = [], Q = new Uint32Array(F * 16), K = new Uint8Array(F * 16); let next = n;
  const at = (a, b) => { const e = a < b ? a * 65536 + b : b * 65536 + a; let i = edge.get(e); if (i === undefined) { i = next++; edge.set(e, i); mid.push(a, b); } return i; };
  const E = new Uint32Array(F * 4); for (let i = 0; i < F * 4; i++) E[i] = at(q[i], q[i % 4 === 3 ? i - 3 : i + 1]);
  for (let f = 0; f < F; f++) for (let c = 0; c < 4; c++) { const o = f * 4, p = (c + 3) % 4, d = (o + c) * 4; Q.set([q[o + c], E[o + c], next + f, E[o + p]], d); K.set([k[o + c], level, level, k[o + p]], d); }
  return { q: Q, k: K, n: next + F, mid, faces: q };
}
// posizioni di partenza dei vertici nuovi: esattamente sulla superficie del livello prima
export function spread(P, sub, n0) {
  const O = new Float32Array(sub.n * 3); O.set(P.subarray(0, n0 * 3)); let o = n0 * 3; for (let i = 0; i < sub.mid.length; i += 2) for (let c = 0; c < 3; c++) O[o++] = (P[sub.mid[i] * 3 + c] + P[sub.mid[i + 1] * 3 + c]) / 2;
  for (let f = 0; f < sub.faces.length; f += 4) for (let c = 0; c < 3; c++) O[o++] = (P[sub.faces[f] * 3 + c] + P[sub.faces[f + 1] * 3 + c] + P[sub.faces[f + 2] * 3 + c] + P[sub.faces[f + 3] * 3 + c]) / 4; return O;
}
export function quadNormals(P, q) {
  const N = new Float32Array(P.length); for (let i = 0; i < q.length; i += 4) { const [a, b, c, d] = [q[i] * 3, q[i + 1] * 3, q[i + 2] * 3, q[i + 3] * 3], x = P[c] - P[a], y = P[c + 1] - P[a + 1], z = P[c + 2] - P[a + 2], u = P[d] - P[b], v = P[d + 1] - P[b + 1], w = P[d + 2] - P[b + 2], n = [y * w - z * v, z * u - x * w, x * v - y * u]; for (const j of [a, b, c, d]) for (let t = 0; t < 3; t++) N[j + t] += n[t]; }
  for (let i = 0; i < N.length; i += 3) { const l = Math.hypot(N[i], N[i + 1], N[i + 2]) || 1; N[i] /= l; N[i + 1] /= l; N[i + 2] /= l; } return N;
}
// Il blocco di partenza: un cubo tagliato a griglia. P = vertici fra -1 e 1; e = quando compare ognuno dei 4 bordi di una faccia (-1 = spigolo del cubo, c'e' sempre).
export const GRID = [16, 6, 8];
export function block([nx, ny, nz] = GRID) {
  const N = [nx, ny, nz], id = new Map(), P = [], q = [], e = [], from = [[0, 0.5], [0.5, 0.2], [0.7, 0.3]], at = (c) => { const k = c.join(); if (!id.has(k)) { id.set(k, P.length / 3); c.forEach((v, a) => P.push(v / N[a] * 2 - 1)); } return id.get(k); }, cut = (a, i) => (i === 0 || i === N[a] ? -1 : from[a][0] + from[a][1] * (i - 1) / (N[a] - 1));
  for (let a = 0; a < 3; a++) for (const s of [0, 1]) { const b = (a + 1) % 3, c = (a + 2) % 3; for (let i = 0; i < N[b]; i++) for (let j = 0; j < N[c]; j++) { const v = (x, y) => { const k = [0, 0, 0]; k[a] = s * N[a]; k[b] = i + x; k[c] = j + y; return at(k); }; if (s) { q.push(v(0, 0), v(1, 0), v(1, 1), v(0, 1)); e.push(cut(c, j), cut(b, i + 1), cut(c, j + 1), cut(b, i)); } else { q.push(v(0, 0), v(0, 1), v(1, 1), v(1, 0)); e.push(cut(b, i), cut(c, j + 1), cut(b, i + 1), cut(c, j)); } } }
  return { q: new Uint32Array(q), n: P.length / 3, P: new Float32Array(P), e: new Float32Array(e) };
}
