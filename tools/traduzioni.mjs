// Che cosa resta da tradurre. Il sito nasce in inglese (copy.js, SCHEDA.txt, descrizioni di foto e video); le altre lingue stanno in src/strata/lang.
// Se un testo inglese cambia, la sua traduzione non vale piu': finche' non la si rifa' esce l'inglese, mai una frase vecchia. Lo stesso per le scarpe e i materiali nuovi.
// Come lo sa: lang/origine.json tiene, per ogni testo, l'impronta dell'inglese e quella delle traduzioni. Cambia solo l'inglese = traduzione vecchia (lang/vecchi.json, lo legge words.js). Cambiano tutte e due = rifatta, si segna quella nuova.
// Lo lancia aggiorna.mjs. A mano: node tools/traduzioni.mjs
import fs from 'node:fs'; import path from 'node:path'; import { createHash } from 'node:crypto'; import { pathToFileURL } from 'node:url';
const mark = (x) => createHash('sha1').update(JSON.stringify(x)).digest('hex').slice(0, 10), ONLY_EN = ['mm', 'colon']; // uguali in quasi tutte le lingue: chi non le ha usa quelle inglesi

export async function traduzioni(root, write = true) {
  const R = (f) => path.join(root, 'src/strata', f), json = (f, d) => (fs.existsSync(R(f)) ? JSON.parse(fs.readFileSync(R(f), 'utf8')) : d), load = async (f) => import(pathToFileURL(R(f)).href);
  const { COPY } = await load('copy.js'), { LANGS } = await load('langs.js'), G = await load('../guide/en.js'), C = json('content.json'), D = []; for (const l of Object.keys(LANGS).filter((x) => x !== 'en')) D.push([l, { ...(await load(`lang/${l}.js`)).default, guide: (await load(`../guide/${l}.js`)).default }]);
  // tutti i testi inglesi, uno per riga: nome -> testo
  const EN = { ...Object.fromEntries(Object.entries(COPY).filter(([k]) => !ONLY_EN.includes(k)).map(([k, v]) => ['copy/' + k, v])), ...Object.fromEntries(C.shoes.map((s) => ['shoes/' + s.id, [s.kind, s.tag, s.text, s.facts]])), ...Object.fromEntries(Object.entries(C.media).map(([n, m]) => ['media/' + n, m.alt])),
    ...Object.fromEntries([['index', G.INDEX], ['words', G.WORDS], ...G.GUIDES_EN.map(({ id, title, desc, short, h1, lead, parts, intro }) => [id, { title, desc, short, h1, lead, parts, intro }])].map(([k, v]) => ['guide/' + k, v])) }; // le guide non hanno l'inglese di riserva: finche' non si rifanno restano com'erano
  const was = json('lang/origine.json', {}), now = {}, old = [], none = [];
  for (const [k, text] of Object.entries(EN)) {
    const [kind, id] = k.split('/'), T = D.map(([, d]) => d[kind]?.[id]), e = mark(text), t = mark(T); if (T.some((x) => x === undefined)) { none.push(k); if (T.every((x) => x === undefined)) continue; }
    const [e0, t0] = was[k] ?? []; if (!e0 || t !== t0) now[k] = [e, t]; else { now[k] = [e0, t0]; if (e !== e0) old.push(k); }
  }
  if (write) { fs.writeFileSync(R('lang/origine.json'), `{\n${Object.entries(now).map(([k, v]) => ` ${JSON.stringify(k)}: ${JSON.stringify(v)}`).join(',\n')}\n}\n`); fs.writeFileSync(R('lang/vecchi.json'), JSON.stringify(old) + '\n'); }
  // a parole, per chi lancia AGGIORNA SITO
  const all = [...old, ...none], shoes = all.filter((k) => k.startsWith('shoes/')).map((k) => C.shoes.find((s) => 'shoes/' + s.id === k).name), pics = all.filter((k) => k.startsWith('media/')).length, guides = all.filter((k) => k.startsWith('guide/')).length, rest = all.length - shoes.length - pics - guides, say = [];
  if (shoes.length) say.push(`il testo di ${shoes.join(', ')}`); if (pics) say.push(pics === 1 ? 'la descrizione di una foto o di un video' : `le descrizioni di ${pics} foto e video`); if (guides) say.push(guides === 1 ? 'una guida (per ora resta quella di prima)' : `${guides} guide (per ora restano quelle di prima)`); if (rest) say.push(rest === 1 ? 'una frase del sito' : `${rest} frasi del sito`);
  return { old, none, note: say.length ? `Da tradurre: ${say.join(', ')}. Per ora nelle altre lingue esce in inglese. Scrivi a Claude: "traduci i testi nuovi del sito".` : '' };
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) { const r = await traduzioni(path.join(import.meta.dirname, '..')); console.log(r.note || 'Tutto tradotto.', [...r.old, ...r.none].join(' ')); }
