// Percorsi che funzionano in locale, su GitHub Pages in una sottocartella e su dominio proprio.
const up = /\/v[123]\/(index\.html)?$/.test(location.pathname) ? '../' : './';
export const asset = (p) => (import.meta.env.DEV ? `/${p}` : new URL(up + p, location.origin + location.pathname).href);
