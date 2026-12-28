// Le guide: pagine a parte per chi arriva da Google con una domanda (/guides/ e una cartella per guida; in spagnolo /es/guides/, e cosi' via). Leggere e ferme: niente 3D, niente cookie, niente statistiche. Sono uguali per tutti, persone e robot.
// GUIDES in owner.js decide: 'on' = su Google, nella mappa e con un link piccolo in fondo alla home; 'preview' = online ma chieste di non mettere su Google, senza nessun link: le apre solo chi sa l'indirizzo; 'off' = non ci sono.
// Testi in src/guide/<lingua>.js, aspetto in src/guide/guide.css. Nomi, prezzi, foto e stato delle scarpe arrivano dal catalogo: se cambiano in CERNITA cambiano anche qui. La chiama vite.config.js, non va lanciata a mano
import fs from 'node:fs'; import path from 'node:path'; import { createHash } from 'node:crypto'; import { pathToFileURL } from 'node:url';
import { SITE, LINKS, GUIDES } from '../src/strata/owner.js'; import { linked, plain } from '../src/strata/seo.js'; import { LANGS, day } from '../src/strata/langs.js'; import { INDEX, WORDS, GUIDES_EN } from '../src/guide/en.js'; import { ORG, WEB, LOCALE, attr, big, folder, tag, twins } from './pagine.mjs';

// Tutte le pagine, in ogni lingua, ancora da scrivere: le usa anche caratteri.mjs, che ne conta le lettere. kit: dove sono finiti caratteri, grana e foto dopo la compilazione (vite aggiunge un'impronta al nome)
export async function pages(root, V, kit) {
  const R = (f) => path.join(root, f), logo = fs.readFileSync(R('src/assets/marks/prb.svg'), 'utf8').trim(), sheet = fs.readFileSync(R('src/guide/guide.css'), 'utf8'), langs = Object.keys(LANGS);
  const T = { en: { index: INDEX, words: WORDS, ...Object.fromEntries(GUIDES_EN.map((g) => [g.id, g])) } }; for (const l of langs) T[l] ??= (await import(pathToFileURL(R(`src/guide/${l}.js`)))).default;
  // la tabella porta scritti i ruoli e le etichette: sul telefono si smonta in blocchi ma resta una tabella
  const table = (h) => h.replace(/<table>([\s\S]*?)<\/table>/g, (_, t) => { const names = [...t.matchAll(/<th scope="col">(.*?)<\/th>/g)].map((m) => m[1]); return `<table role="table">${t.replace('<thead>', '<thead role="rowgroup">').replace('<tbody>', '<tbody role="rowgroup">').replaceAll('<tr>', '<tr role="row">').replaceAll('<th scope="col">', '<th scope="col" role="columnheader">').replaceAll('<th scope="row">', '<th scope="row" role="rowheader">').replace(/<tr role="row"><th scope="row"[\s\S]*?<\/tr>/g, (r) => { let i = 0; return r.replace(/<td>(.*?)<\/td>/g, (_, x) => `<td role="cell" data-l="${names[i++]}"><span>${x}</span></td>`); }).replace('<td></td>', '<td role="cell"></td>')}</table>`; });

  return langs.flatMap((l) => {
    const { shoes, madeAs, when, law, comma, COPY } = V[l], W = T[l].words, at = LANGS[l].html, home = SITE + folder(l), by = (id) => shoes.find((p) => p.id === id), mine = GUIDES_EN.filter((g) => T[l][g.id]).map((g) => ({ ...g, ...T[l][g.id] }));
    const ruled = R(`src/guide/${l}.css`), css = (top) => ((fs.existsSync(ruled) ? fs.readFileSync(ruled, 'utf8') : '') + sheet).replace(/\/\*[\s\S]*?\*\//g, '').replace(/\s+/g, ' ').replace(/ ?([{};,]) ?/g, '$1').replace(/__(LATIN|EXT|GRAIN|FACE)__/g, (_, k) => top + (k === 'FACE' ? kit.face[l] : kit[k])).trim();
    // i prezzi di adesso: {ja1pur} = di quella scarpa, {slides} = di tutte le nostre in vendita, dalla meno cara alla piu' cara. Se non ce n'e' piu' nessuna in vendita se ne va la frase intera, non resta un buco
    const price = (code) => { const L = V.en.shoes.filter((p) => p.status === 'live' && (p.id === code || p.kind?.endsWith(code))).sort((a, b) => a.price - b.price).map(when); return !L.length ? '' : L[0] === L.at(-1) ? L[0] : W.range.replace('{a}', L[0]).replace('{b}', L.at(-1)); };
    const priced = (s) => s.replace(/[^.!?。？؟<>]*\{\w[^.!?。？؟<>]*[.!?。？؟]\s*/g, (x) => { let gone = false; const y = x.replace(/\{([\w-]+)\}/g, (_, c) => { const v = price(c); gone ||= !v; return v; }); return gone ? '' : y; });
    const fill = (s, up) => linked(priced(s), (id) => (by(id) ? `${up}${id}/` : up)).replace(/ ?\[(\d+)\]/g, (_, n) => `<sup><a href="#s${n}" aria-label="${W.source.replace('{n}', n)}">${n}</a></sup>`);
    // up = da questa pagina alla home della sua lingua, top = alla cartella di partenza, dove stanno foto e caratteri
    const pic = (id, color, top, alt, more = '') => `<img src="${top}${kit.stamped(`media/row/${id}-${color}.webp`)}" width="1080" height="680" alt="${attr(alt)}"${more}>`, face = ([id, c], top, more) => pic(id, c, top, by(id) ? [plain(by(id).name), madeAs(by(id)), COPY.colors[c].toLowerCase()].join(comma) : '', more);
    const page = ({ rest, langs: has, title, desc, h1, img, data, main, index }) => {
      const dir = folder(l) + rest, deep = (d) => '../'.repeat(d.split('/').length - 1), up = deep(rest), top = deep(dir), url = SITE + dir, name = plain(h1), font = (f) => `\n  <link rel="preload" as="font" type="font/woff2" crossorigin href="${top}${f}">`;
      return { lang: l, dir, rest, langs: has, images: [img], html: `<!doctype html>
${tag(l)}
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <meta name="theme-color" content="#151517">
  <title>${attr(title)}</title>
  <meta name="description" content="${attr(desc)}">
  <link rel="canonical" href="${url}">
  ${twins(rest, has).map(([h, u]) => `<link rel="alternate" hreflang="${h}" href="${u}">`).join('\n  ')}
  <meta name="robots" content="${GUIDES === 'on' ? 'index, follow, max-image-preview:large' : 'noindex'}">
  <meta property="og:type" content="${index ? 'website' : 'article'}">
  <meta property="og:site_name" content="PRB Footwear">
  <meta property="og:locale" content="${LOCALE[l]}">
  <meta property="og:url" content="${url}">
  <meta property="og:title" content="${attr(name)}">
  <meta property="og:description" content="${attr(desc)}">
  <meta property="og:image" content="${SITE}${img}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="${attr(name)}">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="icon" href="${top}icon.svg" type="image/svg+xml">${font(kit.LATIN)}${kit.face[l] ? font(kit.face[l]) : ''}
  <style>${css(top)}</style>
  <script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': [ORG, WEB, ...data(url)] }).replace(/</g, '\\u003c')}</script>
</head>
<body>
<a class="skip" href="#main">${COPY.skip}</a>
<header class="top"><a href="${up}" aria-label="PRB, ${COPY.home}">${logo}</a><nav aria-label="${COPY.menu}"><a href="${up}">${W.shoes}</a><a href="${index ? './' : '../'}"${index ? ' aria-current="page"' : ''}>${COPY.guides}</a></nav></header>
<main id="main" tabindex="-1">
${main(up, top)}
</main>
<footer class="foot">${law.map(([k, t]) => `<a href="${up}#/legal/${k}">${t}</a>`).join('')}<a href="${LINKS.instagram}">Instagram</a><a href="${LINKS.tiktok}">TikTok</a><span>© 2026 PRB</span>
<nav aria-label="${COPY.language}">${has.map((o) => `<a href="${top}${folder(o)}${rest}" hreflang="${LANGS[o].html}" lang="${LANGS[o].html}"${o === l ? ' aria-current="true"' : ''}>${LANGS[o].name}</a>`).join('')}</nav></footer>
</body>
</html>
` };
    };
    const crumbs = (url, name) => ({ '@type': 'BreadcrumbList', '@id': url + '#path', itemListElement: [['PRB Footwear', home], [COPY.guides, home + 'guides/'], ...(name ? [[name, url]] : [])].map(([n, item], i) => ({ '@type': 'ListItem', position: i + 1, name: n, item })) }), web = (url, g) => ({ '@type': 'WebPage', '@id': url + '#page', url, name: g.title, description: priced(g.desc), inLanguage: at, isPartOf: { '@id': WEB['@id'] }, breadcrumb: { '@id': url + '#path' } });
    const cited = l === 'en' ? '' : ` hreflang="en" lang="en"${LANGS[l].rtl ? ' dir="ltr"' : ''}`; // le fonti sono in inglese, e restano col loro titolo

    const one = (g) => page({ rest: `guides/${g.id}/`, langs: langs.filter((o) => T[o][g.id]), title: g.title, desc: priced(g.desc), h1: g.h1, img: `media/link/${g.pic[0]}.jpg`,
      data: (url) => [web(url, g), crumbs(url, plain(g.h1)), { '@type': 'Article', '@id': url + '#article', headline: plain(g.h1), description: priced(g.desc), image: [`${SITE}media/link/${g.pic[0]}.jpg`, `${SITE}media/shop/${g.pic[0]}-4x3.jpg`], datePublished: g.day, dateModified: g.seen, inLanguage: at, author: { '@type': 'Organization', '@id': ORG['@id'], name: ORG.name, url: SITE }, publisher: { '@id': ORG['@id'] }, mainEntityOfPage: { '@id': url + '#page' }, citation: g.sources.map(([, u]) => u) }],
      main: (up, top) => `<article>
<header class="hero"><div><h1>${g.h1}</h1><p>${fill(g.lead, up)}</p></div>${face(g.pic, top, ' fetchpriority="high"')}</header>
${g.parts.map(([q, a]) => `<section class="part"><h2>${q}</h2><div>${table(fill(a, up))}</div></section>`).join('\n')}
<section class="shoes"><h2>${W.shoes}</h2>${g.intro ? `<p>${fill(g.intro, up)}</p>` : ''}<ul>${g.shoes.map(by).filter(Boolean).map((p) => `<li><a href="${up}${p.id}/">${pic(p.id, p.color, top, '', ' loading="lazy"')}<b>${p.name}</b></a><span>${big(madeAs(p))}</span><span>${when(p)}</span></li>`).join('')}</ul><a class="btn" href="${up}">${W.see}</a></section>
<section class="part src"><h2>${W.sources}</h2><div><ol>${g.sources.map(([n, u], i) => `<li id="s${i + 1}"><a href="${u}" rel="noopener"${cited}>${n}</a></li>`).join('')}</ol><p>${W.checked.replace('{date}', day(l, g.seen))}</p></div></section>
</article>
<section class="part more"><h2>${W.more}</h2><div><ul>${mine.filter((o) => o !== g).map((o) => `<li><a href="../${o.id}/">${o.h1}</a><span>${o.short}</span></li>`).join('')}</ul></div></section>` });
    const X = T[l].index, list = page({ rest: 'guides/', langs, index: true, ...X, img: 'media/og/prb.jpg', data: (url) => [{ ...web(url, X), '@type': 'CollectionPage' }, crumbs(url)],
      main: (up, top) => `<header class="hero plain"><h1>${X.h1}</h1><p>${X.lead}</p></header>\n<ul class="all">${mine.map((g) => `<li><a href="./${g.id}/">${pic(...g.pic, top, '')}<div><b>${g.h1}</b><span>${g.short}</span></div></a></li>`).join('')}</ul>` });
    return [list, ...mine.map(one)];
  });
}

// Le scrive nel sito compilato, coi loro caratteri (tools/caratteri.mjs: un file per lingua, con le sole lettere delle guide). Torna le pagine da mettere nella mappa
export async function guide(root, out, V, kit) {
  if (GUIDES === 'off') return []; const face = {};
  for (const l of Object.keys(LANGS)) { const f = path.join(root, `src/assets/fonts/${l}-guide.woff2`); if (!fs.existsSync(f)) continue; const b = fs.readFileSync(f); face[l] = `assets/${l}-guide.${createHash('sha1').update(b).digest('hex').slice(0, 8)}.woff2`; fs.writeFileSync(path.join(out, face[l]), b); }
  const made = await pages(root, V, { ...kit, face }); for (const p of made) { fs.mkdirSync(path.join(out, p.dir), { recursive: true }); fs.writeFileSync(path.join(out, p.dir, 'index.html'), p.html); }
  return GUIDES === 'on' ? made.map(({ html, ...p }) => ({ ...p, mark: html.replace(/<style>[\s\S]*?<\/style>|<link rel="preload"[^>]*>/g, '') })) : []; // mark: se cambia questo, per Google la pagina e' cambiata
}
