// Titoli e descrizioni per Google e per la scheda del browser. Li usano il sito e tools/pagine.mjs (le pagine vere), quindi niente DOM.
// Si compongono da soli dal catalogo. kind = che scarpa e', al plurale ("slip-on sneakers"): la riga TIPO di SCHEDA.txt
import { COPY } from './copy.js';
const big = (s) => s.replace(/(^|[\s-])(\w)/g, (_, a, b) => a + b.toUpperCase()), fill = (s, v) => s.replace(/\{(\w+)\}/g, (_, k) => v[k]), kindOf = (p) => p.kind || 'shoes';
export const plain = (s) => s.replaceAll('\u00a0', ' '); // nei nomi lo spazio e' di quelli che non vanno a capo: fuori dalla pagina non serve
// nei testi una parola puo' aprire un'altra scarpa: [slide](ja1pur-slide). to = da codice a indirizzo; senza, resta la parola
export const linked = (s, to) => s.replace(/\[([^\]]+)\]\(([\w-]+)\)/g, (_, w, id) => (to ? `<a href="${to(id)}">${w}</a>` : w));
export const madeAs = (p) => fill(COPY.kind, { kind: kindOf(p) }); // "3D printed slip-on sneakers"
export const titleOf = ({ name }, x) => (name === 'shoe' ? fill(COPY.metaShoe, { name: plain(x.name), kind: big(kindOf(x)) }) : name === 'home' ? COPY.metaTitle : `${name === 'legal' ? x.title : COPY.notFoundM} | PRB Footwear`);
export const textOf = (p, end) => fill(COPY.metaShoeText, { name: plain(p.name), kind: kindOf(p), tag: p.tag, end }); // end = il prezzo, oppure quando esce
export const homeText = (shoes) => { const k = [...new Set(shoes.map((p) => kindOf(p).split(' ').at(-1)))].filter((x) => x !== 'shoes'); return fill(COPY.metaText, { kinds: k.length ? `: ${k.length > 1 ? `${k.slice(0, -1).join(', ')} and ${k.at(-1)}` : k[0]}` : '' }); }; // "slides, sneakers and sandals"
