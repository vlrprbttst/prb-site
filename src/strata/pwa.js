// Il sito come app. Per installarlo bastano public/app.webmanifest e sw.js; la copia per usarlo senza connessione la chiede solo chi l'ha installato
import { ROOT, LANG } from './root.js';
const isApp = () => navigator.standalone === true || ['standalone', 'fullscreen', 'minimal-ui', 'window-controls-overlay'].some((m) => matchMedia(`(display-mode: ${m})`).matches);
export function asApp() {
  const sw = navigator.serviceWorker; if (!import.meta.env.PROD || !sw) return; const keep = () => sw.ready.then((r) => r.active?.postMessage({ keep: LANG }));
  addEventListener('appinstalled', keep); sw.register(ROOT + 'sw.js', { updateViaCache: 'none' }).then(() => { if (isApp()) keep(); }).catch(() => {}); // senza, il sito funziona uguale
}
