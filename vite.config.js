import { defineConfig } from 'vite';
import { resolve } from 'node:path';
import fs from 'node:fs';
import { createHash } from 'node:crypto';
import { condividi } from './tools/condividi.mjs';
import { voices, fillHome, fillLost, pagine } from './tools/pagine.mjs';
import { guide } from './tools/guide.mjs';
const r = (p) => resolve(import.meta.dirname, p);
const pages = { prb: r('index.html'), notfound: r('404.html') };
let V; const voice = () => (V ??= voices(import.meta.dirname)); // i testi in tutte le lingue
// Titoli e testo per Google (tools/pagine.mjs) e la guardia: se dopo 8 secondi c'e' ancora solo quel testo (un file saltato dal server) la pagina si ricarica una volta, poi lo dice e il testo resta li' da leggere.
const guard = { name: 'guardia', transformIndexHtml: { order: 'post', handler: async (html, ctx) => { const v = await voice(); return resolve(ctx.filename) === r('index.html') ? fillHome(html, v).replace('</body>', () => `  <script>addEventListener('load',function(){setTimeout(function(){if(!document.querySelector('.raw'))return;if(!(history.state&&history.state.again)){history.replaceState(Object.assign({},history.state,{again:1}),'');location.reload();return}var p=document.createElement('p');p.setAttribute('role','alert');p.style.cssText='position:relative;z-index:9;margin:0;padding:96px 24px;font:18px/1.5 sans-serif;color:#111;background:#fff';p.innerHTML=${v.en.pages[0].failed};var l=document.querySelector('.load');if(l)l.remove();document.body.prepend(p)},8000)})</script>\n</body>`) : fillLost(html, v); } } };
// Modelli 3D e foto di "Next one" tengono lo stesso nome anche quando cambiano: sul sito gli si aggiunge l'impronta del contenuto (ja1pur.hi.glb diventa ja1pur.hi.3f9a1c.glb).
// File nuovo, nome nuovo: ne' il browser ne' l'app possono mostrare quello di prima. Reel e foto di CERNITA l'impronta ce l'hanno gia' nel nome.
const print = (b) => createHash('sha1').update(b).digest('hex').slice(0, 8), stamped = (f) => (marks[f] ? f.replace(/(\.\w+)$/, `.${marks[f]}$1`) : f); let marks = {};
const stamp = { name: 'impronte', resolveId: (id) => (id === 'virtual:impronte' ? '\0' + id : null), load: (id) => (id === '\0virtual:impronte' ? `export default ${JSON.stringify(marks)}` : null),
  configResolved(c) { if (c.command === 'build') marks = Object.fromEntries(['models', 'media/row'].flatMap((d) => fs.readdirSync(r('public/' + d)).filter((f) => /\.(glb|bin|avif|webp)$/.test(f)).map((f) => [`${d}/${f}`, print(fs.readFileSync(r(`public/${d}/${f}`))).slice(0, 6)]))); },
  writeBundle(o) { for (const f of Object.keys(marks)) { fs.mkdirSync(resolve(o.dir, f, '..'), { recursive: true }); fs.copyFileSync(r('public/' + f), resolve(o.dir, stamped(f))); fs.rmSync(resolve(o.dir, f), { force: true }); } } };
// Le pagine di tutte le lingue, poi l'app: scrive sw.js (da src/strata/sw.js) con l'elenco dei file che servono per aprirla senza connessione. Quelli di una lingua sola (testi, caratteri, pagine) stanno a parte: l'app tiene solo le lingue in cui e' stata aperta.
// Niente video e niente foto: quelle si tengono man mano che si guardano
const app = { name: 'app', apply: 'build', enforce: 'post', writeBundle: { order: 'post', async handler(o, bundle) {
  const src = (c) => [c.facadeModuleId, ...(c.originalFileNames ?? [])].filter(Boolean).map((f) => f.replaceAll('\\', '/')), of = (f) => Object.values(bundle).find((c) => src(c).some((x) => x.endsWith('/' + f) || x === f))?.fileName, v = await voice(), codes = Object.keys(v).filter((l) => l !== 'en');
  // di ogni lingua: testi, foglio di stile, caratteri. I primi tre si chiamano subito dalla pagina, quello delle pagine legali solo se le si apre
  const mine = Object.fromEntries(codes.map((l) => [l, [`src/strata/lang/${l}.js`, `src/strata/lang/${l}.css`, `src/assets/fonts/${l}.woff2`, `src/assets/fonts/${l}-legal.woff2`].map(of)])); for (const l of codes) if (!mine[l][0]) throw new Error(`vite.config.js: non trovo i testi di "${l}" fra i file compilati`);
  const guides = await guide(import.meta.dirname, o.dir, v, { LATIN: of('archivo-latin-wdth-normal.woff2'), EXT: of('archivo-latin-ext-wdth-normal.woff2'), GRAIN: of('grain.webp'), stamped }); // le guide usano carattere, grana e foto del sito
  const dirs = pagine(import.meta.dirname, o.dir, v, Object.fromEntries(codes.map((l) => [l, mine[l].slice(0, 3).filter(Boolean)])), guides), page = (d) => [d, print(fs.readFileSync(resolve(o.dir, d + 'index.html')))], file = (f) => [f, print(fs.readFileSync(resolve(o.dir, f)))];
  const more = Object.fromEntries(codes.map((l) => [l, Object.fromEntries([...dirs[l].map(page), ...mine[l].filter(Boolean).map(file)])])), apart = new Set(Object.values(mine).flat());
  const files = Object.fromEntries(dirs.en.map(page)), built = (f) => { if (files[f] === undefined && !apart.has(f)) files[f] = file(f)[1]; }, seen = new Set(apart); // la pagina di partenza e quella di ogni scarpa
  const walk = (f) => { const c = bundle[f]; if (!c || seen.has(f)) return; seen.add(f); built(f); for (const x of [...(c.viteMetadata?.importedCss ?? []), ...(c.viteMetadata?.importedAssets ?? [])]) if (!/-(latin-ext|vietnamese)-/.test(x)) built(x); [...(c.imports ?? []), ...(c.dynamicImports ?? [])].forEach(walk); };
  walk(Object.values(bundle).find((c) => c.isEntry && c.name === 'prb').fileName);
  const { shoes } = JSON.parse(fs.readFileSync(r('src/strata/content.json'), 'utf8')), pub = ['icon.svg', 'app.webmanifest', 'app/icon-192.png', ...shoes.flatMap((s) => [...['hi.glb', 'lo.glb', 'xs.glb', 'cage.bin', 'nor.avif', 'aux.avif', 'nor-s.avif', 'aux-s.avif'].map((x) => `models/${s.id}.${x}`), `media/row/${s.id}-${s.color}.webp`, `media/row/${s.id}-${s.color}-m.webp`])]; for (const f of pub) if (fs.existsSync(r('public/' + f))) files[stamped(f)] = print(fs.readFileSync(r('public/' + f)));
  const list = JSON.stringify(files), extra = JSON.stringify(more), code = fs.readFileSync(r('src/strata/sw.js'), 'utf8').replace('__VERSION__', print(list + extra)).replace('__FILES__', () => list).replace('__MORE__', () => extra); fs.writeFileSync(resolve(o.dir, 'sw.js'), code);
} } };
// I link del tasto Share, con la loro anteprima, e le foto da negozio per Google
let out; const share = { name: 'condividi', apply: 'build', configResolved(c) { out = resolve(c.root, c.build.outDir); }, async writeBundle() { await condividi(import.meta.dirname, out); } };
export default defineConfig({ base: './', plugins: [guard, stamp, app, share], server: { port: 5173, strictPort: true }, preview: { port: 4173, strictPort: true }, build: { target: 'es2022', assetsInlineLimit: 2048, chunkSizeWarningLimit: 1200, rollupOptions: { input: pages } } });
