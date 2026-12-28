import '@fontsource-variable/archivo/wdth.css';
import './style.css';
import './fonts.css';
import gsap from 'gsap';
import Lenis from 'lenis';
import { Quaternion, Vector3 } from 'three';
import { $, $$, t, calm, route, boot, focusOn, isTouch, PRODUCTS, STRIPS, byId, status, buyBlock, swatches, still, shot, madeNote, reelsButton, watchReels, legalPage, legalLinks, socials, split, links, ext, colorName, asset, still0, madeAs } from './app.js';
import { hasWebGL, angle } from './shoe.js';
import { Stage, markSvg, lite, KEYS } from './stage.js';
import { Ring, ringHtml } from './ring.js';
import { makeLoader } from './loader.js';
import { Strip, stripHtml } from './strips.js';
import { Row, rowHtml, shotOf } from './row.js';
import { Cad, CadUi, cadHtml, CAGED, BEAT } from './cad.js';
import { Sizes, sizesHtml } from './sizes.js';
import { openBox, closeBox } from './box.js';
import { share, shareIcon, shoeLink } from './share.js';
import { Grid } from './grid.js';
import { COPY } from './lang.js';
import { colorsOf } from './data.js';
import { asApp } from './pwa.js';
import { askCookies, CN } from './consent.js';
import { GA } from './owner.js';
import { BASE, LANG, RTL, SIDE, path } from './root.js';
import { LANGS } from './langs.js';
import { linked } from './seo.js';
import { tongueHtml, tongue } from './tongue.js';

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), ss = (x) => { x = clamp(x); return x * x * (3 - 2 * x); }, mix = (a, b, k) => a + (b - a) * k;
const kf = (p, s) => { if (p <= s[0][0]) return s[0][1]; for (let i = 1; i < s.length; i++) if (p <= s[i][0]) return mix(s[i - 1][1], s[i][1], ss((p - s[i - 1][0]) / (s[i][0] - s[i - 1][0]))); return s.at(-1)[1]; };
// lingua cambiata dalla tendina (tongue.js): stesse scarpe e stessi colori di prima, stesso punto, e il caricamento dura il minimo
const kept = (() => { try { const s = sessionStorage.getItem('prb-keep'); sessionStorage.removeItem('prb-keep'); return JSON.parse(s); } catch { return null; } })(); if (kept) history.replaceState({ ...history.state, tone: kept.tone }, '');
const loader = makeLoader($('.load'), { still: calm.on, quick: !!kept }), app = $('#app');

// ---------- pagina ricaricata: l'indirizzo torna pulito e si riparte dall'inizio. I link (/ja1pur/...) aperti normalmente vanno dove devono.
// again = si e' ricaricata da sola: la guardia di vite.config.js perche' mancava un file, o revive() perche' la grafica non tornava; wasDiscarded = il browser l'aveva messa a dormire. In quei casi si resta dov'eri
if (performance.getEntriesByType('navigation')[0]?.type === 'reload' && !history.state?.again && !document.wasDiscarded && location.pathname + location.search + location.hash !== BASE) history.replaceState(history.state, '', BASE); // BASE = la partenza nella lingua che si sta leggendo

// ---------- in che ordine si vedono le scarpe. Il catalogo va dalla piu' importante alla meno importante; quelle di quest'estate (le due TOKYO2) stanno sempre in fondo e non aprono mai il sito
const LATE = PRODUCTS.filter((p) => p.status === 'summer'), TOP = PRODUCTS.filter((p) => !LATE.includes(p)), but = (L, p) => L.filter((x) => x !== p), shuffle = (L) => { const c = [...L]; for (let i = c.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [c[i], c[j]] = [c[j], c[i]]; } return c; };
// a ogni caricamento una scarpa diversa. Chi ricarica le vede nell'ordine del catalogo (l'ultima vista resta nella voce di cronologia della scheda, niente memoria del browser); chi apre da nuovo ne trova una a sorte, piu' spesso le prime: 42, 26, 16, 11, 5 volte su cento
const ODDS = TOP.map((_, i) => [8, 5, 3, 2][i] ?? 1), draw = () => { let r = Math.random() * ODDS.reduce((a, b) => a + b, 0); return TOP.find((_, i) => (r -= ODDS[i]) < 0) || TOP[0]; }, seen = TOP.findIndex((p) => p.id === history.state?.shoe), asked = new URLSearchParams(location.search).get('shoe'), first = byId(asked) || byId(kept?.shoe) || (seen < 0 ? draw() : TOP[(seen + 1) % TOP.length]);
// carosello: davanti la prima, ai suoi lati le piu' importanti, sul retro le TOKYO2. Senza 3D e' un elenco: vale l'ordine del catalogo
const ORDER = gl() ? (() => { const m = but(TOP, first); return [first, ...m.filter((_, i) => i % 2 === 0), ...but(LATE, first), ...m.filter((_, i) => i % 2).reverse()]; })() : PRODUCTS;
// Process: cinque passi, cinque scarpe diverse, a sorte. A ogni caricamento cambiano tutte, passo per passo; quella della splash resta fuori. Delle due TOKYO2 ce n'e' una sola per volta: 4 volte su 10 e' quella che si disegna, se no chiude nell'ultimo passo
const wish = new URLSearchParams(location.search).get('cast')?.split(',').filter(byId) ?? kept?.cast?.filter(byId), was = history.state?.cast || [];
const cast = (() => { if (wish?.length === 5) return wish; const late = but(LATE, first), mid = but(TOP, first), need = late.length ? 4 : 5; while (mid.length < need) mid.push(...TOP); /* poche scarpe: qualcuna torna, mai due volte di fila */ let best = null; const drawn = Math.random() < 0.4; for (let n = 0; n < 300; n++) { const m = shuffle(mid).slice(0, need), l = shuffle(late).slice(0, 1), c = (drawn ? [...l, ...m] : [...m, ...l]).map((p) => p.id); if (!CAGED.includes(c[0]) || c.some((x, k) => k && x === c[k - 1])) continue; best ??= c; if (c.every((x, k) => x !== was[k])) return c; } return best ?? Array(5).fill(first.id); })();
// il suo tempo, in schermi di scroll: ogni passo resta fermo per HOLD, poi in GAP esce a sinistra mentre da destra arriva il prossimo. LEN = da meta' passaggio a meta' passaggio
const HOLD = [2.45, 0.75, 0.55, 0.75, 0.65], GAP = 0.5, EDGE = (k) => (k ? GAP / 2 : 0), LEN = HOLD.map((h, k) => h + EDGE(k) + (k < 4 ? GAP / 2 : 0)), FROM = LEN.map((_, i) => LEN.slice(0, i).reduce((a, b) => a + b, 0)), TOT = FROM.at(-1) + LEN.at(-1);
const [prb, zf, ...raw] = await Promise.all(['prb', 'zellerfeld', ...ORDER.map((p) => p.id)].map(markSvg)), marks = raw.map((svg) => { const v = svg.match(/viewBox="([^"]+)"/)[1].split(/\s+/); return { svg, ar: (v[2] / v[3]).toFixed(3) }; });
// il colore di ogni scarpa: quello di partenza (CERNITA, riga COLORE) finche' non se ne sceglie un altro dalla scheda. La scelta vale ovunque compaia, finche' non la si cambia, e regge anche se si ricarica la pagina
const tone = { ...history.state?.tone }, hue = (p) => (colorsOf(p).includes(tone[p.id]) ? tone[p.id] : p.color), inWords = (p, c) => `${p.name}, ${madeAs(p)}, ${colorName(c)}`; // inWords = la foto, a parole
const note = () => history.replaceState({ ...history.state, again: undefined, shoe: first.id, cast, tone }, ''); note(); route.on(note); history.scrollRestoration = 'manual'; // si riparte sempre dalla splash; tornando dalla scheda ci pensa homeY

const TABS = ['collection', 'process', 'motion', 'faq', 'contact'], NAV = TABS.map((s) => `<a href="${path.part(s)}">${t(s)}</a>`).join('') + `<i class="off" aria-hidden="true"><span>${TABS.map((s) => `<b>${t(s)}</b>`).join('')}</span></i>`;
app.innerHTML = `
<header class="top"><a class="logo" href="${path.home}" aria-label="PRB, ${t('home')}">${prb}</a>
  <button type="button" class="mb" aria-expanded="false" aria-controls="nav">${t('menu')}</button>
  <nav class="nav" id="nav" aria-label="${t('menu')}">${NAV}</nav>
  ${tongueHtml()}
  <button type="button" class="sh" data-share aria-label="${t('shareThis')}">${shareIcon}</button>
  <a class="x" href="${path.part('collection')}" data-x aria-label="${t('close')}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4l16 16M20 4L4 20"/></svg></a></header>
<main id="main" tabindex="-1">
<div id="home">
  <section class="open" id="s-collection" aria-labelledby="h1"><div class="open-in">
    <div class="hero"><h1 id="h1">${t('bio')}</h1><div class="hero-b"><p>${t('heroSub')}</p><a class="btn" href="${path.part('collection')}"><span>${t('see')}</span></a></div>${gl() ? '' : `<div class="hero-i">${still(first.id, hue(first), { lazy: false })}</div>`}</div>
    ${ringHtml(ORDER, marks, gl() ? null : (p) => still(p.id, hue(p)))}</div></section>
  <section class="story" aria-label="PRB"><div class="story-in">${COPY.manifesto.map((m) => `<article class="st"><h2>${m.t}</h2><p>${m.x}</p></article>`).join('')}</div></section>
</div>
<div id="page" hidden></div>
<div id="rest">
  <section class="proc" id="s-process" aria-labelledby="pr-t"><div class="proc-in">${gl() ? cadHtml(byId(cast[0]).name) + sizesHtml() : ''}<h2 id="pr-t">${t('stepsTitle')}</h2><ol id="steps">${COPY.steps.map((s) => `<li class="ps"><h3>${s.t}</h3><p>${s.x}${s.more ? `<span class="ps-m">${LANGS[LANG].gap ?? ' '}${t(s.more)}</span>` : ''}</p></li>`).join('')}</ol><svg class="dims" aria-hidden="true"><path/><text class="d1"></text><text class="d2"></text><text class="d3">${t('dims')}</text></svg><button type="button" class="go-d"><span>${t('down')}</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2v18M4 13l8 8 8-8"/></svg></button></div></section>
  <div class="solid cut">
    <section class="mo" id="s-motion" aria-labelledby="mo-t"><div class="mo-h"><hgroup><h2 id="mo-t">${t('motionT')}</h2>${madeNote(STRIPS.flat())}</hgroup><div><p>${t('motionX')}</p>${reelsButton()}</div></div>
      ${STRIPS.map(stripHtml).join('')}</section>
    <section class="fq" id="s-faq" aria-labelledby="fq-t"><h2 id="fq-t">${t('faqT')}</h2><div class="fq-l">${COPY.faqItems.map((f, i) => `<div class="qa"><h3><button type="button" aria-expanded="false" aria-controls="qa-${i}"><span>${f.q}</span><i aria-hidden="true"></i></button></h3><div class="qa-x" id="qa-${i}" hidden><p>${f.a}</p></div></div>`).join('')}</div></section>
    <section class="co" id="s-contact" aria-labelledby="co-t"><div><h2 id="co-t">${t('contactTitle')}</h2><p>${t('contactText')}</p><p class="co-l">${ext(links.zfHelp, t('zfHelp'))}</p></div>${socials()}</section>
  </div>
</div>
</main>
<footer class="foot"><div class="foot-g"><p class="foot-l">${prb}</p><nav aria-label="${t('collection')}">${PRODUCTS.map((p) => `<a href="${path.shoe(p.id)}">${p.name}</a>`).join('')}</nav><nav aria-label="${t('legal')}">${legalLinks()}${GA && !CN ? `<button type="button" data-cookies>${t('cookieSet')}</button>` : ''}</nav><p class="foot-z"><span>${t('printedWith')}</span><a href="${links.zellerfeld}" target="_blank" rel="noopener noreferrer" aria-label="Zellerfeld ${t('extLink')}">${zf}</a></p><p class="foot-o">© 2026 PRB</p></div></footer>`;
function gl() { return (gl.ok ??= hasWebGL()); }
document.documentElement.classList.toggle('no-gl', !gl());

// ---------- scena
gsap.ticker.lagSmoothing(60, 17); // se un fotogramma tarda, le animazioni riprendono da dov'erano invece di saltare avanti
const stage = gl() ? new Stage($('#gl')) : null, home = $('#home'), page = $('#page'), rest = $('#rest'), bar = $('.top'), cx = $('.cx'), A = stage ? ORDER.map((p) => stage.actor(p.id, hue(p))) : [], ring = stage ? new Ring(cx, stage, ORDER) : null, CI = cast.map((id) => ORDER.findIndex((p) => p.id === id)), cad = stage ? (stage.cad = new Cad(stage)) : null, cadEl = $('.cad'), cadUi = cad ? new CadUi(cadEl, cad, byId(cast[0]).name) : null, sizes = stage ? new Sizes($('.sz')) : null;
let M = {}, mode = 'home', cur = null, homeY = 0, layer = 2, intro = false, lenis = null, last = 0, lastY = 0; const drag = { on: null, px: 0, py: 0, wx: 0, wy: 0, t: 0, far: 0, slip: 4 }, mouse = { x: 0, y: 0 };
ring?.center(ORDER.indexOf(first), true);
// apertura: 1,1 schermi per passare dalla splash al carosello, mezzo per guardarlo, mezzo per uscirne
const PHONE = matchMedia('(max-width: 560px), (max-width: 760px) and (min-height: 521px)'), upright = () => stage.tall || PHONE.matches; // telefono in verticale: la scarpa sta sopra al testo, non di fianco
// Process, reel, FAQ e contatti (#rest) stanno in fondo alla home e in fondo a ogni scheda. Nella scheda il processo aspetta che "Next one" si sia alzato (lead): cosi' il disegno non parte di nascosto
const topOf = (s) => $(s).getBoundingClientRect().top + scrollY, LEAD = 0.6, places = () => { if (rest.hidden || !M.proc) return; M.cover = topOf('.proc'); M.proc.a = M.cover + M.lead; };
function measure() {
  const H = stage ? stage.h : innerHeight; M = { ...M, H, bar: bar.offsetHeight }; if (!home.hidden) Object.assign(M, { T: H * 1.1, xa: H * 1.55, xb: H * 2.05, story: { a: topOf('.story'), h: $('.story').offsetHeight }, second: Math.min(...[...sts[1].children].map((e) => { const r = document.createRange(); r.selectNodeContents(e); return r.getBoundingClientRect()[RTL ? 'right' : 'left'] * SIDE; })) * SIDE - 44 * SIDE, low: sts[1].offsetTop + sts[1].offsetHeight + 14, hb: $('.hero-b').offsetHeight + parseFloat(getComputedStyle($('.hero')).paddingBottom) }); ring?.layout(); row?.layout(); if (rest.hidden) return;
  M.lead = home.hidden ? H * LEAD : 0; M.proc = { a: 0, h: $('.proc').offsetHeight - M.lead }; places(); strips.forEach((s) => s.measure()); if (!stage) return; /* senza 3D i passi sono un elenco normale */ cadUi.measure(); const R = document.createRange(), tall = upright(), text = () => { stepsEl.classList.add('mis'); /* tutti i passi al loro posto, solo per misurarli */ M.text = pss.map((e) => SIDE * Math.max(...[...e.children].map((x) => { R.selectNodeContents(x); return R.getBoundingClientRect()[RTL ? 'left' : 'right'] * SIDE; }))); M.top = pss.map((e) => stepsEl.offsetTop + e.offsetTop); stepsEl.classList.remove('mis'); };
  // Measure: sotto alla scarpa i quadratini. Se ci sta anche il riquadro "Custom fit" quella frase esce dal testo a sinistra (resta per chi usa uno screen reader), se no resta li'
  const pad = parseFloat(getComputedStyle($('.proc-in')).paddingLeft), fit = (box) => { procEl.classList.toggle('boxed', box); text(); if (sizes) sizes.measure(tall ? { x0: pad, x1: innerWidth - pad, top: M.bar + H * 0.05 + 40, bottom: M.top[2] - 20, min: innerWidth * 0.24, tall, box } : { ...(RTL ? { x0: pad, x1: M.text[2] - 56 } : { x0: M.text[2] + 56, x1: innerWidth - pad }), top: M.bar + 26, bottom: H * 0.89, min: Math.max(130, H * 0.22), tall, box }); };
  fit(!tall && !!sizes); if (!tall && !sizes?.box) fit(false); dimsEl.classList.toggle('nn', !!sizes && !sizes.note); dimsEl.classList.toggle('up', tall);
}
new ResizeObserver(places).observe(page);
// splash: ogni scarpa grande quanto puo' senza finire sotto al menu o sui testi
const heroPose = () => { const E = stage.extent(A[ring.index], 0.17, -0.66), H = stage.h, W = stage.w; return stage.tall ? { x: 0, y: 0.14, d: 0, z: 0, s: Math.min(1.02, H * 0.34 / E.h), rx: 0.17, ry: -0.66, rz: 0, sh: 1, lift: 1 } : (() => { const a = (M.bar ?? 72) - 14, b = H - (M.hb ?? 176) - 14, s = Math.min(1.16, (b - a) * 0.98 / E.h, W * 0.6 / E.w); return { x: 0.26 * SIDE, y: 1 - (a + b) / H - E.cy * s * 2 / H, d: 0, z: 0, s, rx: 0.17, ry: -0.66, rz: 0, sh: 1, lift: 1 }; })(); };
// manifesto: su desktop la scarpa sta sempre dalla parte opposta al testo
const storyPose = (q) => ({ x: SIDE * kf(q, stage.tall ? [[0.24, 0], [0.4, -0.3], [0.5, 0.3], [0.56, 0]] : [[0, 0], [0.1, 0.22], [0.24, 0.22], [0.4, -0.16], [0.5, 0.14], [0.56, 0.24], [0.76, 0.24], [0.84, -0.2], [1, -0.2]]), y: kf(q, stage.tall ? [[0.2, 0.02], [0.36, 0.1], [0.56, 0.02]] : [[0, 0.02], [0.1, 0.13], [0.36, 0.1], [0.56, 0.12], [0.76, 0.12], [0.84, -0.08], [1, -0.08]]), d: 0, z: 0, s: kf(q, [[0, 1.02], [0.2, 1.06], [0.35, 2.35], [0.5, 2.35], [0.57, 1.12], [1, 1.12]]), rx: kf(q, [[0, 0.17], [0.3, 0.22], [0.42, 0.34], [0.55, 0.16]]), ry: kf(q, [[0, -0.5], [0.24, 0.12], [0.36, 0.5], [0.5, 0.95], [0.56, -0.6], [1, -0.3]]), rz: 0, sh: 1, lift: 1 });
// La seconda frase sta in alto a destra mentre la scarpa si ingrandisce, e le arriva sopra: la scarpa si sposta quanto basta a lasciarle il posto. Computer: a sinistra, solo se e' chiara (bianco su nero si legge). Telefono: in basso, seguendo la frase che sale
const aside = (a, P, q, dark) => { const tall = stage.tall, w = dark && !tall ? 0 : kf(q, [[0.23, 0], [0.3, 1], [0.45, 1], [0.54, 0]]), low = M.low - (calm.on ? 0 : clamp((q - 0.375) / 0.105, -1.5, 1.5) * M.story.h * 8 / 440); if (w) for (let n = 0; n < 2; n++) { const e = stage.edges(a, P, M.second, SIDE); if (tall) P.y -= Math.max(0, low - e.top) * 2 / stage.h * w; else P.x -= Math.max(0, (RTL ? stage.w - e.left : e.right) - (RTL ? stage.w - M.second : M.second)) * 2 / stage.w * w * SIDE; } return P; };
const storyPrint = (q) => (calm.on ? 2 : kf(q, [[0.47, 1.05], [0.53, -0.05], [0.55, -0.05], [0.72, 1.05], [0.79, 1.05], [0.93, -0.05]])), full = (q) => (q >= 1.045 ? 2 : q);
const sts = $$('.st'), pss = $$('.ps'), dimsEl = $('.dims'), procEl = $('.proc'), stepsEl = $('#steps');

function atHome(y) {
  const H = M.H, p = calm.on ? (y > M.T * 0.5 ? 1 : 0) : clamp(y / M.T), ex = clamp((y - M.xa) / (M.xb - M.xa)), st = (y - M.story.a) / (M.story.h - H), pr = (y - M.proc.a) / ((M.proc.h - H) / TOT), inStory = y >= M.xb - 1, inProc = pr > -0.001, c = ring.index, e = ss(p), u = stage.u, S = Math.sin(stage.time * 0.55) * sway(), kp = inProc ? stepAt(pr) : -1, li = inProc ? CI[kp] : c; stage.lead = ORDER[li].id; if (cad.open && kp !== 0) cadOff();
  ORDER.forEach((o, i) => {
    const a = A[i], T = a.target; if (inProc) { if (CI.includes(i)) return; if (pr > 0.04) a.dim = 1; } if (a.free) return;
    if (i === c && !inProc) { const R = ring.pose(a, i), hp = heroPose(), k1 = ss(ex); R.ry += S * 0.07; hp.ry += S * 0.04; if (inStory) Object.assign(T, aside(a, storyPose(clamp(st)), clamp(st), hue(o) === 'black')); else { const s0 = ex > 0 ? storyPose(0) : null; for (const k of KEYS) { const v = mix(hp[k], R[k], e); T[k] = s0 ? mix(v, s0[k], k1) : v; } } a.tDim = 0; a.cut = a.tCut = -0.05; a.tPrint = !intro ? -0.05 : inStory ? full(storyPrint(clamp(st))) : 2; if (intro === 2) a.pace = inStory ? 4 : 2.4; stage.paint(a, hue(o), gsap); return; }
    // le altre: si stampano al loro posto mentre il piatto arriva
    const sw = 1 - ss((p - 0.4) / 0.6), R = ring.pose(a, i, sw * 0.75), r = Math.min(3, Math.round(3.4 * R.S.d + 0.45)), ap = clamp((p - 0.5 - 0.06 * r) / 0.2), away = ex > 0.55 || p < 0.42; Object.assign(T, R); delete T.S; const hot = ring.hover === i && ring.on; T.s *= hot ? 1.07 : 1; T.lift = hot ? 1.22 : 1;
    const dark = hue(o) === 'black' ? 0.45 : 1; a.tDim = inStory ? 1 : clamp(kf(R.S.d, [[0, 0], [0.2, 0.08], [0.62, 0.34], [1, 0.52]]) * dark * (hot ? 0 : 1) + ss(ex / 0.5) * 1.02); if (away) { if (a.dim > 0.97 || p < 0.42) { a.tPrint = -0.05; a.cut = a.tCut = -0.05; } } else a.tPrint = ap >= 1 ? 2 : ap > 0 ? Math.max(a.tPrint, ap * 1.1 - 0.05) : -0.05; a.pace = p < 0.42 ? 9 : 2.6 - r * 0.35; if (a.dim > 0.97 || a.print < 0) stage.paint(a, hue(o));
  });
  if (inProc) process(pr, kp); if (y > M.xa - H * 0.6 && intro === 2) { stage.load(A[c], fine); if (!cad.a) cad.use(A[CI[0]]).catch(() => (cad.failed = true)); } // da vicino serve il modello fine
  // scritta, piatto, luce
  const ink = inStory ? 0 : 1 - ss(p / 0.5); u.uInk.value = ink; if (stage.wordKind === 'hero') { stage.zoom = 1 - 0.14 * e; stage.sizeWord(); } const L = ring.L; u.uRing.value += ((calm.on ? p : ss((p - 0.5) / 0.4)) * (1 - ss(ex / 0.6)) - u.uRing.value) * 0.2; u.uRot.value = -ring.rot * ring.step; u.uEl.value.set(0, (L.y + L.dy / 2) * stage.h / 2, L.x * stage.w / 2, L.dy / 4 * stage.h); u.uWarp.value.fromArray(L.c3);
  const la = A[li].pose; halo(la.x * stage.w / 2, la.y * stage.h / 2 + stage.h * 0.03, stage.fit * stage.unit * 2.1 * Math.min(1.2, la.s), kp === 0 ? 0.22 : inStory && !inProc ? 0.34 : 0.5);
  const show = p > 0.86 && ex < 0.1 && intro; if (ring.on !== show) { ring.on = show; cx.classList.toggle('on', show); } if (p > 0.3 && ex < 1) ring.sync(A); const he = $('.hero').style, ho = 1 - ss(p / 0.3); he.opacity = ho; he.visibility = ho < 0.01 ? 'hidden' : ''; he.transform = `translate3d(0,${(-p * 26).toFixed(2)}vh,0)`;
  sts.forEach((el, k) => { const d = (st - (0.125 + k * 0.25)) / 0.105, o = st < -0.02 ? 0 : clamp(2.2 - 2 * Math.abs(d)); el.style.setProperty('--o', o.toFixed(3)); el.style.setProperty('--y', `${(clamp(-d, -1.5, 1.5) * 8).toFixed(2)}vh`); });
  words(pr, kp);
}
// Process e' una fila: i passi stanno uno accanto all'altro e lo scroll la fa scorrere verso sinistra. spot = il posto nella fila: intero quando un passo e' fermo, in mezzo mentre arriva il prossimo.
// at = il passo in cui ci si trova, -1 fuori dal processo. slip = quanto la sta spostando il dito
let at = -1, seat0 = 0, put = null, beat = 0; const lap = [0, 0, 0, 0, 0] /* da quanti secondi un passo e' fermo davanti a te: ci girano sopra i colori di Choose e le taglie di Measure */, row5 = [...pss.map((e, j) => [e, j]), ...(cadEl ? [[cadEl, 0], [$('.sz'), 2]] : [])], slip = { v: 0 }, unit = () => (M.proc.h - M.H) / TOT, stepY = (k, f) => M.proc.a + (FROM[k] + f * LEN[k]) * unit(), holdY = (k, f) => M.proc.a + (FROM[k] + EDGE(k) + f * HOLD[k]) * unit(), inHold = (pr, k) => clamp((pr - FROM[k] - EDGE(k)) / HOLD[k]);
const inRow = (pr, k) => { if (calm.on) return k; const a = pr - FROM[k], b = FROM[k] + LEN[k] - pr; return slip.v + (k && a < GAP / 2 ? k - 1 + ss(0.5 + a / GAP) : k < 4 && b < GAP / 2 ? k + ss(0.5 - b / GAP) : k); };
// testi al loro posto nella fila. A meta' passaggio si piegano di 13,5 gradi, l'angolo del logo, e quando si fermano tornano dritti
function words(pr, k) {
  const on = k >= 0 && pr < TOT + 0.2; at = k >= 0 && pr < TOT ? k : -1; procEl.classList.toggle('run', on); pss.forEach((el, j) => el.classList.toggle('on', on && k === j));
  if (k >= 0 && put !== seat0) { put = seat0; row5.forEach(([el, j]) => { const s = SIDE * clamp(j - seat0, -1.2, 1.2); if (el === cadEl || el === sizes?.el) { el.style.transform = `translate3d(${(s * 125).toFixed(2)}vw,0,0)`; return; } /* la finestra di Design e le taglie: niente variabili, se no il browser ricalcola a ogni fotogramma tutto quello che hanno dentro */ el.style.setProperty('--s', s.toFixed(4)); el.style.setProperty('--k', Math.sin(Math.min(1, Math.abs(s)) * Math.PI).toFixed(3)); }); }
  const h = inHold(pr, 2), dm = k === 2 && h > 0.06 && h < 0.98 && Math.abs(seat0 - 2) < 0.002; dimsEl.classList.toggle('on', dm); if (k === 2) dims(A[CI[2]]); // anche mentre sfumano: le misure seguono la scarpa
}
// in fondo alla scheda: "Next one" si alza come un sipario e sotto c'e' il processo, lo stesso della home
function atRest(y) {
  const pr = Math.max(0, (y - M.proc.a) / ((M.proc.h - M.H) / TOT)), k = stepAt(pr), a = A[CI[k]], P = a.pose, u = stage.u; stage.lead = a.id; if (cad.open && k) cadOff(); process(pr, k); u.uInk.value = 0; u.uRing.value = 0; halo(P.x * stage.w / 2, P.y * stage.h / 2 + stage.h * 0.03, stage.fit * stage.unit * 2.1 * Math.min(1.2, P.s), k ? 0.5 : 0.22); words(pr, k);
}
const fine = lite ? 'lo' : 'hi', stepAt = (pr) => { let k = 0; while (k < 4 && pr >= FROM[k + 1]) k++; return k; };
// ondeggia piano, ma solo per qualche secondo dopo l'ultimo gesto: poi si ferma tutto
let touched = 0; for (const n of ['pointermove', 'pointerdown', 'scroll', 'keydown', 'touchmove']) addEventListener(n, () => (touched = performance.now()), { passive: true }); const sway = () => (calm.on ? 0 : 1 - ss(((performance.now() - touched) / 1000 - 3) / 1.6));
const cadOff = () => { cad.open = false; cad.line = null; cadEl.classList.remove('on'); procEl.classList.remove('cad-on'); };
const TURN = [[0, 0.4, -0.78], [0.13, 0.41, -0.7], [0.28, 0.42, -0.42], [0.45, 0.54, -1.15], [0.56, 0.42, -0.95], [0.66, 0.34, -0.4], [0.76, 0.27, 0.12], [0.84, 0.25, -0.5], [1, 0.2, -0.55]]; // il giro della vista nel passo Design: quando, su, attorno
function process(pr, k) {
  seat0 = clamp(inRow(pr, k), -0.4, 4.4); // in scena il passo di turno e, durante un passaggio, quello che arriva o quello che se ne va. Gli altri sono fuori dallo schermo
  CI.forEach((i, j) => { const a = A[i], s = j - seat0; if (Math.abs(s) > 0.995) { a.print = a.tPrint = a.cut = a.tCut = -0.05; return; } a.slide = s * SIDE; pose(a, j, j < k ? 1 : j > k ? 0 : inHold(pr, k), pr); });
  for (const j of [k - 1, k, k + 1]) if (CI[j] !== undefined && intro === 2) stage.load(A[CI[j]], fine);
  lap.forEach((_, j) => { const d = Math.abs(j - seat0); if (d > 0.6) lap[j] = 0; else if (d < 0.02 && !still0()) lap[j] += beat; }); if (Math.abs(2 - seat0) < 1) sizes.tick(lap[2]); if (lap[1]) stage.glow = upright() ? 0.2 : 0.55; // una riga al secondo: si vede piena sulla scarpa, piu' piano dietro alle scritte
}
const TRIO = { black: ['oat', 'lilac'], oat: ['black', 'yellow'], stone: ['black', 'lilac'], yellow: ['black', 'oat'], lilac: ['black', 'yellow'] }, TURNS = 1.05, trio = (p, c) => { const S = colorsOf(p); return [...new Set([c, ...(TRIO[c] ?? TRIO.black), ...S])].filter((x) => S.includes(x)).slice(0, 3); }; // Choose: il suo colore e altri due che si vendono e si staccano bene, uno ogni TURNS secondi
// la scarpa del passo k: posa, colore, quanto e' stampata. f = a che punto e' il passo: 0 appena arrivato, 1 quando se ne va
function pose(a, k, f, pr) {
  const tall = upright(), T = a.target, x = tall ? 0 : 0.37 * SIDE, y = tall ? 0.3 : 0.02, o = { x, y, d: 0, z: 0, s: tall ? 0.94 : 1.08, rx: 0.17, ry: -0.5 + 0.2 * Math.sin(f * 5), rz: 0, sh: 1, lift: 1 }, out = a.print < -0.03; let print = 2, color = hue(ORDER[CI[k]]);
  if (out) a.dim = 0; a.tDim = 0; a.cut = a.tCut = -0.05; a.pace = 1.9;
  // desktop: a destra del testo, fra il menu e il fondo. Telefono: sopra al testo. La scarpa riempie quello spazio
  const H = stage.h, W = stage.w, y0 = M.bar + H * 0.05 + 40, y1 = Math.min(H * 0.6, M.top[k] - 16), area = tall ? (y1 - y0 < 70 ? [14, M.bar + 6, W - 14, H - 10] : [14, y0, W - 14, y1]) : RTL ? [44, M.bar + 26, M.text[k] - 40, H - 48] : [M.text[k] + 40, M.bar + 26, W - 44, H - 48], fitIn = (turns, dx = 0, dt = 0, db = 0, max) => Object.assign(o, stage.spot(a, turns, [area[0], area[1] + dt, area[2] - dx, area[3] - db], max));
  if (k < 2) fitIn([[0.17, -0.3, 0], [0.17, -0.7, 0]]);
  if (k === 0 && !cad.failed) { // Design: comanda lo scroll. Con 'riduci movimento' solo due quadri fermi: la maglia e la scarpa finita
    const t = calm.on ? (f < 0.6 ? 0.745 : 1) : f, open = !!intro && t < BEAT.close, q = cad.set(t, open), R = cadUi.area; if (cadEl.classList.contains('on') !== open) { cadEl.classList.toggle('on', open); procEl.classList.toggle('cad-on', open); } if (open) cadUi.tick(t);
    if (R && cad.data) { const low = H < 521, up = cadUi.small ? 50 : tall || low ? 100 : 22, area = tall ? [R[0] + 14, R[1] + up, R[2] - 14, R[3] - 52] : [RTL ? R[0] + 26 : Math.max(R[0] + (low ? 22 : 70), M.text[0] + 24), R[1] + up, RTL ? Math.min(R[2] - (low ? 22 : 70), M.text[0] - 24) : R[2] - 26, R[3] - (low ? 56 : 74)], rx = kf(t, TURN.map(([q, x]) => [q, x])), ry = kf(t, TURN.map(([q, , y]) => [q, y])), out = ss((t - BEAT.close) / (1 - BEAT.close)), P = { ...cad.spot(t, rx, ry, area, TURN), rx, ry }; for (const n of ['x', 'y', 's', 'rx', 'ry']) o[n] = mix(P[n], o[n], out); o.sh = seg0(t, 0.9, 0.96); }
    Object.assign(T, o); a.print = a.tPrint = q; stage.paint(a, color); return;
  }
  if (k === 1) { const L = trio(ORDER[CI[k]], color); color = L[Math.floor(lap[1] / TURNS) % L.length]; }
  if (k === 2) { const [x0, y0, x1, y1] = sizes.room; o.ry = 0; o.rx = 0.02; Object.assign(o, stage.spot(a, [[0.02, 0, 0]], tall ? [14, y0, W - 14, y1] : [x0, y0, x1 - 118, y1])); }
  if (k === 3) { const rz = angle(cast[3]) * Math.PI / 180; Object.assign(o, { rz, ry: 0.5, rx: 0.2, sh: 0, lift: color === 'black' ? 1.55 : 1 }); /* in piedi una scarpa nera prende poca luce */ fitIn([[0.2, 0.5, rz]]); if (!calm.on) print = full(-0.05 + ss((pr - FROM[3] + GAP * 0.2) / (GAP * 0.7 + HOLD[3] * 0.92)) * 1.1); } // comincia a stamparsi mentre arriva: il suo posto non resta vuoto
  if (k === 4) { const w = calm.on ? 0 : Math.abs(Math.sin(f * 9.4)); o.ry = -0.62; fitIn([[0.17, -0.62, 0], [0.17, -0.62, 0.16]], 0, tall ? 30 : 70); o.y += w * 0.15 * (1 - f); o.rz = 0.16 * w; }
  Object.assign(T, o); a.tPrint = intro ? print : -0.05; if (out) a.print = a.tPrint; /* entra da fuori schermo gia' com'e' */ if (k === 3) a.pace = 3.2; stage.paint(a, color, !out && a.print > 1 ? gsap : null, k === 1 ? 0.6 : 0.9);
}
const seg0 = (t, a, b) => ss((t - a) / (b - a));
function halo(x, y, r, w) { const h = stage.u.uHalo.value, k = 0.1; h.x += (x - h.x) * k; h.y += (y - h.y) * k; h.z += (r - h.z) * k; h.w += (w - h.w) * k; }
function dims(a) { const b = a.mesh.geometry.boundingBox; if (!b) return; const svg = dimsEl, [x0, y1] = stage.at(a, b.min.x, b.min.y), [x1, y0] = stage.at(a, b.max.x, b.max.y), m = 26; $('path', svg).setAttribute('d', `M${x0} ${y1 + m}H${x1}M${x0} ${y1 + m - 9}v18M${x1} ${y1 + m - 9}v18` + (upright() ? '' : `M${x1 + m} ${y0}V${y1}M${x1 + m - 9} ${y0}h18M${x1 + m - 9} ${y1}h18`)); /* telefono: solo la lunghezza, l'altezza non ha posto */ const s = (c, x, y, v) => { const e = $(c, svg); e.setAttribute('x', x); e.setAttribute('y', y); if (v) e.textContent = v; }; s('.d1', (x0 + x1) / 2, y1 + m + 30, `${Math.round((b.max.x - b.min.x) * 100)} ${t('mm')}`); s('.d2', x1 + m + 14, (y0 + y1) / 2 + 6, `${Math.round((b.max.y - b.min.y) * 100)} ${t('mm')}`); s('.d3', (x0 + x1) / 2, y1 + m + 52); }

// ---------- scheda di una scarpa


// "Next one": al centro la prossima in ordine di importanza, a destra quella dopo ancora, a sinistra quella prima. Le TOKYO2 dalla parte opposta
const others = (p) => { const i = TOP.indexOf(p), m = i < 0 ? TOP : [...TOP.slice(i + 1), ...TOP.slice(0, i)]; return [...m.slice(0, 3), ...but(LATE, p), ...m.slice(3)]; };
function sheetHtml(p) {
  return `<article class="d"><section class="d-top"><button type="button" class="d-drag" data-drag aria-label="${t('drag')}"></button><button type="button" class="d-r" data-reset><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12.500a8 8 0 1 0 2.600-5.900M3.600 2.600v5h5"/></svg><span>${t('reset')}<span class="sr"> ${t('resetX')}</span></span></button>${gl() ? '' : still(p.id, hue(p), { lazy: false, alt: inWords(p, hue(p)) })}
    <div class="d-c"><label><span>${t('layers')}</span><input type="range" min="0" max="100" value="100" data-layer></label></div>
    <div class="d-i"><div class="d-a"><a class="d-bk" href="${path.part('collection')}" data-x>${t('all')}</a><h1 data-focus>${p.name}<span class="sr">, ${madeAs(p)}</span></h1><p class="d-tag">${p.tag.split(/(?<=[.?!]) |(?<=[。？！])/).map((x) => `<span>${x}</span>`).join(/[。？！]/.test(p.tag) ? '' : ' ')}</p>${[p.text].flat().map((x) => `<p class="d-x">${linked(x, path.shoe)}</p>`).join('')}</div><div class="d-b">${swatches(p, hue(p))}${buyBlock(p)}</div></div></section>
    ${p.facts.map((f) => `<section class="d-f"><h2>${f}</h2></section>`).join('')}
    <section class="d-m solid cut" aria-label="${t('upClose')}"><div class="mo-h"><hgroup><h2>${t('upClose')}</h2>${madeNote(p.close)}</hgroup><div>${reelsButton()}</div></div><div class="d-g">${p.close.map(shot).join('')}</div></section>
    ${rowHtml(others(p), (o) => marks[ORDER.indexOf(o)], hue)}</article>`;
}
const VIEW = { rear: [0.2, -2.5, 0, 1.3], top: [1.24, -0.34, 0, 1.24], sole: [-1.02, 0.42, 0.12, 1.08], side: [0.06, -0.12, 0, 1.62], toe: [0.3, 0.72, 0, 1.4], heel: [0.34, 2.36, 0, 1.5], low: [-0.34, -0.5, 0, 1.4], strap: [0.86, -0.5, 0, 1.75] };
// scheda: la scarpa riempie lo spazio fra menu e Layers senza toccarli (telefono: come la prima versione, che piaceva)
const sheetPose = (p = cur) => { const E = stage.extent(A[ORDER.indexOf(p)], 0.18, -0.62), H = stage.h, up = upright(), s = up ? Math.min(1.02, H * 0.31 / E.h) : Math.min(1.24, H * 0.54 / E.h, stage.w * 0.62 / E.w); return { x: 0, y: up ? 0.2 : 0.32 - 72 / H - E.cy * s * 2 / H, d: 0, z: 0, s, rx: 0.18, ry: -0.62, rz: 0, sh: 1, lift: 1 }; };
let below = false; // si e' gia' sotto a "Next one"
// fra scheda e processo la scena si cambia mentre la pagina copre tutto lo schermo
function swap(on) {
  below = on; cadOff(); cad.pop = 0; words(0, -1); A.forEach((o) => { o.dim = o.tDim = 1; o.print = o.tPrint = o.cut = o.tCut = -0.05; o.soft = 0; }); $$('.d-f', page).forEach((e) => e.classList.remove('on'));
  if (!on) { const a = A[ORDER.indexOf(cur)]; stage.paint(a, hue(cur)); a.dim = a.tDim = 0; a.print = a.tPrint = layer; a.g.visible = false; } // a.g.visible: al primo fotogramma si mette subito in posa
}
function atSheet(y) {
  if (mounted === cur && !parked && M.cover) { if (y > M.cover - 3 * M.H && intro === 2 && !cad.a) cad.use(A[CI[0]]).catch(() => (cad.failed = true)); if (y > M.cover - 2 !== below) swap(!below); if (below) return atRest(y); }
  const a = A[ORDER.indexOf(cur)], T = a.target, H = innerHeight, tall = upright(), p = y / H, here = mounted === cur, fs = here ? $$('.d-f', page) : [], k = fs.filter((e) => e.getBoundingClientRect().top < H * (tall ? 0.36 : 0.42)).length, f = VIEW[cur.views[k - 1]]; stage.lead = cur.id;
  if (here && layer < 2 && (k || $('.d-c', page).getBoundingClientRect().bottom < M.bar)) { layer = a.print = 2; $('[data-layer]', page).value = 100; } // Layers vale solo nella prima schermata: appena esce dallo schermo la scarpa (gia' fuori anche lei) torna intera, e cosi' il cursore
  a.turn.to = k || parked === a || !here ? 0 : 1; if (parked !== a && here) { // finche' la pagina nuova non e' montata comanda il volo
    const up = HIGH.matches && $('.sw', page); Object.assign(T, a.turn.rest = sheetPose()); a.turn.area = [12, up ? up.offsetTop + up.offsetHeight : bar.offsetHeight + 8, stage.w - 12, $('.d-r', page).offsetTop - 6]; const w = Math.min(1, Math.abs(a.turn.q.w)); document.body.classList.toggle('spun', !back && 2 * Math.acos(w) > 0.09); /* il tasto Reset c'e' solo se l'hai girata */ if (k) { const q = tall ? { s: f[3], y: 0.22 } : stage.within(a, [f[0], f[1], f[2], f[3] * 0.98], 88, H * 0.91 - fs[k - 1].firstElementChild.offsetHeight - 14); // desktop: fra il menu e il titolo, senza toccarli
    Object.assign(T, { ...q, rx: f[0], ry: f[1], rz: f[2], sh: Math.abs(f[0]) > 0.5 ? 0 : 1, lift: a.color === 'black' && Math.abs(f[0]) > 0.3 ? 1.3 : 1 }); } else { T.y += p * 2; T.ry += Math.sin(stage.time * 0.5) * 0.05 * sway(); } a.tDim = 0; a.tPrint = intro && !hold ? layer : -0.05; if (intro === 2) a.pace = 2.4; }
  A.forEach((o) => { if (o !== a && o.tCut < 1) o.tDim = 1; }); const u = stage.u; u.uRing.value *= 0.8; if (stage.wordKind === 'sheet') { const w = k === 0 ? clamp(1 - p * 2.2, 0.1, 1) : 1; u.uInk.value += (w * inkOn - u.uInk.value) * 0.16; } halo(0, (k ? T.y : clamp(T.y, 0, 2)) * stage.h / 2, stage.fit * stage.unit * 2.6, 0.62); fs.forEach((e, i) => e.classList.toggle('on', k === i + 1 && p > 0));
}
// il nome gigante dietro alla scarpa. printWord: lo stampa da solo, con la sua riga di luce, mentre la scarpa vola al suo posto. Quando anche la scarpa si stampa la riga e' una per tutti e due: stage.pass
let inkOn = 0, hold = false, mounted = null; const wordOf = (id) => stage.setWord(id, 'sheet').then(() => { stage.zoom = 1; stage.sizeWord(); gsap.killTweensOf(stage.u.uW); stage.u.uW.value = 0; inkOn = 1; }), printWord = (id, dur) => wordOf(id).then(() => gsap.to(stage.u.uW, { value: 1, duration: dur, ease: 'power2.inOut' }));

// ---------- cambi di pagina. Scheda: la scarpa viene avanti, il resto sparisce, poi arrivano le informazioni
let turn = 0, clicked = null, picked = null, row = null; document.addEventListener('click', (e) => {
  const x = e.target.closest?.('[data-x]'), a = e.target.closest?.('a[href]'); if (x && inApp) { e.preventDefault(); history.back(); return; } if (a?.matches('.skip')) { e.preventDefault(); focusOn($('#main')); return; }
  clicked = picked = null; if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || !route.ours(a)) return; e.preventDefault(); clicked = a.href; picked = a.matches('.rw-i a') ? a : null; route.visit(a.href); // con Ctrl o il tasto centrale si apre una scheda nuova, come ovunque
}); let inApp = false;
const wait = (s) => new Promise((r) => (calm.on ? r() : gsap.delayedCall(s, r))), hide = (el) => (el && !calm.on ? gsap.to(el, { autoAlpha: 0, duration: 0.26, ease: 'power2.in' }).then() : Promise.resolve()), toY = (y) => { scrollTo(0, y); lenis?.resize(); lenis?.scrollTo(y, { immediate: true, force: true }); lastY = y; };
async function show(to, from) {
  menu(false); closeBox(); const toHome = to.name === 'home', link = clicked === location.href; clicked = null; if (to.open && from?.key === to.key) return opened(to.open); if (toHome && from?.name === 'home') return jump(to.section); if (from?.name === 'home') homeY = scrollY; if (toHome && to.section && (link || !from)) aim(to.section); else goal = null;
  if (from) stage?.passed(); const my = ++turn, p = to.name === 'shoe' ? byId(to.id) : null, out = !from ? null : from.name === 'home' ? home : page, i = ORDER.indexOf(p), stop = () => my !== turn; inApp = !!p && (from?.name === 'home' || (from?.name === 'shoe' && inApp && !link)); if (from?.name === 'shoe' && p) inApp = false;
  document.body.classList.add('moving'); if (cad && !toHome) { cadOff(); cad.pop = 0; } if (ring) { ring.on = false; cx.classList.remove('on'); } 
  // scelta da "Next one": la foto resta dov'e' finche' la scarpa vera non e' pronta a prenderne il posto
  let pick = stage && p && !calm.on && picked?.isConnected && picked.pathname === path.shoe(p.id) ? picked : null; picked = null; if (pick) { pick.classList.add('me'); pick.closest('.rw').classList.add('go'); await Promise.race([stage.load(A[i], 'lo'), wait(1.5)]).catch(() => {}); if (stop()) return; if (A[i].ready) row.still = true; else pick = null; }
  back?.kill(); back = null; const fly = p && stage ? flight(p, from, pick) : null; if (out) { hide(rest); hide($('.foot')); } await hide(out); if (stop()) return;
  row?.end(); row = null; below = false; words(0, -1); gsap.killTweensOf([rest, '.foot']); gsap.set([home, page, rest, '.foot'], { clearProps: 'all' }); home.hidden = !toHome; page.hidden = toHome; rest.hidden = !toHome && !p; document.body.dataset.page = to.name; document.body.classList.remove('under'); mounted = p; if (!p) parked = null; page.innerHTML = p ? sheetHtml(p) : toHome ? '' : `<div class="paper">${to.name === 'legal' ? legalPage(to.id) : `<article class="legal"><h1 data-focus>${t('notFoundT')}</h1><p class="lead">${t('notFoundX')}</p><p><a class="btn" href="${path.home}"><span>${t('goHome')}</span></a></p></article>`}</div>`;
  if (!rest.hidden) measure(); lenis?.resize(); toY(!toHome ? 0 : to.section && (link || !from) ? sectionY(to.section) + (!from && kept?.into ? kept.into * inside(to.section) : 0) : from ? homeY : scrollY); drag.wx = drag.wy = 0; if (stage) A.forEach((o) => (o.turn.to = 0)); layer = 2;
  if (stage) { if (toHome) { inkOn = 0; A.forEach((a, k) => { if (k !== ring.index && scrollY < M.xa) a.print = -0.05; a.cut = a.tCut = -0.05; a.soft = 0; }); parked = null; if (scrollY >= M.T) stage.u.uInk.value = 0; stage.setWord('prb', 'hero').then(() => (stage.u.uW.value = intro ? 1 : 0)); mode = 'home'; } else if (!p) { mode = 'paper'; A.forEach((a) => (a.tDim = 1)); inkOn = 0; } }
  const inn = toHome ? home : page; reels?.disconnect(); reels = watchReels(); if (p) wireSheet(p); const info = p ? $$('.d-c, .d-bk, .d-a h1, .d-tag, .d-x, .sw, .buy > *', page) : []; if (!calm.on) p ? gsap.set(info, { opacity: 0 }) /* non nascosti: il titolo deve poter prendere il fuoco */ : from && gsap.from([inn, rest], { opacity: 0, duration: 0.4, clearProps: 'all' });
  if (fly) { if (from) await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))); if (stop()) return; await fly(); if (stop()) return; } if (p && !calm.on) gsap.fromTo(info, { y: 46, opacity: 0 }, { y: 0, opacity: 1, duration: 0.85, stagger: 0.055, ease: 'expo.out', clearProps: 'all' });
  document.body.classList.remove('moving'); if (from) focusOn((toHome ? (to.section && to.section !== 'collection' ? $('#s-' + to.section) : from.name === 'shoe' && $(`.cx-i[data-i="${ring ? ring.index : ORDER.findIndex((o) => o.id === from.id)}"] a`)) : $('[data-focus]', inn)) || $('#main')); if (to.open) opened(to.open);
}
// link condiviso di un reel o di una foto: la pagina e' quella giusta, qui ci si sposta su quel riquadro e lo si apre a tutto schermo. Se intanto e' stato tolto dal sito resta la pagina
async function opened(name) {
  const { name: at, id, section } = route.now; history.replaceState(history.state, '', at === 'shoe' ? path.shoe(id) : path.part(section)); const my = turn; await curtain; if (my !== turn) return; const card = $$('.card').find((c) => c.dataset.m === name && !c.closest('[hidden]')); if (card) { reveal(card); await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))); if (my === turn) zoom(card); }
}
let raised; const curtain = new Promise((r) => (raised = r)); // il sipario del caricamento si e' aperto
// Il volo: un movimento solo. La scarpa resta dove l'hai toccata (carosello o foto di "Next one") mentre il resto sfuma, poi scivola al suo posto.
// Torna la funzione che la fa partire: va chiamata a pagina nuova gia' montata, cosi' niente la fa scattare. Quella si risolve quando e' ora di far entrare i testi
let parked = null; const after = (s) => new Promise((r) => gsap.delayedCall(s, r)), covered = () => [0.16, 0.5, 0.92].every((y) => document.elementsFromPoint(innerWidth / 2, innerHeight * y).some((e) => e.matches('.solid, .foot, .paper'))); // la pagina copre tutta la scena
function flight(p, from, pick) {
  const i = ORDER.indexOf(p), a = A[i], P = a.pose, hid = !!from && covered(), here = !pick && !hid && a.g.visible && a.dim < 0.6 && a.print > 0.9 && a.cut < 0, prev = from?.name === 'shoe' ? A[ORDER.indexOf(cur)] : null, end = sheetPose(p);
  cur = p; mode = 'shoe'; stage.lead = p.id; if (prev !== a) { A.forEach((o) => (o.turn.to = 0)); a.turn.q.identity(); a.turn.mix = 0; } ring.center(i, !here); stage.load(a, lite ? 'lo' : 'hi'); inkOn = 0; hold = false; parked = null; stage.paint(a, hue(p)); // se si sta gia' ricolorando, questo resta in coda
  if (!from) { Object.assign(a.target, end); stage.snap(a); return () => wordOf(p.id); } // la passata parte quando si apre il sipario (in fondo al file)
  if (calm.on) { Object.assign(a.target, end); a.print = a.tPrint = 2; a.cut = a.tCut = -0.05; stage.snap(a); printWord(p.id, 0); return () => Promise.resolve(); }
  a.cut = a.tCut = -0.05; a.tDim = 0; if (hid) { document.body.classList.add('under'); A.forEach((o) => { if (o !== a) o.dim = o.tDim = 1; }); stage.u.uInk.value = 0; } // quello che non si vede sparisce subito, il resto sfuma
  if (here || pick) {
    if (pick) { const im = $('img', pick), r = im.getBoundingClientRect(), SHOT = shotOf(im); Object.assign(a.target, end, stage.like(a, SHOT, r.left + r.width * SHOT.cx, r.top + r.height * SHOT.floor, SHOT.px * r.width / SHOT.w)); stage.snap(a); a.dim = 1 - getComputedStyle(pick.parentElement).opacity; }
    else KEYS.forEach((k) => (a.target[k] = P[k] + a.v[k] * 0.07)); // se il carosello stava girando si ferma dolcemente
    parked = a; a.print = a.tPrint = 2; return async () => { parked = null; a.soft = 1; await after(0.24); if (cur === p) printWord(p.id, 0.95); await after(0.28); };
  }
  // da altrove (indietro del browser, link in fondo alla pagina): nessun movimento. La vecchia si taglia via, poi una riga di luce stampa nome e scarpa nuova, gia' al suo posto
  Object.assign(a.target, end); stage.snap(a); a.dim = 0; a.print = a.tPrint = -0.05; hold = true; if (!hid) A.forEach((o) => { if (o !== a && o.g.visible) { o.tPrint = 2; o.tCut = 1.06; o.pace = 1.9; } });
  return async () => { await Promise.race([a.job, after(1.6)]).catch(() => {}); if (cur === p) await wordOf(p.id).catch(() => {}); if (cur !== p || mode !== 'shoe') return; hold = false; stage.pass(a, gsap, 1.35); await after(0.5); };
}
const sectionY = (s) => { if (s === 'collection') return M.T; const e = $('#s-' + s); return e ? e.getBoundingClientRect().top + scrollY + (s === 'process' ? 4 : innerWidth * ({ motion: -0.1 }[s] || 0)) : 0; };
// quanto e' lunga una sezione, fino all'inizio della prossima: con la lingua cambiano i testi, quindi il punto si ricorda come parte della sezione
const inside = (s) => { const n = TABS[TABS.indexOf(s) + 1]; return Math.max(1, (n ? sectionY(n) : document.documentElement.scrollHeight - innerHeight) - sectionY(s)); };
let auto = false; function jump(s) { aim(s); const y = s ? sectionY(s) : 0, end = () => { auto = false; if (s !== 'collection') focusOn($('#s-' + s) || $('#main')); }; if (calm.on || !lenis) { scrollTo(0, y); end(); } else { auto = true; lenis.scrollTo(y, { duration: s === 'collection' && scrollY < M.T ? 1.5 : clamp(Math.abs(y - scrollY) / 3800, 0.9, 2.4), easing: (x) => (s === 'collection' ? x < 0.5 ? 4 * x ** 3 : 1 - (-2 * x + 2) ** 3 / 2 : 1 - (1 - x) ** 4), onComplete: end }); } }

// i colori: accanto al prezzo, ma su telefono in cima a destra, sopra al nome gigante e alla scarpa (style.css, .sw.up). Si sposta il pezzo vero, cosi' l'ordine per chi usa la tastiera resta quello che si vede
const HIGH = matchMedia('(max-width: 560px) and (min-height: 401px), (max-width: 760px) and (min-height: 521px)'), seatSw = () => { const s = $('.sw', page); if (!s) return; s.classList.toggle('up', HIGH.matches); $(HIGH.matches ? '.d-top' : '.d-b', page).prepend(s); }; HIGH.addEventListener('change', seatSw);
let reels = null, grid = null; function wireSheet(p) { seatSw(); grid = new Grid($('.d-g', page));
  const list = others(p), warm = (k) => stage?.load(A[ORDER.indexOf(list[(k + list.length) % list.length])], 'lo'); row = new Row($('.rw', page), list, (k) => { warm(k); warm(k + 1); warm(k - 1); }); // modelli pronti prima del clic: quello al centro e i due vicini
  const a = stage && A[ORDER.indexOf(p)], L = $('[data-layer]', page), D = $('[data-drag]', page); D.addEventListener('touchmove', (e) => { if (e.touches.length === 1 && e.cancelable) e.preventDefault(); }, { passive: false }); D.addEventListener('click', (e) => { if (!e.detail || drag.far <= drag.slip) nudge(0, Math.PI / 4); }); $('[data-reset]', page).addEventListener('click', straight);
  D.addEventListener('keydown', (e) => { const d = { ArrowLeft: [0, -1], ArrowRight: [0, 1], ArrowUp: [-1, 0], ArrowDown: [1, 0] }[e.key]; if (d) { e.preventDefault(); nudge(d[0] * 0.26, d[1] * 0.26); } }); L.addEventListener('input', () => { layer = +L.value >= 100 ? 2 : -0.02 + (+L.value / 100) * 1.04; if (a) { a.print = a.tPrint = Math.min(layer, 1.03); } });
  $$('.sw input', page).forEach((i) => i.addEventListener('change', () => { const c = tone[p.id] = i.value; note(); $('[data-colname]', page).textContent = colorName(c); if (a) stage.paint(a, c, calm.on ? null : gsap, 1.25); $$(`[data-still="${p.id}"]`).forEach((m) => { m.src = asset(`media/row/${p.id}-${c}.webp`); if (m.alt) m.alt = inWords(p, c); }); /* senza 3D le scarpe sono foto */ }));
}
// tasto Reset: la scarpa torna com'era quando si e' aperta la scheda, dalla parte piu' corta
let back = null; function straight() {
  const q = stage && A[ORDER.indexOf(cur)].turn.q, o = { k: 0 }; if (!q) return; const from = q.clone(); drag.wx = drag.wy = 0; back?.kill(); if (document.activeElement?.matches('[data-reset]')) $('[data-drag]', page).focus({ preventScroll: true });
  back = gsap.to(o, { k: 1, duration: calm.on ? 0 : 0.9, ease: 'power3.inOut', onUpdate: () => q.copy(from).slerp(Q0, o.k), onComplete: () => { q.identity(); back = null; } });
}
// ---------- foto e reel a tutto schermo (box.js). Quando si chiude, la pagina sotto si sposta su quello che stavi guardando
const reveal = (card) => { strips.find((s) => s.el.contains(card))?.reveal(card); const r = card.getBoundingClientRect(), b = bar.offsetHeight; if (Math.min(r.bottom, innerHeight) - Math.max(r.top, b) < r.height * 0.6) toY(Math.max(0, scrollY + r.top + r.height / 2 - (innerHeight + b) / 2)); };
const zoom = (card) => openBox(card, { stop: () => lenis?.stop(), start: () => lenis?.start(), reveal }); document.addEventListener('click', (e) => { const b = e.target.closest?.('[data-zoom]'); if (b) zoom(b.closest('.card')); });
$('[data-share]').addEventListener('click', (e) => cur && share(e.currentTarget, shoeLink(cur)));
$$('.qa button').forEach((b) => b.addEventListener('click', () => { const x = $('#' + b.getAttribute('aria-controls')), on = b.getAttribute('aria-expanded') !== 'true'; b.setAttribute('aria-expanded', on); const onUpdate = () => lenis?.resize(); /* la pagina si allunga: lo scorrimento deve saperlo subito */ if (on) { x.hidden = false; gsap.fromTo(x, { height: 0 }, { height: 'auto', duration: calm.on ? 0 : 0.55, ease: 'expo.out', onUpdate }); } else gsap.to(x, { height: 0, duration: calm.on ? 0 : 0.35, ease: 'power3.inOut', onUpdate, onComplete: () => { x.hidden = true; onUpdate(); } }); }));
// menu del telefono
const mb = $('.mb'), navEl = $('.nav'); function menu(on) { if (document.body.classList.contains('menu') === on) return; document.body.classList.toggle('menu', on); mb.setAttribute('aria-expanded', on); mb.textContent = t(on ? 'close' : 'menu'); on ? lenis?.stop() : lenis?.start(); }
mb.addEventListener('click', () => menu(mb.getAttribute('aria-expanded') !== 'true')); navEl.addEventListener('click', (e) => e.target.closest('a') && menu(false)); PHONE.addEventListener('change', () => menu(false));
addEventListener('keydown', (e) => { if (e.key !== 'Escape') return; if (document.body.classList.contains('menu')) { menu(false); mb.focus(); } else if (route.now?.name === 'shoe') $('.x').click(); });

// ---------- "sei qui": un blocco bianco sulla voce del menu della sezione che hai davanti (.nav i). Vale anche in fondo alle schede. Splash e pagine legali: spento
const tabs = $$('.nav a'), mark = $('.nav i'), parts = TABS.slice(1).map((s) => $('#s-' + s)); let here = -1, held = 0, goal = null, goalY = null;
const aim = (s) => { goal = s ? TABS.indexOf(s) : -1; goalY = null; }; // voce toccata: il segno ci va subito, senza fermarsi su quelle in mezzo, e ci resta finche' non si scorre
const seat = () => { const a = tabs[held].getBoundingClientRect(), n = navEl.getBoundingClientRect(); for (const [k, v] of [['x', a.left - n.left], ['w', a.width], ['y', a.top - n.top], ['h', a.height]]) mark.style.setProperty('--' + k, v.toFixed(2) + 'px'); }, seatNow = () => { mark.classList.add('now'); seat(); mark.getBoundingClientRect(); mark.classList.remove('now'); };
const spots = new ResizeObserver(seatNow); [navEl, ...tabs].forEach((e) => spots.observe(e));
function spot(y) {
  if (goal !== null) { if (auto || document.body.classList.contains('moving')) return goal; goalY ??= y; if (Math.abs(y - goalY) < 3) return goal; goal = null; }
  if (rest.hidden || (!home.hidden && y < M.T / 2)) return -1; if (y + innerHeight > document.documentElement.scrollHeight - 3) return parts.length;
  return parts.filter((e, i) => (i || !stage ? e.getBoundingClientRect().top < innerHeight / 2 : y > M.proc.a - M.H * 0.1)).length; // in 3D il processo comincia quando sparisce l'ultima frase, non quando arriva la sezione
}
function point(k) { if (k === here) return; const was = here; here = k; if (k >= 0) { held = k; mark.classList.toggle('b', k < was !== RTL); was < 0 ? seatNow() : seat(); } mark.classList.toggle('off', k < 0); tabs.forEach((a, i) => (i === k ? a.setAttribute('aria-current', 'location') : a.removeAttribute('aria-current'))); }

tongue($('.lg'), () => TABS[here], () => ({ shoe: (ring && TOP.includes(ring.product) ? ring.product : first).id, cast, tone, into: mode === 'home' && here >= 0 ? clamp((scrollY - sectionY(TABS[here])) / inside(TABS[here])) : 0 }));

// ---------- puntatore
addEventListener('pointermove', (e) => { mouse.x = e.clientX / innerWidth * 2 - 1; mouse.y = e.clientY / innerHeight * 2 - 1; if (drag.on !== e.pointerId) return; const k = e.pointerType === 'mouse' ? 0.0072 : 0.0088, ax = (e.clientY - drag.py) * k, ay = (e.clientX - drag.px) * k, dt = Math.max(4, e.timeStamp - drag.t) / 1000; drag.px = e.clientX; drag.py = e.clientY; drag.t = e.timeStamp; drag.far += Math.hypot(ax, ay) / k; turnBy(ax, ay); drag.wx += (ax / dt - drag.wx) * 0.4; drag.wy += (ay / dt - drag.wy) * 0.4; }, { passive: true });
// nella scheda la scarpa si gira con mouse o dito in ogni direzione, segue la mano, prosegue un po' e resta dove la lasci. Un clic o le frecce la girano senza trascinare
const AX = new Vector3(1, 0, 0), AY = new Vector3(0, 1, 0), Q0 = new Quaternion(), Q1 = new Quaternion(), turnBy = (ax, ay) => { const q = mode === 'shoe' && stage && A[ORDER.indexOf(cur)].turn.q; if (q) q.premultiply(Q1.setFromAxisAngle(AX, ax)).premultiply(Q1.setFromAxisAngle(AY, ay)).normalize(); }, nudge = (ax, ay) => { back?.kill(); back = null; if (calm.on) turnBy(ax, ay); else { drag.wx += ax * 3.2; drag.wy += ay * 3.2; } };
addEventListener('pointerdown', (e) => { const d = e.target.closest?.('[data-drag]'); if (!d || e.button || drag.on !== null) return; back?.kill(); back = null; Object.assign(drag, { on: e.pointerId, px: e.clientX, py: e.clientY, wx: 0, wy: 0, far: 0, slip: e.pointerType === 'mouse' ? 4 : 10, t: e.timeStamp }); d.setPointerCapture?.(e.pointerId); document.body.classList.add('grab'); });
const up = (e) => { if (drag.on !== e.pointerId) return; drag.on = null; document.body.classList.remove('grab'); const v = Math.hypot(drag.wx, drag.wy), k = calm.on || e.type !== 'pointerup' || e.timeStamp - drag.t > 100 ? 0 : Math.min(1, 11 / (v || 1)); drag.wx *= k; drag.wy *= k; }; addEventListener('pointerup', up); addEventListener('pointercancel', up);

// ---------- fra splash e carosello non ci si ferma a meta': quando lo scroll rallenta, il passaggio si completa da solo
let dir = 0, touching = false; for (const [n, f] of [['wheel', () => (auto = false)], ['touchstart', () => { auto = false; touching = true; }], ['touchend', () => (touching = false)], ['touchcancel', () => (touching = false)], ['keydown', () => (auto = false)]]) addEventListener(n, f, { passive: true });
function settle(y, vel) {
  if (Math.abs(vel) > 12) dir = Math.sign(vel); if (auto || touching || calm.on || !lenis || !intro || document.body.classList.contains('moving') || !dir || Math.abs(vel) > 300) return;
  const go = (a, b, base, more) => { if (y < a + 2 || y > b - 2) return false; auto = true; const to = dir > 0 ? b : a; lenis.scrollTo(to, { duration: base + more * Math.abs(to - y) / (b - a), easing: (x) => 1 - (1 - x) ** 3, onComplete: () => (auto = false) }); return true; };
  if (mode === 'home' && go(0, M.T, 0.55, 0.75)) return; if (at >= 0) for (let k = 1; k < 5; k++) if (go(holdY(k - 1, 1), holdY(k, 0), 0.45, 0.65)) return; // lo stesso fra un passo e l'altro del processo
}

// ---------- Process si sfoglia anche di lato: dito, trackpad, frecce della tastiera. La pagina salta subito al passo nuovo, la fila ci scivola
const procIn = $('.proc-in'); let swipe = null; const slideTo = (k) => { const from = seat0, back = k < at; gsap.killTweensOf(slip); if (k !== at) { auto = false; toY(Math.round(holdY(k, back ? 1 : 0))); slip.v = from - k; } if (calm.on) slip.v = 0; else gsap.to(slip, { v: 0, duration: 0.8, ease: 'power3.out' }); };
procIn.addEventListener('pointerdown', (e) => { if (e.pointerType === 'mouse' || !e.isPrimary || at < 0 || !stage || e.target.closest('button')) return; swipe = { id: e.pointerId, x: e.clientX, from: 0, to: 0, last: e.clientX, t: e.timeStamp, v: 0, on: false }; });
addEventListener('pointermove', (e) => { const d = swipe; if (d?.id !== e.pointerId) return; if (!d.on) { if (Math.abs(e.clientX - d.x) < 8) return; gsap.killTweensOf(slip); d.on = true; d.x = d.last = e.clientX; d.t = e.timeStamp; d.from = slip.v; } d.v = 0.7 * d.v + 0.3 * (e.clientX - d.last) / Math.max(1, e.timeStamp - d.t); d.last = e.clientX; d.t = e.timeStamp; const v = d.from - SIDE * (e.clientX - d.x) / innerWidth; d.to = slip.v = clamp((at === 0 && v < 0) || (at === 4 && v > 0) ? v * 0.25 : v, -1, 1); }, { passive: true });
const drop = (e) => { const d = swipe; if (d?.id !== e.pointerId) return; swipe = null; if (!d.on || at < 0) return; const v = d.to - (e.type === 'pointerup' && e.timeStamp - d.t < 90 ? SIDE * clamp(d.v * 200 / innerWidth, -0.6, 0.6) : 0); slideTo(clamp(at + (v > 0.2 ? 1 : v < -0.2 ? -1 : 0), 0, 4)); }; addEventListener('pointerup', drop); addEventListener('pointercancel', drop);
procIn.addEventListener('wheel', (e) => { const dx = e.deltaX || (e.shiftKey ? e.deltaY : 0); if (at < 0 || e.ctrlKey || !dx || (!e.shiftKey && Math.abs(dx) <= Math.abs(e.deltaY))) return; e.preventDefault(); e.stopPropagation(); auto = false; const px = SIDE * dx * (e.deltaMode ? 30 : 1); lenis ? lenis.scrollTo(lenis.targetScroll + px, { programmatic: false, lerp: 0.105 }) : scrollBy(0, px); }, { passive: false });
addEventListener('keydown', (e) => { const d = SIDE * { ArrowLeft: -1, ArrowRight: 1 }[e.key], el = document.activeElement; if (!d || at < 0 || e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey || $('.lb') || document.body.classList.contains('menu') || el?.matches('input, video') || el?.closest('.rw, .mo-r, [data-drag]')) return; const k = at + d; if (k < 0 || k > 4) return; e.preventDefault(); slideTo(k); });

// ---------- "Scroll down": se nel processo ci si ferma per un po' compare il cartello, appena si scorre sparisce. Cliccato, porta al passo dopo; il disegno lo fa scorrere piano, come un filmato
const tip = $('.go-d'), PAUSE = 3000; let moved = 0, tipAt = -1, tipOn = false; tip.addEventListener('click', () => { const k = at, y = k < 0 ? scrollY : k < 4 ? holdY(k + 1, 0.04) : sectionY('motion'), far = Math.abs(y - scrollY) / M.H; if (calm.on || !lenis) scrollTo(0, y); else lenis.scrollTo(y, { duration: k ? clamp(far * 1.1, 0.9, 1.8) : clamp(far * 1.6, 1.4, 4.6), easing: (x) => (x < 0.5 ? 2 * x * x : 1 - (2 - 2 * x) ** 2 / 2) }); });
function hint(now, dy) { if (dy || at !== tipAt) moved = now; tipAt = at; const on = at >= 0 && !!intro && now - moved > PAUSE && !document.body.classList.contains('moving'); if (on !== tipOn) { tipOn = on; tip.classList.toggle('on', on); } }

// ---------- avvio
// la pagina copre tutto lo schermo? Le sezioni piene attaccate una all'altra contano come una sola: allora la scena 3D sotto non si disegna
const solidNow = () => { let edge = 0; for (const e of $$('.solid, .foot')) { if (e.closest('[hidden]')) continue; const r = e.getBoundingClientRect(); if (r.height && r.top <= edge + 1 && r.bottom > edge) edge = r.bottom; } return edge >= innerHeight; };
// la scheda grafica non torna entro 4 secondi (a pagina davanti agli occhi): si riapre la pagina, che senza 3D mostra le foto. Una volta sola, se no girerebbe in tondo
let dark = 0; const revive = (dt) => { dark = stage.r.getContext().isContextLost() ? dark + dt : 0; if (dark > 4 && performance.getEntriesByType('navigation')[0]?.type !== 'reload') { dark = -1e9; history.replaceState({ ...history.state, again: true }, ''); location.reload(); } };
const strips = $$('.mo-w').map((e) => new Strip(e)), moEl = $('.mo'); function tick(now) {
  requestAnimationFrame(tick); lenis?.raf(now); const dt = Math.min(0.05, (now - last) / 1000 || 0.016); last = now; beat = dt; const y = scrollY, dy = y - lastY, vel = dy / dt; lastY = y; bar.classList.toggle('on', y > 0); point(spot(y)); if (drag.on === null && (drag.wx || drag.wy)) { turnBy(drag.wx * dt, drag.wy * dt); const f = Math.exp(-dt * 3.2); drag.wx *= f; drag.wy *= f; if (Math.hypot(drag.wx, drag.wy) < 0.01) drag.wx = drag.wy = 0; }
  row?.tick(dt); if (!rest.hidden) { const b = moEl.getBoundingClientRect(); if (b.top < innerHeight && b.bottom > 0) strips.forEach((s) => s.tick(dt, Math.abs(dy) < innerHeight ? dy : 0)); }
  if (!stage) return; A.forEach((a) => (a.slide = 0)); stage.glow = 1; settle(y, vel); hint(now, dy); stage.r.userData.tick(now); revive(dt); stage.visible = !!parked || !solidNow(); ring.tick(dt); if (mode === 'home') atHome(y); else if (mode === 'shoe') atSheet(y); else { stage.u.uInk.value *= 0.8; stage.u.uRing.value *= 0.8; halo(0, 0, 400, 0); }
  if (!isTouch && !calm.on) { const l = stage.actors.get(stage.lead); if (l && l !== parked) { l.target.rx += mouse.y * 0.05; l.target.ry += mouse.x * 0.08; } stage.u.uPar.value.set(mouse.x * 10, -mouse.y * 7); } stage.still = calm.on; stage.frame(dt, calm.on ? 0 : vel);
}
const mkLenis = () => { if (!calm.on && !lenis) lenis = new Lenis({ lerp: 0.105, wheelMultiplier: 1 }); if (calm.on && lenis) { lenis.destroy(); lenis = null; } }; let rz, wasW = innerWidth; addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(() => { if (isTouch && innerWidth === wasW) return; wasW = innerWidth; stage?.resize(); if (grid?.el.isConnected) grid.layout(); measure(); }, 120); }); calm.watch(() => { mkLenis(); measure(); });
const near = () => { if (lite) for (const d of [0, 1, -1]) stage.load(A[(ring.index + d + ORDER.length) % ORDER.length], 'lo'); }; // telefono: modello medio solo per la scarpa davanti e le due vicine
if (ring) { ring.onturn = near; ring.onfocus = () => { if (scrollY < M.T * 0.9 || scrollY > M.xa) jump('collection'); }; }
boot(); mkLenis(); document.addEventListener('visibilitychange', () => stage && (stage.dirty = true)); route.on(show); document.body.dataset.page = 'home'; measure();
const face = getComputedStyle(document.documentElement).getPropertyValue('--face').trim(); // il carattere di questa lingua (fonts.css), se ne ha uno suo
const need = [Promise.all([document.fonts.load('830 80px "Archivo Variable"', 'PRB'), face && Promise.all([document.fonts.load(`830 80px ${face}`, COPY.bio), document.fonts.load(`450 18px ${face}`, COPY.heroSub)])]), ...(stage ? [stage.paper(), stage.load(A[ring.index], 'lo'), stage.word('prb')] : [])]; let n = 0; need.forEach((j, k) => j.catch(() => {}).then(() => { if (!k) document.documentElement.classList.add('fonts'); loader.set(++n / need.length); })); await loader.full;
if (stage && route.now?.name !== 'shoe') { Object.assign(A[ring.index].target, heroPose()); stage.snap(A[ring.index]); await stage.setWord('prb', 'hero'); } route.start(); requestAnimationFrame(tick);
// il filo si tende, il nero si apre in diagonale, poi una riga di luce sola attraversa lo schermo e stampa scritta e scarpa
const q = { a: 1 }, cd = calm.on ? 0 : 1; gsap.to(q, { a: 0, duration: 0.42 * cd, ease: 'power3.in', onUpdate: () => loader.tense(q.a) }); gsap.to('.load', { clipPath: 'polygon(100% 0, 100% 0, 100% 100%, 86% 100%)', duration: 0.85 * cd, delay: 0.5 * cd, ease: 'expo.inOut', onComplete: () => { loader.stop(); $('.load').remove(); raised(); } });
gsap.delayedCall(0.85 * cd, () => { intro = 1; const a = stage && stage.actors.get(stage.lead ?? first.id); if (!a) return; if (!calm.on && (mode === 'shoe' || (mode === 'home' && scrollY < M.T / 2))) stage.pass(a, gsap, 2.4); else { stage.u.uW.value = 1; a.pace = calm.on ? 99 : 0.62; } gsap.delayedCall(2.4 * cd, () => { intro = 2; if (!lite) stage.load(a, 'hi'); }); });
if (!calm.on && route.now.name === 'home') { gsap.from(split($('#h1')), { yPercent: 115, duration: 1.1, stagger: 0.07, delay: 0.95, ease: 'expo.out' }); gsap.from('.hero-b > *', { y: 30, autoAlpha: 0, duration: 0.9, stagger: 0.08, delay: 1.35, ease: 'expo.out', clearProps: 'all' }); }
if (stage) (async () => { const n = ORDER.length, far = (x) => { const d = (x - ring.index + n) % n; return Math.min(d, n - d); }, o = ORDER.map((_, i) => i).sort((x, y) => far(x) - far(y)); for (const i of o) await stage.load(A[i], lite ? 'xs' : 'lo').catch(() => {}); near(); for (const p of ORDER) await stage.word(p.id).catch(() => {}); })();
gsap.delayedCall(3.4 * cd, askCookies); // finita l'apertura: l'avviso, o le statistiche per chi ha gia' detto di si'
setTimeout(asApp, stage ? 4000 : 0); // a scena avviata: installare non deve rallentare l'apertura
window.__prb = { gsap, row: () => row, stage, ring, cad, cast, stepY, holdY, strips, route, get seat() { return seat0; }, get at() { return at; }, get below() { return below; }, get M() { return M; }, get mode() { return mode; }, get intro() { return intro; }, lenis: () => lenis };
