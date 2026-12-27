// Statistiche di Google Analytics, solo dopo un si'. Finche' non si accetta, da Google non arriva niente: ne' codice ne' cookie.
// La risposta (si' o no, con la data) resta nel browser di chi guarda, vale sei mesi e poi si richiede. "Cookie settings", in fondo a ogni pagina, la fa cambiare: da si' a no le statistiche si fermano e i loro cookie si cancellano.
// Per togliere tutto: GA vuoto in owner.js, e i testi in legal.js.
// In Cina continentale non si chiede e non si conta: Google li' e' bloccato, e la legge cinese vuole un consenso a parte per mandare dati all'estero. Meno dati, meno problemi.
import { $, html, t, route, byId, isLive, path, focusOn } from './app.js';
import { GA, SITE } from './owner.js';
import { LANG, folder } from './root.js';
import { inChina, LANGS } from './langs.js';

const KEY = 'prb-cookies', DAYS = 183, off = `ga-disable-${GA}`, root = document.documentElement; // se un giorno cambia quello che si chiede, si cambia KEY: cosi' si richiede a tutti
const saved = () => { try { const c = JSON.parse(localStorage.getItem(KEY)); return Date.now() - c.at < DAYS * 864e5 ? c.yes : null; } catch { return null; } };
let yes = null; // true, false, o null se non ha ancora risposto

// ---------- le statistiche
// ?utm_source=instagram e simili dicono da quale link si arriva. Gli altri pezzi dell'indirizzo non si mandano
const tags = String(new URLSearchParams([...new URLSearchParams(location.search)].filter(([k]) => k.startsWith('utm_'))));
let live = false, last = '';
function gtag() { window.dataLayer.push(arguments); }
const wipe = () => document.cookie.split('; ').map((c) => c.split('=')[0]).filter((n) => n.startsWith('_ga')).forEach((n) => ['', `; domain=.${location.hostname}`].forEach((d) => { document.cookie = `${n}=; path=/; max-age=0${d}`; }));
function count() {
  window[off] = !yes; if (!yes) { last = ''; return wipe(); } if (`${location.origin}/` !== SITE) return; // nelle prove in locale non si conta niente
  if (!live) {
    // l'ordine conta: il codice di Google parte da solo a 'js' e quello che si dice dopo non lo ascolta (conterebbe la prima pagina due volte e terrebbe il cookie 400 giorni)
    live = true; window.dataLayer ??= []; gtag('consent', 'default', { analytics_storage: 'granted', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });
    gtag('set', { send_page_view: false, cookie_expires: DAYS * 86400, cookie_update: false, allow_google_signals: false, allow_ad_personalization_signals: false }); gtag('js', new Date()); gtag('config', GA, { send_page_view: false });
    const s = document.createElement('script'); s.async = true; s.src = `https://www.googletagmanager.com/gtag/js?id=${GA}`; document.head.append(s);
  }
  view(route.now);
}
// una pagina vista: la partenza o una scarpa. Scorrere fra le sezioni non conta
function view(to) {
  const here = SITE + folder(LANG) + (to.id ? `${to.id}/` : ''); if (!live || !yes || !['home', 'shoe'].includes(to.name) || here === last) return; const d = { page_title: document.title, page_location: tags && !last ? `${here}?${tags}` : here }; if (last) d.page_referrer = last;
  last = here; gtag('set', d); gtag('event', 'page_view');
}
route.on((to, was) => { if (to.key !== was?.key) view(to); });
// il tasto grande della scheda, col nome della scarpa: buy_ja1pur (va su Zellerfeld), notify_l4nga (va su Instagram)
document.addEventListener('click', (e) => { const p = live && yes && e.target.closest?.('.buy a') && byId(route.now.id); if (p) gtag('event', `${isLive(p) ? 'buy' : 'notify'}_${p.id.replace(/\W/g, '_')}`); });

// ---------- l'avviso
let box = null, el = null, from = null; const size = new ResizeObserver(([e]) => root.style.setProperty('--ask', `${e.target.offsetHeight}px`));
function ask(by) {
  if (el) return by && focusOn(el); from = by; const k = yes === null ? '' : yes ? 'Yes' : 'No', me = el = html(`<section class="ask" aria-label="${t('cookies')}" data-nosnippet><p>${t('ask' + k)}${LANGS[LANG].gap ?? ' '}<a href="${path.legal('cookies')}">${t('askMore')}</a></p><button type="button" class="btn" data-yes=""><span>${t('decline')}</span></button><button type="button" class="btn" data-yes="1"><span>${t('accept')}</span></button><button type="button" class="ask-x" aria-label="${t(k ? 'close' : 'askX')}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4l16 16M20 4L4 20"/></svg></button></section>`);
  // X e Esc: alla prima domanda valgono come un no; dopo lasciano le cose come stanno
  me.addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) answer('yes' in b.dataset ? !!b.dataset.yes : yes ?? false); }); me.addEventListener('keydown', (e) => { if (e.key === 'Escape') { e.stopPropagation(); answer(yes ?? false); } });
  box.append(me); size.observe(me); me.getBoundingClientRect(); /* cosi' il taglio parte da chiuso */ me.classList.add('on'); root.classList.add('asking'); if (by) focusOn(me);
}
function answer(now) {
  const me = el, held = me.contains(document.activeElement); el = null; me.inert = true; me.classList.remove('on'); root.classList.remove('asking'); size.disconnect(); setTimeout(() => me.remove(), 500); if (held) focusOn(from?.isConnected ? from : $('.top'));
  if (now !== yes) { yes = now; try { localStorage.setItem(KEY, JSON.stringify({ yes, at: Date.now() })); } catch { /* il browser non salva niente: si richiedera' la prossima volta */ } count(); }
}
document.addEventListener('click', (e) => { const b = e.target.closest?.('[data-cookies]'); if (b && box) ask(b); });
// da chiamare quando l'apertura e' finita. Il contenitore c'e' un attimo prima dell'avviso: cosi' uno screen reader lo legge appena arriva
export const CN = inChina(); root.classList.toggle('cn', CN);
export function askCookies() { if (!GA || CN) return; box = html('<div aria-live="polite"></div>'); $('#app').prepend(box); yes = saved(); count(); if (yes === null) setTimeout(ask, 150); }
