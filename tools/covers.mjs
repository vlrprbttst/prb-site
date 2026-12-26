// Anteprima del link (WhatsApp, Instagram): node tools/covers.mjs [scarpa]. BASE per un altro indirizzo.
import sharp from 'sharp'; import { launch } from './shot.mjs';
const base = process.env.BASE || 'http://localhost:5173/', shoe = process.argv[2] || 'ja1pur-slide', b = await launch(), p = await b.newPage(); await p.setViewport({ width: 1200, height: 630 });
await p.evaluateOnNewDocument(() => localStorage.setItem('prb.consent', JSON.stringify({ v: 1, at: Date.now(), ig: false }))); await p.goto(`${base}?shoe=${shoe}#/`, { waitUntil: 'load' }); await p.addStyleTag({ content: '.nav,.hero-b{visibility:hidden}' }); await p.waitForFunction(() => window.__prb && window.__prb.intro === 2, { timeout: 25000 }); await new Promise((z) => setTimeout(z, 700));
await sharp(await p.screenshot()).jpeg({ quality: 88, mozjpeg: true }).toFile('public/media/og/prb.jpg'); await b.close(); console.log('public/media/og/prb.jpg');
