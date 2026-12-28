// Le guide: pagine a parte per chi arriva da Google con una domanda (/guides/ e una cartella per guida). Leggere e ferme: niente 3D, niente cookie, niente statistiche. Sono uguali per tutti, persone e robot.
// GUIDES in owner.js decide: 'on' = su Google, nella mappa e con un link piccolo in fondo alla home; 'preview' = online ma chieste di non mettere su Google, senza nessun link: le apre solo chi sa l'indirizzo; 'off' = non ci sono.
// Testi in src/guide/en.js, aspetto in src/guide/guide.css. Nomi, prezzi, foto e stato delle scarpe arrivano dal catalogo: se cambiano in CERNITA cambiano anche qui. La chiama vite.config.js, non va lanciata a mano
import fs from 'node:fs'; import path from 'node:path';
import { SITE, LINKS, GUIDES } from '../src/strata/owner.js'; import { linked, plain } from '../src/strata/seo.js'; import { day } from '../src/strata/langs.js'; import { INDEX, WORDS as T, GUIDES_EN } from '../src/guide/en.js'; import { ORG, WEB, attr } from './pagine.mjs';

// kit: dove sono finiti carattere, grana e foto dopo la compilazione (vite aggiunge un'impronta al nome). Torna le pagine da mettere nella mappa
export function guide(root, out, V, kit) {
  if (GUIDES === 'off') return []; const on = GUIDES === 'on', { shoes, madeAs, when, law, COPY } = V.en, by = (id) => shoes.find((p) => p.id === id), logo = fs.readFileSync(path.join(root, 'src/assets/marks/prb.svg'), 'utf8').trim(), sheet = fs.readFileSync(path.join(root, 'src/guide/guide.css'), 'utf8');
  const css = (up) => sheet.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\s+/g, ' ').replace(/ ?([{};,]) ?/g, '$1').replace(/__(LATIN|EXT|GRAIN)__/g, (_, k) => up + kit[k]).trim(), marks = (n) => `<sup><a href="#s${n}" aria-label="Source ${n}">${n}</a></sup>`;
  // un prezzo che non c'e' piu' non rompe la frase: "JA1PUR is no longer available", "is coming soon"
  const all = (kind) => { const L = shoes.filter((p) => p.status === 'live' && p.kind.endsWith(kind)).sort((a, b) => a.price - b.price).map(when); return !L.length ? 'no longer available' : L[0] === L.at(-1) ? L[0] : `${L[0]} to ${L.at(-1)}`; }; // {slides}: dalla meno cara alla piu' cara
  const cost = (id) => { const p = by(id); return !p ? all(id) : p.status === 'live' ? when(p) : when(p).toLowerCase(); }, costs = (L) => (L.length === 1 ? L[0] : new Set(L).size > 1 ? L.join(' and ') : L[0] + (/^€/.test(L[0]) ? ' each' : ''));
  const priced = (s) => s.replace(/\{([\w+-]+)\}/g, (_, ids) => costs(ids.split('+').map(cost))), fill = (s, up) => linked(priced(s), (id) => (by(id) ? `${up}${id}/` : up)).replace(/ ?\[(\d+)\]/g, (_, n) => marks(n));
  const pic = (id, color, up, alt, more = '') => `<img src="${up}${kit.stamped(`media/row/${id}-${color}.webp`)}" width="1080" height="680" alt="${attr(alt)}"${more}>`, face = ([id, c], up, more) => pic(id, c, up, by(id) ? `${plain(by(id).name)}, ${madeAs(by(id))}, ${COPY.colors[c].toLowerCase()}` : '', more);
  const page = ({ dir, title, desc, h1, img, data, main, index }) => {
    const up = '../'.repeat(dir.split('/').length - 1), url = SITE + dir, html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <meta name="theme-color" content="#151517">
  <title>${attr(title)}</title>
  <meta name="description" content="${attr(desc)}">
  <link rel="canonical" href="${url}">
  <meta name="robots" content="${on ? 'index, follow, max-image-preview:large' : 'noindex'}">
  <meta property="og:type" content="${index ? 'website' : 'article'}">
  <meta property="og:site_name" content="PRB Footwear">
  <meta property="og:locale" content="en_US">
  <meta property="og:url" content="${url}">
  <meta property="og:title" content="${attr(h1)}">
  <meta property="og:description" content="${attr(desc)}">
  <meta property="og:image" content="${SITE}${img}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="${attr(h1)}">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="icon" href="${up}icon.svg" type="image/svg+xml">
  <link rel="preload" as="font" type="font/woff2" crossorigin href="${up}${kit.LATIN}">
  <style>${css(up)}</style>
  <script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': [ORG, WEB, ...data(url)] }).replace(/</g, '\\u003c')}</script>
</head>
<body>
<a class="skip" href="#main">${T.skip}</a>
<header class="top"><a href="${up}" aria-label="PRB, ${T.home}">${logo}</a><nav aria-label="${COPY.menu}"><a href="${up}">${T.shoes}</a><a href="${index ? './' : '../'}"${index ? ' aria-current="page"' : ''}>${T.guides}</a></nav></header>
<main id="main" tabindex="-1">
${main(up)}
</main>
<footer class="foot">${law.map(([k, t]) => `<a href="${up}#/legal/${k}">${t}</a>`).join('')}<a href="${LINKS.instagram}">Instagram</a><a href="${LINKS.tiktok}">TikTok</a><span>© 2026 PRB</span></footer>
</body>
</html>
`;
    fs.mkdirSync(path.join(out, dir), { recursive: true }); fs.writeFileSync(path.join(out, dir, 'index.html'), html);
    return { dir, rest: dir, langs: ['en'], images: [img], mark: html.replace(/<style>[\s\S]*?<\/style>/, '') }; // langs: in che lingue c'e'
  };
  const crumbs = (url, name) => ({ '@type': 'BreadcrumbList', '@id': url + '#path', itemListElement: [['PRB Footwear', SITE], [T.guides, SITE + 'guides/'], ...(name ? [[name, url]] : [])].map(([n, item], i) => ({ '@type': 'ListItem', position: i + 1, name: n, item })) }), web = (url, g) => ({ '@type': 'WebPage', '@id': url + '#page', url, name: g.title, description: priced(g.desc), inLanguage: 'en', isPartOf: { '@id': WEB['@id'] }, breadcrumb: { '@id': url + '#path' } });
  // la tabella porta scritti i ruoli e le etichette: sul telefono si smonta in blocchi ma resta una tabella
  const table = (h) => h.replace(/<table>([\s\S]*?)<\/table>/g, (_, t) => { const names = [...t.matchAll(/<th scope="col">(.*?)<\/th>/g)].map((m) => m[1]); return `<table role="table">${t.replace('<thead>', '<thead role="rowgroup">').replace('<tbody>', '<tbody role="rowgroup">').replaceAll('<tr>', '<tr role="row">').replaceAll('<th scope="col">', '<th scope="col" role="columnheader">').replaceAll('<th scope="row">', '<th scope="row" role="rowheader">').replace(/<tr role="row"><th scope="row"[\s\S]*?<\/tr>/g, (r) => { let i = 0; return r.replace(/<td>(.*?)<\/td>/g, (_, x) => `<td role="cell" data-l="${names[i++]}"><span>${x}</span></td>`); }).replace('<td></td>', '<td role="cell"></td>')}</table>`; });

  const one = (g) => page({ dir: `guides/${g.id}/`, title: g.title, desc: priced(g.desc), h1: g.h1, img: `media/link/${g.pic[0]}.jpg`,
    data: (url) => [web(url, g), crumbs(url, g.h1), { '@type': 'Article', '@id': url + '#article', headline: g.h1, description: priced(g.desc), image: [`${SITE}media/link/${g.pic[0]}.jpg`, `${SITE}media/shop/${g.pic[0]}-4x3.jpg`], datePublished: g.day, dateModified: g.seen, inLanguage: 'en', author: { '@type': 'Organization', '@id': ORG['@id'], name: ORG.name, url: SITE }, publisher: { '@id': ORG['@id'] }, mainEntityOfPage: { '@id': url + '#page' }, citation: g.sources.map(([, u]) => u) }],
    main: (up) => `<article>
<header class="hero"><div><h1>${g.h1}</h1><p>${fill(g.lead, up)}</p></div>${face(g.pic, up, ' fetchpriority="high"')}</header>
${g.parts.map(([q, a]) => `<section class="part"><h2>${q}</h2><div>${table(fill(a, up))}</div></section>`).join('\n')}
<section class="shoes"><h2>${T.shoes}</h2>${g.intro ? `<p>${fill(g.intro, up)}</p>` : ''}<ul>${g.shoes.map(by).filter(Boolean).map((p) => `<li><a href="${up}${p.id}/">${pic(p.id, p.color, up, '', ' loading="lazy"')}<b>${p.name}</b></a><span>${madeAs(p)}</span><span>${when(p)}</span></li>`).join('')}</ul><a class="btn" href="${up}">${T.see}</a></section>
<section class="part src"><h2>${T.sources}</h2><div><ol>${g.sources.map(([n, u], i) => `<li id="s${i + 1}"><a href="${u}" rel="noopener">${n}</a></li>`).join('')}</ol><p>${T.checked} ${day('en', g.seen)}.</p></div></section>
</article>
<section class="part more"><h2>${T.more}</h2><div><ul>${GUIDES_EN.filter((o) => o !== g).map((o) => `<li><a href="../${o.id}/">${o.h1}</a><span>${o.short}</span></li>`).join('')}</ul></div></section>` });
  const list = page({ dir: 'guides/', index: true, title: INDEX.title, desc: INDEX.desc, h1: INDEX.h1, img: 'media/og/prb.jpg', data: (url) => [{ ...web(url, INDEX), '@type': 'CollectionPage' }, crumbs(url)],
    main: (up) => `<header class="hero plain"><h1>${INDEX.h1}</h1><p>${INDEX.lead}</p></header>\n<ul class="all">${GUIDES_EN.map((g) => `<li><a href="./${g.id}/">${pic(g.pic[0], g.pic[1], up, '')}<div><b>${g.h1}</b><span>${g.short}</span></div></a></li>`).join('')}</ul>` });
  const made = [list, ...GUIDES_EN.map(one)]; return on ? made : [];
}
