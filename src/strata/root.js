// Gli indirizzi del sito. Ogni lingua ha la sua cartella, l'inglese sta alla radice: /  /es/  /ja/  Ogni scarpa ha la sua pagina vera, /ja1pur/ /es/ja1pur/ (la scrive tools/pagine.mjs: e' quella che legge Google). Il resto sta nella pagina di partenza: /#/s/faq  /#/legal/privacy
// Un reel o una foto da aprire subito (link condiviso): /ja1pur/#/nome  /#/s/motion/nome
import { LANGS } from './langs.js';
const me = import.meta.url; // in una variabile: scritto dentro a new URL, vite lo scambia per un file
export const ROOT = new URL(import.meta.env.DEV ? '/' : '../', me).href; // la cartella di partenza. Uguale in ogni pagina e in ogni lingua: foto, modelli e link condivisi partono tutti da qui
const top = new URL(ROOT).pathname, at = location.pathname.slice(top.length).split('/')[0];
export const LANG = at !== 'en' && LANGS[at] ? at : 'en';
export const RTL = !!LANGS[LANG].rtl, SIDE = RTL ? -1 : 1; // arabo: si legge da destra, quindi testi e scarpa si scambiano di posto
export const folder = (l) => (l === 'en' ? '' : `${l}/`);
export const BASE = top + folder(LANG); // la cartella della lingua
export const path = { home: BASE, shoe: (id) => `${BASE}${id}/`, part: (s) => `${BASE}#/s/${s}`, legal: (k) => `${BASE}#/legal/${k}`, tongue: (l) => top + folder(l) };
