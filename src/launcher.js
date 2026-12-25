import '@fontsource-variable/archivo/wdth.css';
import './core/base.css';
import './launcher.css';
import gsap from 'gsap';
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, links = [...document.querySelectorAll('#v a')];
if (!calm) gsap.from(links, { yPercent: 110, duration: 1.2, stagger: 0.09, ease: 'expo.out', clearProps: 'transform' });
// il pannello scelto si allarga fino ai bordi, poi si entra
links.forEach((a) => a.addEventListener('click', (e) => { if (calm || e.metaKey || e.ctrlKey || e.shiftKey || e.button) return; e.preventDefault(); const r = a.getBoundingClientRect(), k = document.createElement('div'); k.className = 'go'; k.style.background = getComputedStyle(a).getPropertyValue('--c'); k.style.setProperty('--p', getComputedStyle(a).getPropertyValue('--p') || '46%'); k.append(a.querySelector('img').cloneNode()); document.body.append(k); const s = innerWidth > 760 ? 0.12 : 0, h = innerHeight * s; const o = { l: r.left, r: r.right, t: r.top, b: r.bottom, k: h }; const put = () => (k.style.clipPath = `polygon(${o.l + o.k}px ${o.t}px, ${o.r + o.k}px ${o.t}px, ${o.r - o.k}px ${o.b}px, ${o.l - o.k}px ${o.b}px)`); put(); gsap.to(o, { l: -h, r: innerWidth + h, t: 0, b: innerHeight, duration: 0.8, ease: 'expo.inOut', onUpdate: put, onComplete: () => (location.href = a.href) }); }));
addEventListener('pageshow', () => document.querySelectorAll('.go').forEach((e) => e.remove()));
