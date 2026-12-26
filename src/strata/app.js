// Base di Strata: testi, rotte, consenso, pezzi di interfaccia. Solo inglese. Nessuna dipendenza.
import { COPY } from './copy.js';
import { OWNER, LINKS } from './owner.js';
import { PRODUCTS, byId, isLive, COLORS, PHOTO_ALT, REEL_ALT, isReal, isAiReel, PRICE_DATE, STRIPS } from './data.js';
import { LEGAL } from './legal.js';
import { asset } from './shoe.js';
import SIZE from '../core/photo-size.json';

export const $ = (s, r = document) => r.querySelector(s);
export const $$ = (s, r = document) => [...r.querySelectorAll(s)];
export const html = (s) => { const d = document.createElement('template'); d.innerHTML = s.trim(); return d.content.firstElementChild; };
export const t = (k, v) => { let s = COPY[k] ?? k; if (v) for (const i in v) s = s.replace(`{${i}}`, v[i]); return s; };
const store = { get(k) { try { return JSON.parse(localStorage.getItem('prb.' + k)); } catch { return null; } }, set(k, v) { try { localStorage.setItem('prb.' + k, JSON.stringify(v)); } catch { /* memoria bloccata: si va avanti senza */ } } };

// movimenti: comanda solo l'impostazione del sistema (riduci movimento)
const mq = matchMedia('(prefers-reduced-motion: reduce)'), calmSubs = new Set();
export const calm = { get on() { return mq.matches; }, watch(f) { calmSubs.add(f); } };
const setCalm = () => { document.documentElement.classList.toggle('calm', mq.matches); playReels(); calmSubs.forEach((f) => f(mq.matches)); };
export const isTouch = matchMedia('(hover: none)').matches;

// ---------- rotte: #/  #/shoe/ja1pur  #/legal/privacy  #/s/faq
export function parse(h = location.hash) {
  const [, a = '', b = ''] = h.replace(/^#/, '').split('/');
  if (!a) return { name: 'home', key: 'home' };
  if (a === 'shoe' && byId(b)) return { name: 'shoe', id: b, key: 'shoe/' + b };
  if (a === 'legal' && LEGAL[b]) return { name: 'legal', id: b, key: 'legal/' + b };
  if (a === 's' && b) return { name: 'home', section: b, key: 'home' };
  return { name: '404', key: '404' };
}
const routeSubs = new Set(); let current = null;
export const route = { get now() { return current; }, on(f) { routeSubs.add(f); }, start() { fire(); } };
function fire() { const to = parse(), from = current; if (from && to.key === from.key && to.section === from.section) return; current = to; const p = to.id && byId(to.id); document.title = p ? `${p.name} · PRB` : to.name === 'legal' ? `${LEGAL[to.id].title} · PRB` : to.name === '404' ? `${t('notFoundM')} · PRB` : t('metaTitle'); routeSubs.forEach((f) => f(to, from)); }
addEventListener('hashchange', () => fire());
// stesso indirizzo cliccato due volte: la pagina si muove lo stesso
document.addEventListener('click', (e) => { const a = e.target.closest?.('a[href^="#/s/"], a[href="#/"]'); if (a && a.getAttribute('href') === (location.hash || '#/')) { e.preventDefault(); const to = parse(); routeSubs.forEach((f) => f(to, current)); } });
export const focusOn = (el) => { if (!el) return; if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1'); el.focus({ preventScroll: true }); };

// ---------- consenso
const SIX = 183 * 864e5, V = 1, igSubs = new Set();
const read = () => { const c = store.get('consent'); return c && c.v === V && Date.now() - c.at < SIX ? c : null; };
export const consent = { get ig() { return !!read()?.ig; }, set(ig) { store.set('consent', { v: V, at: Date.now(), ig }); igSubs.forEach((f) => f(ig)); $('.ck')?.remove(); }, on(f) { igSubs.add(f); }, open: () => banner(true) };
function banner(more = false) {
  $('.ck')?.remove(); const back = document.activeElement;
  const el = html(`<section class="ck" role="dialog" aria-labelledby="ck-t" aria-describedby="ck-x" tabindex="-1"><div class="ck-in">
    <button type="button" class="ck-x" data-no aria-label="${t('cookieClose')}"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 4l12 12M16 4L4 16"/></svg></button>
    <h2 id="ck-t">${t('cookieT')}</h2><p id="ck-x">${t('cookieX')} <a href="#/legal/cookies">${t('cookies')}</a>, <a href="#/legal/privacy">${t('privacy')}</a>.</p>
    <div class="ck-more" ${more ? '' : 'hidden'}>
      <div class="ck-row"><div><strong>${t('cookieNeedT')}</strong><p>${t('cookieNeedX')}</p></div><input type="checkbox" role="switch" checked disabled aria-label="${t('cookieNeedT')}"></div>
      <div class="ck-row"><div><strong id="ck-ig">${t('cookieIgT')}</strong><p>${t('cookieIgX')}</p></div><input type="checkbox" role="switch" data-ig-sw aria-labelledby="ck-ig" ${consent.ig ? 'checked' : ''}></div>
    </div>
    <div class="ck-b"><button type="button" data-no>${t('cookieNo')}</button><button type="button" data-more aria-expanded="${more}">${t(more ? 'cookieSave' : 'cookieMore')}</button><button type="button" data-yes>${t('cookieYes')}</button></div></div></section>`);
  const end = (v) => { consent.set(v); if (more && back?.isConnected) back.focus(); };
  $$('[data-no]', el).forEach((b) => b.addEventListener('click', () => end(false))); $('[data-yes]', el).addEventListener('click', () => end(true));
  $('[data-more]', el).addEventListener('click', (e) => { const m = $('.ck-more', el); if (!m.hidden) return end($('[data-ig-sw]', el).checked); m.hidden = false; e.currentTarget.textContent = t('cookieSave'); e.currentTarget.setAttribute('aria-expanded', 'true'); $('[data-ig-sw]', el).focus(); });
  el.addEventListener('keydown', (e) => e.key === 'Escape' && (e.stopPropagation(), end(false)));
  document.body.insertBefore(el, $('.skip')?.nextSibling || document.body.firstChild); if (more) el.focus(); return el;
}

// ---------- pezzi pronti
export const price = (p) => new Intl.NumberFormat('en-IE', { style: 'currency', currency: 'EUR', minimumFractionDigits: 0 }).format(p.price);
export const status = (p) => (isLive(p) ? price(p) : t(p.status)); // €189, COMING SOON, COMING THIS SUMMER
export const ext = (href, label, cls = '') => `<a class="${cls}" href="${href}" target="_blank" rel="noopener noreferrer">${label}<span class="sr"> ${t('extLink')}</span></a>`;
export const buyBlock = (p) => (isLive(p)
  ? `<div class="buy"><p class="buy-p">${price(p)}</p>${ext(p.buy, `<span>${t('buy')}</span>`, 'btn')}<p class="buy-n">${t('buyNote')} ${t('priceNote', { d: PRICE_DATE })}</p></div>`
  : `<div class="buy"><p class="buy-p buy-s">${t(p.status)}</p>${ext(LINKS.instagram, `<span>${t('follow')}</span>`, 'btn')}<p class="buy-n">${t(p.status + 'Note')}</p></div>`);
export const colorName = (c) => COLORS[c];
export const swatches = (p, on) => `<fieldset class="sw"><legend>${t('color')}: <span data-colname>${colorName(on)}</span></legend>${Object.keys(COLORS).map((c) => `<label style="--c:var(--foam-${c})"><input type="radio" name="col-${p.id}" value="${c}" ${c === on ? 'checked' : ''}><i aria-hidden="true"></i><span class="sr">${colorName(c)}</span></label>`).join('')}</fieldset>`;
export const still = (id, c, { lazy = true, alt = '' } = {}) => `<img src="${asset(`media/shoe/${id}-${c}.webp`)}" width="1000" height="640" alt="${alt}" ${lazy ? 'loading="lazy"' : ''} decoding="async">`;
// foto e reel: sempre a colori. I reel sono muti, senza traccia audio. La copertina si carica solo quando la scheda sta per arrivare
export const photo = (n, { sizes = '50vw' } = {}) => `<figure class="card ph-f"><img src="${asset(`media/foto/${n}.webp`)}" srcset="${asset(`media/foto/${n}-s.webp`)} 560w, ${asset(`media/foto/${n}.webp`)} 1200w" sizes="${sizes}" width="${SIZE[n]?.[0] || 3}" height="${SIZE[n]?.[1] || 4}" alt="${PHOTO_ALT[n]}" loading="lazy" decoding="async"><figcaption>${t(isReal(n) ? 'realPhoto' : 'aiPhoto')}</figcaption><button type="button" class="card-b" data-zoom aria-label="${t('open')}: ${PHOTO_ALT[n]}"></button></figure>`;
export const reel = (n) => `<figure class="card rl-f"><video data-reel muted loop playsinline preload="none" data-poster="${asset(`media/reel/${n}.webp`)}" aria-label="${REEL_ALT[n]}" width="540" height="960"><source src="${asset(`media/reel/${n}.mp4`)}" type="video/mp4"></video><figcaption>${t(isAiReel(n) ? 'aiVideo' : 'aiReel')}</figcaption><button type="button" class="card-b" data-zoom aria-label="${t('open')}: ${REEL_ALT[n]}"></button></figure>`;
// partono solo i reel che si vedono. Il tasto 'Pause videos' li ferma tutti (WCAG 2.2.2); con 'riduci movimento' partono fermi
let paused = null; const still0 = () => paused ?? calm.on, playReels = () => { $$('video[data-reel]').forEach((v) => (v.dataset.in && !still0() ? v.play().catch(() => {}) : v.pause())); $$('[data-reels]').forEach((b) => (b.textContent = t(still0() ? 'reelsPlay' : 'reelsPause'))); };
export const reelsButton = () => `<button type="button" class="linkish" data-reels>${t(still0() ? 'reelsPlay' : 'reelsPause')}</button>`;
document.addEventListener('click', (e) => { if (e.target.closest?.('[data-reels]')) { paused = !still0(); playReels(); } });
export function watchReels(root = document) {
  const near = new IntersectionObserver((es) => es.forEach(({ target: v, isIntersecting }) => { if (isIntersecting) { v.poster = v.dataset.poster; near.unobserve(v); } }), { rootMargin: '500px' });
  const io = new IntersectionObserver((es) => es.forEach(({ target: v, isIntersecting }) => { if (isIntersecting) { v.dataset.in = 1; if (!still0()) v.play().catch(() => {}); } else { delete v.dataset.in; v.pause(); } }), { threshold: 0.35 });
  $$('video[data-reel]', root).forEach((v) => { io.observe(v); if (!v.poster) near.observe(v); }); return { disconnect() { io.disconnect(); near.disconnect(); } };
}
export const legalPage = (id) => `<article class="legal"><nav class="legal-n" aria-label="${t('legal')}, pages">${Object.keys(LEGAL).map((k) => `<a href="#/legal/${k}" ${k === id ? 'aria-current="page"' : ''}>${LEGAL[k].title}</a>`).join('')}</nav><h1 data-focus>${LEGAL[id].title}</h1>${LEGAL[id].html()}</article>`;
export const legalLinks = () => Object.keys(LEGAL).map((k) => `<a href="#/legal/${k}">${LEGAL[k].title}</a>`).join('') + `<button type="button" data-consent-open>${t('cookieManage')}</button>`;
export function instagramBox(el) {
  const draw = () => { el.innerHTML = consent.ig ? `<iframe src="${LINKS.instagramEmbed}" title="Instagram @prb.footwear" loading="lazy" referrerpolicy="no-referrer"></iframe>` : `<div class="ig-off"><h3>${t('igTitle')}</h3><p>${t('igText')}</p><div class="ig-b"><button type="button" class="btn" data-ig-yes><span>${t('igAllow')}</span></button>${ext(LINKS.instagram, `<span>${t('igOpen')}</span>`, 'btn btn-alt')}</div></div>`; $('[data-ig-yes]', el)?.addEventListener('click', () => consent.set(true)); };
  consent.on(draw); draw();
}
// Testo spezzato per le animazioni: chi usa uno screen reader sente la frase intera.
export function split(el) { const s = el.textContent.trim(); el.innerHTML = `<span class="sr">${s}</span><span aria-hidden="true" class="sp">${s.split(' ').map((w) => `<span class="w"><i>${w}</i></span>`).join(' ')}</span>`; return $$('i', el); }
export const owner = OWNER, links = LINKS;
export { PRODUCTS, STRIPS, byId, isLive, asset };

// ---------- avvio
export function boot() {
  try { ['lang', 'motion'].forEach((k) => localStorage.removeItem('prb.' + k)); } catch { /* niente */ } // scelte della versione vecchia: non servono piu'
  document.addEventListener('click', (e) => e.target.closest('[data-consent-open]') && consent.open()); mq.addEventListener('change', setCalm); setCalm(); if (!read()) banner(false);
}
