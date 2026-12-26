import { defineConfig } from 'vite';
import { resolve } from 'node:path';
import fs from 'node:fs';
const r = (p) => resolve(import.meta.dirname, p);
const pages = Object.fromEntries([['prb', 'index.html'], ['v3', 'v3/index.html'], ['notfound', '404.html']].filter(([, f]) => fs.existsSync(r(f))).map(([k, f]) => [k, r(f)]));
// index.html e' il sito (Strata). v3/ e' Gomma: ferma, solo da guardare come riferimento.
// Guardia: se dopo 8 secondi la pagina e' ancora vuota (file saltato dal server) ricarica una volta, poi lo dice.
const guard = { name: 'guardia', transformIndexHtml: { order: 'post', handler: (html, ctx) => (/index\.html$/.test(ctx.filename) ? html.replace('</body>', `  <script>addEventListener('load',function(){setTimeout(function(){if(document.querySelector('h1'))return;if(!(history.state&&history.state.again)){history.replaceState(Object.assign({},history.state,{again:1}),'');location.reload();return}var p=document.createElement('p');p.setAttribute('role','alert');p.style.cssText='position:relative;z-index:9;margin:0;padding:96px 24px;font:18px/1.5 sans-serif;color:#111;background:#fff';p.innerHTML='The site didn’t load all the way. <a href="">Try again</a>, or go to <a href="https://www.zellerfeld.com/creators/astrothunder">Zellerfeld</a> or <a href="https://www.instagram.com/prb.footwear/">Instagram</a>.';var l=document.querySelector('.load');if(l)l.remove();document.body.prepend(p)},8000)})</script>\n</body>`) : html) } };
export default defineConfig({ base: './', plugins: [guard], server: { port: 5173, strictPort: true }, preview: { port: 4173, strictPort: true }, build: { target: 'es2022', assetsInlineLimit: 2048, chunkSizeWarningLimit: 1200, rollupOptions: { input: pages } } });
