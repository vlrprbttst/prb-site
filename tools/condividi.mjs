// I link del tasto Share. Una scarpa ha la sua pagina vera (tools/pagine.mjs). Ogni reel e ogni foto ha una paginetta (/r/nome/): le chat ci leggono il titolo e l'immagine giusta, chi la apre finisce subito sul sito nel punto giusto.
// Fa anche le immagini: l'anteprima per le chat (media/link) e le foto da negozio che Google mette accanto al risultato (media/shop, scarpa su fondo chiaro, tre formati).
// La chiama vite.config.js a ogni compilazione, non va lanciata a mano. Le immagini (1200x630) gia' fatte si riprendono da node_modules/.cache/prb-link
import fs from 'node:fs'; import path from 'node:path'; import { createHash } from 'node:crypto'; import sharp from 'sharp'; import { SITE } from '../src/strata/owner.js'; import { SHOP } from './pagine.mjs'; import { COPY } from '../src/strata/copy.js'; import { seoOf } from '../src/strata/seo.js';
const { madeAs } = seoOf(COPY, 'en'); // chi riceve il link apre il sito nella sua lingua, ma l'anteprima della chat e' una sola: in inglese
const W = 1200, H = 630, LOOK = 1, LEAN = Math.round(H * Math.tan(13.5 * Math.PI / 180)), safe = (s) => s.replace(/&(?!\w+;)/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

export async function condividi(root, out) {
  const at = (p) => path.join(root, p), read = (p) => fs.readFileSync(at(p)), C = JSON.parse(read('src/strata/content.json')), CACHE = at('node_modules/.cache/prb-link'), used = new Set(); fs.mkdirSync(CACHE, { recursive: true }); for (const d of ['media/link', 'media/shop']) fs.mkdirSync(path.join(out, d), { recursive: true });
  // il nome di una scarpa nel font PRB, largo al massimo w e alto al massimo h
  const mark = async (id, w, h, color) => { const svg = read(`src/assets/marks/${id}.svg`).toString(), [, , a, b] = svg.match(/viewBox="([^"]+)"/)[1].split(/\s+/).map(Number), k = Math.min(w / a, h / b), X = Math.round(a * k), Y = Math.round(b * k); return { input: await sharp(Buffer.from(svg.replaceAll('currentColor', color).replace('<svg ', `<svg width="${X}" height="${Y}" `))).png().toBuffer(), w: X, h: Y }; };
  const card = async (name, parts, draw) => {
    const key = createHash('sha1').update([LOOK, W, H, name].join()); for (const p of ['src/assets/grain.webp', 'src/assets/marks/prb.svg', ...parts]) key.update(read(p)); const f = `${key.digest('hex').slice(0, 16)}.jpg`, file = path.join(CACHE, f); used.add(f);
    if (!fs.existsSync(file)) { const logo = await mark('prb', 104, 60, '#f2f1ee'); await sharp({ create: { width: W, height: H, channels: 3, background: '#151517' } }).composite([{ input: at('src/assets/grain.webp'), tile: true, blend: 'overlay' }, ...(await draw()), { input: logo.input, left: 44, top: 40 }]).jpeg({ quality: 80, mozjpeg: true }).toFile(file); }
    fs.copyFileSync(file, path.join(out, 'media/link', name + '.jpg'));
  };
  // la scarpa nel suo colore, appoggiata su un fondo chiaro: anche quelle nere si riconoscono da piccole
  const shop = async (id, pic, [k, w, h]) => {
    const f = `${createHash('sha1').update([LOOK, 'shop', w, h].join()).update(read(pic)).digest('hex').slice(0, 16)}.jpg`, file = path.join(CACHE, f); used.add(f);
    if (!fs.existsSync(file)) { const p = await sharp(at(pic)).trim({ threshold: 6 }).resize({ width: Math.round(w * 0.8), height: Math.round(h * 0.72), fit: 'inside' }).toBuffer({ resolveWithObject: true }), { width: a, height: b } = p.info, x = Math.round((w - a) / 2), y = Math.round((h - b) / 2); await sharp(Buffer.from(`<svg width="${w}" height="${h}"><defs><radialGradient id="g" cx=".5" cy=".45" r=".75"><stop offset="0" stop-color="#f4f3ef"/><stop offset="1" stop-color="#d9d7d1"/></radialGradient><filter id="f" x="-50%" y="-300%" width="200%" height="700%"><feGaussianBlur stdDeviation="19"/></filter></defs><rect width="100%" height="100%" fill="url(#g)"/><ellipse cx="${w / 2}" cy="${y + b - 26}" rx="${a * 0.46}" ry="22" fill="#000" opacity=".42" filter="url(#f)"/></svg>`)).composite([{ input: p.data, left: x, top: y }]).jpeg({ quality: 84, mozjpeg: true }).toFile(file); }
    fs.copyFileSync(file, path.join(out, 'media/shop', `${id}-${k}.jpg`));
  };
  const page = (dir, to, title, text, img, alt) => { const up = '../'.repeat(dir.split('/').length), go = up + to; fs.mkdirSync(path.join(out, dir), { recursive: true }); fs.writeFileSync(path.join(out, dir, 'index.html'), `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex, nofollow"><meta name="theme-color" content="#151517"><title>${title}</title>
<meta property="og:type" content="website"><meta property="og:site_name" content="PRB"><meta property="og:url" content="${SITE}${dir}/"><meta property="og:title" content="${title}"><meta property="og:description" content="${text}"><meta name="description" content="${text}">
<meta property="og:image" content="${SITE}media/link/${img}.jpg"><meta property="og:image:width" content="${W}"><meta property="og:image:height" content="${H}"><meta property="og:image:alt" content="${alt}"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${up}icon.svg" type="image/svg+xml"><style>html{background:#151517;color:#f2f1ee;font:18px/1.5 sans-serif}a{color:inherit}</style><script>location.replace('${go}')</script><meta http-equiv="refresh" content="1;url=${go}"></head>
<body><noscript><p><a href="${go}">${title}</a></p></noscript></body></html>
`); };

  for (const s of C.shoes) { const pic = `public/media/row/${s.id}-${s.color}.webp`, m = `src/assets/marks/${s.id}.svg`; await card(s.id, [pic, m], async () => { const n = await mark(s.id, 1080, 330, '#5c5c60'), p = await sharp(at(pic)).trim().resize({ width: 800, height: 400, fit: 'inside' }).toBuffer({ resolveWithObject: true }); return [{ input: n.input, left: Math.round((W - n.w) / 2), top: Math.round(262 - n.h / 2) }, { input: p.data, left: Math.round((W - p.info.width) / 2), top: H - 62 - p.info.height }]; }); for (const f of SHOP) await shop(s.id, pic, f); }
  const close = new Map(C.shoes.flatMap((s) => s.close.map((n) => [n, s.id])));
  for (const [n, m] of Object.entries(C.media)) {
    const s = C.shoes.find((x) => x.id === m.of), pic = m.type === 'photo' ? `public/media/foto/${n}.webp` : `public/media/reel/${n}.webp`, who = s?.id ?? 'prb', wide = m.w / m.h > 1.2, w = wide ? W : 560;
    // il reel a destra con il bordo inclinato del sito, a sinistra il nome della scarpa. Quelli larghi riempiono tutto
    await card(n, [pic, `src/assets/marks/${who}.svg`], async () => { const cut = `<svg width="${w}" height="${H}"><path d="M${wide ? 0 : LEAN} 0H${w}V${H}H0z"/></svg>`, p = await sharp(await sharp(at(pic)).resize(w, H, { fit: 'cover' }).toBuffer()).composite([{ input: Buffer.from(cut), blend: 'dest-in' }]).png().toBuffer(), k = await mark(who, 520, 190, '#f2f1ee'); return [{ input: p, left: W - w, top: 0 }, ...(wide ? [] : [{ input: k.input, left: 44, top: Math.round(H / 2 - k.h / 2) }])]; });
    page(`r/${n}`, close.has(n) ? `${close.get(n)}/#/${n}` : `#/s/motion/${n}`, s ? `${safe(s.name)} by PRB` : 'PRB, 3D printed footwear', s ? `${madeAs(s)}.` : COPY.bio, n, m.alt);
  }
  for (const f of fs.readdirSync(CACHE)) if (!used.has(f)) fs.unlinkSync(path.join(CACHE, f)); // immagini di contenuti tolti
  return C.shoes.length + Object.keys(C.media).length;
}
