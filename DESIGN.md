# Sistema di design PRB

## Colori
Sono i cinque colori della schiuma. Lo sfondo prende il colore della scarpa, mai un grigio neutro.

| Nome | Codice nei dati | Uso |
| --- | --- | --- |
| Nero | `black` | testo, header, sezioni di processo |
| Avena | `oat` | MARRAK3CH, contatti |
| Pietra | `stone` | L4NGA, pagine legali |
| Giallo | `yellow` | JA1PUR, apertura |
| Lilla | `lilac` | JA1PUR SLIDE |

I valori esatti stanno in `src/core/base.css` (`--foam-*`) e in `src/core/shoe.js` (`FOAM`).

## Forma
Una sola inclinazione, 13,5 gradi: quella del logo PRB. In V1 taglia bottoni, bande e reel. In V3 tutto è tondo.

## Caratteri
- **PRB**: logo, numeri 1 2 3 4, nastro nel piè di pagina. Mai per testi da leggere.
- **V1 Archivo largo**, **V3 Unbounded + Bricolage Grotesque**.
- Ogni modello ha il suo logo disegnato, in `src/assets/marks`.

## Materiale 3D
La schiuma ha tre livelli: grana fine, righe di stampa inclinate (120° per le scarpe chiuse, 100° per ciabatte e infradito) e tagli. La stampa va sempre dal tallone alla punta.
- L4NGA e L4NGA SLIDE: la suola ha migliaia di puntini a meno di un millimetro. Alleggerendo il modello diventavano macchie, quindi la forma è liscia e il rilievo vero sta in due texture (`nor` e `aux`, versione `-s` per il telefono). Da lontano si sfumano da sole.

## Movimento
- Lo scorrimento guida la scena, non la decora.
- Ogni cambio di pagina ha una transizione propria: bande di colore (V1), macchia di colore e scarpa che atterra (V3).
- Il bottone pausa nell'header ferma tutto. Se il dispositivo chiede meno movimento, il sito parte già fermo.

## Voce
Frasi corte, concrete, un po' asciutte. Il numero nascosto nel nome si lascia scoprire. Niente promesse ecologiche, niente superlativi, niente date se non ci sono.

## Regole fisse
- "In arrivo" senza data per i modelli non in vendita.
- Ogni immagine o video fatto con IA lo dice sotto. Le foto vere pure.
- Il prezzo riporta il giorno in cui è stato letto: quello valido è su Zellerfeld.
- Contrasto minimo 4,5:1, bersagli da almeno 24 px (44 dove possibile), tutto usabile da tastiera.
