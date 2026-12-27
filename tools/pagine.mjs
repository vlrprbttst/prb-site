// Le pagine che legge Google: quella di partenza e una vera per ogni scarpa (/ja1pur/). E' sempre lo stesso sito, ma ognuna ha il suo titolo, la sua descrizione, i suoi dati e il suo testo gia' scritto dentro.
// Quel testo serve a chi non apre il 3D (Google non lo apre) e a chi ha JavaScript spento. Resta sotto al caricamento: appena il sito parte lascia il posto alla pagina vera, che dice le stesse cose.
// La usa vite.config.js, non va lanciata a mano. Scrive anche sitemap.xml (la mappa per Google) e robots.txt. Date in src/strata/pages.json: cambiano solo quando cambia la pagina
import fs from 'node:fs'; import path from 'node:path'; import { createHash } from 'node:crypto';
import { COPY } from '../src/strata/copy.js'; import { SITE, LINKS } from '../src/strata/owner.js'; import { titleOf, textOf, homeText, madeAs, plain } from '../src/strata/seo.js';
const colors = (p) => (p.colors ?? Object.keys(COPY.colors)).map((c) => COPY.colors[c]).join(', ');
const attr = (s) => s.replace(/&(?!\w+;)/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;'), text = (s) => plain(s).replace(/&lt;/g, '<').replace(/&quot;/g, '"').replace(/&amp;/g, '&'); // text = senza codici, per i dati
const big = (s) => s[0].toUpperCase() + s.slice(1), when = (p) => (p.status === 'live' ? `€${p.price}` : big(COPY[p.status].toLowerCase())); // "€189", "Coming soon"
const ORG = { '@type': 'Organization', '@id': SITE + '#prb', name: 'PRB Footwear', alternateName: 'PRB', url: SITE, logo: { '@type': 'ImageObject', url: SITE + 'app/icon-512.png', width: 512, height: 512 }, sameAs: [LINKS.instagram, LINKS.tiktok, LINKS.zellerfeld] };
const WEB = { '@type': 'WebSite', '@id': SITE + '#site', name: 'PRB Footwear', alternateName: ['PRB', 'prbfootwear.com'], url: SITE, inLanguage: 'en', publisher: { '@id': SITE + '#prb' } };
export const SHOP = [['1x1', 1200, 1200], ['4x3', 1200, 900], ['16x9', 1200, 675]], shopOf = (p) => SHOP.map(([k]) => `media/shop/${p.id}-${k}.jpg`); // le foto da negozio, le disegna condividi.mjs

const catalogue = (root) => JSON.parse(fs.readFileSync(path.join(root, 'src/strata/content.json'), 'utf8'));
const head = ({ title, desc, url, og, ogText, img, alt, data }) => `<title>${attr(title)}</title>
  <meta name="description" content="${attr(desc)}">
  <link rel="canonical" href="${url}">
  <meta name="robots" content="index, follow, max-image-preview:large">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="PRB Footwear">
  <meta property="og:url" content="${url}">
  <meta property="og:title" content="${attr(og)}">
  <meta property="og:description" content="${attr(ogText)}">
  <meta property="og:image" content="${SITE}${img}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="${attr(alt)}">
  <meta name="twitter:card" content="summary_large_image">
  <script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': data }).replace(/</g, '\\u003c')}</script>`;
const photo = (p, up) => `<noscript><img src="${up}${shopOf(p)[1]}" width="1200" height="900" alt="${attr(`${plain(p.name)}, ${madeAs(p)}, ${p.color}`)}" loading="lazy"></noscript>`; // solo senza JavaScript: chi apre il sito non la scarica
const list = (L, up) => `<ul>${L.map((p) => `<li><a href="${up}${p.id}/">${photo(p, up)}<b>${p.name}</b></a><br>${madeAs(p)}. ${p.tag} ${when(p)}</li>`).join('')}</ul>`;
const raw = (up, inside) => `<div class="raw"><p><a href="${up}">PRB Footwear</a></p><main>${inside}</main><p><a href="${LINKS.instagram}">Instagram</a> <a href="${LINKS.tiktok}">TikTok</a> <a href="${LINKS.zfHelp}">${COPY.zfHelp}</a></p></div>`;

function home(C) {
  const n = COPY.numbers[C.shoes.length] ?? C.shoes.length, title = titleOf({ name: 'home' }), desc = homeText(C.shoes, n);
  return { dir: '', images: ['media/og/prb.jpg'], head: head({ title, desc, url: SITE, og: title, ogText: desc, img: 'media/og/prb.jpg', alt: 'PRB Footwear', data: [ORG, WEB, { '@type': 'WebPage', '@id': SITE + '#page', url: SITE, name: title, description: desc, inLanguage: 'en', isPartOf: { '@id': WEB['@id'] }, about: { '@id': ORG['@id'] }, primaryImageOfPage: SITE + 'media/og/prb.jpg' }] }),
    raw: raw('./', `<h1>${COPY.bio}</h1><p>${COPY.heroSub.replace('{n}', n)}</p><h2>${COPY.collection}</h2>${list(C.shoes, './')}${COPY.manifesto.map((m) => `<h2>${m.t}</h2><p>${m.x}</p>`).join('')}<h2>${COPY.stepsTitle}</h2><ol>${COPY.steps.map((s) => `<li><b>${s.t}.</b> ${s.x}${s.more ? ' ' + COPY[s.more] : ''}</li>`).join('')}</ol><h2>${COPY.faqT}</h2>${COPY.faqItems.map((f) => `<h3>${f.q}</h3><p>${f.a}</p>`).join('')}<h2>${COPY.contactTitle}</h2><p>${COPY.contactText}</p>`) };
}
function shoe(p, C) {
  const url = `${SITE}${p.id}/`, name = plain(p.name), live = p.status === 'live', title = titleOf({ name: 'shoe' }, p), desc = textOf(p, live ? `${when(p)} on Zellerfeld.` : `${when(p)}.`), says = [p.text].flat(), shop = shopOf(p).map((f) => SITE + f), foto = p.close.filter((x) => C.media[x].type === 'photo').map((x) => `media/foto/${x}.webp`);
  const data = [{ '@type': 'WebPage', '@id': url + '#page', url, name: title, description: text(desc), inLanguage: 'en', isPartOf: { '@id': WEB['@id'] }, primaryImageOfPage: shop[0], breadcrumb: { '@id': url + '#path' } }, { '@type': 'BreadcrumbList', '@id': url + '#path', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'PRB Footwear', item: SITE }, { '@type': 'ListItem', position: 2, name, item: url }] }];
  // il prezzo per Google solo se si compra davvero: senza prezzo segnerebbe la scheda come sbagliata. Niente voti o recensioni: non ce ne sono
  if (live) data.push({ '@type': 'Product', '@id': url + '#shoe', name, description: text(says.join(' ')), image: shop, url, category: 'Shoes', material: 'TPU', color: colors(p), brand: { '@type': 'Brand', name: 'PRB Footwear' }, manufacturer: { '@type': 'Organization', name: 'Zellerfeld' }, offers: { '@type': 'Offer', url: p.buy, price: p.price, priceCurrency: 'EUR', availability: 'https://schema.org/InStock', itemCondition: 'https://schema.org/NewCondition', seller: { '@type': 'Organization', name: 'Zellerfeld' } } });
  return { dir: p.id + '/', images: [...shopOf(p), ...foto], head: head({ title, desc, url, og: `${name} by PRB`, ogText: `${p.tag} 3D printed in one piece.`, img: `media/link/${p.id}.jpg`, alt: `${name}, ${p.color}`, data }),
    raw: raw('../', `<h1>${p.name}</h1><p>${madeAs(p)}</p><p><b>${p.tag}</b></p>${photo(p, '../')}${says.map((x) => `<p>${x}</p>`).join('')}<p><b>${when(p)}</b> <a href="${live ? p.buy : LINKS.instagram}">${live ? COPY.buy : COPY.follow}</a></p><ul>${p.facts.map((f) => `<li>${f}</li>`).join('')}</ul><p>${COPY.color}: ${colors(p)}</p><h2>${COPY.all}</h2>${list(C.shoes.filter((o) => o.id !== p.id), '../')}`) };
}
// index.html: i due segnaposto diventano la testa e il testo della pagina di partenza
export const fillHome = (html, root) => { const h = home(catalogue(root)); return html.replace('<!--testa-->', () => h.head).replace('<!--testo-->', () => h.raw); };
// una cartella per scarpa, dalla pagina gia' compilata; poi mappa e robots. Torna le cartelle scritte
export function pagine(root, out) {
  const C = catalogue(root), H = home(C), all = C.shoes.map((p) => shoe(p, C)), page = fs.readFileSync(path.join(out, 'index.html'), 'utf8'), swap = (s, a, b) => { if (s.split(a).length !== 2) throw new Error('pagine.mjs: index.html non e\' come me lo aspetto'); return s.replace(a, () => b); };
  for (const p of all) { fs.mkdirSync(path.join(out, p.dir), { recursive: true }); fs.writeFileSync(path.join(out, p.dir, 'index.html'), swap(swap(page, H.head, p.head), H.raw, p.raw).replace(/(href|src)="\.\//g, '$1="../')); }
  const book = path.join(root, 'src/strata/pages.json'), was = fs.existsSync(book) ? JSON.parse(fs.readFileSync(book, 'utf8')) : {}, today = new Date().toLocaleDateString('sv-SE'), now = {}; for (const p of [H, ...all]) { const k = createHash('sha1').update(p.head + p.raw).digest('hex').slice(0, 10), o = was[p.dir]; now[p.dir] = o?.[0] === k ? o : [k, today]; }
  if (path.basename(out) === 'dist' && JSON.stringify(now) !== JSON.stringify(was)) fs.writeFileSync(book, `{\n${Object.entries(now).map(([d, v]) => `  ${JSON.stringify(d)}: ${JSON.stringify(v)}`).join(',\n')}\n}\n`); // le build di prova non contano
  fs.writeFileSync(path.join(out, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${[H, ...all].map((p) => `  <url><loc>${SITE}${p.dir}</loc><lastmod>${now[p.dir][1]}</lastmod>${p.images.map((f) => `<image:image><image:loc>${SITE}${f}</image:loc></image:image>`).join('')}</url>`).join('\n')}\n</urlset>\n`);
  fs.writeFileSync(path.join(out, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE}sitemap.xml\n`); return all.map((p) => p.dir);
}
