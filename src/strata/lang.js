// I testi nella lingua della pagina. L'inglese (copy.js, content.json, legal.js) e' la base: quello che manca in una traduzione resta in inglese.
// vecchi.json = traduzioni superate, perche' il testo inglese e' cambiato dopo: lo scrive tools/aggiorna.mjs. Anche quelle restano in inglese finche' non si rifanno.
// I file in lang/ non importano niente: se lo facessero aspetterebbero questo, e questo aspetta loro
import { COPY as EN } from './copy.js';
import { LANG } from './root.js';
import { south } from './langs.js';
import { words } from './words.js';
const load = { es: () => import('./lang/es.js'), fr: () => import('./lang/fr.js'), ja: () => import('./lang/ja.js'), ko: () => import('./lang/ko.js'), zh: () => import('./lang/zh.js'), ar: () => import('./lang/ar.js') };
const face = { ja: () => import('./lang/ja.css'), ko: () => import('./lang/ko.css'), zh: () => import('./lang/zh.css'), ar: () => import('./lang/ar.css') }; // i caratteri (tools/caratteri.mjs)
const [D] = await Promise.all([load[LANG]?.(), face[LANG]?.()]);
export const W = words(LANG, EN, D?.default ?? null, south());
export const { COPY } = W;
