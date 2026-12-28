// Avvisa Bing, e gli altri motori che usano IndexNow, delle pagine nuove o cambiate. Google questo sistema non lo usa: rilegge la mappa da solo.
// La chiave e' il nome del file public/<32 cifre>.txt, che contiene la chiave stessa: prova che l'avviso arriva da chi ha il sito. Non e' un segreto. Si mandano solo gli indirizzi delle pagine, nient'altro.
// Lo chiama aggiorna.mjs quando il sito nuovo e' online. A mano: node tools/bing.mjs (le pagine cambiate dall'ultimo avviso), --tutte (tutte), --prova (dice quali e non manda niente)
import fs from 'node:fs'; import path from 'node:path'; import { pathToFileURL } from 'node:url';
const json = (f, d) => (fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, 'utf8')) : d);
export async function avvisa(root, site, { all = false, dry = false } = {}) {
  const key = fs.readdirSync(path.join(root, 'public')).find((f) => /^[0-9a-f]{32}\.txt$/.test(f))?.slice(0, 32); if (!key) return 'Bing: manca il file con la chiave in public, non lo avviso.';
  const book = path.join(root, 'node_modules/.cache/prb-bing.json'), was = json(book, {}), now = json(path.join(root, 'src/strata/pages.json'), {}), told = Object.entries(now).filter(([d, [mark]]) => all || was[d] !== mark).map(([d]) => site + d);
  if (!told.length) return 'Bing: nessuna pagina cambiata, non c\'è niente da dirgli.'; if (dry) return `Bing: gli direi di ${told.length} pagine.\n${told.join('\n')}`;
  const r = await fetch('https://api.indexnow.org/indexnow', { method: 'POST', headers: { 'content-type': 'application/json; charset=utf-8' }, body: JSON.stringify({ host: new URL(site).host, key, keyLocation: `${site}${key}.txt`, urlList: told }), signal: AbortSignal.timeout(20000) });
  if (r.status !== 200 && r.status !== 202) return `Bing: non ha preso l'avviso (risposta ${r.status}). Il sito è online lo stesso, riprova con la prossima pubblicazione.`; // 200 presa, 202 presa e controllera' la chiave
  fs.mkdirSync(path.dirname(book), { recursive: true }); fs.writeFileSync(book, JSON.stringify(Object.fromEntries(Object.entries(now).map(([d, [mark]]) => [d, mark])))); return `Bing: avvisato di ${told.length} ${told.length === 1 ? 'pagina' : 'pagine'}.`;
}
if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) { const { SITE } = await import('../src/strata/owner.js'), f = (x) => process.argv.includes(x); console.log(await avvisa(path.resolve(import.meta.dirname, '..'), SITE, { all: f('--tutte'), dry: f('--prova') })); }
