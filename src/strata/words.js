// Mette insieme inglese e traduzione. Lo usano il sito (lang.js) e tools/pagine.mjs, quindi niente DOM
import OLD from './lang/vecchi.json' with { type: 'json' };
const fresh = (kind, all = {}) => Object.fromEntries(Object.entries(all).filter(([k]) => !OLD.includes(`${kind}/${k}`)));
export function words(lang, EN, D, south) {
  const copy = fresh('copy', D?.copy), shoes = fresh('shoes', D?.shoes), media = fresh('media', D?.media);
  return { lang, COPY: { ...EN, ...copy, ...(south ? D?.south : null), colors: { ...EN.colors, ...copy.colors } }, legal: D?.legal,
    shoe: (p) => ({ ...p, ...shoes[p.id] }), alt: (n, en) => media[n] ?? en };
}
