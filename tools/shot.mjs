// Prove a schermo: node tools/shot.mjs out.png url [largo] [alto] [attesa ms o "title:ok"] [js da eseguire] [mobile]
import puppeteer from 'puppeteer-core';
// l'avviso delle statistiche copre il fondo della pagina: nelle prove si parte come chi ha gia' detto di no. ASK=1 per vederlo
const calmly = (b) => { const open = b.newPage.bind(b); b.newPage = async () => { const p = await open(); if (!process.env.ASK) await p.evaluateOnNewDocument(() => { try { localStorage.getItem('prb-cookies') ?? localStorage.setItem('prb-cookies', JSON.stringify({ yes: false, at: Date.now() })); } catch { /* niente memoria qui */ } }); return p; }; return b; };
export const launch = (extra = []) => puppeteer.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true, args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist', '--hide-scrollbars', '--no-first-run', '--autoplay-policy=no-user-gesture-required', ...extra] }).then(calmly);
if (process.argv[1].endsWith('shot.mjs')) {
  const [,, out, url, w = 1568, h = 860, wait = 2500, js = '', mobile = ''] = process.argv; const b = await launch(), p = await b.newPage();
  await p.setViewport({ width: +w, height: +h, isMobile: !!mobile, hasTouch: !!mobile, deviceScaleFactor: +(process.env.DPR || 1) }); const log = []; p.on('console', (m) => ['error', 'warn', 'warning'].includes(m.type()) && log.push(m.type() + ': ' + m.text().slice(0, 300))); p.on('pageerror', (e) => log.push('PAGE ' + e.message.slice(0, 400))); p.on('requestfailed', (r) => log.push('REQ ' + r.url().slice(-90)));
  await p.goto(url, { waitUntil: 'load', timeout: 60000 }); const until = async (x) => String(x).startsWith('title:') ? p.waitForFunction((t) => document.title.startsWith(t), { timeout: 45000 }, x.slice(6)) : new Promise((r) => setTimeout(r, +x));
  try { await until(wait); } catch (e) { log.push('TIMEOUT'); } if (js) { log.push('js> ' + JSON.stringify(await p.evaluate(js))); await new Promise((r) => setTimeout(r, 900)); }
  await p.screenshot({ path: out }); console.log(await p.title()); console.log(log.slice(0, 14).join('\n')); await b.close();
}
