# Sito PRB

Il sito è **Strata**: nero, bianco e grana, solo in inglese. Una pagina sola, più una scheda a tutto schermo per ogni scarpa.

Da parte resta **Gomma** (`v3`), ferma: serve solo come riferimento per idee da riprendere. La terza versione, Infinito, e la prima Strata a colori sono nella storia di git.

## Aprirlo

Doppio clic su `APRI SITO.bat`. Tieni aperta la finestra nera mentre lo guardi. Gomma è su `http://localhost:4321/v3/`.

## Prima di andare online davvero

1. **Chi gestisce il sito**: oggi compaiono solo "PRB" e l'email (`src/strata/owner.js`), perché il progetto non guadagna niente. Quando inizierà a guadagnare, la legge vuole nome, indirizzo e partita IVA.
2. **Testi legali**: privacy, cookie e note legali (`src/strata/legal.js`) sono scritti sul funzionamento reale del sito. Falli rileggere a un professionista.
3. **Accessibilità**: controllata il 26/12/2026, i risultati sono nella pagina "Accessibility" (`src/strata/legal.js`). Mancano lettori di schermo, telefoni veri, Safari e Firefox: quando li provi, aggiorna quella riga.
4. **Google**: ora il sito chiede di non essere mostrato. Per farlo trovare togli la riga `noindex` da `index.html` e svuota `public/robots.txt`.
5. **Hosting**: se non usi GitHub Pages, cambia la riga `hosting` in `src/strata/owner.js`.
6. **Anteprima del link**: la riga `og:image` in `index.html` contiene l'indirizzo di prova. Mettici il dominio vero.
7. **Gomma**: dopo `npm run build` cancella `dist/v3` prima di caricare. È solo un riferimento per te.

## Quando esce una scarpa

Apri `src/strata/data.js`, trova la scarpa e cambia tre cose:

```js
status: 'live',   // 'soon' = COMING SOON, 'summer' = COMING THIS SUMMER
price: 189,
buy: 'https://www.zellerfeld.com/products/nome-della-scarpa',
```

La scritta diventa prezzo e bottone "Buy on Zellerfeld". Il colore di partenza è `color` (`black`, `oat` o `stone`). Se cambi un prezzo, aggiorna `PRICE_DATE` in cima allo stesso file.

## Comandi

```
npm install      scarica le librerie (solo la prima volta)
npm run dev      sito in lavorazione su http://localhost:5173
npm run build    crea la cartella dist, quella da mettere online
```

`http://localhost:5173/?shoe=l4nga` apre la splash con quella scarpa. Senza, cambia a ogni caricamento. `?cast=l4nga,ja1pur,marrak3ch,tokyo2-geta,ja1pur-slide` fissa le cinque scarpe di Process, che di solito sono a caso.

## Aggiungere un reel

1. In `tools/build-media.mjs` aggiungi una riga: nome e file di partenza. Lo script lo rimpicciolisce e **toglie l'audio**.
2. In `src/strata/data.js` aggiungi lo stesso nome in una delle tre strisce (`STRIPS`), con scarpa, descrizione e tipo (3D e IA, oppure IA).

Descrizione e tipo non si vedono sul sito: li leggono solo i lettori di schermo. Ogni scheda deve avere almeno 3 video in "Up close".

## Com'è fatto

- `src/strata/copy.js`: tutti i testi. `data.js`: scarpe, prezzi, stato, foto e reel. `owner.js` e `legal.js`: pagine legali.
- `src/strata/main.js`: scene, scorrimento, transizioni. `stage.js`: palco 3D. `ring.js`: carosello. `loader.js`: caricamento. `shoe.js`: materiale della schiuma. `strips.js`: strisce di reel che scorrono. `box.js`: reel e foto a tutto schermo, con avanti e indietro. `cad.js` e `quads.js`: la finestra di disegno del passo Design.
- `src/strata/style.css`: grafica.
- `src/assets/grain.webp`: la grana, presa dalla carta dei poster (`tools/build-grain.mjs`).
- `src/core`, `src/v3`, `v3`: Gomma. Non toccare.
- `public/models`: modelli 3D alleggeriti per il web. I file di stampa non ci sono. I `.cage.bin` sono le maglie del passo Design (`tools/build-design.mjs`).
- `DESIGN.md`: colori, caratteri, movimento, tono di voce. `LICENZE.md`: librerie e caratteri usati.

- `tools/clean-marrak3ch.mjs`: ripulisce la suola di MARRAK3CH solo nel modello per il web. Il file di stampa non si tocca.

Nessun carrello, nessun pagamento, nessuna statistica, nessun cookie: per questo non c'è un banner. Se un giorno aggiungi statistiche o contenuti di altri siti (per esempio un riquadro di Instagram), il banner torna obbligatorio.

Ricaricare la pagina riporta sempre all'inizio e pulisce l'indirizzo. Un link a una scheda (`#/shoe/l4nga`) aperto da fuori funziona normalmente.
