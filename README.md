# Sito PRB

Il sito PRB è **Strata**. Gomma resta da parte, per prenderne dei pezzi. Una terza versione, Infinito, è stata scartata il 26/12/2026: è ancora nella storia di git.

| Cartella | Nome | Idea |
| --- | --- | --- |
| `v1` | Strata | Un laser ristampa lo schermo mentre scorri, una riga alla volta. |
| `v3` | Gomma | Le scarpe cadono sulle parole, rimbalzano, si pizzicano e si schiacciano. |

## Aprirlo

Doppio clic su `APRI SITO.bat`. Tieni aperta la finestra nera mentre lo guardi.

## Prima di andare online davvero

1. **Dati legali**: riempi `src/core/owner.js`. Finché un campo resta fra parentesi quadre, sul sito compare in giallo.
2. **Testi legali**: privacy, cookie e note legali sono scritti sul funzionamento reale del sito. Falli rileggere a un professionista.
3. **Google**: ora il sito chiede di non essere mostrato. Per farlo trovare togli la riga `noindex` da `v1/index.html` e `v3/index.html` e svuota `public/robots.txt`.
4. **Hosting**: se lasci GitHub Pages, cambia la riga `hosting` in `src/core/owner.js`.
5. **Anteprima dei link**: le righe `og:` negli `index.html` contengono l'indirizzo di prova. Mettici il dominio vero.

## Quando esce una scarpa

Apri `src/core/data.js`, trova la scarpa e cambia tre cose:

```js
status: 'live',
price: 249,
buy: 'https://www.zellerfeld.com/products/nome-della-scarpa',
```

Il cartello "In arrivo" diventa prezzo e bottone "Compra su Zellerfeld" in tutte e due le versioni. Se cambi un prezzo, aggiorna anche `PRICE_DATE` in cima allo stesso file.

## Comandi

```
npm install      scarica le librerie (solo la prima volta)
npm run dev      sito in lavorazione su http://localhost:5173
npm run build    crea la cartella dist, quella da mettere online
```

## Com'è fatto

- `src/core`: dati, testi, pagine legali, cookie, scarpe 3D. In comune alle due versioni.
- `src/v1`, `src/v3`: grafica e movimento di ogni versione.
- `public/models`: modelli 3D alleggeriti per il web. I file di stampa non ci sono. L4NGA e L4NGA SLIDE hanno anche due texture ciascuna: la forma è liscia, i puntini veri della suola stanno lì.
- `DESIGN.md`: colori, caratteri, movimento, tono di voce.
- `LICENZE.md`: librerie e caratteri usati.

Nessun carrello, nessun pagamento, nessuna statistica. Chi compra lo fa su Zellerfeld.
