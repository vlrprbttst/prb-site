# Sito PRB

Il sito è **Strata**: nero, bianco e grana, solo in inglese. Una pagina sola, più una scheda a tutto schermo per ogni scarpa, ognuna con il suo indirizzo (`/ja1pur/`).

Le altre versioni sono solo nella storia di git: Infinito, la prima Strata a colori e Gomma, tolta il 27/12/2026 (ultima copia nel commit `e9dad33`: `v3`, `src/v3`, `src/core`).

## Aprirlo

Doppio clic su `APRI SITO.bat`. Tieni aperta la finestra nera mentre lo guardi.

## Prima di andare online davvero

1. **Chi gestisce il sito**: oggi compaiono solo "PRB" e l'email (`src/strata/owner.js`), perché il progetto non guadagna niente. Quando inizierà a guadagnare, la legge vuole nome, indirizzo e partita IVA.
2. **Testi legali**: privacy, cookie e note legali (`src/strata/legal.js`) sono scritti sul funzionamento reale del sito. Falli rileggere a un professionista.
3. **Accessibilità**: controllata il 27/12/2026, i risultati sono nella pagina "Accessibility" (`src/strata/legal.js`). Mancano lettori di schermo, telefoni veri, Safari e Firefox: quando li provi, aggiorna quella riga.
4. **Google**: dal 27/12/2026 il sito si fa trovare (vedi "Google" più sotto). Fuori da Google restano le paginette dei link condivisi e la pagina d'errore.
5. **Hosting**: se non usi GitHub Pages, cambia la riga `hosting` in `src/strata/owner.js`. Serve un indirizzo `https`, se no il sito non si installa come app. Le regole di GitHub Pages non ammettono negozi online: il sito è una vetrina e la vendita avviene su Zellerfeld, ma se GitHub protesta va spostato altrove. Il dominio resta tuo e l'indirizzo non cambia.
   - **Dominio**: `prbfootwear.com`, collegato il 27/12/2026. Sta solo nelle impostazioni di questo progetto (Settings, Pages, Custom domain). Mai su un progetto che si chiama come l'account: varrebbe per tutti i siti dell'account, che tornerebbero sotto lo stesso indirizzo. GitHub scrive il dominio in un file `CNAME`, che `tools/aggiorna.mjs` conserva a ogni pubblicazione.
   - **Righe DNS** (Namecheap, Advanced DNS): quattro `A` e quattro `AAAA` su `@` con gli indirizzi di GitHub Pages, un `CNAME` su `www` verso l'indirizzo GitHub dell'account. Nessun'altra riga `A`, `AAAA` o di redirect su `@`: una sola in più e GitHub non rinnova il certificato https.
   - **Non salvare niente dal sito di GitHub**, nemmeno il dominio, se prima non accendi "Keep my email addresses private" (GitHub, Settings, Emails): GitHub firma la modifica col nome e la mail dell'account, visibili a tutti. Il dominio si cambia dal file `CNAME` del ramo `gh-pages`, che il computer firma in modo anonimo.
   - **App installate dall'indirizzo vecchio**: vanno reinstallate dal dominio.
6. **Se cambia il dominio**: va cambiato anche nella riga `SITE` di `src/strata/owner.js`. Da lì lo prendono Google, le statistiche e le anteprime dei link condivisi.

## Cambiare contenuti, prezzi e scarpe

Tutto parte dalla cartella `CERNITA`, che resta solo su questo computer. Dentro c'è `COME SI USA.txt`.

1. Cambi quello che vuoi: aggiungi o cancelli foto e video, apri `SCHEDA.txt` di una scarpa e cambi prezzo, stato, link, colori o testi.
2. Doppio clic su `AGGIORNA SITO.bat`.
3. Guardi l'anteprima e scrivi S per metterla online, N per lasciare tutto com'era.

Il programma è `tools/aggiorna.mjs`. Con `--controlla` dice che cosa cambierebbe senza toccare niente.

- Riconosce ogni file dalla sua impronta (`tools/catalogo.json`), non dal nome. Lì ci sono anche nome pubblico, descrizione per chi non vede e tipo: `ai` girato con l'IA, `3d` nato dai modelli 3D, `real` vero.
- Converte solo i file nuovi, uno alla volta: muti, leggeri, senza dati nascosti. Toglie quelli che non servono più.
- Lo stesso video sta in una sezione sola: in "Up close" se lì serve per arrivare a 3, se no nei reel. Lo riconosce anche se il file è diverso.
- Decide da solo quante strisce servono (circa 16 video l'una) e mescola le scarpe. Quelle di quest'estate vanno in coda.
- Scrive `src/strata/content.json`: non si cambia a mano. I dati del modello 3D stanno in `src/strata/tech.json`.

**Scarpa nuova**: copia `CERNITA/_NUOVA SCARPA` e segui le istruzioni lì dentro. `tools/nuova-scarpa.mjs` prepara modello, logo e foto. Restano a mano due rifiniture facoltative: le tre inquadrature dei dettagli (`views` in `tech.json`) e la maglia per il passo Design (`tools/build-design.mjs`, poi `"cage": true`). Senza la maglia la scarpa non esce nel passo Design, negli altri sì.

## Google

Google non segue gli indirizzi col cancelletto e il 3D lo fa a scatti: legge le pagine con un computer senza scheda grafica e dopo circa 5 secondi ha finito. A lui, e a chi è nella stessa situazione, il sito mostra la versione a foto (`noCard` in `src/strata/shoe.js`).

Ogni scarpa ha una pagina vera, con titolo, descrizione, prezzo e testo già scritti dentro. Chi apre il sito non se ne accorge: appena parte, quel testo lascia il posto alla scheda in 3D, che dice le stesse cose. Lo legge anche chi ha JavaScript spento.

- `tools/pagine.mjs` scrive tutto a ogni compilazione: le pagine, `sitemap.xml` e `robots.txt`. Una scarpa nuova o un prezzo cambiato in `CERNITA` arrivano a Google da soli.
- Titoli e descrizioni si compongono in `src/strata/seo.js` con le frasi di `src/strata/copy.js`. La riga `TIPO` di `SCHEDA.txt` (sneakers, slides, sandals) finisce nel titolo.
- Il prezzo per Google c'è solo sulle scarpe in vendita. Niente voti o recensioni: non ce ne sono, e inventarli fa togliere il sito dai risultati.
- `public/google8564573c7391fb00.html`: la prova che il sito è tuo, per Google Search Console. Non va cancellato, anche dopo la verifica.
- `media/shop`: la scarpa su fondo chiaro, in tre formati. La usa Google accanto al risultato, sul sito non si vede. La disegna `tools/condividi.mjs`.
- `src/strata/pages.json`: quando è cambiata davvero ogni pagina. Lo aggiorna la compilazione.

## L'app

Il sito si installa come app: su Android e su computer da Chrome o Edge ("Installa app"), su iPhone da Condividi, "Aggiungi a schermata Home". Si apre a schermo intero, con la sua icona, anche senza connessione. Un aggiornamento del sito arriva da solo.

- `public/app.webmanifest`: nome, colori, icone e schermate della finestra d'installazione.
- `public/app`: le immagini. Le icone nascono dal logo con `node tools/build-app.mjs`.
- `src/strata/sw.js`: tiene la copia dei file per aprirla senza rete, circa 8 MB senza i video, e solo a chi l'ha installata. A ogni compilazione `vite.config.js` ci scrive dentro l'elenco dei file. `src/strata/pwa.js` lo accende.
- Modelli 3D e foto di "Next one" tengono lo stesso nome anche quando cambiano. Sul sito `vite.config.js` gli aggiunge l'impronta del contenuto (`ja1pur.hi.glb` diventa `ja1pur.hi.a6fc54.glb`): file nuovo, nome nuovo, e nessun telefono può mostrare quello di prima. Reel e foto di `CERNITA` l'impronta ce l'hanno già nel nome.
- Per spegnerlo: pubblica un `sw.js` che contiene solo `self.registration.unregister()`.

## Il tasto Share

È un'icona, accanto alla X in ogni scheda e accanto a Close quando un reel o una foto è a tutto schermo. Sul telefono apre il menu di condivisione del telefono, sul computer copia il link. Non carica niente di altri siti.

- Una scarpa manda la sua pagina, `/ja1pur/`. Un reel o una foto manda `/r/nome/`: chi lo riceve vede titolo e immagine giusti in chat, poi finisce sul sito nel punto giusto, con il reel già aperto.
- Su Android il menu mostra l'icona che Chrome ha già in memoria per quell'indirizzo. Sotto l'indirizzo GitHub dell'account, chi aveva aperto anche un altro sito dello stesso account poteva vedere l'icona di quello. Con un dominio solo per questo sito non succede.
- Le paginette e le immagini le crea `tools/condividi.mjs` a ogni compilazione, da sole. Un reel tolto dal sito perde anche il suo link.

## Comandi

```
npm install      scarica le librerie (solo la prima volta)
npm run dev      sito in lavorazione su http://localhost:5173
npm run build    crea la cartella dist, quella da mettere online
```

`http://localhost:5173/?shoe=l4nga` apre la splash con quella scarpa. Senza, cambia a ogni caricamento. `?cast=l4nga,ja1pur,marrak3ch,tokyo2-geta,ja1pur-slide` fissa le cinque scarpe di Process, che di solito sono a caso.

## Com'è fatto

- `src/strata/copy.js`: i testi del sito. Quelli delle scarpe arrivano da `CERNITA`, passando per `content.json` e `data.js`. `owner.js` e `legal.js`: pagine legali. `root.js`: gli indirizzi delle pagine.
- `src/strata/main.js`: scene, scorrimento, transizioni. `stage.js`: palco 3D. `ring.js`: carosello. `loader.js`: caricamento. `shoe.js`: materiale della schiuma. `strips.js`: strisce di reel che scorrono. `grid.js`: le righe di "Up close". `box.js`: reel e foto a tutto schermo, con avanti e indietro. `cad.js` e `quads.js`: la finestra di disegno del passo Design. `sizes.js`: le taglie che si scelgono da sole nel passo Measure. `share.js`: il tasto Share. `row.js`: il carosello "Next one"; `row.json` dice dove poggia ogni scarpa nella sua foto. `consent.js`: l'avviso dei cookie e le statistiche.
- `src/strata/style.css`: grafica.
- `src/assets/grain.webp`: la grana, presa dalla carta dei poster (`tools/build-grain.mjs`).
- `public/models`: modelli 3D alleggeriti per il web. I file di stampa non ci sono. I `.cage.bin` sono le maglie del passo Design (`tools/build-design.mjs`).
- `DESIGN.md`: colori, caratteri, movimento, tono di voce. `LICENZE.md`: librerie e caratteri usati.

- `tools/clean-marrak3ch.mjs`: ripulisce la suola di MARRAK3CH solo nel modello per il web. Il file di stampa non si tocca.
- `tools/real-sole.mjs`: mette la suola vera, con gli spigoli puliti, nei modelli web di L4NGA e L4NGA SLIDE. Lo usa `tools/build-detail.mjs`. Anche qui il file di stampa non si tocca.

Nessun carrello, nessun pagamento. La copia dell'app contiene solo file del sito, niente su chi lo guarda, ed è spiegata nella pagina "Cookies".

## Statistiche e cookie

- Le visite si contano con Google Analytics, proprietà `prbfootwear.com`: i numeri si leggono su https://analytics.google.com . Le ricerche su Google si leggono su https://search.google.com/search-console .
- Finché chi guarda non accetta, da Google non arriva niente: né codice né cookie. Vale anche se rifiuta o chiude l'avviso. La risposta resta nel suo browser per 6 mesi, poi si richiede. "Cookie settings", in fondo a ogni pagina, la fa cambiare.
- Quindi i numeri sono più bassi delle visite vere: conta solo chi accetta. Google può scrivere che "non trova il tag sul sito": è normale, il tag parte solo dopo il sì.
- Si contano le pagine viste (partenza e scarpe), i link premuti verso altri siti e il tasto grande delle schede: `buy_ja1pur` (Buy), `notify_l4nga` (Get notified).
- Per sapere da dove arriva la gente, aggiungi in fondo al link `?utm_source=instagram&utm_medium=bio` (o `tiktok`): https://prbfootwear.com/?utm_source=instagram&utm_medium=bio .
- Tutto sta in `src/strata/consent.js`. Il codice della proprietà è `GA` in `src/strata/owner.js`: vuoto, spariscono avviso e statistiche (poi vanno corretti anche i testi in `legal.js`).
- Le statistiche partono solo su `prbfootwear.com`: le prove in locale non contano.
- Se un giorno aggiungi altro che lascia cookie o arriva da altri siti (per esempio un riquadro di Instagram o la pubblicità), va aggiunto all'avviso, alle pagine "Cookies" e "Privacy", e va cambiata la riga `KEY` in `consent.js`, così si richiede a tutti.

Ricaricare la pagina riporta sempre all'inizio e pulisce l'indirizzo. Un link a una scheda (`/l4nga/`) aperto da fuori funziona normalmente, e anche quelli di prima (`#/shoe/l4nga`).
