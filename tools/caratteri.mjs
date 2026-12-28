// Archivo, il carattere del sito, non ha giapponese, coreano, cinese e arabo. Qui si prendono i caratteri interi da dev/caratteri (gratuiti, licenza OFL: Noto Sans JP/KR/SC e Alexandria) e si tengono solo le lettere che il sito scrive davvero: da 38 MB a poche centinaia di KB.
// Per ogni lingua escono due file: uno per il sito e uno con le lettere che servono solo nelle pagine legali (si scarica se le si apre). Con loro il foglio di stile lang/<xx>.css, che dice al browser quali lettere stanno in quale.
// Le guide ne hanno uno loro (<xx>-guide.woff2 e src/guide/<xx>.css): chi arriva li' da Google scarica solo quelle lettere, non tutte quelle del sito.
// Lo lancia da solo aggiorna.mjs quando cambiano i testi. A mano: node tools/caratteri.mjs [--tutto]
import fs from 'node:fs'; import path from 'node:path'; import { createHash } from 'node:crypto'; import { pathToFileURL } from 'node:url';
import { COPY } from '../src/strata/copy.js'; import { words } from '../src/strata/words.js'; import { legalOf } from '../src/strata/legal.js'; import { LANGS } from '../src/strata/langs.js'; import { voices } from './pagine.mjs'; import { pages } from './guide.mjs';

const FACES = { ja: ['JP.ttf', 'PRB JA'], ko: ['KR.ttf', 'PRB KO'], zh: ['SC.ttf', 'PRB ZH'], ar: ['AR.ttf', 'PRB AR'] };
const FLAGS = 'node_modules/country-flag-emoji-polyfill/dist/TwemojiCountryFlags.woff2';
const WEIGHT = { wght: { min: 400, max: 830 } }; // i pesi usati dal sito
const LATIN = /[\u0000-\u024f\u2000-\u200a\u200b-\u200f\u2028-\u202f\u2066-\u2069\u20ac]/; // queste le scrive Archivo, o sono invisibili
const QUOTES = /[\u2014\u2018\u2019\u201c\u201d\u2026]/; // in cinese virgolette, puntini e lineetta sono larghi come una lettera: li fa il carattere cinese, davanti ad Archivo
const letters = (x) => new Set(JSON.stringify(x, (k, v) => (typeof v === 'function' ? undefined : v)).replace(/<[^>]*>/g, ' '));
const range = (cs) => { const n = [...cs].map((c) => c.codePointAt(0)).sort((a, b) => a - b), out = []; for (const x of n) { const l = out.at(-1); if (l && x === l[1] + 1) l[1] = x; else out.push([x, x]); } return out.map(([a, b]) => `U+${a.toString(16)}${a === b ? '' : `-${b.toString(16)}`}`).join(','); };
// quali lettere ha davvero un file .ttf (tabella cmap, formati 4 e 12)
function has(b) {
  const T = Object.fromEntries(Array.from({ length: b.readUInt16BE(4) }, (_, i) => [b.toString('latin1', 12 + i * 16, 16 + i * 16), b.readUInt32BE(20 + i * 16)])), at = T.cmap, set = new Set();
  for (let i = 0; i < b.readUInt16BE(at + 2); i++) {
    const s = at + b.readUInt32BE(at + 8 + i * 8), f = b.readUInt16BE(s);
    if (f === 12) for (let g = 0; g < b.readUInt32BE(s + 12); g++) for (let c = b.readUInt32BE(s + 16 + g * 12); c <= b.readUInt32BE(s + 20 + g * 12); c++) set.add(c);
    if (f === 4) { const n = b.readUInt16BE(s + 6) / 2; for (let k = 0; k < n; k++) for (let e = b.readUInt16BE(s + 14 + k * 2), c = b.readUInt16BE(s + 16 + n * 2 + k * 2); c <= e && c < 0xffff; c++) set.add(c); }
  }
  return set;
}

export async function caratteri(root, all = false) {
  const R = (...p) => path.join(root, ...p), out = R('src/assets/fonts'), book = R('src/strata/lang/caratteri.json'), was = fs.existsSync(book) ? JSON.parse(fs.readFileSync(book, 'utf8')) : {}, now = {}, said = []; fs.mkdirSync(out, { recursive: true });
  const { shoes } = JSON.parse(fs.readFileSync(R('src/strata/content.json'), 'utf8')), kit = async () => (await import('subset-font')).default;
  if (all || !fs.existsSync(path.join(out, 'flags.woff2'))) fs.copyFileSync(R(FLAGS), path.join(out, 'flags.woff2')); // le bandierine cosi' come sono: a ritagliarle si perdono i colori. 78 KB, li scarica solo chi non le ha gia' nel sistema (Windows)
  // un gruppo di file per volta (sito con pagine legali, oppure guide). Se le lettere sono quelle di prima non si rifa' niente. to = dove il foglio di stile trova il file
  const make = async (l, id, sets, sheet, to) => {
    const [file, name] = FACES[l], key = createHash('sha1').update(sets.map(([s]) => [...s].sort().join('')).join('|') + JSON.stringify(WEIGHT)).digest('hex').slice(0, 10); now[id] = key; if (was[id] === key && !all && fs.existsSync(path.join(out, `${l}${sets[0][1]}.woff2`))) return;
    if (!fs.existsSync(R('dev/caratteri', file))) { now[id] = was[id]; said.push(`${id}: i testi sono cambiati ma manca dev/caratteri/${file}, le lettere nuove usciranno col carattere del telefono`); return; }
    const src = fs.readFileSync(R('dev/caratteri', file)), got = has(src), lost = sets.flatMap(([s]) => [...s]).filter((c) => !got.has(c.codePointAt(0))); if (lost.length) said.push(`${id}: lettere che il carattere non ha: ${lost.join(' ')}`);
    const css = [], cut = await kit(); for (const [set, end] of sets) {
      if (!set.size) { fs.rmSync(path.join(out, `${l}${end}.woff2`), { force: true }); continue; }
      const has2 = [...set].filter((c) => got.has(c.codePointAt(0))), f = `${l}${end}.woff2`, b = await cut(src, has2.join(''), { targetFormat: 'woff2', variationAxes: WEIGHT }); fs.writeFileSync(path.join(out, f), b); said.push(`${l}${end}: ${has2.length} lettere, ${Math.round(b.length / 1024)} KB`);
      const face = (n, cs) => cs.length && css.push(`@font-face { font-family: '${n}'; src: url(${to(f)}) format('woff2'); font-weight: ${WEIGHT.wght.min} ${WEIGHT.wght.max}; font-display: swap; unicode-range: ${range(cs)}; }`);
      face(name, has2.filter((c) => !QUOTES.test(c))); face(`${name} P`, has2.filter((c) => QUOTES.test(c)));
    }
    fs.writeFileSync(R(sheet), `/* Lo scrive tools/caratteri.mjs: non si tocca a mano */\n${css.join('\n')}\n`);
  };
  const guides = await pages(root, await voices(root), { face: {}, stamped: (f) => f });
  for (const l of Object.keys(FACES)) {
    const D = (await import(pathToFileURL(R(`src/strata/lang/${l}.js`)))).default, W = words(l, COPY, D), L = legalOf(W, { legal: () => '' }), own = (s) => new Set([...s].filter((c) => !LATIN.test(c) && (l === 'zh' || !QUOTES.test(c)) && !/\s/.test(c)));
    const site = own(letters([W.COPY, shoes.map((p) => W.shoe(p))])), legal = own(letters(Object.values(L).map((p) => [p.title, p.html()]))); for (const c of site) legal.delete(c); if (legal.size < 20) { legal.forEach((c) => site.add(c)); legal.clear(); }
    await make(l, l, [[site, ''], [legal, '-legal']], `src/strata/lang/${l}.css`, (f) => `'../../assets/fonts/${f}'`);
    // di una guida contano le parole che si vedono, meno i nomi delle altre lingue in fondo: quelli li scrive il carattere del dispositivo
    const seen = guides.filter((p) => p.lang === l).map((p) => p.html.replace(/[\s\S]*<body>/, '').replace(/<a [^>]*hreflang="([\w-]+)"[^>]*>.*?<\/a>/g, (a, h) => (h === LANGS[l].html ? a : '')));
    await make(l, `${l}-guide`, [[own(letters(seen)), '-guide']], `src/guide/${l}.css`, () => '__FACE__');
  }
  fs.writeFileSync(book, JSON.stringify(now, null, 1) + '\n'); return said;
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) (await caratteri(path.join(import.meta.dirname, '..'), process.argv.includes('--tutto'))).forEach((x) => console.log(x));
