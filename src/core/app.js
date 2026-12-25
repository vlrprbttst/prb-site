// Base comune: lingua, rotte, consenso, movimenti, pezzi di interfaccia. Nessuna dipendenza.
import { COPY } from './copy.js';
import { OWNER, LINKS } from './owner.js';
import { PRODUCTS, byId, isLive, COLORS, PHOTO_ALT, REEL_ALT, isReal, PRICE_DATE } from './data.js';
import { LEGAL } from './legal.js';
import { asset } from './paths.js';
import SIZE from './photo-size.json';

export const $ = (s, r = document) => r.querySelector(s);
export const $$ = (s, r = document) => [...r.querySelectorAll(s)];
export const html = (s) => { const d = document.createElement('template'); d.innerHTML = s.trim(); return d.content.firstElementChild; };
const store = { get(k) { try { return JSON.parse(localStorage.getItem('prb.' + k)); } catch { return null; } }, set(k, v) { try { localStorage.setItem('prb.' + k, JSON.stringify(v)); } catch { /* memoria bloccata: si va avanti senza */ } } };

// ---------- lingua
const asked = new URLSearchParams(location.search).get('lang');
export const lang = ['it', 'en'].includes(asked) ? asked : store.get('lang') || ((navigator.language || '').toLowerCase().startsWith('it') ? 'it' : 'en');
document.documentElement.lang = lang;
export const t = (x, v) => { let s = typeof x === 'string' ? COPY[x]?.[lang] ?? x : x?.[lang] ?? ''; if (v) for (const k in v) s = s.replace(`{${k}}`, v[k]); return s; };
export function toggleLang() { store.set('lang', lang === 'it' ? 'en' : 'it'); const u = new URL(location.href); u.searchParams.delete('lang'); history.replaceState(null, '', u); location.reload(); }

// ---------- movimenti (tasto + impostazione di sistema)
const mq = matchMedia('(prefers-reduced-motion: reduce)'), motionSubs = new Set();
export const motion = {
  get off() { const s = store.get('motion'); return s === null ? mq.matches : s === 'off'; },
  toggle() { store.set('motion', this.off ? 'on' : 'off'); apply(); motionSubs.forEach((f) => f(this.off)); },
  on(f) { motionSubs.add(f); return () => motionSubs.delete(f); },
};
function apply() { document.documentElement.classList.toggle('calm', motion.off); $$('[data-motion]').forEach((b) => { b.setAttribute('aria-pressed', motion.off); const s = b.querySelector('[data-label]') || b; s.textContent = t(motion.off ? 'play' : 'pause'); }); $$('video[data-reel]').forEach((v) => (motion.off ? v.pause() : v.dataset.in && v.play().catch(() => {}))); }
mq.addEventListener('change', () => { apply(); motionSubs.forEach((f) => f(motion.off)); });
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
export const route = { get now() { return current; }, on(f) { routeSubs.add(f); }, go(h) { if (location.hash === h) fire(true); else location.hash = h; }, start() { fire(); } };
function fire(force) { const to = parse(), from = current; if (!force && from && to.key === from.key && to.section === from.section) return; current = to; const p = to.id && byId(to.id); document.title = p ? `${p.name} · PRB` : to.name === 'legal' ? `${t(LEGAL[to.id].title)} · PRB` : t('metaTitle'); routeSubs.forEach((f) => f(to, from)); }
addEventListener('hashchange', () => fire());
export const focusOn = (el) => { if (!el) return; if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1'); el.focus({ preventScroll: true }); };

// ---------- consenso
const SIX = 183 * 864e5, V = 1, igSubs = new Set();
const read = () => { const c = store.get('consent'); return c && c.v === V && Date.now() - c.at < SIX ? c : null; };
export const consent = { get ig() { return !!read()?.ig; }, set(ig) { store.set('consent', { v: V, at: Date.now(), ig }); igSubs.forEach((f) => f(ig)); $('.ck')?.remove(); }, on(f) { igSubs.add(f); }, open: (more = true) => banner(more) };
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
  $$('[data-no]', el).forEach((b) => b.addEventListener('click', () => end(false))); $('[data-yes]', el).addEventListener('click', () => end(true));
  $('[data-more]', el).addEventListener('click', (e) => { const m = $('.ck-more', el); if (!m.hidden) return end($('[data-ig-sw]', el).checked); m.hidden = false; e.currentTarget.textContent = t('cookieSave'); e.currentTarget.setAttribute('aria-expanded', 'true'); $('[data-ig-sw]', el).focus(); });
  el.addEventListener('keydown', (e) => e.key === 'Escape' && (e.stopPropagation(), end(false)));
  const end = (v) => { consent.set(v); if (more && back?.isConnected) back.focus(); };
  document.body.insertBefore(el, $('.skip')?.nextSibling || document.body.firstChild); if (more) el.focus(); return el;
}

// ---------- pezzi pronti
export const price = (p) => new Intl.NumberFormat(lang === 'it' ? 'it-IT' : 'en-IE', { style: 'currency', currency: 'EUR', minimumFractionDigits: 0 }).format(p.price);
export const status = (p) => (isLive(p) ? price(p) : t('soon'));
export const ext = (href, label, cls = '') => `<a class="${cls}" href="${href}" target="_blank" rel="noopener noreferrer">${label}<span class="sr"> ${t('extLink')}</span></a>`;
export const buyBlock = (p, cls = 'btn') => (isLive(p)
  ? `<div class="buy"><p class="buy-p"><strong>${price(p)}</strong></p>${ext(p.buy, `<span>${t('buy')}</span>`, cls + ' btn-buy')}<p class="buy-n">${t('buyNote')} ${t('priceNote', { d: PRICE_DATE[lang] })}</p></div>`
  : `<div class="buy soon"><p class="buy-p"><strong>${t('soon')}</strong></p>${ext(LINKS.instagram, `<span>${t('follow')}</span>`, cls + ' btn-soon')}<p class="buy-n">${t('soonNote')}</p></div>`);
export const swatches = (p, on, cls = 'sw') => `<fieldset class="${cls}"><legend>${t('color')}: <span data-colname>${t(COLORS[on])}</span></legend>${Object.keys(COLORS).map((c) => `<label style="--c:var(--foam-${c})"><input type="radio" name="col-${p.id}" value="${c}" ${c === on ? 'checked' : ''}><i aria-hidden="true"></i><span class="sr">${t(COLORS[c])}</span></label>`).join('')}</fieldset>`;
export const still = (id, c, { lazy = true, alt = '' } = {}) => `<img src="${asset(`media/shoe/${id}-${c}.webp`)}" width="1000" height="640" alt="${alt}" ${lazy ? 'loading="lazy"' : ''} decoding="async">`;
export const photo = (n, { sizes = '50vw' } = {}) => `<figure class="ph-f"><img src="${asset(`media/foto/${n}.webp`)}" srcset="${asset(`media/foto/${n}-s.webp`)} 560w, ${asset(`media/foto/${n}.webp`)} 1200w" sizes="${sizes}" width="${SIZE[n]?.[0] || 3}" height="${SIZE[n]?.[1] || 4}" alt="${t(PHOTO_ALT[n])}" loading="lazy" decoding="async"><figcaption>${t(isReal(n) ? 'realPhoto' : 'aiPhoto')}</figcaption></figure>`;
export const reel = (n) => `<figure class="rl-f"><video data-reel muted loop playsinline preload="none" poster="${asset(`media/reel/${n}.webp`)}" aria-label="${t(REEL_ALT[n])}" width="540" height="960"><source src="${asset(`media/reel/${n}.mp4`)}" type="video/mp4"></video><figcaption>${t('aiReel')}</figcaption></figure>`;
export function watchReels(root = document) {
  const io = new IntersectionObserver((es) => es.forEach(({ target: v, isIntersecting }) => { if (isIntersecting) { v.dataset.in = 1; if (!motion.off) v.play().catch(() => {}); } else { delete v.dataset.in; v.pause(); } }), { threshold: 0.35 });
  $$('video[data-reel]', root).forEach((v) => io.observe(v)); return io;
}
export const legalPage = (id) => `<article class="legal"><nav class="legal-n" aria-label="${t('legal')}, ${lang === 'it' ? 'pagine' : 'pages'}">${Object.keys(LEGAL).map((k) => `<a href="#/legal/${k}" ${k === id ? 'aria-current="page"' : ''}>${t(LEGAL[k].title)}</a>`).join('')}</nav><h1 data-focus>${t(LEGAL[id].title)}</h1>${LEGAL[id].html[lang]()}</article>`;
export const legalLinks = () => Object.keys(LEGAL).map((k) => `<a href="#/legal/${k}">${t(LEGAL[k].title)}</a>`).join('') + `<button type="button" data-consent-open>${t('cookieManage')}</button>`;
export function instagramBox(el) {
  const draw = () => { el.innerHTML = consent.ig ? `<iframe src="${LINKS.instagramEmbed}" title="Instagram @prb.footwear" loading="lazy" referrerpolicy="no-referrer"></iframe>` : `<div class="ig-off"><h3>${t('igTitle')}</h3><p>${t('igText')}</p><div class="ig-b"><button type="button" class="btn" data-ig-yes><span>${t('igAllow')}</span></button>${ext(LINKS.instagram, `<span>${t('igOpen')}</span>`, 'btn btn-alt')}</div></div>`; $('[data-ig-yes]', el)?.addEventListener('click', () => consent.set(true)); };
  consent.on(draw); draw();
}
// Testo spezzato per le animazioni: chi usa uno screen reader sente la frase intera.
export function split(el, by = 'words') {
  const s = el.textContent.trim(); el.innerHTML = `<span class="sr">${s}</span><span aria-hidden="true" class="sp">${(by === 'chars' ? s.split(' ').map((w) => `<span class="w">${[...w].map((c) => `<i>${c}</i>`).join('')}</span>`) : s.split(' ').map((w) => `<span class="w"><i>${w}</i></span>`)).join(' ')}</span>`; return $$('i', el);
}
export const owner = OWNER, links = LINKS, colorName = (c) => t(COLORS[c]);
export { PRODUCTS, byId, isLive, asset };

// ---------- avvio
export function boot() {
  $('meta[name=description]')?.setAttribute('content', t('metaDesc')); $$('[data-t]').forEach((e) => (e.textContent = t(e.dataset.t)));
  document.addEventListener('click', (e) => { const b = e.target.closest('[data-lang],[data-motion],[data-consent-open]'); if (!b) return; if ('lang' in b.dataset) toggleLang(); else if ('motion' in b.dataset) motion.toggle(); else consent.open(true); });
  apply(); if (!read()) banner(false);
}
export const refreshToggles = apply;
