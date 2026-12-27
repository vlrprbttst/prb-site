import { defineConfig } from 'vite';
import { resolve } from 'node:path';
import fs from 'node:fs';
import { createHash } from 'node:crypto';
import { condividi } from './tools/condividi.mjs';
const r = (p) => resolve(import.meta.dirname, p), shoes = JSON.parse(fs.readFileSync(r('src/strata/content.json'), 'utf8')).shoes.length, COUNT = ['Zero', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve'][shoes] ?? shoes; // "Seven shoes" nella descrizione della pagina segue il catalogo
const pages = Object.fromEntries([['prb', 'index.html'], ['v3', 'v3/index.html'], ['notfound', '404.html']].filter(([, f]) => fs.existsSync(r(f))).map(([k, f]) => [k, r(f)]));
// index.html e' il sito (Strata). v3/ e' Gomma: ferma, solo da guardare come riferimento.
// Guardia: se dopo 8 secondi la pagina e' ancora vuota (file saltato dal server) ricarica una volta, poi lo dice.
const guard = { name: 'guardia', transformIndexHtml: { order: 'post', handler: (html, ctx) => (/index\.html$/.test(ctx.filename) ? html.replaceAll('Seven shoes', `${COUNT} shoes`).replace('</body>', `  <script>addEventListener('load',function(){setTimeout(function(){if(document.querySelector('h1'))return;if(!(history.state&&history.state.again)){history.replaceState(Object.assign({},history.state,{again:1}),'');location.reload();return}var p=document.createElement('p');p.setAttribute('role','alert');p.style.cssText='position:relative;z-index:9;margin:0;padding:96px 24px;font:18px/1.5 sans-serif;color:#111;background:#fff';p.innerHTML='The site didn’t load all the way. <a href="">Try again</a>, or go to <a href="https://www.zellerfeld.com/creators/astrothunder">Zellerfeld</a> or <a href="https://www.instagram.com/prb.footwear/">Instagram</a>.';var l=document.querySelector('.load');if(l)l.remove();document.body.prepend(p)},8000)})</script>\n</body>`) : html) } };
// L'app: scrive sw.js (da src/strata/sw.js) con l'elenco dei file che servono per aprirla senza connessione. Niente video e niente foto: quelle si tengono man mano che si guardano
const app = { name: 'app', apply: 'build', enforce: 'post', writeBundle: { order: 'post', handler(o, bundle) {
  const files = {}, print = (b) => createHash('sha1').update(b).digest('hex').slice(0, 8), built = (f) => { if (files[f] === undefined) files[f] = print(fs.readFileSync(resolve(o.dir, f))); }, seen = new Set();
  const walk = (f) => { const c = bundle[f]; if (!c || seen.has(f)) return; seen.add(f); built(f); for (const x of [...(c.viteMetadata?.importedCss ?? []), ...(c.viteMetadata?.importedAssets ?? [])]) if (!/-(latin-ext|vietnamese)-/.test(x)) built(x); [...(c.imports ?? []), ...(c.dynamicImports ?? [])].forEach(walk); };
  files[''] = print(fs.readFileSync(resolve(o.dir, 'index.html'))); walk(Object.values(bundle).find((c) => c.isEntry && c.name === 'prb').fileName);
  const { shoes } = JSON.parse(fs.readFileSync(r('src/strata/content.json'), 'utf8')), pub = ['icon.svg', 'app.webmanifest', 'app/icon-192.png', ...shoes.flatMap((s) => [...['hi.glb', 'lo.glb', 'xs.glb', 'cage.bin', 'nor.avif', 'aux.avif', 'nor-s.avif', 'aux-s.avif'].map((x) => `models/${s.id}.${x}`), `media/row/${s.id}-${s.color}.webp`, `media/row/${s.id}-${s.color}-m.webp`])]; for (const f of pub) if (fs.existsSync(r('public/' + f))) files[f] = print(fs.readFileSync(r('public/' + f)));
  const list = JSON.stringify(files), code = fs.readFileSync(r('src/strata/sw.js'), 'utf8').replace('__VERSION__', print(list)).replace('__FILES__', () => list); fs.writeFileSync(resolve(o.dir, 'sw.js'), code);
} } };
// I link del tasto Share, con la loro anteprima: una paginetta per scarpa, reel e foto
let out; const share = { name: 'condividi', apply: 'build', configResolved(c) { out = resolve(c.root, c.build.outDir); }, async writeBundle() { await condividi(import.meta.dirname, out); } };
export default defineConfig({ base: './', plugins: [guard, app, share], server: { port: 5173, strictPort: true }, preview: { port: 4173, strictPort: true }, build: { target: 'es2022', assetsInlineLimit: 2048, chunkSizeWarningLimit: 1200, rollupOptions: { input: pages } } });
