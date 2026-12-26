# Sistema di design PRB

## Colori
Nero e bianco. Il colore arriva solo dalle scarpe.

| Nome | Valore | Uso |
| --- | --- | --- |
| Nero carta | `#151517` + grana | sfondo ovunque: palco, menu, sezioni, piè di pagina |
| Bianco | `#f2f1ee` | testi, loghi, bottoni, banner cookie |
| Grigio | `#b6b5b1` | note piccole |
| Grigio fondo | `#3e3e40` | logo gigante dietro la scarpa nelle schede |

**Grana**: `src/assets/grain.webp`, presa dalla carta dei poster. Nel CSS è `background-blend-mode: overlay`, nel 3D è lo stesso calcolo: combaciano al pixel. Mai sopra le scarpe.

**Scarpe**: colore di partenza solo `black`, `oat` o `stone`. JA1PUR SLIDE oat, le altre in vendita nere. Giallo e lilla esistono solo come scelta nella scheda.

**Foto e reel**: sempre a colori. Video sempre muti e senza traccia audio.

## Forma
Una sola inclinazione, 13,5 gradi: quella del logo PRB. Taglia bottoni, frecce, cursore Layers, campioni colore, reel, linea del caricamento e bordo delle sezioni.

## Caratteri
- **PRB**: logo, numeri 1 2 3 4, nastro nel piè di pagina. Mai per testi da leggere.
- **Archivo largo** per tutto il resto.
- Ogni modello ha il suo logo disegnato, in `src/assets/marks`: è il suo nome nel carosello e la scritta gigante nella scheda.

## Materiale 3D
La schiuma ha tre livelli: righe di stampa inclinate (120° per le scarpe chiuse, 100° per ciabatte e infradito), fessure della mesh, ombre negli incavi. La stampa va sempre dal tallone alla punta.
- L4NGA e L4NGA SLIDE: forma liscia più due texture per i puntini della suola. Da lontano si sfumano da sole, niente rumore.

## Movimento
- **Stampa**: le cose non appaiono, si stampano. Scarpe, colori nuovi, logo gigante, caricamento.
- **Splash**: una scarpa diversa a ogni caricamento. Allo scroll si centra, rimpicciolisce e diventa la prima del carosello.
- **Carosello**: piatto visto dall'alto, frecce, tastiera, trascinamento.
- **Process**: cinque passi, cinque scarpe diverse, scelte a caso a ogni caricamento (mai quella della splash).
- **Design**, il primo passo: finestra di un programma 3D. Un cubo si allunga, si taglia, diventa la maglia della scarpa, si liscia, poi prende il materiale vero. Solo bianco, nero e grigi. Scarpe usate: tutte tranne GETA e SETTA, la fascetta si fonde con la suola quando la maglia si semplifica.
- **Reel**: due strisce inclinate da trascinare (mouse, dito, frecce, tastiera). Scivolano un poco anche con lo scroll.
- **Scheda**: la scarpa viene avanti, tutto il resto sparisce, il logo si stampa dietro, poi entrano le informazioni.
- Nessun bottone pausa nel menu. Sotto i titoli dei video c'è solo un link "Pause videos": lo chiede la regola di accessibilità sui contenuti che si muovono da soli (WCAG 2.2.2). Se il dispositivo chiede meno movimento, il sito parte fermo.

## Menu
Trasparente solo a scroll zero. Appena si scorre prende carta nera e filo sotto.

## Voce
Solo inglese. Frasi corte, concrete, un po' asciutte. Il numero nascosto nel nome si lascia scoprire. Niente promesse ecologiche, niente superlativi.

## Regole fisse
- L4NGA e L4NGA SLIDE: COMING SOON. TOKYO2 GETA e SETTA: COMING THIS SUMMER.
- Ogni immagine o video fatto con IA lo dice sotto. Le foto vere pure.
- Il prezzo riporta il giorno in cui è stato letto: quello valido è su Zellerfeld.
