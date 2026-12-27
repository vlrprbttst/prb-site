// Titoli e descrizioni per Google e per la scheda del browser, in ogni lingua. Li usano il sito e tools/pagine.mjs (le pagine vere), quindi niente DOM.
// Si compongono da soli dal catalogo. kind = che scarpa e', al plurale ("slip-on sneakers"): la riga TIPO di SCHEDA.txt
// Nelle frasi: {kind} com'e', {Kind} con la maiuscola (in inglese a ogni parola, come si usa nei titoli)
const big = (s, all) => s.replace(all ? /(^|[\s-])(\w)/g : /(^)(\p{L})/u, (_, a, b) => a + b.toUpperCase()), fill = (s, v) => s.replace(/\{(\w+)\}/g, (_, k) => v[k] ?? '');
export const plain = (s) => s.replaceAll('\u00a0', ' ').replaceAll('\u200b', ''); // nei nomi lo spazio e' di quelli che non vanno a capo, nei titoli giapponesi e cinesi c'e' il segno di dove si puo' andare a capo: fuori dalla pagina non servono
// nei testi una parola puo' aprire un'altra scarpa: [slide](ja1pur-slide). to = da codice a indirizzo; senza, resta la parola
export const linked = (s, to) => s.replace(/\[([^\]]+)\]\(([\w-]+)\)/g, (_, w, id) => (to ? `<a href="${to(id)}">${w}</a>` : w));
export function seoOf(COPY, lang) {
  const kindOf = (p) => p.kind || 'shoes', K = (p) => ({ name: plain(p.name), kind: kindOf(p), Kind: big(kindOf(p), lang === 'en') });
  return {
    madeAs: (p) => fill(COPY.kind, K(p)), // "3D printed slip-on sneakers"
    titleOf: ({ name }, x) => plain(name === 'shoe' ? fill(COPY.metaShoe, K(x)) : name === 'home' ? COPY.metaTitle : `${name === 'legal' ? x.title : COPY.notFoundM} | PRB Footwear`),
    textOf: (p, end) => plain(fill(COPY.metaShoeText, { ...K(p), tag: p.tag, end })), // end = il prezzo, oppure quando esce
    homeText: (shoes) => { const k = [...new Set(shoes.map((p) => kindOf(p).split(' ').at(-1)))].filter((x) => x !== 'shoes'); return plain(fill(COPY.metaText, { kinds: k.length ? `: ${k.length > 1 ? `${k.slice(0, -1).join(', ')} and ${k.at(-1)}` : k[0]}` : '' })); }, // "slides, sneakers and sandals": solo in inglese, le altre lingue lo scrivono per intero
  };
}
