import { defineConfig } from 'vite';
import { resolve } from 'node:path';
import fs from 'node:fs';
import { createHash } from 'node:crypto';
import { condividi } from './tools/condividi.mjs';
import { fillHome, pagine } from './tools/pagine.mjs';
const r = (p) => resolve(import.meta.dirname, p);
const pages = Object.fromEntries([['prb', 'index.html'], ['v3', 'v3/index.html'], ['notfound', '404.html']].filter(([, f]) => fs.existsSync(r(f))).map(([k, f]) => [k, r(f)]));
// index.html e' il sito (Strata). v3/ e' Gomma: ferma, solo da guardare come riferimento.
// Titoli e testo per Google (tools/pagine.mjs) e la guardia: se dopo 8 secondi c'e' ancora solo quel testo (un file saltato dal server) la pagina si ricarica una volta, poi lo dice e il testo resta li' da leggere.
const guard = { name: 'guardia', transformIndexHtml: { order: 'post', handler: (html, ctx) => (resolve(ctx.filename) === r('index.html') ? fillHome(html, import.meta.dirname).replace('</body>', `  <script>addEventListener('load',function(){setTimeout(function(){if(!document.querySelector('.raw'))return;if(!(history.state&&history.state.again)){history.replaceState(Object.assign({},history.state,{again:1}),'');location.reload();return}var p=document.createElement('p');p.setAttribute('role','alert');p.style.cssText='position:relative;z-index:9;margin:0;padding:96px 24px;font:18px/1.5 sans-serif;color:#111;background:#fff';p.innerHTML='The site didn’t load all the way. <a href="">Try again</a>, or go to <a href="https://www.zellerfeld.com/creators/astrothunder">Zellerfeld</a> or <a href="https://www.instagram.com/prb.footwear/">Instagram</a>.';var l=document.querySelector('.load');if(l)l.remove();document.body.prepend(p)},8000)})</script>\n</body>`) : html) } };
// Modelli 3D e foto di "Next one" tengono lo stesso nome anche quando cambiano: sul sito gli si aggiunge l'impronta del contenuto (ja1pur.hi.glb diventa ja1pur.hi.3f9a1c.glb).
// File nuovo, nome nuovo: ne' il browser ne' l'app possono mostrare quello di prima. Reel e foto di CERNITA l'impronta ce l'hanno gia' nel nome.
const print = (b) => createHash('sha1').update(b).digest('hex').slice(0, 8), stamped = (f) => (marks[f] ? f.replace(/(\.\w+)$/, `.${marks[f]}$1`) : f); let marks = {};
const stamp = { name: 'impronte', resolveId: (id) => (id === 'virtual:impronte' ? '\0' + id : null), load: (id) => (id === '\0virtual:impronte' ? `export default ${JSON.stringify(marks)}` : null),
  configResolved(c) { if (c.command === 'build') marks = Object.fromEntries(['models', 'media/row'].flatMap((d) => fs.readdirSync(r('public/' + d)).filter((f) => /\.(glb|bin|avif|webp)$/.test(f)).map((f) => [`${d}/${f}`, print(fs.readFileSync(r(`public/${d}/${f}`))).slice(0, 6)]))); },
  writeBundle(o) { for (const f of Object.keys(marks)) { fs.mkdirSync(resolve(o.dir, f, '..'), { recursive: true }); fs.copyFileSync(r('public/' + f), resolve(o.dir, stamped(f))); if (!pages.v3 || !f.startsWith('models/')) fs.rmSync(resolve(o.dir, f), { force: true }); } } }; // Gomma cerca ancora i modelli col nome semplice: finche' c'e', restano anche quelli
// L'app: scrive sw.js (da src/strata/sw.js) con l'elenco dei file che servono per aprirla senza connessione. Niente video e niente foto: quelle si tengono man mano che si guardano
const app = { name: 'app', apply: 'build', enforce: 'post', writeBundle: { order: 'post', handler(o, bundle) {
  const files = {}, built = (f) => { if (files[f] === undefined) files[f] = print(fs.readFileSync(resolve(o.dir, f))); }, seen = new Set();
  const walk = (f) => { const c = bundle[f]; if (!c || seen.has(f)) return; seen.add(f); built(f); for (const x of [...(c.viteMetadata?.importedCss ?? []), ...(c.viteMetadata?.importedAssets ?? [])]) if (!/-(latin-ext|vietnamese)-/.test(x)) built(x); [...(c.imports ?? []), ...(c.dynamicImports ?? [])].forEach(walk); };
  for (const d of ['', ...pagine(import.meta.dirname, o.dir)]) files[d] = print(fs.readFileSync(resolve(o.dir, d + 'index.html'))); // la pagina di partenza e quella di ogni scarpa
  walk(Object.values(bundle).find((c) => c.isEntry && c.name === 'prb').fileName);
  const { shoes } = JSON.parse(fs.readFileSync(r('src/strata/content.json'), 'utf8')), pub = ['icon.svg', 'app.webmanifest', 'app/icon-192.png', ...shoes.flatMap((s) => [...['hi.glb', 'lo.glb', 'xs.glb', 'cage.bin', 'nor.avif', 'aux.avif', 'nor-s.avif', 'aux-s.avif'].map((x) => `models/${s.id}.${x}`), `media/row/${s.id}-${s.color}.webp`, `media/row/${s.id}-${s.color}-m.webp`])]; for (const f of pub) if (fs.existsSync(r('public/' + f))) files[stamped(f)] = print(fs.readFileSync(r('public/' + f)));
  const list = JSON.stringify(files), code = fs.readFileSync(r('src/strata/sw.js'), 'utf8').replace('__VERSION__', print(list)).replace('__FILES__', () => list); fs.writeFileSync(resolve(o.dir, 'sw.js'), code);
} } };
// I link del tasto Share, con la loro anteprima, e le foto da negozio per Google
let out; const share = { name: 'condividi', apply: 'build', configResolved(c) { out = resolve(c.root, c.build.outDir); }, async writeBundle() { await condividi(import.meta.dirname, out); } };
export default defineConfig({ base: './', plugins: [guard, stamp, app, share], server: { port: 5173, strictPort: true }, preview: { port: 4173, strictPort: true }, build: { target: 'es2022', assetsInlineLimit: 2048, chunkSizeWarningLimit: 1200, rollupOptions: { input: pages } } });
