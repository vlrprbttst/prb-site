// Base di Strata: testi, rotte, pezzi di interfaccia. I testi sono gia' nella lingua della pagina (lang.js). Nessuna dipendenza. I cookie delle statistiche stanno in consent.js.
import { COPY, W } from './lang.js';
import { LINKS } from './owner.js';
import { PRODUCTS, byId, isLive, COLORS, colorsOf, MEDIA, STRIPS } from './data.js';
import { legalOf } from './legal.js';
import { asset, noCard } from './shoe.js';
import { BASE, LANG, folder, path } from './root.js';
import { money } from './langs.js';
import { SITE } from './owner.js';
import { seoOf, plain } from './seo.js';
const LEGAL = legalOf(W, path);
export const { titleOf, madeAs } = seoOf(COPY, LANG);

export const $ = (s, r = document) => r.querySelector(s);
export const $$ = (s, r = document) => [...r.querySelectorAll(s)];
export const html = (s) => { const d = document.createElement('template'); d.innerHTML = s.trim(); return d.content.firstElementChild; };
export const t = (k, v) => { let s = COPY[k] ?? k; if (v) for (const i in v) s = s.replace(`{${i}}`, v[i]); return s; };

// movimenti: comanda solo l'impostazione del sistema (riduci movimento)
const mq = matchMedia('(prefers-reduced-motion: reduce)'), calmSubs = new Set();
export const calm = { get on() { return mq.matches || noCard; }, watch(f) { calmSubs.add(f); } };
const setCalm = () => { document.documentElement.classList.toggle('calm', mq.matches); playReels(); calmSubs.forEach((f) => f(mq.matches)); };
export const isTouch = matchMedia('(hover: none)').matches;

// l'indirizzo cambia senza ricaricare: icona e manifest dell'app non devono seguirlo, se no il browser li cerca nella cartella della scarpa
$$('link[rel~="icon"], link[rel="manifest"], link[rel="apple-touch-icon"]').forEach((l) => { l.href = l.href; });

// ---------- in che pagina siamo. Gli indirizzi stanno in root.js; quelli di prima (#/shoe/ja1pur) si aprono lo stesso e diventano quelli nuovi
export function parse() {
  const id = location.pathname.slice(BASE.length).split('/')[0], [, a = '', b = '', open = ''] = location.hash.split('/');
  if (a === 'shoe' && byId(b)) return { name: 'shoe', id: b, key: 'shoe/' + b, open };
  if (a === 'legal' && LEGAL[b]) return { name: 'legal', id: b, key: 'legal/' + b };
  if (a === 's' && b) return { name: 'home', section: b, key: 'home', open };
  if (byId(id)) return { name: 'shoe', id, key: 'shoe/' + id, open: a };
  return !a && (!id || id === 'index.html') ? { name: 'home', key: 'home' } : { name: '404', key: '404' };
}
const routeSubs = new Set(), tell = (to, from) => routeSubs.forEach((f) => f(to, from)); let current = null;
export const route = {
  get now() { return current; }, on(f) { routeSubs.add(f); }, start() { fire(); },
  // un link del sito, da aprire senza ricaricare la pagina
  ours: (a) => !a.target && a.origin === location.origin && (!a.hash || a.hash.startsWith('#/')) && a.pathname.startsWith(BASE) && (a.pathname === BASE || !!byId(a.pathname.slice(BASE.length, -1))),
  visit(href) { if (href !== location.href) { history.pushState(null, '', href); fire(); } else if (current.name === 'home') tell(parse(), current); }, // stesso indirizzo cliccato due volte: la pagina si muove lo stesso
};
function fire() {
  const to = parse(), from = current; if (to.name === 'shoe' && location.pathname !== path.shoe(to.id)) history.replaceState(history.state, '', path.shoe(to.id) + (to.open ? '#/' + to.open : ''));
  if (from && to.key === from.key && to.section === from.section && !to.open) return; current = to;
  document.title = titleOf(to, to.name === 'shoe' ? byId(to.id) : LEGAL[to.id]); $('link[rel=canonical]')?.setAttribute('href', SITE + folder(LANG) + (to.name === 'shoe' ? to.id + '/' : '')); // il menu "Condividi" dei telefoni legge questo
  tell(to, from);
}
addEventListener('popstate', () => fire());
export const focusOn = (el) => { if (!el) return; if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1'); el.focus({ preventScroll: true }); };
// Nessuno ha ancora toccato la pagina (aperta da un link condiviso). In questo caso il fuoco va su un contenitore: su un tasto il browser disegnerebbe il bordo della tastiera anche a chi usa il dito
export const untouched = () => navigator.userActivation?.hasBeenActive === false;

// ---------- pezzi pronti
export const price = (p) => money(LANG, p.price);
export const status = (p) => (isLive(p) ? price(p) : t(p.status)); // €189, COMING SOON, COMING THIS SUMMER
export const ext = (href, label, cls = '') => `<a class="${cls}" href="${href}" target="_blank" rel="noopener noreferrer">${label}<span class="sr"> ${t('extLink')}</span></a>`;
export const buyBlock = (p) => (isLive(p)
  ? `<div class="buy"><p class="buy-p">${price(p)}</p>${ext(p.buy, `<span>${t('buy')}</span>`, 'btn')}</div>`
  : `<div class="buy"><p class="buy-p buy-s">${t(p.status)}</p>${ext(LINKS.instagram, `<span>${t('follow')}</span>`, 'btn')}<p class="buy-n">${t(p.status + 'Note')}</p></div>`);
export const colorName = (c) => COLORS[c];
export const swatches = (p, on) => `<fieldset class="sw"><legend><span>${t('color')}${t('colon')}</span><span data-colname>${colorName(on)}</span></legend>${colorsOf(p).map((c) => `<label style="--c:var(--foam-${c})"><input type="radio" name="col-${p.id}" value="${c}" ${c === on ? 'checked' : ''}><i aria-hidden="true"></i><span class="sr">${colorName(c)}</span></label>`).join('')}</fieldset>`;
export const still = (id, c, { lazy = true, alt = '' } = {}) => `<img data-still="${id}" src="${asset(`media/row/${id}-${c}.webp`)}" width="1080" height="680" alt="${alt}" ${lazy ? 'loading="lazy"' : ''} decoding="async">`;
// foto e reel: sempre a colori e senza scritte. Che cosa si vede e come e' fatto lo dice solo il testo per chi usa uno screen reader. I reel sono muti, senza traccia audio. La copertina si carica solo quando la scheda sta per arrivare
// --r = larghezza diviso altezza: ognuno tiene le sue proporzioni
const MADE = { 'photo-real': 'realPhoto', 'video-real': 'realVideo', 'video-ai': 'aiVideo', 'video-3d': 'aiReel' };
const figure = (n, cls, inner) => { const m = MEDIA[n]; return `<figure class="card ${cls}" data-m="${n}" style="--r:${(m.w / m.h).toFixed(4)}">${inner(m, `width="${m.w}" height="${m.h}"`, `${m.alt}. ${t(MADE[`${m.type}-${m.made}`] ?? 'aiPhoto')}`)}<button type="button" class="card-b" data-zoom aria-label="${t('open')}${t('colon')}${m.alt}"></button></figure>`; };
export const photo = (n) => figure(n, 'ph-f', (m, size, alt) => `<img src="${asset(`media/foto/${n}.webp`)}" srcset="${asset(`media/foto/${n}-s.webp`)} ${Math.min(560, m.w)}w, ${asset(`media/foto/${n}.webp`)} ${m.w}w" sizes="33vw" ${size} alt="${alt}" loading="lazy" decoding="async">`);
export const reel = (n) => figure(n, 'rl-f', (m, size, alt) => `<video data-reel muted loop playsinline preload="none" data-poster="${asset(`media/reel/${n}.webp`)}" aria-label="${alt}" ${size}><source src="${asset(`media/reel/${n}.mp4`)}" type="video/mp4"></video>`);
export const shot = (n) => (MEDIA[n].type === 'photo' ? photo : reel)(n);
// la riga sull'AI sotto al titolo di una sezione. Se li' e' tutto vero (file VERO o VERA in CERNITA) non compare
export const madeNote = (list) => { const m = list.map((n) => MEDIA[n]); return m.every((x) => x.made === 'real') ? '' : `<p>${t(m.some((x) => x.type === 'photo') ? 'closeAi' : 'motionAi')}</p>`; };
// partono solo i reel che si vedono, e mai piu' di MANY insieme: i piu' vicini al centro. Troppi video accesi fanno faticare il computer.
// Il tasto 'Pause videos' li ferma tutti (WCAG 2.2.2); con 'riduci movimento' partono fermi. held = c'e' un reel a tutto schermo: sotto non gira niente
const MANY = matchMedia('(max-width: 700px)').matches ? 8 : 12, away = (v) => { const r = v.getBoundingClientRect(); return Math.hypot(r.left + r.width / 2 - innerWidth / 2, r.top + r.height / 2 - innerHeight / 2); };
let paused = null, held = false; export const still0 = () => paused ?? calm.on; // vale anche per le due simulazioni che girano da sole in Process: i colori e le taglie
function playReels() {
  const all = $$('video[data-reel]'), go = still0() || held ? [] : all.filter((v) => v.dataset.in).map((v) => [away(v), v]).sort((a, b) => a[0] - b[0]).slice(0, MANY).map((x) => x[1]);
  all.forEach((v) => (go.includes(v) ? v.play().catch(() => {}) : v.pause())); $$('[data-reels]').forEach((b) => (b.textContent = t(still0() ? 'reelsPlay' : 'reelsPause')));
}
export const holdReels = (on) => { held = on; playReels(); };
export const reelsButton = () => `<button type="button" class="linkish" data-reels>${t(still0() ? 'reelsPlay' : 'reelsPause')}</button>`;
document.addEventListener('click', (e) => { if (e.target.closest?.('[data-reels]')) { paused = !still0(); playReels(); } });
export function watchReels(root = document) {
  const near = new IntersectionObserver((es) => es.forEach(({ target: v, isIntersecting }) => { if (isIntersecting) { v.poster = v.dataset.poster; near.unobserve(v); } }), { rootMargin: '500px' });
  const io = new IntersectionObserver((es) => { es.forEach(({ target: v, isIntersecting }) => { if (isIntersecting) v.dataset.in = 1; else delete v.dataset.in; }); playReels(); }, { threshold: 0.35 });
  $$('video[data-reel]', root).forEach((v) => { io.observe(v); if (!v.poster) near.observe(v); }); return { disconnect() { io.disconnect(); near.disconnect(); } };
}
export const legalPage = (id) => `<article class="legal"><nav class="legal-n" aria-label="${t('legalPages')}">${Object.keys(LEGAL).map((k) => `<a href="${path.legal(k)}" ${k === id ? 'aria-current="page"' : ''}>${LEGAL[k].title}</a>`).join('')}</nav><h1 data-focus>${LEGAL[id].title}</h1>${LEGAL[id].html()}</article>`;
export const legalLinks = () => Object.keys(LEGAL).map((k) => `<a href="${path.legal(k)}">${LEGAL[k].title}</a>`).join('');
// i due social: logo grande e nome del profilo
const HANDLE = '@prb.footwear', ICON = {
  Instagram: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="2" width="20" height="20" rx="5.600"/><circle cx="12" cy="12" r="4.800"/><circle cx="17.600" cy="6.400" r="1.300" fill="currentColor" stroke="none"/></svg>',
  TikTok: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M12.525.02c1.310-.02 2.610-.01 3.910-.02.080 1.530.630 3.090 1.750 4.170 1.120 1.110 2.700 1.620 4.240 1.790v4.030c-1.440-.05-2.890-.35-4.200-.97-.57-.26-1.100-.59-1.620-.93-.01 2.920.010 5.840-.02 8.750-.08 1.400-.54 2.790-1.350 3.940-1.310 1.920-3.580 3.170-5.910 3.210-1.430.080-2.860-.31-4.080-1.030-2.020-1.190-3.440-3.370-3.650-5.710-.02-.5-.03-1-.01-1.490.180-1.900 1.120-3.720 2.580-4.960 1.660-1.440 3.980-2.130 6.150-1.720.020 1.480-.04 2.960-.04 4.440-.99-.32-2.150-.23-3.020.370-.63.410-1.110 1.040-1.360 1.750-.21.510-.15 1.070-.14 1.610.240 1.640 1.820 3.020 3.500 2.870 1.120-.01 2.190-.66 2.770-1.610.190-.33.400-.67.410-1.060.100-1.790.060-3.570.070-5.360.010-4.030-.01-8.050.020-12.070z"/></svg>',
};
export const socials = () => `<ul class="so">${[['Instagram', LINKS.instagram], ['TikTok', LINKS.tiktok]].map(([n, h]) => `<li><a href="${h}" target="_blank" rel="noopener noreferrer">${ICON[n]}<span><span class="sr">${n} </span><bdi dir="ltr">${HANDLE}</bdi><span class="sr"> ${t('extLink')}</span></span></a></li>`).join('')}</ul>`;
// Testo spezzato per le animazioni: chi usa uno screen reader sente la frase intera.
// Giapponese e cinese non hanno spazi: li' si spezza dove il testo ha il segno invisibile \u200b, che dice dove puo' andare a capo
export function split(el) { const s = el.textContent.trim(); el.setAttribute('aria-label', plain(s)); el.innerHTML = `<span aria-hidden="true" class="sp">${s.split(/([ \u200b])/).map((w) => (w === ' ' || w === '\u200b' ? w : `<span class="w"><i>${w}</i></span>`)).join('')}</span>`; return $$('i', el); }
export const links = LINKS;
export { PRODUCTS, STRIPS, MEDIA, byId, isLive, asset, path };

// ---------- avvio
export function boot() {
  try { ['lang', 'motion', 'consent'].forEach((k) => localStorage.removeItem('prb.' + k)); } catch { /* niente */ } // scelte salvate dalle versioni vecchie: non servono piu'
  mq.addEventListener('change', setCalm); setCalm();
}
