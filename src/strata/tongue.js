// Le lingue: bandierina e sigla. Sul computer una tendina in testata, sul telefono sette quadratini dentro il menu aperto (stessi link, cambia solo lo stile). Le voci sono link veri (anche Google e chi ha JavaScript lento le segue), e portano alla stessa pagina nell'altra lingua.
// Quello che si sceglie qui resta nel browser e vince sul paese da cui ci si collega (lo script in testa alle pagine, tools/pagine.mjs).
import { $, $$, t, route, path } from './app.js';
import { LANGS, KEY } from './langs.js';
import { LANG } from './root.js';
const row = (l) => `<i class="fl" aria-hidden="true">${LANGS[l].flag}</i><b>${LANGS[l].short}</b>`;
export const tongueHtml = () => `<div class="lg"><button type="button" class="lg-b" aria-expanded="false" aria-controls="langs" aria-label="${t('language')}${t('colon')}${LANGS[LANG].short}, ${LANGS[LANG].name}">${row(LANG)}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9l7 7 7-7"/></svg></button><ul class="lg-l" id="langs" aria-label="${t('language')}">${Object.keys(LANGS).map((l) => `<li><a href="${path.tongue(l)}" data-lang="${l}" hreflang="${LANGS[l].html}" ${l === LANG ? 'aria-current="true"' : ''}>${row(l)}<span class="sr" lang="${LANGS[l].html}"> ${LANGS[l].name}</span></a></li>`).join('')}</ul></div>`;
// where = la sezione che si ha davanti: si riparte da li'. keep = scarpe, colori e punto della sezione che si stanno vedendo: la pagina nuova li legge, li cancella e riparte uguale (main.js, kept). shut = chiude il menu del telefono, se si tocca la lingua che c'e' gia'
export function tongue(root, where, keep, shut) {
  const b = $('.lg-b', root), links = $$('a', root), on = () => b.getAttribute('aria-expanded') === 'true';
  const set = (o) => { if (o === on()) return; b.setAttribute('aria-expanded', o); root.classList.toggle('on', o); if (o) aim(); };
  const aim = () => { const { name, id, section } = route.now ?? {}, at = name === 'home' ? where() ?? section : null, rest = name === 'shoe' ? `${id}/` : name === 'legal' ? `#/legal/${id}` : at ? `#/s/${at}` : ''; links.forEach((a) => (a.href = path.tongue(a.dataset.lang) + rest)); };
  b.addEventListener('click', () => set(!on())); ['pointerdown', 'focusin'].forEach((k) => root.addEventListener(k, aim));
  root.addEventListener('click', (e) => { const a = e.target.closest('a'); if (!a) return; aim(); try { localStorage.setItem(KEY, a.dataset.lang); if (a.dataset.lang !== LANG && !e.ctrlKey && !e.metaKey && !e.shiftKey) sessionStorage.setItem('prb-keep', JSON.stringify(keep())); } catch { /* il browser non salva niente: la prossima volta decide il paese */ } if (a.dataset.lang === LANG) { e.preventDefault(); if (!on()) return shut(); set(false); b.focus({ preventScroll: true }); } });
  root.addEventListener('keydown', (e) => { if (!on()) return; const i = links.indexOf(document.activeElement), d = { ArrowDown: 1, ArrowUp: -1 }[e.key]; if (e.key === 'Escape') { e.stopPropagation(); set(false); b.focus(); } else if (d) { e.preventDefault(); links[(i + d + links.length + (i < 0 && d < 0 ? 1 : 0)) % links.length].focus(); } });
  root.addEventListener('focusout', (e) => { if (e.relatedTarget && !root.contains(e.relatedTarget)) set(false); });
  document.addEventListener('pointerdown', (e) => { if (!root.contains(e.target)) set(false); }); addEventListener('scroll', () => set(false), { passive: true });
}
