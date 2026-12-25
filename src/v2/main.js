import '@fontsource-variable/geologica/full.css';
import '../core/base.css';
import './style.css';
import gsap from 'gsap';
import Lenis from 'lenis';
import { $, $$, html, t, lang, motion, route, boot, focusOn, isTouch, PRODUCTS, byId, isLive, status, buyBlock, swatches, still, photo, reel, watchReels, legalPage, legalLinks, instagramBox, split, links, ext, colorName, asset } from '../core/app.js';
import { COPY } from '../core/copy.js';
import { OWNER } from '../core/owner.js';
import { PHOTO_ALT, REEL_ALT, isReal } from '../core/data.js';
import { hasWebGL } from '../core/shoe.js';
import { World } from './world.js';
import { icon, maskUrl } from './gates.js';

const C = (it, en) => ({ it, en }), nR = Object.keys(REEL_ALT).length, nP = Object.keys(PHOTO_ALT).length;
const TX = {
  heroX: C('Un corridoio senza fine. Dietro ogni porta, una scarpa.', 'An endless corridor. A shoe behind every door.'), heroB: C('Vai alla prima porta', 'Go to the first door'), hint: C('Scorri. Non finisce.', 'Scroll. It never ends.'),
  prX: C('Ventiquattro fette, una scarpa. Passaci in mezzo.', 'Twenty-four slices, one shoe. Fly through it.'), prB: C('Attraversala', 'Fly through'), moX: C(`${nR} video e ${nP} foto. Alcune vere, altre sognate da una macchina. C’è sempre scritto quale.`, `${nR} videos and ${nP} photos. Some real, some dreamed up by a machine. It always says which.`),
  enter: C('Entra', 'Go in'), abB: C('Chi, come, dove', 'Who, how, where'), exit: C('Torna nel corridoio', 'Back to the corridor'), doors: C('Le porte', 'The doors'), hero: C('Ingresso', 'Entrance'), more: C('Altre finestre', 'More windows'), nx: C('La porta dopo', 'The next door'), all: C('Reel e foto', 'Reels and photos'), faqT: C('Domande, risposte', 'Questions, answers'), openIt: C('Apri a tutto schermo', 'Open full screen'),
};
const ORDER = PRODUCTS, DOOR = { 'ja1pur': ['cusp', '#f2879b', ['#fff4dc', '#cf3f63']], 'ja1pur-slide': ['ogee', '#55163f', ['#ffd9a8', '#c2386a']], 'tokyo2-geta': ['kato', '#ee4a2b', ['#17131a', '#f7efe2']], 'tokyo2-setta': ['moon', '#f2efe6', ['#17131a']], 'marrak3ch': ['horseshoe', '#3346e6', ['#0f8f6a', '#f2b33d']], 'l4nga': ['wave', '#0a7468', ['#f3f1ea', '#9fe3d2']], 'l4nga-slide': ['tide', '#ffb27a', ['#f3f1ea', '#ff7d4d']] };
const ST = [
  { k: 'hero', gate: 'prb', room: '#f4bd3a', rings: ['#2b2b2d', '#c994ea', '#efdcbe', '#ff7d4d'], shoe: ['marrak3ch', 'lilac'], href: '#/s/collection' },
  ...ORDER.map((p) => ({ k: p.id, p, gate: DOOR[p.id][0], room: DOOR[p.id][1], rings: DOOR[p.id][2], shoe: [p.id, p.color], href: `#/shoe/${p.id}` })),
  { k: 'process', gate: 'slit', room: '#151517', rings: ['#e79c63', '#b87545', '#865332', '#523321'], kind: 'slices', slices: 'ja1pur', color: 'yellow', href: '#/s/process' },
  { k: 'motion', gate: 'phone', room: '#c994ea', rings: ['#f3f1ea'], kind: 'cards', cards: ['slide-torre', 'marrak3ch-notte', 'l4nga-metro', 'geta-galleria', 'setta-piscina'], href: '#/s/motion' },
  { k: 'about', gate: 'foot', room: '#ecebe6', rings: ['#2b2b2d', '#f6cd43'], kind: 'family', family: ORDER.map((p) => [p.id, p.color]), href: '#/s/about' },
];
const N = ST.length, lum = (h) => { const c = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; }, ink = (h) => (1.05 / (lum(h) + 0.05) > (lum(h) + 0.05) / 0.053 ? '#ffffff' : '#0f0c10');
const marks = import.meta.glob('../assets/marks/*.svg', { query: '?raw', import: 'default', eager: true }), mark = (n) => marks[`../assets/marks/${n}.svg`].replace('<svg ', '<svg aria-hidden="true" ');
const gateOf = (n) => (/^(vera|marrak3ch)/.test(n) ? 'horseshoe' : /^slide|^ja1pur-slide/.test(n) ? 'ogee' : /^ja1pur/.test(n) ? 'cusp' : /^geta/.test(n) ? 'kato' : /^setta/.test(n) ? 'moon' : /^l4nga-slide/.test(n) ? 'tide' : /^l4nga/.test(n) ? 'wave' : 'prb'), gv = (k) => { const m = maskUrl(k); return `--g:${m.url.replace(/"/g, "'").replace(/'data/, '"data').replace(/'\)$/, '")')};--ar:${m.ar}`.replace(/"/g, '&quot;'); };
const shape = (k, inner, cls = '') => `<span class="gm ${cls}" style="${gv(k)}">${inner}</span>`;
const nameOf = (s) => (s.p ? s.p.name : t({ hero: TX.hero, process: 'process', motion: 'motion', about: 'about' }[s.k]));

const gl0 = hasWebGL(), panel = (s, i) => { const w = ST[(i + N - 1) % N].room, st = `style="--ink:${ink(w)};--wall:${w}"`, a = (l, c) => `<div class="wl">${l}</div><a class="hit" href="${s.href}" tabindex="-1" aria-hidden="true">${gl0 ? "" : still(...(s.shoe || ["marrak3ch", "yellow"]))}</a><div class="wr">${c}</div>`;
  const body = s.k === 'hero' ? a(`<h1 id="h1">${t('bio')}</h1>`, `<p>${t(TX.heroX)}</p><a class="btn" href="${s.href}"><span>${t(TX.heroB)}</span></a><p class="hint">${t(TX.hint)}</p>`)
    : s.p ? a(`<h2 class="wm wm-${s.k}"><span class="sr">${s.p.name}</span>${mark(s.k)}</h2><p class="tg">${t(s.p.tag)}</p>`, `<p class="pr">${status(s.p)}</p><p class="tx">${t(s.p.short)}</p><a class="btn" href="${s.href}" aria-label="${t('open')} ${s.p.name}"><span>${t('open')}</span></a>`)
      : a(`<h2>${t({ process: 'stepsTitle', motion: TX.all, about: 'aboutTitle' }[s.k])}</h2>`, `<p>${s.k === 'about' ? COPY.aboutText[lang][1] : t(s.k === 'process' ? TX.prX : TX.moX)}</p><a class="btn" href="${s.href}"><span>${t({ process: TX.prB, motion: TX.enter, about: TX.abB }[s.k])}</span></a>`);
  return `<section class="st st-${s.k}" data-i="${i}" ${st} aria-label="${nameOf(s)}">${body}</section>`; };

$('#app').innerHTML = `<header class="top"><a class="logo" href="#/" data-ti aria-label="PRB, ${t('home')}">${mark('prb')}</a><nav class="nav" aria-label="${t('menu')}">${[['collection', 'collection'], ['process', 'process'], ['motion', 'motion'], ['faq', 'faq'], ['contact', 'contact']].map(([s, k]) => `<a data-ti href="#/s/${s}">${t(k)}</a>`).join('')}</nav><div class="tools"><button type="button" data-ti data-lang aria-label="${t('langShort')}: ${t('langSwitch')}">${t('langShort')}</button><button type="button" data-ti class="mo-b" data-motion aria-pressed="false"><span data-label class="sr"></span><svg viewBox="0 0 24 24" aria-hidden="true"><path class="p" d="M8 5v14M16 5v14"/><path class="q" d="M8 5l11 7-11 7z"/></svg></button></div></header>
<main id="main" tabindex="-1"><div id="home"></div><div id="sts">${ST.map(panel).join('')}</div><div id="page" hidden></div></main>
<nav class="doors" aria-label="${t(TX.doors)}">${ST.map((s, i) => `<button type="button" data-door="${i}" aria-label="${nameOf(s)}">${icon(s.gate)}<span aria-hidden="true">${nameOf(s)}</span></button>`).join('')}</nav>
<div class="load" role="status"><i></i><i></i><i></i><i></i><i></i><span class="sr">${t('loading')}</span></div>`;
$('.st-hero').setAttribute('aria-labelledby', 'h1');

const gl = hasWebGL(), root = document.documentElement; root.classList.toggle('no-gl', !gl); const world = gl ? new World($('#gl'), ST) : null; if (world) world.lite = isTouch || (navigator.deviceMemory && navigator.deviceMemory <= 3);
const page = $('#page'), home = $('#home'), layer = $('#sts'), secs = $$('.st'), doors = $$('.doors button'), clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), mod = (v) => ((v % N) + N) % N;
let step = 1, cur = { i: 0, page: null }, flying = false, lenis = null, infinite = false, calmI = 0; const drag = { x: 0, y: 0, vx: 0, on: false, px: 0, py: 0 };
function size() { step = Math.round(innerHeight * 1.25); home.style.height = `${N * step + innerHeight}px`; world?.resize(); root.classList.toggle('tall', innerWidth / innerHeight < 1.1); }
function scroller(inf) { lenis?.destroy(); lenis = null; infinite = inf && !motion.off && gl; if (motion.off || !gl) return; lenis = new Lenis(infinite ? { infinite: true, syncTouch: true, lerp: 0.075, wheelMultiplier: 0.75, touchMultiplier: 1.3 } : { lerp: 0.1 }); }

// ---------- pagine
const foot = () => `<footer class="foot"><p class="foot-l">${mark('prb')}</p><nav aria-label="${t('collection')}">${ORDER.map((p) => `<a href="#/shoe/${p.id}">${p.name}</a>`).join('')}</nav><nav aria-label="${t('legal')}">${legalLinks()}</nav><p class="foot-z"><span>${t('printedWith')}</span><a href="${links.zellerfeld}" target="_blank" rel="noopener noreferrer" aria-label="Zellerfeld ${t('extLink')}">${mark('zellerfeld')}</a></p><p class="foot-o">© 2026 PRB. ${[OWNER.name, OWNER.address].map(ph).join(', ')}. ${lang === 'it' ? 'P.IVA' : 'VAT'} ${ph(OWNER.vat)}</p></footer>`;
const ph = (s) => (/^\[/.test(s) ? `<mark class="ph">${s}</mark>` : s), isR = (n) => n in REEL_ALT, label = (n) => t(isR(n) ? 'aiReel' : isReal(n) ? 'realPhoto' : 'aiPhoto'), alt = (n) => t(isR(n) ? REEL_ALT[n] : PHOTO_ALT[n]);
const media = (n, s) => (isR(n) ? reel(n) : photo(n, { sizes: s }));
const win = (n, g, f, k) => `<section class="win ${isR(n) ? 'win-r' : ''}" data-k="${k}"><div class="win-in"><div class="win-m" style="${gv(g)}">${isR(n) ? `<img class="win-b" src="${asset(`media/reel/${n}.webp`)}" alt="">` : ''}${media(n, '100vw')}</div><h2>${f}</h2><p class="win-c">${label(n)}</p></div></section>`;
const tile = (n) => `<div class="tl" style="--r:${(n.length * 37) % 5}"><button type="button" data-open="${n}" aria-label="${t(TX.openIt)}: ${alt(n)}">${shape(gateOf(n), media(n, '30vw'))}</button><p>${label(n)}</p></div>`;
const qa = () => COPY.faqItems.map((f) => `<details class="qa"><summary><h3>${t(f.q)}</h3><i aria-hidden="true"></i></summary><p>${t(f.a)}</p></details>`).join('');
const bk = `<a class="bk" href="#/">${t(TX.exit)}</a>`;
const PAGES = {
  shoe(w) { const p = byId(w.id), s = ST[w.i], nx = ST[w.i % 7 + 1], g = s.gate, all = [...p.photos, ...p.reels], pick = p.photos.length ? [p.photos[0], p.reels[0], p.photos[1]] : p.reels, rest = all.filter((n) => !pick.includes(n));
    return `<article class="d"><section class="d-top"><div class="d-drag" data-drag></div><div class="d-a">${bk}<h1 class="wm wm-${p.id}" data-focus><span class="sr">${p.name}</span>${mark(p.id)}</h1><p class="tg">${t(p.tag)}</p><p class="d-x">${t(p.text)}</p></div>${still(p.id, p.color, { lazy: false, alt: p.name })}<div class="d-b">${swatches(p, p.color)}${buyBlock(p)}</div><p class="d-dr" aria-hidden="true">${t('drag')}</p></section>
    ${p.facts[lang].map((f, k) => (pick[k] ? win(pick[k], g, f, k) : `<section class="say"><h2>${f}</h2></section>`)).join('')}
    ${rest.length ? `<section class="gal" aria-label="${t(TX.more)}"><h2>${t(TX.more)}</h2><div class="tls">${rest.map(tile).join('')}</div></section>` : ''}
    <a class="nx" href="#/shoe/${nx.p.id}" style="--room:${nx.room}"><span class="nx-t">${t(TX.nx)}</span><strong class="wm"><span class="sr">${nx.p.name}</span>${mark(nx.p.id)}</strong>${shape(nx.gate, still(nx.p.id, nx.p.color), 'nx-g')}</a></article>`; },
  process: () => `<article class="pr-p"><div class="pr-h">${bk}<h1 data-focus>${t('stepsTitle')}</h1></div>${COPY.steps.map((s) => `<section class="sp-s"><div><h2>${t(s.t)}</h2><p>${t(s.x)}</p></div></section>`).join('')}<section class="sp-e"><a class="btn" href="#/s/collection"><span>${t('collection')}</span></a></section></article>`,
  motion: () => `<article class="mo-p"><div class="pr-h">${bk}<h1 data-focus>${t(TX.all)}</h1><p>${t(TX.moX)}</p></div><div class="tls">${mix().map(tile).join('')}</div></article>`,
  about: () => `<article class="ab-p"><div class="pr-h">${bk}<h1 data-focus>${t('aboutTitle')}</h1></div><div class="ab-t">${COPY.aboutText[lang].map((x) => `<p>${x}</p>`).join('')}</div><div class="ab-f">${['vera-coppia', 'vera-suola', 'vera-mano'].map((n) => `<div class="tl">${shape('horseshoe', photo(n, { sizes: '33vw' }))}<p>${label(n)}</p></div>`).join('')}</div>
    <section class="fq" id="p-faq"><h2 tabindex="-1">${t(TX.faqT)}</h2>${qa()}</section><section class="co" id="p-contact"><div><h2 tabindex="-1">${t('contactTitle')}</h2><p>${t('contactText')}</p><p class="co-l">${ext(links.instagram, '@prb.footwear')}${ext(links.zfHelp, t('zfHelp'))}</p></div><div class="ig" id="ig"></div></section></article>`,
  legal: (w) => `<div class="paper">${bk}${legalPage(w.id)}</div>`, 404: () => `<div class="paper"><article class="legal"><h1 data-focus>${t('notFoundT')}</h1><p class="lead">${t('notFoundX')}</p><p><a class="btn" href="#/"><span>${t('goHome')}</span></a></p></article></div>`,
};
function mix() { const a = Object.keys(REEL_ALT), b = Object.keys(PHOTO_ALT), o = []; while (a.length || b.length) { if (a.length) o.push(a.shift()); if (b.length) o.push(b.shift()); if (b.length > a.length) o.push(b.pop()); } return o; }

// ---------- viaggi
const PLACE = { collection: { i: 1 }, process: { i: 8, page: 'process' }, motion: { i: 9, page: 'motion' }, about: { i: 10, page: 'about' }, faq: { i: 10, page: 'about', at: 'faq' }, contact: { i: 10, page: 'about', at: 'contact' } };
const where = (to) => (to.name === 'shoe' ? { i: 1 + ORDER.indexOf(byId(to.id)), page: 'shoe', id: to.id } : to.name === 'legal' || to.name === '404' ? { i: 10, page: to.name, id: to.id } : { ...(PLACE[to.section] || { i: null }) });
let reels = null, token = 0;
async function show(to, from) {
  const w = where(to), first = !from, me = ++token; if (w.i === null) w.i = cur.page ? cur.i : from ? 0 : 0;
  if (!first && !w.page && !cur.page) return travel(w.i);
  if (!first && w.page && w.page === cur.page && w.id === cur.id) { const e = w.at ? $('#p-' + w.at) : page; scrollToEl(e); return focusOn($('h2', e) || $('[data-focus]', page)); }
  const old = cur; cur = w; flying = true; document.body.classList.add('flying'); layer.inert = !!w.page;
  if (old.page && !first) await gsap.to(page, { autoAlpha: 0, duration: motion.off ? 0 : 0.25 }); if (me !== token) return;
  if (w.page) { page.innerHTML = PAGES[w.page](w) + foot(); page.className = 'pg pg-' + w.page; page.style.setProperty('--room', ST[w.i].room); page.style.setProperty('--ink', ink(ST[w.i].room)); } document.body.style.backgroundColor = w.page ? ST[w.i].room : '';
  const enter = () => { home.hidden = !!w.page; page.hidden = !w.page; root.dataset.page = w.page || 'home'; root.style.setProperty('--bar-bg', ST[w.i].room); scroller(!w.page); const y = w.page ? 0 : w.i * step; scrollTo(0, y); lenis?.scrollTo(y, { immediate: true, force: true }); lenis?.resize(); };
  if (old.page || first) enter(); if (w.page) { page.hidden = false; gsap.set(page, { autoAlpha: 0 }); }
  if (world) {
    world.quiet = ['legal', '404', 'about', 'motion'].includes(w.page); world.cover = !!w.page && w.page !== 'shoe'; const S1 = w.i + N * Math.round((world.s - w.i) / N), far = Math.abs(S1 - world.s), T = first || motion.off ? 0 : clamp(1.15 + far * 0.3, 1.15, 2.7), o = world.G.map((g) => g.open), st = { q: 0 }, s0 = world.s, m0 = world.m, tun0 = world.tunnel, tun = w.page === 'process' ? 1 : 0; gsap.killTweensOf(world);
    const go = () => { const q = st.q; world.s = s0 + (S1 - s0) * q; world.m = m0 + ((w.page ? 1 : 0) - m0) * q; world.tunnel = tun0 + (tun - tun0) * clamp(q * 2 - 1); world.G.forEach((g, i) => (g.open = o[i] + ((w.page && i === w.i ? 1 : 0) - o[i]) * q)); };
    if (T) await new Promise((ok) => { gsap.to(st, { q: 1, duration: T, ease: far > 1.5 ? 'power2.inOut' : 'power3.inOut', onUpdate: go, onComplete: ok }); if (w.page) gsap.delayedCall(T * 0.62, () => { if (me === token) reveal(w); }); }); else { st.q = 1; go(); }
    if (me !== token) return; world.s = w.i; go.done = true;
  }
  if (!old.page && !first) enter(); layer.hidden = !!w.page; flying = false; document.body.classList.remove('flying'); if (!w.page || first || !world || motion.off) reveal(w); if (w.page) wire(w); else if (!first) focusOn(secs[w.i]); paint(true);
  if (w.at) setTimeout(() => { scrollToEl($('#p-' + w.at), true); focusOn($('h2', $('#p-' + w.at))); }, 60);
}
let shown = 0; function reveal(w) { if (!w.page) { layer.hidden = false; return; } if (shown === token) return; shown = token; gsap.to(page, { autoAlpha: 1, duration: motion.off ? 0 : 0.4 }); if (motion.off) return; const h = $('h1', page), els = $$('.bk, .tg, .d-x, .d-b > *, .pr-h > p, .legal > *', page).slice(0, 14); gsap.from(h, { yPercent: 40, scale: 0.86, transformOrigin: '0 100%', autoAlpha: 0, duration: 0.9, ease: 'expo.out', clearProps: 'all' }); gsap.from(els, { y: 46, autoAlpha: 0, duration: 0.8, stagger: 0.045, delay: 0.08, ease: 'expo.out', clearProps: 'all' }); }
function scrollToEl(e, now) { const y = e === page ? 0 : e.getBoundingClientRect().top + scrollY - 70; if (lenis && !now) lenis.scrollTo(y, { duration: 1.2 }); else { scrollTo(0, y); lenis?.scrollTo(y, { immediate: true, force: true }); } }
function travel(i, T) { if (cur.page) return; const y = i * step; if (!lenis) { scrollTo(0, y); calmI = i; paint(true); return focusOn(secs[i]); } const d = Math.abs(((i - world.s + N * 1.5) % N) - N / 2); lenis.scrollTo(y, { programmatic: true, duration: T ?? clamp(0.9 + d * 0.36, 1, 3), easing: (x) => (x < 0.5 ? 4 * x ** 3 : 1 - (-2 * x + 2) ** 3 / 2), onComplete: () => focusOn(secs[i]) }); }
doors.forEach((b, i) => b.addEventListener('click', () => { if (cur.page) { cur.i = i; const s = ST[i]; if (location.hash === '#/' || location.hash === '') show({ name: 'home' }, {}); else { jumpTo = i; location.hash = '#/'; } } else travel(i); })); let jumpTo = null;

function wire(w) {
  reels?.disconnect(); reels = watchReels(page); if ($('#ig', page)) instagramBox($('#ig', page)); if (!w.page) return; const h = $('[data-focus]', page); if (h && route.now && document.activeElement !== h && token > 1) focusOn(h);
  $$('.sw input', page).forEach((i) => i.addEventListener('change', () => { const c = i.value; $('[data-colname]', page).textContent = colorName(c); $('.d-top > img', page).src = asset(`media/shoe/${w.id}-${c}.webp`); if (world) { world.color(world.G[w.i], c, motion.off ? null : gsap); if (!motion.off) gsap.fromTo(world, { spin: 0 }, { spin: Math.PI * 2, duration: 1.1, ease: 'power3.inOut', onComplete() { world.spin = 0; } }); } }));
}
// finestra che si allarga fino a riempire lo schermo
document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-open]'); if (!b) return; const n = b.dataset.open, r = b.getBoundingClientRect(), box = html(`<div class="lb" role="dialog" aria-modal="true" aria-label="${alt(n)}"><img class="lb-bg" src="${asset(isR(n) ? `media/reel/${n}.webp` : `media/foto/${n}-s.webp`)}" alt="">${isR(n) ? `<video src="${asset(`media/reel/${n}.mp4`)}" poster="${asset(`media/reel/${n}.webp`)}" loop muted playsinline controls ${motion.off ? '' : 'autoplay'} aria-label="${alt(n)}"></video>` : `<img src="${asset(`media/foto/${n}.webp`)}" alt="${alt(n)}">`}<p class="lb-c">${alt(n)}<small>${label(n)}</small></p><button type="button" class="lb-x btn"><span>${t('close')}</span></button></div>`); const m = maskUrl(gateOf(n)); box.style.maskImage = box.style.webkitMaskImage = m.url; box.style.maskRepeat = box.style.webkitMaskRepeat = 'no-repeat'; document.body.append(box); lenis?.stop();
  const W = innerWidth, H = innerHeight, S = Math.max(W, H) * 3.4, big = { w: S * Math.max(1, m.ar), h: S / Math.min(1, m.ar) * (m.ar > 1 ? 1 / m.ar : 1), x: W / 2, y: H / 2 }, sm = { w: r.width, h: r.height, x: r.left + r.width / 2, y: r.top + r.height / 2 }, v = { ...sm }; const put = () => { box.style.maskSize = box.style.webkitMaskSize = `${v.w}px ${v.h}px`; box.style.maskPosition = box.style.webkitMaskPosition = `${v.x - v.w / 2}px ${v.y - v.h / 2}px`; }; put();
  gsap.to(v, { ...big, duration: motion.off ? 0 : 1.1, ease: 'expo.in', onUpdate: put, onComplete() { box.style.maskImage = box.style.webkitMaskImage = 'none'; } }); $('.lb-x', box).focus();
  const end = () => { document.removeEventListener('keydown', key); box.style.maskImage = box.style.webkitMaskImage = m.url; gsap.to(v, { ...sm, duration: motion.off ? 0 : 0.7, ease: 'expo.out', onUpdate: put, onComplete() { box.remove(); lenis?.start(); b.focus({ preventScroll: true }); } }); }, key = (ev) => { if (ev.key === 'Escape') end(); if (ev.key === 'Tab') { const f = [$('video', box), $('.lb-x', box)].filter(Boolean); ev.preventDefault(); f[(f.indexOf(document.activeElement) + 1) % f.length].focus(); } }; document.addEventListener('keydown', key); $('.lb-x', box).addEventListener('click', end);
});

// ---------- ogni fotogramma
let last = 0, lastS = 0, lastY = 0, idle = 0, fc = 0, tis = []; const cacheTi = () => { tis = $$('[data-ti]').map((e) => { const r = e.getBoundingClientRect(); return { e, x: r.left + r.width / 2, y: r.top + r.height / 2 }; }); };
function paint(force) { // colore delle voci in alto e porta corrente
  if (world && (force || fc % 5 === 0)) for (const o of tis) { let c = cur.page && !flying ? topInk() : ink(world.at(o.x, o.y) || '#ecebe6'); if (o.c !== c) { o.c = c; o.e.style.color = c; } } const j = cur.page ? cur.i : Math.round(mod(world ? world.s : calmI)) % N; if (paint.j !== j) { paint.j = j; doors.forEach((b, i) => b.toggleAttribute('aria-current', i === j)); secs.forEach((s, i) => s.classList.toggle('on', i === j)); }
}
const topInk = () => ink(ST[cur.i].room);
function tick(now) {
  requestAnimationFrame(tick); lenis?.raf(now); const dt = Math.min(0.05, (now - last) / 1000 || 0.016); last = now; fc++; const H = innerHeight;
  if (!cur.page && !flying) { const s = (lenis ? lenis.scroll : scrollY) / step; if (world) world.s = lenis ? s : Math.round(s); else calmI = Math.round(s); if (lenis) { const v = Math.abs(lenis.velocity); idle = v < 0.6 ? idle + dt : 0; const fr = s - Math.round(s); if (idle > 0.35 && idle < 9 && Math.abs(fr) > 0.004 && !lenis.isLocked && !touching) { idle = 9; travel(mod(Math.round(s)), 0.9 + Math.abs(fr)); } if (v > 2) idle = 0; } }
  if (cur.page && !flying) pageFrame(H); const bar = $('.top'), dy = scrollY - lastY; lastY = scrollY; if (cur.page && !flying) { if (dy > 3 && scrollY > 90) bar.classList.add('up'); else if (dy < -3 || scrollY < 90) bar.classList.remove('up'); bar.classList.toggle('bar', scrollY > 90); } else bar.classList.remove('up', 'bar'); if (!world) return paint();
  let ds = world.s - lastS; if (Math.abs(ds) > N / 2) ds = 0; lastS = world.s; world.r.userData.tick(now); if (!drag.on) { drag.x += drag.vx; drag.vx *= 0.95; drag.y *= 0.96; } world.frame(dt, motion.off ? 0 : ds / dt / 2.4);
  if (!layer.hidden) secs.forEach((e, j) => { const w = world.wall(j), k = w ? w.scale : 0, on = w && k > 0.3 && k < 5 && w.rel < 1.4; if (!on) { if (e._v !== 0) { e._v = 0; e.style.opacity = 0; e.style.pointerEvents = 'none'; } return; } const o = clamp((k - 0.58) / 0.3) * clamp((4.2 - k) / 1.4); e._v = 1; e.style.opacity = o.toFixed(3); e.style.pointerEvents = Math.abs(w.rel) < 0.25 && !flying ? 'auto' : 'none'; e.style.transform = `translate3d(${w.x.toFixed(2)}px,${w.y.toFixed(2)}px,0) rotate(${w.rot.toFixed(4)}rad) scale(${k.toFixed(4)})`; });
  paint();
}
function pageFrame(H) {
  const y = scrollY, p = y / H; if (cur.page === 'shoe' && world) { const tall = world.tall, side = tall ? 0 : 0.055; world.niche.x = side; world.niche.y = (tall ? 0.34 : 0.03) + Math.min(p * 2, 6); Object.assign(world.pose, { x: side, y: world.niche.y, s: tall ? 0.94 * Math.min(1, 0.6 * H / innerWidth) : Math.min(1.03, 0.53 * innerWidth / H), rx: 0.17 + drag.y - p * 0.9, ry: -0.62 + drag.x + p * 2.2 + (motion.off ? 0 : Math.sin(world.time * 0.5) * 0.07), rz: p * 0.3 }); }
  if (cur.page === 'process' && world) { const G = world.G[8], secs2 = $$('.sp-s', page), a = secs2[0].offsetTop - H * 0.9, b = secs2.at(-1).offsetTop + secs2.at(-1).offsetHeight - H * 0.4, u = clamp((y - a) / (b - a)); if (G.slices) { const c = (G.centers ??= centers(G.slices)), kc = -3.4 + u * 29.5, S = 2.6, k = clamp(kc, 0, 23), f = Math.floor(k), g = Math.min(23, f + 1), q = k - f, mx = c[f].x + (c[g].x - c[f].x) * q, my = c[f].y + (c[g].y - c[f].y) * q; world.tZ = world.R + S * ((kc - 11.5) + c.h0 + (c.h1 - c.h0) * (kc + 0.5) / 24); world.tX = -mx * S; world.tY = -my * S; } }
  $$('.win', page).forEach((e) => { const r = e.getBoundingClientRect(); if (r.bottom < 0 || r.top > H) return; const m = $('.win-m', e), q = clamp(-r.top / (r.height - H)), z = clamp(q / 0.78), S = Math.max(innerWidth, H); m.dataset.p = z.toFixed(2); m.style.setProperty('--k', `${(Math.min(innerWidth, H) * 0.56 * Math.pow(S * 4.2 / (Math.min(innerWidth, H) * 0.56), z * z * (motion.off ? 0 : 1))).toFixed(0)}px`); e.style.setProperty('--z', z.toFixed(3)); });
}
function centers(mesh) { const g = mesh.geometry, P = g.attributes.position.array, S = g.attributes.aSlab.array, v = mesh.position.clone(), q = mesh.quaternion.clone().setFromUnitVectors(g.userData.axis, v.clone().set(0, 0, -1)), rz = mesh.quaternion.clone().setFromAxisAngle(v.clone().set(0, 0, 1), Math.PI / 6), b = Array.from({ length: 24 }, () => [9, -9, 9, -9]); for (let i = 0; i < S.length; i += 2) { v.set(P[i * 3], P[i * 3 + 1], P[i * 3 + 2]).applyQuaternion(q).applyQuaternion(rz); const c = b[S[i]]; if (v.x < c[0]) c[0] = v.x; if (v.x > c[1]) c[1] = v.x; if (v.y < c[2]) c[2] = v.y; if (v.y > c[3]) c[3] = v.y; } const o = b.map((c) => ({ x: (c[0] + c[1]) / 2, y: (c[2] + c[3]) / 2 })); [o.h0, o.h1] = g.userData.range.toArray(); return o; }

let touching = false; addEventListener('touchstart', () => (touching = true), { passive: true }); addEventListener('touchend', () => (touching = false), { passive: true });
addEventListener('pointermove', (e) => { if (world && !isTouch && !motion.off) { world.mouse.x = e.clientX / innerWidth * 2 - 1; world.mouse.y = e.clientY / innerHeight * 2 - 1; } if (drag.on) { drag.vx = (e.clientX - drag.px) * 0.0072; drag.x += drag.vx; if (!isTouch) drag.y += (e.clientY - drag.py) * 0.005; drag.px = e.clientX; drag.py = e.clientY; } }, { passive: true });
addEventListener('pointerdown', (e) => { if (!e.target.closest?.('[data-drag]')) return; drag.on = true; drag.px = e.clientX; drag.py = e.clientY; document.body.classList.add('grab'); }); const up = () => { drag.on = false; document.body.classList.remove('grab'); }; addEventListener('pointerup', up); addEventListener('pointercancel', up);
addEventListener('keydown', (e) => { if (cur.page || flying || e.altKey || e.ctrlKey || e.metaKey || $('.lb') || (e.target.closest?.('button,a,input,.ck') && [' ', 'Enter'].includes(e.key))) return; const d = { ArrowDown: 1, ArrowRight: 1, PageDown: 1, ' ': e.shiftKey ? -1 : 1, ArrowUp: -1, ArrowLeft: -1, PageUp: -1 }[e.key]; if (d) { e.preventDefault(); travel(mod(Math.round(world ? world.s : calmI) + d), 1.15); } else if (e.key === 'Home') { e.preventDefault(); travel(0); } });
secs.forEach((s, i) => s.addEventListener('focusin', () => { if (!cur.page && !flying && (paint.j !== i)) travel(i, 0.8); }));
let rz; addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(() => { const s = world ? world.s : calmI; size(); cacheTi(); if (!cur.page) { scrollTo(0, s * step); lenis?.scrollTo(mod(s) * step, { immediate: true, force: true }); } }, 120); });
motion.on(() => { const s = Math.round(world ? world.s : calmI); scroller(!cur.page); if (!cur.page) { scrollTo(0, mod(s) * step); lenis?.scrollTo(mod(s) * step, { immediate: true, force: true }); } });

// ---------- avvio
boot(); size(); cacheTi(); document.fonts.ready.then(cacheTi);
route.on((to, from) => { if (jumpTo !== null && !to.section && to.name === 'home') { cur.i = jumpTo; jumpTo = null; } show(to, from); }); root.dataset.page = 'home'; route.start(); if (world && !cur.page) world.G.forEach((G, j) => world.lod(G, j < 2 ? 'lo' : 'xs')); requestAnimationFrame(tick);
await Promise.all([document.fonts.ready, new Promise((ok) => { const f = () => (!world || cur.page || world.G[0].mesh.visible ? ok() : setTimeout(f, 60)); f(); setTimeout(ok, 6000); })]);
const L0 = $('.load'); if (motion.off) L0.remove(); else { gsap.timeline({ onComplete: () => L0.remove() }).to('.load i', { scale: 26, duration: 1.25, stagger: { each: 0.09, from: 'end' }, ease: 'expo.in' }).to(L0, { autoAlpha: 0, duration: 0.25 }, '-=0.12'); if (world && !cur.page && cur.i === 0) { flying = true; const o = { s: -0.62 }; world.s = -0.62; gsap.to(o, { s: 0, duration: 2.1, delay: 0.75, ease: 'power3.out', onUpdate: () => (world.s = o.s), onComplete: () => (flying = false) }); } }
window.__prb = { gsap, world, route, lenis: () => lenis, get cur() { return cur; }, travel, get step() { return step; } };
