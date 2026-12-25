import { defineConfig } from 'vite';
import { resolve } from 'node:path';
import fs from 'node:fs';
const r = (p) => resolve(import.meta.dirname, p);
const pages = Object.fromEntries([['launcher', 'index.html'], ['v1', 'v1/index.html'], ['v2', 'v2/index.html'], ['v3', 'v3/index.html'], ['notfound', '404.html']].filter(([, f]) => fs.existsSync(r(f))).map(([k, f]) => [k, r(f)]));
export default defineConfig({ base: './', server: { port: 5173, strictPort: true }, preview: { port: 4173, strictPort: true }, build: { target: 'es2022', assetsInlineLimit: 2048, chunkSizeWarningLimit: 1200, rollupOptions: { input: pages } } });
