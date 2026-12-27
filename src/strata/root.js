// Gli indirizzi del sito. Ogni scarpa ha la sua pagina vera, /ja1pur/ (la scrive tools/pagine.mjs: e' quella che legge Google). Il resto sta nella pagina di partenza: /#/s/faq  /#/legal/privacy
// Un reel o una foto da aprire subito (link condiviso): /ja1pur/#/nome  /#/s/motion/nome
const me = import.meta.url; // in una variabile: scritto dentro a new URL, vite lo scambia per un file
export const ROOT = new URL(import.meta.env.DEV ? '/' : '../', me).href; // la cartella di partenza. Uguale in ogni pagina: foto, modelli e link partono tutti da qui
export const BASE = new URL(ROOT).pathname;
export const path = { home: BASE, shoe: (id) => `${BASE}${id}/`, part: (s) => `${BASE}#/s/${s}`, legal: (k) => `${BASE}#/legal/${k}` };
