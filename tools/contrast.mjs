// Contrasto vero del testo, 3D compreso: node tools/contrast.mjs v1 "#/@0|#/@2.5|#/shoe/ja1pur@0" [largo] [alto] [mobile]
// passo: rotta@altezze di schermo. Nasconde il testo, fotografa lo sfondo e confronta ogni scritta con i pixel che ha sotto (WCAG: 4,5 testo normale, 3 testo grande).
import sharp from 'sharp'; import { launch } from './shot.mjs';
const [,, v, steps, w = 1568, h = 744, mobile = ''] = process.argv, base = process.env.BASE || 'http://localhost:5173', b = await launch(), p = await b.newPage(), bad = new Map(), sleep = (ms) => new Promise((r) => setTimeout(r, ms)); let seen = 0;
const lin = (c) => { c /= 255; return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; }, lum = (r, g, bl) => 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(bl);
await p.setViewport({ width: +w, height: +h, isMobile: !!mobile, hasTouch: !!mobile, deviceScaleFactor: 1 });
await p.evaluateOnNewDocument(() => { try { localStorage.setItem('prb.consent', JSON.stringify({ v: 1, at: Date.now(), ig: false })); } catch {} });
let cur = steps.split('@')[0]; await p.goto(`${base}/${v}/?lang=${process.env.LANG_ || 'it'}${cur}`, { waitUntil: 'load', timeout: 45000 }); await sleep(3600);
for (const s of steps.split('|')) {
  const [route, k = '0'] = s.split('@'); if (route !== cur) { await p.evaluate((x) => (location.hash = x), route); cur = route; await sleep(2700); }
  await p.evaluate((y) => { window.__prb?.lenis?.()?.scrollTo(y, { immediate: true, force: true }); scrollTo(0, y); }, +k * +h); await sleep(1300);
  const items = await p.evaluate(() => {
    const st = document.createElement('style'); st.id = 'senza-testo'; st.textContent = '*{pointer-events:auto!important}canvas{pointer-events:none!important}'; document.head.append(st);
    const cx = Object.assign(document.createElement('canvas'), { width: 1, height: 1 }).getContext('2d', { willReadFrequently: true }), out = [], W = innerWidth, H = innerHeight, walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    while (walk.nextNode()) {
      const n = walk.currentNode, e = n.parentElement, txt = n.data.trim(); if (!txt || !e || e.closest('script,style,noscript,svg,[aria-hidden="true"]')) continue; const c = getComputedStyle(e); if (c.visibility !== 'visible') continue;
      let op = 1; for (let a = e; a; a = a.parentElement) op *= +getComputedStyle(a).opacity; if (op < 0.85) continue;
      cx.clearRect(0, 0, 1, 1); cx.fillStyle = c.webkitTextFillColor || c.color; cx.fillRect(0, 0, 1, 1); const d = cx.getImageData(0, 0, 1, 1).data, r = document.createRange(); r.selectNodeContents(n);
      for (const q of r.getClientRects()) { if (q.width < 5 || q.height < 7 || q.left < 0 || q.top < 0 || q.right > W || q.bottom > H) continue; const hit = document.elementFromPoint((q.left + q.right) / 2, (q.top + q.bottom) / 2); if (!hit || !e.contains(hit)) continue; const z = parseFloat(c.fontSize); out.push({ t: txt.slice(0, 44), rgb: [d[0], d[1], d[2]], a: (d[3] / 255) * op, x: q.left, y: q.top, w: q.width, h: q.height, z, big: z >= 24 || (z >= 18.66 && +c.fontWeight >= 700) }); }
    }
    st.textContent += '*{color:transparent!important;-webkit-text-fill-color:transparent!important;text-shadow:none!important;transition:none!important}'; return out;
  });
  await sleep(70); const { data, info } = await sharp(await p.screenshot()).removeAlpha().raw().toBuffer({ resolveWithObject: true }); await p.evaluate(() => document.getElementById('senza-testo')?.remove());
  for (const i of items) {
    const c = []; for (let y = Math.ceil(i.y + i.h * 0.12); y < i.y + i.h * 0.88; y++) for (let x = Math.ceil(i.x); x < i.x + i.w; x++) { const o = (y * info.width + x) * 3, B = [data[o], data[o + 1], data[o + 2]], l = lum(...B), t = lum(...i.rgb.map((q, j) => q * i.a + B[j] * (1 - i.a))); c.push((Math.max(l, t) + 0.05) / (Math.min(l, t) + 0.05)); }
    if (!c.length) continue; seen++; c.sort((a, z) => a - z); const min = c[Math.floor(c.length * 0.03)], need = i.big ? 3 : 4.5; if (min < need) { const key = `${s} "${i.t}"`; if (!bad.has(key) || bad.get(key)[0] > min) bad.set(key, [min, need, i.z, c[c.length >> 1]]); }
  }
}
console.log(`${v} ${w}x${h}${mobile ? ' telefono' : ''}: ${seen} scritte misurate, ${bad.size} sotto soglia`); for (const [k, [m, n, z, med]] of [...bad].sort((a, c) => a[1][0] - c[1][0]).slice(0, 22)) console.log(`  ${m.toFixed(2)} (serve ${n}, mediana ${med.toFixed(1)}, ${z.toFixed(0)}px) ${k}`); await b.close();
