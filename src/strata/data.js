// Il catalogo. Non si scrive qui: content.json lo genera "AGGIORNA SITO.bat" (tools/aggiorna.mjs) dalla cartella CERNITA. tech.json tiene i dati del modello 3D.
// L'ordine conta: dal piu' importante al meno importante. Decide quali aprono il sito, chi sta vicino a chi nei caroselli, la lista in fondo. Quelli 'summer' sono sempre gli ultimi e non aprono mai.
// status: 'live' = si compra, 'soon' = COMING SOON, 'summer' = COMING THIS SUMMER. color = colore di partenza, uno dei cinque di COLORS. colors = quelli che si vendono, se non sono tutti e cinque.
// close = foto e video di "Up close", in ordine. MEDIA: type video o photo, made ai, 3d o real (AI Act, art. 50), misure vere, descrizione per chi non vede.
// Le parole arrivano gia' nella lingua della pagina (lang.js).
import { COPY, W } from './lang.js';
import CONTENT from './content.json';
import TECH from './tech.json';

export const PRODUCTS = CONTENT.shoes.map((p) => ({ ...W.shoe(p), views: TECH[p.id].views }));
export const STRIPS = CONTENT.strips, MEDIA = Object.fromEntries(Object.entries(CONTENT.media).map(([n, m]) => [n, { ...m, alt: W.alt(n, m.alt) }]));
export const byId = (id) => PRODUCTS.find((p) => p.id === id);
export const isLive = (p) => p.status === 'live';
export const COLORS = COPY.colors, colorsOf = (p) => p.colors ?? Object.keys(COLORS);
