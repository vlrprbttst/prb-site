import '@fontsource-variable/archivo/wdth.css';
import '../core/base.css';
import './style.css';
import gsap from 'gsap';
import Lenis from 'lenis';
import { $, $$, html, t, lang, motion, route, boot, focusOn, isTouch, PRODUCTS, byId, isLive, status, buyBlock, swatches, still, photo, reel, watchReels, legalPage, legalLinks, instagramBox, split, links, ext, colorName, asset } from '../core/app.js';
import { hasWebGL, FOAM, loadGeometry, setFoam } from '../core/shoe.js';
import { Stage, markSvg } from './stage.js';

const C = (it, en) => ({ it, en });
const TXT = {
  heroSub: C('Sette modelli. Un pezzo solo. Stampate quando le ordini.', 'Seven models. One piece each. Printed when you order.'), see: C('Guarda la collezione', 'See the collection'), scroll: C('Scorri per aprirla', 'Scroll to open it up'),
  layers: C('Strati', 'Layers'), openUp: C('Aprila a fette', 'Slice it open'), closeUp: C('Richiudila', 'Close it'), index: C('Vai al modello', 'Go to model'), dims: C('misure del file di partenza', 'size of the source file'), all: C('Tutti i modelli', 'All models'), inside: C('L’interno è illustrativo', 'The inside is illustrative'),
  motionT: C('Si muovono anche qui', 'They move here too'), motionX: C('Clicca un reel: si apre a tutto schermo.', 'Click a reel: it opens full screen.'), more: C('Da vicino', 'Up close'), faqT: C('Domande, risposte', 'Questions, answers'),
};
const prb = await markSvg('prb'), zf = await markSvg('zellerfeld');
const lockup = `<span class="lock" role="img" aria-label="PRB × Zellerfeld">${prb}<b aria-hidden="true">×</b>${zf}</span>`;
const ORDER = PRODUCTS, app = $('#app');

app.innerHTML = `
<header class="top"><a class="logo" href="#/" aria-label="PRB, ${t('home')}">${prb}</a>
  <nav class="nav" aria-label="${t('menu')}"><a href="#/s/collection">${t('collection')}</a><a href="#/s/process">${t('process')}</a><a href="#/s/motion">${t('motion')}</a><a href="#/s/faq">${t('faq')}</a><a href="#/s/contact">${t('contact')}</a></nav>
  <div class="tools"><button type="button" data-lang aria-label="${t('langShort')}: ${t('langSwitch')}">${t('langShort')}</button><button type="button" class="mo-b" data-motion aria-pressed="false"><span data-label class="sr"></span><svg viewBox="0 0 24 24" aria-hidden="true"><path class="p" d="M8 5v14M16 5v14"/><path class="q" d="M8 5l11 7-11 7z"/></svg></button></div></header>
<main id="main" tabindex="-1">
<div id="home">
  <section class="hero" aria-labelledby="h1"><h1 id="h1">${t('bio')}</h1><div class="hero-b"><p>${t(TXT.heroSub)}</p><a class="btn" href="#/s/collection"><span>${t(TXT.see)}</span></a></div><div class="hero-i">${still('ja1pur', 'yellow', { lazy: false })}</div></section>
  <section class="story" aria-label="PRB"><div class="story-in">${['manifesto'].map(() => '').join('')}<div id="mani"></div></div></section>
  <section class="posters" id="s-collection" aria-label="${t('collection')}"><div class="po-stage">
    ${ORDER.map((p, i) => `<article class="po" data-i="${i}" style="--ink:${FOAM[p.color].ink};--bgc:${FOAM[p.color].bg}"><div class="po-a"><h2><a href="#/shoe/${p.id}">${p.name}</a></h2><p class="po-t">${t(p.tag)}</p><p class="po-x">${t(p.text)}</p></div><div class="po-b"><p class="po-p">${status(p)}</p><a class="btn" href="#/shoe/${p.id}" aria-label="${t('open')} ${p.name}"><span>${t('open')}</span></a>${lockup}</div>${still(p.id, p.color)}</article>`).join('')}
    <nav class="po-n" aria-label="${t(TXT.index)}">${ORDER.map((p, i) => `<button type="button" data-go="${i}" aria-label="${p.name}"><span class="po-nl">${p.name}</span><i aria-hidden="true"></i></button>`).join('')}</nav></div></section>
  <section class="proc" id="s-process" aria-labelledby="pr-t"><div class="proc-in"><h2 id="pr-t">${t('stepsTitle')}</h2><ol id="steps"></ol><svg class="dims" aria-hidden="true"><path/><text class="d1"></text><text class="d2"></text><text class="d3">${t(TXT.dims)}</text></svg></div></section>
  <div class="solid">
  <section class="mo" id="s-motion" data-tone="d" data-cut=".24" aria-labelledby="mo-t"><div class="mo-h"><h2 id="mo-t">${t(TXT.motionT)}</h2><p>${t(TXT.motionX)}</p></div>
    ${[['extra-unidentified', 'ja1pur-stampe', 'marrak3ch-specchi', 'geta-galleria', 'l4nga-metro', 'setta-piscina', 'slide-pavimenti', 'extra-infinito'], ['slide-torre', 'l4nga-pezzi', 'marrak3ch-notte', 'l4nga-slide-vite', 'ja1pur-citta', 'setta-inchiostro', 'l4nga-slide-lampi', 'geta-eclissi', 'extra-affissioni']].map((r, i) => `<div class="mo-r" data-dir="${i ? 1 : -1}">${r.map((n) => `<div class="card">${reel(n)}<button type="button" class="card-b" data-reel-open aria-label=""></button></div>`).join('')}</div>`).join('')}</section>
  <section class="ab" id="s-about" data-tone="l" data-cut=".08" aria-labelledby="ab-t"><div class="nums" aria-hidden="true"><span>1</span><span>2</span><span>3</span><span>4</span></div><h2 id="ab-t">${t('aboutTitle')}</h2><div class="ab-x" id="ab-x"></div><div class="ab-p">${photo('vera-coppia')}${photo('vera-suola')}${photo('vera-mano')}</div></section>
  <section class="fq" id="s-faq" data-tone="l" data-cut=".08" aria-labelledby="fq-t"><h2 id="fq-t">${t(TXT.faqT)}</h2><div id="faq"></div></section>
  <section class="co" id="s-contact" data-tone="l" data-cut=".08" aria-labelledby="co-t"><div><h2 id="co-t">${t('contactTitle')}</h2><p>${t('contactText')}</p><p class="co-l">${ext(links.instagram, '@prb.footwear')}${ext(links.zfHelp, t('zfHelp'))}</p></div><div class="ig" id="ig"></div></section>
  </div>
</div>
<div id="page" hidden></div>
</main>
<footer class="foot" data-tone="d"><div class="mar" aria-hidden="true"><div>${'<span>JA1PUR</span><span>TOKYO2</span><span>MARRAK3CH</span><span>L4NGA</span>'.repeat(4)}</div></div><div class="foot-g"><p class="foot-l">${prb}</p><nav aria-label="${t('collection')}">${ORDER.map((p) => `<a href="#/shoe/${p.id}">${p.name}</a>`).join('')}</nav><nav aria-label="${t('legal')}">${legalLinks()}</nav><p class="foot-z"><span>${t('printedWith')}</span><a href="${links.zellerfeld}" target="_blank" rel="noopener noreferrer" aria-label="Zellerfeld ${t('extLink')}">${zf}</a></p><p class="foot-o" id="own"></p></div></footer>
<div class="load" role="status"><b>000</b><span class="sr">${t('loading')}</span></div>`;

// testi con liste
const { COPY } = await import('../core/copy.js'); const { OWNER } = await import('../core/owner.js');
$('#mani').innerHTML = COPY.manifesto.map((m, i) => `<article class="st" data-k="${i}"><h2>${m[lang]}</h2><p>${m.sub[lang]}</p></article>`).join('');
$('#steps').innerHTML = COPY.steps.map((s, i) => `<li class="ps" data-k="${i}"><h3>${t(s.t)}</h3><p>${t(s.x)}</p></li>`).join('');
$('#ab-x').innerHTML = COPY.aboutText[lang].map((p) => `<p>${p}</p>`).join('');
$('#faq').innerHTML = COPY.faqItems.map((f, i) => `<div class="qa"><h3><button type="button" aria-expanded="false" aria-controls="qa-${i}"><span>${t(f.q)}</span><i aria-hidden="true"></i></button></h3><div class="qa-x" id="qa-${i}" hidden><p>${t(f.a)}</p></div></div>`).join('');
const ph = (s) => (/^\[/.test(s) ? `<mark class="ph">${s}</mark>` : s); $('#own').innerHTML = `© 2026 PRB. ${ph(OWNER.name)}, ${ph(OWNER.address)}. ${lang === 'it' ? 'P.IVA' : 'VAT'} ${ph(OWNER.vat)}`;
$$('.card').forEach((c) => $('.card-b', c).setAttribute('aria-label', $('video', c).getAttribute('aria-label'))); instagramBox($('#ig'));

// ---------- scena
const gl = hasWebGL(); document.documentElement.classList.toggle('no-gl', !gl); const stage = gl ? new Stage($('#gl')) : null;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), ss = (x) => { x = clamp(x); return x * x * (3 - 2 * x); };
const kf = (p, s) => { if (p <= s[0][0]) return s[0][1]; for (let i = 1; i < s.length; i++) if (p <= s[i][0]) return s[i - 1][1] + (s[i][1] - s[i - 1][1]) * ss((p - s[i - 1][0]) / (s[i][0] - s[i - 1][0])); return s.at(-1)[1]; };
const ground = (p, color = p.color, key = '') => ({ key: `${p.id}-${color}${key}`, id: p.id, color, bg: color, word: p.id });
let G = [], M = {}, tall = false;
function measure() {
  const H = innerHeight; tall = innerWidth / H < 0.8; const top = (e) => e.getBoundingClientRect().top + scrollY; const el = { story: $('.story'), posters: $('.posters'), proc: $('.proc'), solid: $('.solid') };
  M = { H }; for (const k in el) M[k] = { a: top(el[k]), h: el[k].offsetHeight }; M.seg = (M.posters.h - H) / (ORDER.length - 0.35); M.step = (M.proc.h - H) / 4;
  const J = byId('ja1pur'), K = byId('marrak3ch'); G = [{ key: 'hero', id: J.id, color: 'yellow', bg: 'yellow', word: 'prb', b: -1 }, { key: 'story', id: J.id, color: 'yellow', bg: 'black', word: null, a: M.story.a - H * 0.62, b: M.story.a + H * 0.02 }];
  ORDER.forEach((p, i) => { const at = M.posters.a + i * M.seg; G.push({ ...ground(p), a: at - (i ? 0.42 * M.seg : H * 0.7), b: at + (i ? 0.06 * M.seg : 0) }); });
  const pr = (color, k, u) => G.push({ key: 'proc-' + k, id: K.id, color, bg: 'black', word: null, a: M.proc.a + u * M.step - (k ? 0.1 * M.step : H * 0.7), b: M.proc.a + u * M.step + (k ? 0.1 * M.step : 0) }); pr('oat', 0, 0); pr('yellow', 1, 0.3); pr('lilac', 2, 0.55); pr('stone', 3, 0.8);
}
const drag = { x: 0, y: 0, vx: 0, vy: 0, on: false, px: 0, py: 0 }, mouse = { x: 0, y: 0 }; let detail = null, trans = null, layer = 9;
function homePose(y) {
  stage.fade = 1;   const T = stage.target, H = M.H; let i = 0; while (i + 1 < G.length && y >= G[i + 1].b) i++; const A = G[i], B = G[i + 1], sweep = B ? clamp((y - B.a) / (B.b - B.a)) : 0; if (!trans) stage.pair(A, motion.off ? null : B, sweep); if (motion.off && B && sweep > 0.5 && !trans) stage.pair(B, null, 0);
  Object.assign(T, { spread: 0, wave: 0, print: 9, rz: 0, sh: 1 }); const st = (y - M.story.a) / (M.story.h - H), po = (y - M.posters.a) / M.seg, pr = (y - M.proc.a) / M.step;
  if (y < M.story.a - H * 0.3) { const p = y / H; Object.assign(T, { x: tall ? 0 : 0.2 - p * 0.2, y: tall ? 0.14 : 0.06, s: tall ? 1.02 : 1.16, rx: 0.17, ry: -0.66 + p * 0.4, sh: 0.66 }); if (intro < 1) T.print = -2.2 + intro * 5; }
  else if (y < M.posters.a - H * 0.35) { const o = motion.off ? 0 : 1; Object.assign(T, { x: 0, y: 0.02, spread: o * kf(st, [[0.04, 0], [0.3, 1], [0.8, 1], [0.99, 0]]), wave: o, s: kf(st, [[0, 1.05], [0.3, tall ? 0.52 : 0.72], [0.8, tall ? 0.52 : 0.72], [1, 1.05]]), rx: kf(st, [[0, 0.17], [0.35, 0.42], [0.7, -0.1], [1, 0.17]]), ry: kf(st, [[0, -0.26], [0.35, -0.5], [0.72, 0.42], [1, -0.25]]), sh: 0 }); }
  else if (y < M.proc.a - H * 0.35) { Object.assign(T, { x: 0, y: tall ? 0.2 : 0.02, s: 1.12, rx: 0.18 + 0.06 * Math.sin(po * 6.283), ry: motion.off ? -0.6 : -0.58 + 0.33 * Math.cos(po * 6.283) }); }
  else { const s = clamp(pr, 0, 4), x = tall ? 0 : 0.36, yy = tall ? 0.3 : 0.02, a = { x, y: yy, s: tall ? 0.9 : 1.04, rx: 0.17, ry: -0.5 + 0.2 * Math.sin(s * 5) };
    if (s >= 1 && s < 2) Object.assign(a, { ry: 0, rx: 0.02, x: tall ? 0 : 0.3, s: tall ? 0.86 : 0.96 }); if (s >= 2 && s < 3) Object.assign(a, { rz: 2.094, ry: 0.5, rx: 0.2, s: tall ? 0.6 : 0.82, sh: 0, print: motion.off ? 9 : -1.75 + ss((s - 2.08) / 0.8) * 3.7 }); if (s >= 3) { const w = Math.abs(Math.sin((s - 3) * 9.4)); Object.assign(a, { ry: -0.62, y: yy + w * 0.16 * (1 - (s - 3)), rz: 0.16 * w, s: a.s * 1.06 }); } Object.assign(T, a); }
  hud(st, po, pr, y);
}
const posts = $$('.po'), sts = $$('.st'), pss = $$('.ps'), ticks = $$('.po-n button'); let lastPo = -1;
function hud(st, po, pr, y) {
  sts.forEach((e, k) => { const c = 0.14 + k * 0.215, d = (st - c) / 0.1; e.style.setProperty('--o', clamp(2.1 - 2 * Math.abs(d))); e.style.setProperty('--y', `${clamp(-d, -1.5, 1.5) * 9}vh`); });
  const near = Math.round(clamp(po - 0.3, 0, ORDER.length - 1)), inP = y > M.posters.a - M.H * 0.4 && y < M.proc.a - M.H * 0.5; posts.forEach((e, k) => { const on = inP && k === near && Math.abs(po - k - 0.31) < 0.33 + (k === ORDER.length - 1 ? 0.3 : 0); e.classList.toggle('on', on); }); if (near !== lastPo) { lastPo = near; ticks.forEach((b, k) => b.toggleAttribute('aria-current', k === near)); $('.po-stage').style.setProperty('--ink', FOAM[ORDER[near].color].ink); }
  pss.forEach((e, k) => e.classList.toggle('on', Math.floor(clamp(pr, 0, 3.99)) === k && pr > -0.25)); const d = $('.dims'), on = pr > 1.08 && pr < 1.94; d.classList.toggle('on', on); if (on) dims(d);
}
function dims(svg) { const g = stage.group, geo = stage.slot.A.mesh.geometry; if (!geo.boundingBox) return; const b = geo.boundingBox, P = (x, y) => { const v = b.min.clone().set(x, y, 0).applyMatrix4(g.matrixWorld).project(stage.cam); return [(v.x + 1) / 2 * stage.w, (1 - v.y) / 2 * stage.h]; }; const [x0, y1] = P(b.min.x, b.min.y), [x1, y0] = P(b.max.x, b.max.y), m = 26; $('path', svg).setAttribute('d', `M${x0} ${y1 + m}H${x1}M${x0} ${y1 + m - 9}v18M${x1} ${y1 + m - 9}v18M${x1 + m} ${y0}V${y1}M${x1 + m - 9} ${y0}h18M${x1 + m - 9} ${y1}h18`); const s = (c, x, y, v) => { const e = $(c, svg); e.setAttribute('x', x); e.setAttribute('y', y); if (v) e.textContent = v; }; s('.d1', (x0 + x1) / 2, y1 + m + 30, `${Math.round((b.max.x - b.min.x) * 100)} mm`); s('.d2', x1 + m + 14, (y0 + y1) / 2 + 6, `${Math.round((b.max.y - b.min.y) * 100)} mm`); s('.d3', (x0 + x1) / 2, y1 + m + 52); }

// ---------- pagina prodotto
let opened = false;
function shoePage(p) {
  const nx = ORDER[(ORDER.indexOf(p) + 1) % ORDER.length], live = isLive(p); opened = false; layer = 9; const media = [...p.reels.map((n) => `<div class="card">${reel(n)}<button type="button" class="card-b" data-reel-open aria-label=""></button></div>`), ...p.photos.map((n) => photo(n, { sizes: '(max-width: 700px) 80vw, 34vw' }))];
  return `<article class="d" style="--ink:${FOAM[p.color].ink};--bgc:${FOAM[p.color].bg}"><section class="d-top"><div class="d-drag" data-drag></div><div class="d-a"><a class="d-bk" href="#/s/collection">${t(TXT.all)}</a><h1 data-focus>${p.name}</h1><p class="d-tag">${t(p.tag)}</p><p class="d-x">${t(p.text)}</p></div>
    <div class="d-b">${swatches(p, p.color)}${buyBlock(p)}</div>${still(p.id, p.color, { lazy: false, alt: `${p.name}, ${colorName(p.color)}` })}
    <div class="d-c"><p class="d-dr" aria-hidden="true">${t('drag')}</p><label><span>${t(TXT.layers)}</span><input type="range" min="0" max="100" value="100" data-layer></label><button type="button" class="d-sl" data-slice aria-pressed="false">${t(TXT.openUp)}</button></div></section>
    ${p.facts[lang].map((f, i) => `<section class="d-f" data-k="${i}"><h2>${f}</h2></section>`).join('')}
    <section class="d-m solid" data-tone="l" data-cut=".2" aria-label="${t(TXT.more)}"><h2>${t(TXT.more)}</h2><div class="d-g">${media.join('')}</div></section>
    <a class="d-n" data-tone="${nx.color === "black" ? "d" : "l"}" href="#/shoe/${nx.id}" style="--bg:${FOAM[nx.color].bg};--ink:${FOAM[nx.color].ink}"><span>${t('otherShoe')}</span><strong>${nx.name}</strong>${still(nx.id, nx.color)}</a></article>`;
}
function shoePose(y) {
  const T = stage.target, H = innerHeight, p = y / H, k = $$('.d-f').filter((e) => e.getBoundingClientRect().top < H * (tall ? 0.36 : 0.42)).length, side = tall ? 0 : 0.34, Q = { rear: [0.2, -2.5, 0, 1.3], top: [1.24, -0.34, 0, 1.24], sole: [-1.02, 0.42, 0.12, 1.24], side: [0.06, -0.12, 0, 1.62], toe: [0.3, 0.72, 0, 1.4], heel: [0.3, -2.05, 0, 1.6], low: [-0.34, -0.5, 0, 1.4], strap: [0.86, -0.5, 0, 1.75] },
    f = Q[byId(route.now.id).views[k - 1]], V = k ? { x: k === 2 ? -side : side, y: tall ? 0.22 : 0, rx: f[0], ry: f[1], rz: f[2], s: f[3] } : { x: tall ? 0 : -0.07, y: tall ? 0.2 : 0.11 + 0.06 * stage.squat, s: tall ? 1.02 : 1.02 - 0.06 * stage.squat, rx: 0.18, ry: -0.62, rz: 0 };
  Object.assign(T, V, { spread: opened && k === 0 ? 0.62 : 0, wave: opened ? 1 : 0, print: layer, sh: k && Math.abs(V.rx) > 0.5 ? 0 : 1 }); if (opened && k === 0) T.s = tall ? 0.7 : 0.86; stage.fade = tall && k === 0 ? clamp(1 - p * 2.4, 0.12, 1) : 1; if (k === 0) { if (tall) T.y += p * 2; T.ry += drag.x + (motion.off ? 0 : Math.sin(stage.time * 0.5) * 0.05); T.rx = clamp(T.rx + drag.y, -1.4, 1.5); } if (!trans) stage.pair(detail, null, 0);
  $$('.d-f').forEach((e, i) => e.classList.toggle('on', k === i + 1 && p > 0));
}

// ---------- cambio di pagina: cinque bande con l'inclinazione PRB, la scarpa resta in scena e vola al suo posto
const page = $('#page'), home = $('#home'); let homeY = 0;
function solidNow() { return $$('.solid').some((e) => { const r = e.getBoundingClientRect(); return !e.closest('[hidden]') && r.height && r.top <= 0 && r.bottom >= innerHeight; }); }
async function show(to, from) {
  const toHome = to.name === 'home', first = !from; if (from?.name === 'home' && !toHome) homeY = scrollY;
  if (toHome && from?.name === 'home') { jump(to.section); return; }
  const p = to.id && byId(to.id), out = from?.name === 'home' ? home : page; let g;
  if (!first) { document.body.classList.add('moving'); await gsap.to(out, { autoAlpha: 0, duration: motion.off ? 0 : 0.28, ease: 'power2.in' }); }
  home.hidden = !toHome; page.hidden = toHome; if (!toHome) page.innerHTML = to.name === 'shoe' ? shoePage(p) : `<div class="paper">${to.name === 'legal' ? legalPage(to.id) : `<article class="legal"><h1 data-focus>${t('notFoundT')}</h1><p class="lead">${t('notFoundX')}</p><p><a class="btn" href="#/"><span>${t('goHome')}</span></a></p></article>`}</div>`;
  const inn = toHome ? home : page; if (!first) gsap.set(inn, { autoAlpha: 0 }); document.body.dataset.page = to.name; lenis?.resize(); const y = toHome ? (to.section ? sectionY(to.section) : first ? scrollY : homeY) : 0; scrollTo(0, y); lenis?.scrollTo(y, { immediate: true, force: true });
  if (toHome) measure(); drag.x = drag.y = 0;
  if (stage) {
    if (to.name === 'shoe') g = detail = { ...ground(p, p.color, '*'), up: 1, ghost: 0.62 }; else if (toHome) { let i = 0; while (i + 1 < G.length && y >= G[i + 1].b) i++; g = G[i]; } else g = { key: 'paper', id: null, bg: 'stone', word: null }; paper = !toHome && to.name !== 'shoe' ? g : null;
    if (!first && (stage.slot.A.key !== g.key || (from.name === 'home') !== toHome)) await cross(g, from.name === 'shoe' && to.name === 'shoe'); else if (first) stage.pair(g, null, 0);
  }
  out.style.cssText = ''; document.body.classList.remove('moving'); gsap.fromTo(inn, { autoAlpha: 0 }, { autoAlpha: 1, duration: motion.off ? 0 : 0.35, clearProps: 'all' }); wire(inn, p);
  if (!first) focusOn($('[data-focus]', inn) || $('#main')); if (p) $$('[data-focus],.d-tag,.d-x,.d-b > *,.d-c > *', page).forEach((e, i) => !motion.off && gsap.from(e, { y: 40, autoAlpha: 0, duration: 0.8, delay: 0.04 * i, ease: 'expo.out', clearProps: 'all' }));
}
let paper = null;
function cross(g, line) {
  if (motion.off) { stage.pair(g, null, 0); return Promise.resolve(); }
  return new Promise((ok) => { const A = stage.slot.A, same = A.id === g.id, st = { v: 0 }; stage.fill('B', g, g.key === A.key); trans = { g, st }; if (!line && g.id) { gsap.fromTo(stage, { spin: 0 }, { spin: Math.PI * 2, duration: 1.45, ease: 'power3.inOut', onComplete() { stage.spin = 0; } }); gsap.timeline().to(stage, { punch: 0.34, duration: 0.5, ease: 'power2.out' }).to(stage, { punch: 0, duration: 0.95, ease: 'power3.inOut' }); } Promise.race([stage.slot.B.job, new Promise((r) => setTimeout(r, 1500))]).then(() => { stage.u.uBand.value = 0; gsap.to(st, { v: 1, duration: line ? 1.35 : 1.15, ease: line ? 'power2.inOut' : 'none', onUpdate() { if (line) stage.sweep = st.v; else { stage.u.uBand.value = st.v; stage.sweep = same ? 0 : clamp(st.v * 1.5 - 0.2); if (same && st.v > 0.5 && A.color !== g.color) stage.color(g.color, gsap); } }, onComplete() { stage.u.uBand.value = 0; stage.swap(); stage.sweep = 0; trans = null; ok(); } }); }); });
}
const sectionY = (s) => { const e = $('#s-' + s); if (!e) return 0; return e.getBoundingClientRect().top + scrollY + (s === 'collection' ? M.seg * 0.3 || 0 : innerWidth * ({ motion: 0.19, faq: 0.07, about: 0.03, contact: 0.05 }[s] || 0)); };
function jump(s) { const y = s ? sectionY(s) : 0; if (motion.off || !lenis) { scrollTo(0, y); focusOn($('#s-' + s) || $('#main')); } else lenis.scrollTo(y, { duration: clamp(Math.abs(y - scrollY) / 3800, 0.9, 2.4), easing: (x) => 1 - Math.pow(1 - x, 4), onComplete: () => focusOn($('#s-' + s) || $('#main')) }); }

let reels = null;
function wire(root, p) {
  reels?.disconnect(); reels = watchReels(root); $$('.card', root).forEach((c) => $('.card-b', c).setAttribute('aria-label', $('video', c).getAttribute('aria-label')));
  if (!p) return; const L = $('[data-layer]', root), S = $('[data-slice]', root), geo = stage?.slot.A.mesh.geometry;
  L?.addEventListener('input', () => { if (opened) S.click(); layer = +L.value >= 100 ? 9 : -1.7 + (+L.value / 100) * 3.6; stage && (stage.pose.print = layer > 3 ? 3 : layer); });
  S?.addEventListener('click', async () => { if (!stage) return; await stage.slab(p.id, stage.slot.A.color); opened = !opened; L.value = 100; layer = 9; S.setAttribute('aria-pressed', opened); S.textContent = t(opened ? TXT.closeUp : TXT.openUp); $('.d-dr', root).textContent = t(opened ? TXT.inside : 'drag'); });
  $$('.sw input', root).forEach((i) => i.addEventListener('change', () => { const c = i.value, d = $('.d', root); $('[data-colname]', root).textContent = colorName(c); d.style.setProperty('--ink', FOAM[c].ink); d.style.setProperty('--bgc', FOAM[c].bg); $('.d-top > img', root).src = asset(`media/shoe/${p.id}-${c}.webp`); $('.d-top > img', root).alt = `${p.name}, ${colorName(c)}`; if (!stage) return; const g = { ...ground(byId(p.id), c, '*'), up: 1, ghost: 0.62 }; if (trans) { detail = g; return; } detail = g; cross(g, true).then(() => { if (detail.key !== g.key) cross(detail, true); }); }));
}
// reel a tutto schermo: il parallelogramma si allarga fino ai bordi
document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-reel-open]'); if (!b) return; const card = b.closest('.card'), v = $('video', card), r = card.getBoundingClientRect(), W = innerWidth, H = innerHeight, k = 0.2;
  const box = html(`<div class="lb" role="dialog" aria-modal="true" aria-label="${v.getAttribute('aria-label')}"><button type="button" class="lb-x">${t('close')}</button><p class="lb-c"><span>${v.getAttribute('aria-label')}</span> <small>${t('aiReel')}</small></p></div>`); const v2 = v.cloneNode(true); v2.preload = 'auto'; v2.controls = true; delete v2.dataset.reel; v2.removeAttribute('data-reel'); box.prepend(html(`<img class="lb-bg" src="${v.poster}" alt="">`), v2); document.body.append(box); lenis?.stop(); v.pause(); const q = (l, t2, rr, bb, s) => `polygon(${l + s}px ${t2}px, ${rr}px ${t2}px, ${rr - s}px ${bb}px, ${l}px ${bb}px)`; const shut = q(r.left, r.top, r.right, r.bottom, r.width * k), full = q(0, 0, W, H, 0);
  gsap.fromTo(box, { clipPath: shut }, { clipPath: full, duration: motion.off ? 0 : 0.85, ease: 'expo.inOut' }); gsap.from(v2, { scale: 0.72, duration: motion.off ? 0 : 1, ease: 'expo.inOut' }); v2.currentTime = v.currentTime; v2.play().catch(() => {}); $('.lb-x', box).focus();
  const end = () => { document.removeEventListener('keydown', key); const n = card.getBoundingClientRect(); gsap.to(box, { clipPath: q(n.left, n.top, n.right, n.bottom, n.width * k), duration: motion.off ? 0 : 0.6, ease: 'expo.inOut', onComplete() { box.remove(); lenis?.start(); if (!motion.off) v.play().catch(() => {}); b.focus({ preventScroll: true }); } }); }; const key = (ev) => { if (ev.key === 'Escape') end(); if (ev.key === 'Tab') { const f = [$('.lb-x', box), v2], i = f.indexOf(document.activeElement); ev.preventDefault(); f[(i + 1) % 2].focus(); } }; document.addEventListener('keydown', key); $('.lb-x', box).addEventListener('click', end); box.addEventListener('click', (ev) => ev.target === box && end());
});
$$('.qa button').forEach((b) => b.addEventListener('click', () => { const x = $('#' + b.getAttribute('aria-controls')), on = b.getAttribute('aria-expanded') !== 'true'; b.setAttribute('aria-expanded', on); if (on) { x.hidden = false; gsap.fromTo(x, { height: 0 }, { height: 'auto', duration: motion.off ? 0 : 0.55, ease: 'expo.out' }); } else gsap.to(x, { height: 0, duration: motion.off ? 0 : 0.35, ease: 'power3.inOut', onComplete: () => (x.hidden = true) }); }));
ticks.forEach((b) => b.addEventListener('click', () => { const y = M.posters.a + (+b.dataset.go + 0.3) * M.seg; if (motion.off || !lenis) scrollTo(0, y); else lenis.scrollTo(y, { duration: 1.4 }); })); posts.forEach((e, k) => e.addEventListener('focusin', () => { if (!e.classList.contains('on')) scrollTo(0, M.posters.a + (k + 0.3) * M.seg); }));

// ---------- puntatore
addEventListener('pointermove', (e) => { mouse.x = e.clientX / innerWidth * 2 - 1; mouse.y = e.clientY / innerHeight * 2 - 1; if (drag.on) { drag.vx = (e.clientX - drag.px) * 0.0072; drag.vy = (e.clientY - drag.py) * 0.005; drag.x += drag.vx; drag.y += isTouch ? 0 : drag.vy; drag.px = e.clientX; drag.py = e.clientY; } }, { passive: true });
addEventListener('pointerdown', (e) => { if (!e.target.closest?.('[data-drag]')) return; drag.on = true; drag.px = e.clientX; drag.py = e.clientY; document.body.classList.add('grab'); }); const up = () => { drag.on = false; document.body.classList.remove('grab'); }; addEventListener('pointerup', up); addEventListener('pointercancel', up);

// ---------- avvio
let lenis = null, intro = 0, last = 0, lastY = 0; const mkLenis = () => { if (!motion.off && !lenis) lenis = new Lenis({ lerp: 0.105, wheelMultiplier: 1 }); if (motion.off && lenis) { lenis.destroy(); lenis = null; } };
function tick(now) {
  requestAnimationFrame(tick); lenis?.raf(now); const dt = Math.min(0.05, (now - last) / 1000 || 0.016); last = now; const y = scrollY, vel = (y - lastY) / dt; lastY = y; const r = route.now;
  if (!drag.on) { drag.x += drag.vx; drag.vx *= 0.94; drag.y *= 0.97; }
  if (r?.name === 'home') $$('.mo-r').forEach((e) => { const b = e.parentElement.getBoundingClientRect(); if (b.top < innerHeight && b.bottom > 0) { const p = (innerHeight - b.top) / (innerHeight + b.height), w = e.scrollWidth - innerWidth; e.style.transform = `translate3d(${e.dataset.dir < 0 ? -p * w : (p - 1) * w}px,0,0)`; } });
  paintTop(y, vel); if (!stage) return; stage.r.userData.tick(now); stage.visible = !solidNow(); if (r?.name === 'shoe' && detail) shoePose(y); else if (r?.name === 'home' && G.length) homePose(y); else if (paper && !trans) stage.pair(paper, null, 0);
  if (!isTouch && !motion.off) { stage.target.rx += mouse.y * 0.06; stage.target.ry += mouse.x * 0.09; stage.u.uPar.value.set(mouse.x * 12, -mouse.y * 8); } stage.frame(dt, motion.off ? 0 : vel);
}
// il menu cambia colore, voce per voce, quando ci passa sopra il laser
let tops = []; const cacheTop = () => { tops = $$('.top .logo, .top .nav a, .top button').map((e) => { const r = e.getBoundingClientRect(); return { e, x: r.left + r.width / 2, y: 36 }; }); };
let under = '';
function paintTop(y, vel) {
  if (stage) { const c = FOAM[route.now?.name === 'home' ? 'yellow' : stage.bgAt(innerWidth / 2, innerHeight / 2) || 'yellow'].bg; if (c !== under) { under = c; document.body.style.backgroundColor = c; } }
  const over = $$('[data-tone]').find((e) => { if (e.closest('[hidden]')) return false; const r = e.getBoundingClientRect(); return r.height && r.top + (e.dataset.cut ? innerWidth * e.dataset.cut * 0.5 : 0) <= 40 && r.bottom > 40; });
  for (const o of tops) { const c = over ? (over.dataset.tone === 'd' ? '#f2f1ee' : '#151517') : stage ? FOAM[stage.bgAt(o.x, o.y) || 'yellow'].ink : '#151517'; if (o.c !== c) { o.c = c; o.e.style.color = c; } }
  const bar = $('.top'); if (vel > 60 && (over || tall) && y > 80) bar.classList.add('up'); else if (vel < -40 || (!over && !tall) || y < 80) bar.classList.remove('up');
}
let rz; addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(() => { stage?.resize(); measure(); cacheTop(); }, 120); }); motion.on(() => { mkLenis(); measure(); });
boot(); cacheTop(); document.fonts.ready.then(cacheTop); mkLenis(); route.on(show); document.body.dataset.page = 'home'; measure();
const count = $('.load b'), st = { v: 0 }; const up2 = () => (count.textContent = String(Math.round(st.v)).padStart(3, '0')); const need = stage ? [loadGeometry('ja1pur', 'lo'), stage.word('prb'), stage.word('ja1pur'), document.fonts.ready] : [document.fonts.ready]; let done = 0; need.forEach((j) => j.then(() => { done++; gsap.to(st, { v: (done / need.length) * 512, duration: 0.5, onUpdate: up2 }); }));
await Promise.all(need).catch(() => {}); route.start(); if (stage) { stage.pose.print = -2.2; Object.assign(stage.pose, { x: 0.3, ry: -1.2 }); } requestAnimationFrame(tick);
const o = { v: 0 }; gsap.to('.load', { clipPath: 'polygon(100% 0, 100% 0, 100% 100%, 86% 100%)', duration: motion.off ? 0 : 0.8, delay: 0.35, ease: 'expo.inOut', onComplete: () => $('.load').remove() }); gsap.to(o, { v: 1, duration: motion.off ? 0.01 : 2.1, delay: 0.5, ease: 'power2.inOut', onUpdate: () => (intro = o.v) });
if (!motion.off && route.now.name === 'home') gsap.from(split($('#h1')), { yPercent: 110, duration: 1.1, stagger: 0.07, delay: 0.7, ease: 'expo.out' });
if (stage) (async () => { for (const p of ORDER) { await loadGeometry(p.id, 'lo'); await stage.word(p.id); } await stage.slab('ja1pur', 'yellow'); stage.slices.get('ja1pur').then((m) => { m.visible = false; }); })();
window.__prb = { gsap, stage, route, get G() { return G; }, get M() { return M; }, lenis: () => lenis };
