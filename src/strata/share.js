// Tasto Share, sulle schede e sui reel e le foto a tutto schermo. Sul telefono apre il menu di condivisione del telefono, sul computer copia il link.
// Nessuno script di altri siti: finche' una persona non sceglie dove mandarlo, non parte niente.
import { $, html, t, isTouch, byId, MEDIA } from './app.js';
export const shareIcon = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 10.600l8-4.700M8 13.400l8 4.700"/><circle cx="5.500" cy="12" r="2.700"/><circle cx="18.500" cy="4.700" r="2.700"/><circle cx="18.500" cy="19.300" r="2.700"/></svg>';
// il link vero e' quello della paginetta con l'anteprima (tools/condividi.mjs); mentre si lavora in locale quelle pagine non ci sono e vale l'indirizzo interno
const link = (path, hash) => new URL(import.meta.env.DEV ? `#/${hash}` : `${path}/`, location.href.split(/[?#]/)[0]).href, by = (p) => (p ? `${p.name.replace('\u00a0', ' ')} by PRB` : 'PRB, 3D printed footwear');
export const shoeLink = (p) => ({ title: by(p), text: by(p), url: link(p.id, 'shoe/' + p.id) });
export const mediaLink = (n, shoe) => ({ title: by(byId(MEDIA[n].of)), text: by(byId(MEDIA[n].of)), url: link('r/' + n, `${shoe ? 'shoe/' + shoe : 's/motion'}/${n}`) });

let note = null, off = 0; // "Link copied": sotto al tasto toccato, per un paio di secondi. E' anche quello che sente chi usa uno screen reader
function say(btn, text) {
  note ??= html('<p class="said" role="status"></p>'); const host = btn.closest('.lb') ?? document.body, r = btn.getBoundingClientRect(); if (note.parentNode !== host) host.append(note); note.style.top = `${r.bottom + 10}px`; note.style.right = `${Math.max(10, document.documentElement.clientWidth - r.right)}px`;
  clearTimeout(off); requestAnimationFrame(() => { note.textContent = text; note.classList.add('on'); }); off = setTimeout(() => { note.classList.remove('on'); off = setTimeout(() => (note.textContent = ''), 300); }, 2400);
}
// browser vecchi, o pagina aperta senza https: si copia alla vecchia maniera
function copy(url, btn) { const i = html('<textarea readonly class="sr" aria-hidden="true" tabindex="-1"></textarea>'); i.value = url; (btn.closest('.lb') ?? document.body).append(i); i.select(); let ok = false; try { ok = document.execCommand('copy'); } catch { /* non si puo' */ } i.remove(); btn.focus({ preventScroll: true }); return ok; }
export async function share(btn, data) {
  if (isTouch && navigator.share) try { return await navigator.share(data); } catch (e) { if (e.name === 'AbortError') return; } // menu chiuso senza scegliere: va bene cosi'
  const ok = await navigator.clipboard?.writeText(data.url).then(() => true, () => false) || copy(data.url, btn); if (ok) say(btn, t('copied')); else prompt(t('copyIt'), data.url);
}
