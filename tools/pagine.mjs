// Le pagine che legge Google: quella di partenza e una vera per ogni scarpa (/ja1pur/), in ogni lingua (/es/, /es/ja1pur/). E' sempre lo stesso sito, ma ognuna ha il suo titolo, la sua descrizione, i suoi dati e il suo testo gia' scritto dentro.
// Quel testo serve a chi non apre il 3D (Google non lo apre) e a chi ha JavaScript spento. Resta sotto al caricamento: appena il sito parte lascia il posto alla pagina vera, che dice le stesse cose.
// Le pagine senza lingua nell'indirizzo sono in inglese e hanno in testa lo script che sceglie: chi si collega da un paese che ne parla un'altra finisce subito su quella (GO qui sotto, regole in langs.js).
// La usa vite.config.js, non va lanciata a mano. Scrive anche sitemap.xml (la mappa per Google) e robots.txt. Date in src/strata/pages.json: cambiano solo quando cambia la pagina
import fs from 'node:fs'; import path from 'node:path'; import { createHash } from 'node:crypto'; import { pathToFileURL } from 'node:url';
import { COPY as EN } from '../src/strata/copy.js'; import { SITE, LINKS, GUIDES } from '../src/strata/owner.js'; import { seoOf, linked, plain } from '../src/strata/seo.js'; import { words } from '../src/strata/words.js'; import { LANGS, KEY, ZONES, guess, money } from '../src/strata/langs.js'; import { legalOf } from '../src/strata/legal.js';
export const attr = (s) => s.replace(/&(?!\w+;)/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;'), text = (s) => plain(s).replace(/&lt;/g, '<').replace(/&quot;/g, '"').replace(/&amp;/g, '&'); // text = senza codici, per i dati
export const big = (s) => s[0].toUpperCase() + s.slice(1), folder = (l) => (l === 'en' ? '' : `${l}/`), LOCALE = { en: 'en_US', es: 'es_ES', fr: 'fr_FR', ja: 'ja_JP', ko: 'ko_KR', zh: 'zh_CN', ar: 'ar_AR' };
export const ORG = { '@type': 'Organization', '@id': SITE + '#prb', name: 'PRB Footwear', alternateName: 'PRB', url: SITE, logo: { '@type': 'ImageObject', url: SITE + 'app/icon-512.png', width: 512, height: 512 }, sameAs: [LINKS.instagram, LINKS.tiktok, LINKS.zellerfeld] };
export const WEB = { '@type': 'WebSite', '@id': SITE + '#site', name: 'PRB Footwear', alternateName: ['PRB', 'prbfootwear.com'], url: SITE, inLanguage: Object.values(LANGS).map((l) => l.html), publisher: { '@id': SITE + '#prb' } };
export const SHOP = [['1x1', 1200, 1200], ['4x3', 1200, 900], ['16x9', 1200, 675]], shopOf = (p) => SHOP.map(([k]) => `media/shop/${p.id}-${k}.jpg`); // le foto da negozio, le disegna condividi.mjs

const catalogue = (root) => JSON.parse(fs.readFileSync(path.join(root, 'src/strata/content.json'), 'utf8'));
// tutte le lingue di una stessa pagina, per Google. x-default = l'indirizzo senza lingua, che la sceglie da solo
export const twins = (rest, only) => (only?.length === 1 ? [] : [...Object.entries(LANGS).filter(([l]) => !only || only.includes(l)).map(([l, x]) => [x.html, SITE + folder(l) + rest]), ['x-default', SITE + rest]]); // only = le lingue che ci sono, se non sono tutte
const head = ({ lang, rest, title, desc, url, og, ogText, img, alt, data }) => `<title>${attr(title)}</title>
  <meta name="description" content="${attr(desc)}">
  <link rel="canonical" href="${url}">
  ${twins(rest).map(([l, u]) => `<link rel="alternate" hreflang="${l}" href="${u}">`).join('\n  ')}
  <meta name="robots" content="index, follow, max-image-preview:large">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="PRB Footwear">
  <meta property="og:locale" content="${LOCALE[lang]}">
  <meta property="og:url" content="${url}">
  <meta property="og:title" content="${attr(og)}">
  <meta property="og:description" content="${attr(ogText)}">
  <meta property="og:image" content="${SITE}${img}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="${attr(alt)}">
  <meta name="twitter:card" content="summary_large_image">
  <script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': data }).replace(/</g, '\\u003c')}</script>`;

// ---------- quello che cambia da una pagina all'altra oltre a testa e testo: lingua, verso, prime parole per chi usa uno screen reader, avviso se il caricamento si ferma
export const tag = (l) => `<html lang="${LANGS[l].html}"${LANGS[l].rtl ? ' dir="rtl"' : ''}>`; const skip = (C) => `<a class="skip" href="#main">${C.skip}</a>`, wait = (C) => `<span class="sr">${C.loading}</span></div>`;
export const failed = (C) => JSON.stringify(C.failed.replace('{zf}', `<a href="${LINKS.zellerfeld}">Zellerfeld</a>`).replace('{ig}', `<a href="${LINKS.instagram}">Instagram</a>`));
// la scelta fatta a mano nella tendina, se no il paese (dal fuso orario), se no inglese. Prima di tutto il resto: chi cambia lingua non vede passare l'inglese. I robot restano dove sono
const GO = (rest) => `<script>(function(){try{var s=null;try{s=localStorage.getItem('${KEY}')}catch(e){}var l=location.hash==='#stay'?'en':s||(/bot|crawl|spider|google|lighthouse/i.test(navigator.userAgent)?'en':(${guess.toString().replace(/\s*\n\s*/g, ' ')})(${JSON.stringify(ZONES)},Intl.DateTimeFormat().resolvedOptions().timeZone,navigator.languages||[navigator.language]));if(/^(${Object.keys(LANGS).filter((l) => l !== 'en').join('|')})$/.test(l)){document.documentElement.style.visibility='hidden';location.replace(new URL('${rest ? '../' : './'}'+l+'/${rest}',location.href).href+location.search+location.hash)}}catch(e){}})()</script>`;

// ---------- una lingua: la pagina di partenza e quelle delle scarpe
function speak(lang, D, C) {
  const W = words(lang, EN, D), COPY = W.COPY, { titleOf, textOf, homeText, madeAs } = seoOf(COPY, lang), shoes = C.shoes.map(W.shoe), at = LANGS[lang].html, root = SITE + folder(lang), stop = /ja|zh/.test(lang) ? '。' : '. ', deep = lang === 'en' ? '' : '../';
  const comma = { ja: '、', zh: '、', ar: '، ' }[lang] ?? ', ', colors = (p) => (p.colors ?? Object.keys(COPY.colors)).map((c) => COPY.colors[c]).join(comma), when = (p) => (p.status === 'live' ? money(lang, p.price) : big(COPY[p.status].toLowerCase())), named = (p) => `${plain(p.name)}${comma}${COPY.colors[p.color].toLowerCase()}`; // "€189", "Coming soon"
  // up = da questa pagina alla partenza della sua lingua; pic = alla cartella di partenza, dove stanno foto e modelli
  const photo = (p, pic) => `<noscript><img src="${pic}${shopOf(p)[1]}" width="1200" height="900" alt="${attr([plain(p.name), madeAs(p), COPY.colors[p.color].toLowerCase()].join(comma))}" loading="lazy"></noscript>`; // solo senza JavaScript: chi apre il sito non la scarica
  const list = (L, up) => `<ul>${L.map((p) => `<li><a href="${up}${p.id}/">${photo(p, up + deep)}<b>${p.name}</b></a><br>${madeAs(p)}${stop}${plain(p.tag)} ${when(p)}</li>`).join('')}</ul>`;
  const raw = (up, inside, rest) => `<div class="raw"><p><a href="${up}">PRB Footwear</a></p><main>${inside}</main><p><a href="${LINKS.instagram}">Instagram</a> <a href="${LINKS.tiktok}">TikTok</a> <a href="${LINKS.zfHelp}">${COPY.zfHelp}</a></p><p>${Object.entries(LANGS).map(([l, x]) => `<a href="${up}${deep}${folder(l)}${rest}" hreflang="${x.html}" lang="${x.html}">${x.name}</a>`).join(' ')}</p></div>`;
  const page = (o) => ({ lang, html: tag(lang), skip: skip(COPY), wait: wait(COPY), failed: failed(COPY), go: lang === 'en' ? GO(o.rest) : '', ...o, dir: folder(lang) + o.rest });

  const title = titleOf({ name: 'home' }), desc = homeText(shoes);
  const home = page({ rest: '', images: ['media/og/prb.jpg'], head: head({ lang, rest: '', title, desc, url: root, og: title, ogText: desc, img: 'media/og/prb.jpg', alt: 'PRB Footwear', data: [ORG, WEB, { '@type': 'WebPage', '@id': root + '#page', url: root, name: title, description: desc, inLanguage: at, isPartOf: { '@id': WEB['@id'] }, about: { '@id': ORG['@id'] }, primaryImageOfPage: SITE + 'media/og/prb.jpg' }] }),
    raw: raw('./', `<h1>${plain(COPY.bio)}</h1><p>${COPY.heroSub}</p><h2>${COPY.collection}</h2>${list(shoes, './')}${COPY.manifesto.map((m) => `<h2>${plain(m.t)}</h2><p>${m.x}</p>`).join('')}<h2>${plain(COPY.stepsTitle)}</h2><ol>${COPY.steps.map((s) => `<li><b>${s.t}${stop.trim()}</b> ${s.x}${s.more ? (LANGS[lang].gap ?? ' ') + COPY[s.more] : ''}</li>`).join('')}</ol><h2>${COPY.faqT}</h2>${COPY.faqItems.map((f) => `<h3>${plain(f.q)}</h3><p>${f.a}</p>`).join('')}<h2>${COPY.contactTitle}</h2><p>${COPY.contactText}</p>${GUIDES === 'on' ? `<p><a href="./guides/">${COPY.guides}</a></p>` : ''}`, '') });

  const shoe = (p) => {
    const url = `${root}${p.id}/`, name = plain(p.name), live = p.status === 'live', title = titleOf({ name: 'shoe' }, p), desc = textOf(p, live ? COPY.onZf.replace('{price}', when(p)) : when(p) + stop.trim()), says = [p.text].flat(), shop = shopOf(p).map((f) => SITE + f), foto = p.close.filter((x) => C.media[x].type === 'photo').map((x) => `media/foto/${x}.webp`);
    const data = [{ '@type': 'WebPage', '@id': url + '#page', url, name: title, description: text(desc), inLanguage: at, isPartOf: { '@id': WEB['@id'] }, primaryImageOfPage: shop[0], breadcrumb: { '@id': url + '#path' } }, { '@type': 'BreadcrumbList', '@id': url + '#path', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'PRB Footwear', item: root }, { '@type': 'ListItem', position: 2, name, item: url }] }];
    // il prezzo per Google solo se si compra davvero: senza prezzo segnerebbe la scheda come sbagliata. Niente voti o recensioni: non ce ne sono
    if (live) data.push({ '@type': 'Product', '@id': url + '#shoe', name, description: text(linked(says.join(' '))), image: shop, url, category: 'Shoes', material: 'TPU', color: colors(p), brand: { '@type': 'Brand', name: 'PRB Footwear' }, manufacturer: { '@type': 'Organization', name: 'Zellerfeld' }, offers: { '@type': 'Offer', url: p.buy, price: p.price, priceCurrency: 'EUR', availability: 'https://schema.org/InStock', itemCondition: 'https://schema.org/NewCondition', seller: { '@type': 'Organization', name: 'Zellerfeld' } } });
    return page({ rest: p.id + '/', images: [...shopOf(p), ...foto], head: head({ lang, rest: p.id + '/', title, desc, url, og: plain(COPY.by.replace('{name}', name)), ogText: `${plain(p.tag)} ${madeAs(p)}${stop.trim()}`, img: `media/link/${p.id}.jpg`, alt: named(p), data }),
      raw: raw('../', `<h1>${p.name}</h1><p>${madeAs(p)}</p><p><b>${plain(p.tag)}</b></p>${photo(p, '../' + deep)}${says.map((x) => `<p>${linked(x, (id) => `../${id}/`)}</p>`).join('')}<p><b>${when(p)}</b> <a href="${live ? p.buy : LINKS.instagram}">${live ? COPY.buy : COPY.follow}</a></p><ul>${p.facts.map((f) => `<li>${plain(f)}</li>`).join('')}</ul><p>${COPY.color}${COPY.colon}${colors(p)}</p><h2>${COPY.all}</h2>${list(shoes.filter((o) => o.id !== p.id), '../')}`, p.id + '/') });
  };
  return { COPY, pages: [home, ...shoes.map(shoe)], shoes, madeAs, when, comma, law: Object.entries(legalOf(W, { legal: () => '' })).map(([k, v]) => [k, v.title]) }; // da shoes in poi serve alle guide (guide.mjs)
}
export async function voices(root) { const C = catalogue(root), out = {}; for (const l of Object.keys(LANGS)) out[l] = speak(l, l === 'en' ? null : (await import(pathToFileURL(path.join(root, `src/strata/lang/${l}.js`)))).default, C); return out; }

// index.html: i segnaposto diventano la pagina di partenza in inglese
export const fillHome = (html, V) => { const h = V.en.pages[0]; return html.replace('<!--testa-->', () => h.head).replace('<!--testo-->', () => h.raw).replace('<!--lingua-->', () => h.go); };
// 404.html: una pagina sola, che si traduce da sola. Vale la lingua dell'indirizzo sbagliato, poi le stesse regole di sopra
export const fillLost = (html, V) => html.replace('/*testi*/', () => `var T=${JSON.stringify(Object.fromEntries(Object.entries(V).map(([l, { COPY: c }]) => [l, [LANGS[l].html, LANGS[l].rtl ? 'rtl' : 'ltr', c.notFoundM, plain(c.notFoundT), c.notFoundX, c.goHome]])))},K='${KEY}',Z=${JSON.stringify(ZONES)},guess=${guess.toString().replace(/\s*\n\s*/g, ' ')};`);

// una cartella per lingua e per scarpa, dalla pagina gia' compilata; poi mappa e robots. more = i file di ogni lingua (testi, stile, caratteri), da chiamare subito. guides = le guide da mettere nella mappa (guide.mjs). Torna le cartelle scritte, per lingua
export function pagine(root, out, V, more = {}, guides = []) {
  const [H, ...rest] = Object.values(V).flatMap((v) => v.pages), page = fs.readFileSync(path.join(out, 'index.html'), 'utf8'), swap = (s, a, b) => { if (a === b) return s; if (s.split(a).length !== 2) throw new Error('pagine.mjs: index.html non e\' come me lo aspetto: ' + a.slice(0, 80)); return s.replace(a, () => b); };
  const early = (l) => (more[l] ?? []).map((f) => (f.endsWith('.css') ? `<link rel="stylesheet" crossorigin href="./${f}">` : f.endsWith('.woff2') ? `<link rel="preload" as="font" type="font/woff2" crossorigin href="./${f}">` : `<link rel="modulepreload" crossorigin href="./${f}">`)).map((x) => `  ${x}\n`).join('');
  for (const p of rest) {
    let s = page; for (const k of ['html', 'head', 'raw', 'skip', 'wait', 'failed', 'go']) s = swap(s, H[k], p[k]);
    // gli indirizzi "./" della pagina di partenza valgono da li': qui si risale. Quelli del testo sono gia' giusti
    const up = '../'.repeat(p.dir.split('/').length - 1), [a, b] = s.split(p.raw), fix = (x) => x.replace(/(href|src)="\.\//g, `$1="${up}`);
    fs.mkdirSync(path.join(out, p.dir), { recursive: true }); fs.writeFileSync(path.join(out, p.dir, 'index.html'), fix(a.replace('</head>', () => `${early(p.lang)}</head>`)) + p.raw + fix(b));
  }
  const all = [H, ...rest, ...guides], book = path.join(root, 'src/strata/pages.json'), was = fs.existsSync(book) ? JSON.parse(fs.readFileSync(book, 'utf8')) : {}, today = new Date().toLocaleDateString('sv-SE'), now = {}; for (const p of all) { const k = createHash('sha1').update(p.mark ?? p.head + p.raw).digest('hex').slice(0, 10), o = was[p.dir]; now[p.dir] = o?.[0] === k ? o : [k, today]; }
  if (path.basename(out) === 'dist' && JSON.stringify(now) !== JSON.stringify(was)) fs.writeFileSync(book, `{\n${Object.entries(now).map(([d, v]) => `  ${JSON.stringify(d)}: ${JSON.stringify(v)}`).join(',\n')}\n}\n`); // le build di prova non contano
  fs.writeFileSync(path.join(out, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${all.map((p) => `  <url><loc>${SITE}${p.dir}</loc><lastmod>${now[p.dir][1]}</lastmod>${twins(p.rest, p.langs).map(([l, u]) => `<xhtml:link rel="alternate" hreflang="${l}" href="${u}"/>`).join('')}${p.images.map((f) => `<image:image><image:loc>${SITE}${f}</image:loc></image:image>`).join('')}</url>`).join('\n')}\n</urlset>\n`);
  fs.writeFileSync(path.join(out, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE}sitemap.xml\n`); return Object.fromEntries(Object.entries(V).map(([l, v]) => [l, v.pages.map((p) => p.dir)]));
}
