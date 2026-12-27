// L'aiutante dell'app. Fa due cose: permette ai browser di installare il sito come app e, solo a chi l'ha installata, tiene una copia dei file per aprirla senza connessione.
// Chi guarda il sito nel browser non scarica niente in piu' e non passa da qui. VERSION, FILES (file -> impronta del contenuto) e MORE (gli stessi, ma di una lingua sola) li scrive vite.config.js a ogni compilazione.
// Per spegnerlo: pubblicare un sw.js che contiene solo  self.registration.unregister()
const VERSION = '__VERSION__', FILES = __FILES__, MORE = __MORE__, NAME = `prb-${VERSION}`, HOME = new URL('./', self.registration.scope).href, url = (f) => new URL(f, HOME).href, ALL = Object.keys(Object.assign({}, FILES, ...Object.values(MORE))), KNOWN = new Set(ALL.map(url)), PAGES = new Set(ALL.filter((f) => !f || f.endsWith('/')).map(url)), LIST = url('files'); // PAGES: quella di partenza e una per scarpa, in ogni lingua
const find = (u, cacheName = NAME) => caches.match(u, { cacheName }), copies = async () => (await caches.keys()).filter((k) => k.startsWith('prb-'));

// La copia intera, o niente: i file di tutti, piu' quelli delle lingue in cui l'app e' stata aperta. Quello che non e' cambiato si prende dalla copia di prima, senza riscaricarlo. L'elenco si scrive per ultimo: se c'e', la copia e' completa
let busy = Promise.resolve(); const keep = (lang) => (busy = busy.catch(() => {}).then(() => fill(lang)));
async function fill(lang) {
  let old = null, had = {}; for (const k of await copies()) { const l = old !== NAME && await find(LIST, k); if (l) { old = k; had = await l.json(); } }
  const want = Object.assign({}, FILES, ...Object.keys(MORE).filter((l) => l === lang || `${l}/` in had).map((l) => MORE[l])); if (old === NAME && Object.keys(want).every((f) => f in had)) return;
  const now = await caches.open(NAME); try {
    await Promise.all(Object.entries(want).map(async ([f, mark]) => { const u = url(f), same = old && had[f] === mark && await find(u, old); if (same) return old === NAME || now.put(u, same); const r = await fetch(u, { cache: f.startsWith('assets/') ? 'default' : 'no-cache' }); if (r.status !== 200) throw new Error(`${r.status} ${f}`); await now.put(u, r); }));
    await now.put(LIST, new Response(JSON.stringify(want), { headers: { 'Content-Type': 'application/json' } }));
  } catch (e) { if (old !== NAME) await caches.delete(NAME); throw e; }
}

// sito aggiornato: se una copia c'era gia', quella nuova si prepara qui e quella vecchia se ne va solo dopo. Finche' l'app e' aperta resta tutto com'e'
self.addEventListener('install', (e) => e.waitUntil(copies().then((l) => (l.length ? keep() : null))));
self.addEventListener('activate', (e) => e.waitUntil((async () => { if (await find(LIST)) for (const k of await copies()) if (k !== NAME) await caches.delete(k); await self.clients.claim(); })()));
self.addEventListener('message', (e) => { if (e.data === 'keep' || e.data?.keep) e.waitUntil(keep(e.data.keep).then(look, () => {})); });

let kept = null; const look = () => find(LIST).then((r) => { kept = !!r; }), looked = look(); // false = non c'e' nessuna copia: i file passano senza essere toccati
// la pagina: sempre quella nuova, quindi un aggiornamento si vede subito. Senza rete, o se la rete non risponde in 4 secondi, si apre la copia. Senza rete e in una lingua mai aperta nell'app si torna a quella inglese, che c'e' sempre (#stay: lo script in testa alla pagina non la cambia). Se il sito cambia indirizzo (un dominio suo), si va a quello nuovo
const page = async (u) => { const copy = await find(u), net = fetch(u, { cache: 'no-cache' }).then((r) => (r.redirected ? Response.redirect(r.url) : r.ok ? r : copy ?? r)); return copy ? Promise.race([net.catch(() => copy), new Promise((ok) => setTimeout(ok, 4000, copy))]) : net.catch((e) => { if (u === HOME) throw e; return Response.redirect(`${HOME}#stay`); }); };
// foto e copertine: si tengono man mano che si guardano. I video no, pesano troppo
const picture = async (e, u) => { const r = await find(u); if (r) return r; const n = await fetch(e.request); if (n.status === 200) { const c = n.clone(); e.waitUntil(caches.open(NAME).then((k) => k.put(u, c)).catch(() => {})); } return n; };
self.addEventListener('fetch', (e) => {
  const q = e.request, u = q.url.split(/[?#]/)[0].replace(/\/index\.html$/, '/'), go = q.mode === 'navigate', pic = u.startsWith(HOME + 'media/') && u.endsWith('.webp'); if (kept === false || q.method !== 'GET' || q.headers.has('range') || (go ? !PAGES.has(u) : !pic && !KNOWN.has(u))) return;
  e.respondWith(looked.then(() => (!kept ? fetch(q) : go ? page(u) : KNOWN.has(u) ? find(u).then((r) => r || fetch(q)) : picture(e, u))));
});
