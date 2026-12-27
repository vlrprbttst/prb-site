// Foto e reel a tutto schermo. Avanti e indietro all'infinito con le frecce, la tastiera o il dito.
// Il riquadro cliccato si allarga fino ai bordi; quando si chiude torna su quello che stavi guardando, non su quello da cui eri partito.
import gsap from 'gsap';
import { $, $$, html, t, calm, holdReels, route, focusOn, untouched } from './app.js';
import { share, shareIcon, mediaLink } from './share.js';
const mod = (a, n) => ((a % n) + n) % n, px = (v) => `${Math.round(v * 10) / 10}px`, poly = (L) => `polygon(${L.map(([x, y]) => `${px(x)} ${px(y)}`).join(', ')})`; // mai "0.0px": GSAP sbaglia l'unita' e la sagoma resta ferma
const LEAN = Math.tan(13.5 * Math.PI / 180) / 2; // meta' della pendenza del logo
const arrow = (d) => `<button type="button" class="ar lb-a" data-go="${d}" aria-label="${t(d < 0 ? 'before' : 'after')}"><svg viewBox="0 0 64 64" aria-hidden="true"><path d="${d < 0 ? 'M38 14L20 32l18 18' : 'M26 14l18 18-18 18'}"/></svg></button>`;
let live = null;
export const closeBox = () => live?.(true); // la pagina sotto e' cambiata: via subito

// stop e start fermano e riprendono la pagina, reveal(card) porta un riquadro dove si vede
export function openBox(card, { stop, start, reveal }) {
  if (live) return; const list = $$('.card', card.closest('.mo, .d-g')); let i = list.indexOf(card), now = null, tl = null, shut = false, from = null;
  const el = html(`<div class="lb" role="dialog" aria-modal="true" aria-label="${t('viewer')}"><div class="lb-s"></div><div class="lb-b"><button type="button" class="lb-w" aria-label="${t('share')}">${shareIcon}</button><button type="button" class="lb-x">${t('close')}</button></div>${list.length > 1 ? arrow(-1) + arrow(1) : ''}<p class="sr" aria-live="polite"></p></div>`), stage = $('.lb-s', el), said = $('[aria-live]', el), X = $('.lb-x', el), S = $('.lb-w', el), arrows = $$('.lb-a', el);
  // la foto o il video in grande: copia di quello piccolo
  const make = (c) => { const v = $('video, img', c), film = v.tagName === 'VIDEO', big = v.cloneNode(true), m = html('<div class="lb-m"></div>'); delete big.dataset.reel; delete big.dataset.in; big.style.setProperty('--r', v.getAttribute('width') / v.getAttribute('height')); if (film) { big.muted = big.defaultMuted = true; big.preload = 'auto'; big.controls = true; big.poster = v.dataset.poster; } else { big.loading = 'eager'; big.sizes = '100vw'; big.style.background = `url("${v.currentSrc}") center / cover`; } m.append(big); return { m, big, film, name: film ? v.getAttribute('aria-label') : v.alt }; };
  const warm = (k) => { const v = $('video, img', list[mod(k, list.length)]), p = new Image(); if (v.dataset.poster) p.src = v.dataset.poster; else { p.sizes = '100vw'; p.srcset = v.srcset; } }; // copertina o foto pronta prima del clic
  const play = (b) => b.film && b.big.play().catch(() => {}), whole = () => poly([[0, 0], [innerWidth, 0], [innerWidth, innerHeight], [0, innerHeight]]);
  // la sagoma del riquadro piccolo (la parte sotto al menu non conta) e dove mettere la copia grande perche' ci combaci sopra
  const frame = (c) => { const r = c.getBoundingClientRect(), s = c.closest('.mo-r') ? r.height * 0.1125 : 0, top = Math.max(r.top, $('.top').offsetHeight), f = Math.min(1, (top - r.top) / r.height); return poly([[r.left + s * (1 - f), top], [r.right - s * f, top], [r.right - s, r.bottom], [r.left, r.bottom]]); };
  const over = (c) => { const a = c.getBoundingClientRect(), b = now.big.getBoundingClientRect(); return { x: a.left + a.width / 2 - b.left - b.width / 2, y: a.top + a.height / 2 - b.top - b.height / 2, scale: Math.max(a.width / b.width, a.height / b.height) }; };

  now = make(card); said.textContent = now.name; stage.append(now.m); document.body.append(el); live = end; stop(); holdReels(true); const small = $('video', card); if (now.film) { if (small.readyState > 1) { const f = document.createElement('canvas'); f.width = small.videoWidth; f.height = small.videoHeight; f.getContext('2d').drawImage(small, 0, 0); now.big.poster = f.toDataURL('image/jpeg', 0.85); } now.big.currentTime = small.currentTime; } play(now); /* la copia parte dal fotogramma che stavi vedendo, senza lampi */ untouched() ? focusOn(el) : X.focus({ preventScroll: true }); warm(i + 1); warm(i - 1);
  if (!calm.on) { gsap.from(now.big, { ...over(card), duration: 0.8, ease: 'expo.inOut', clearProps: 'transform' }); gsap.fromTo(el, { clipPath: frame(card) }, { clipPath: whole(), duration: 0.8, ease: 'expo.inOut', onComplete: () => !shut && (el.style.clipPath = '') }); }

  // il nuovo entra dietro a un taglio inclinato con il filo bianco, come i bordi delle sezioni
  function go(d) {
    if (shut || list.length < 2) return; tl?.progress(1); i = mod(i + d, list.length); const a = now, b = now = make(list[i]), W = innerWidth, H = innerHeight, s = H * LEAN, o = { k: 0 }, line = html('<div class="lb-l"></div>'); if (a.film) a.big.pause(); play(b); said.textContent = b.name; warm(i + d); if (calm.on) { stage.append(b.m); a.m.remove(); return; }
    const cut = () => { const x = d > 0 ? W + s - (W + 2 * s) * o.k : (W + 2 * s) * o.k - s, far = d > 0 ? W + 3 * s : -3 * s; b.m.style.clipPath = poly([[x + s, 0], [far, 0], [far, H], [x - s, H]]); line.style.clipPath = poly([[x + s - 1.5, 0], [x + s + 1.5, 0], [x - s + 1.5, H], [x - s - 1.5, H]]); }; cut(); stage.append(b.m, line);
    tl = gsap.timeline({ onComplete() { a.m.remove(); line.remove(); b.m.style.clipPath = ''; gsap.set(b.big, { clearProps: 'transform' }); tl = null; } }).to(o, { k: 1, duration: 0.68, ease: 'expo.inOut', onUpdate: cut }, 0).to(a.big, { x: -d * W * 0.14, duration: 0.68, ease: 'expo.inOut' }, 0).from(b.big, { x: d * W * 0.14, duration: 0.68, ease: 'expo.inOut' }, 0);
  }
  function end(fast) {
    if (shut) return; shut = true; live = null; tl?.progress(1); removeEventListener('keydown', keys, true); removeEventListener('popstate', back); const c = list[i], done = () => { el.remove(); start(); holdReels(false); if (fast !== true) untouched() ? focusOn(c) : $('.card-b', c).focus({ preventScroll: true }); }; if (now.film) { now.big.pause(); $('video', c).currentTime = now.big.currentTime; } if (fast === true) return done();
    if (c !== card) reveal(c); if (calm.on) return done(); gsap.killTweensOf([el, now.big]); gsap.set(now.big, { clearProps: 'transform' }); now.big.controls = false; gsap.to(now.big, { ...over(c), duration: 0.62, ease: 'expo.inOut' }); gsap.fromTo(el, { clipPath: whole() }, { clipPath: frame(c), duration: 0.62, ease: 'expo.inOut', onComplete: done });
  }
  // il tasto "indietro" del telefono chiude il video, non la pagina
  const back = () => end(), close = () => (history.state?.box ? history.back() : end()); history.pushState({ ...history.state, box: 1 }, ''); addEventListener('popstate', back);
  function keys(e) {
    if (e.key === 'Escape') { e.stopImmediatePropagation(); close(); } const d = { ArrowLeft: -1, ArrowRight: 1 }[e.key]; if (d && !e.altKey && !e.ctrlKey && !e.metaKey) { e.preventDefault(); e.stopImmediatePropagation(); go(d); }
    if (e.key === 'Tab') { e.preventDefault(); const f = [S, X, ...arrows, ...(now.film ? [now.big] : [])], n = f.indexOf(document.activeElement); f[mod(e.shiftKey ? Math.max(n, 0) - 1 : n + 1, f.length)].focus(); }
  }
  addEventListener('keydown', keys, true); X.addEventListener('click', close); S.addEventListener('click', () => share(S, mediaLink(list[i].dataset.m, route.now.id))); /* sempre quello che si sta guardando */ arrows.forEach((b) => b.addEventListener('click', () => go(+b.dataset.go))); stage.addEventListener('click', (e) => e.target.matches('.lb-m') && close());
  // dito: si sfoglia di lato. Non sui comandi del video e non con la pagina ingrandita
  let p = null; el.addEventListener('touchstart', (e) => { const q = e.touches[0]; p = e.touches.length === 1 && (visualViewport?.scale ?? 1) < 1.05 && !(now.film && q.clientY > now.big.getBoundingClientRect().bottom - 84) && !e.target.closest('button') ? [q.clientX, q.clientY] : null; }, { passive: true, capture: true });
  el.addEventListener('touchend', (e) => { if (!p) return; const q = e.changedTouches[0], dx = q.clientX - p[0], dy = q.clientY - p[1]; p = null; if (Math.abs(dx) > 40 && Math.abs(dx) > 1.5 * Math.abs(dy)) go(dx < 0 ? 1 : -1); }, { passive: true, capture: true });
}
