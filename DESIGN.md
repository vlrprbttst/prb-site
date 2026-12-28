# Sistema di design PRB

## Colori
Nero e bianco. Il colore arriva solo dalle scarpe.

| Nome | Valore | Uso |
| --- | --- | --- |
| Nero carta | `#151517` + grana | sfondo ovunque: palco, menu, sezioni, piè di pagina |
| Bianco | `#f2f1ee` | testi, loghi, bottoni |
| Grigio | `#b6b5b1` | note piccole |
| Grigio fondo | `#3e3e40` | logo gigante dietro la scarpa nelle schede |

**Grana**: `src/assets/grain.webp`, presa dalla carta dei poster. Nel CSS è `background-blend-mode: overlay`, nel 3D è lo stesso calcolo: combaciano al pixel. Mai sopra le scarpe.

**Scarpe**, colore di partenza: L4NGA, L4NGA SLIDE, JA1PUR e MARRAK3CH nere, JA1PUR SLIDE oat, TOKYO2 SETTA gialla, TOKYO2 GETA lilla. Il colore scelto nella scheda vale ovunque compaia la scarpa, finché non lo si cambia; una visita nuova riparte da questi. L4NGA e L4NGA SLIDE si vendono solo in nero, oat e stone, le altre in tutti e cinque i colori: lo decide la riga `COLORI` di `SCHEDA.txt`.

**Foto e reel**: sempre a colori. Video sempre muti e senza traccia audio. Mai didascalie a schermo: la descrizione sta solo nel testo alternativo.

## Forma
Una sola inclinazione, 13,5 gradi: quella del logo PRB. Taglia bottoni, frecce, cursore Layers, campioni colore, reel, linea del caricamento e bordo delle sezioni.

## Caratteri
- **PRB**: logo, numeri 1 2 3 4, nastro nel piè di pagina. Mai per testi da leggere.
- **Archivo largo** per tutto il resto. Dove non arriva (giapponese, coreano, cinese, arabo) ha accanto Noto Sans e Alexandria, con gli stessi pesi: titoli a 830, righe un po' più distanti e lettere mai avvicinate.
- Ogni modello ha il suo logo disegnato, in `src/assets/marks`: è il suo nome nel carosello e la scritta gigante nella scheda.

## Materiale 3D
La schiuma ha tre livelli: righe di stampa inclinate (120° per le scarpe chiuse, 100° per ciabatte e infradito), fessure della mesh, ombre negli incavi. La stampa va sempre dal tallone alla punta.
- MARRAK3CH: suola con spigoli netti, facce piatte che restano piatte.
- L4NGA e L4NGA SLIDE: la suola è la forma vera, spigoli netti e niente righe di stampa dentro le fessure (su due pixel diventano puntini). Il resto è forma liscia più due texture per i puntini del bordo: da lontano si sfumano da sole, niente rumore.

## Movimento
- **Stampa**: le cose non appaiono, si stampano. Scarpe, colori nuovi, logo gigante, caricamento. Una riga di luce sola alla volta: passa insieme su scarpa e logo. Dietro alla riga il colore è già quello finale, senza stacchi.
- **Splash**: una scarpa diversa a ogni caricamento. Allo scroll si centra, rimpicciolisce e diventa la prima del carosello.
- **Carosello**: piatto visto dall'alto, frecce, tastiera, trascinamento.
- **Process**: cinque passi che si danno il cambio in orizzontale: lo scroll li fa entrare da destra e uscire a sinistra. Cinque scarpe diverse, scelte a caso a ogni caricamento (mai quella della splash; una TOKYO2 sola, nel passo Design o nell'ultimo), nel loro colore. In Choose girano da soli tre colori, uno al secondo; in Measure un cursore disegnato sceglie una taglia dopo l'altra. "Pause videos" ferma anche questi due.
- **Ordine**: conta il numero della cartella in CERNITA. Le prime aprono il sito piu' spesso. Quelle di quest'estate mai, e stanno sempre in fondo.
- **Frecce**: al passaggio del mouse lo sfondo diventa bianco, la freccia non si muove.
- **Layers**: solo nella prima schermata della scheda. Appena si scorre la scarpa torna intera.
- **Design**, il primo passo: finestra di un programma 3D. Un cubo si allunga, si taglia, diventa la maglia della scarpa, si liscia, poi prende il materiale vero. Solo bianco, nero e grigi. Scarpe usate: tutte. GETA e SETTA hanno due maglie, suola e fascetta, se no semplificando si fondono.
- **Scroll down**: in Process, se per 3 secondi non si scorre, compare una freccia con la scritta. Sparisce appena si scorre; toccarla porta al passo dopo.
- **Reel**: strisce inclinate da trascinare (mouse, dito, frecce, tastiera), circa 16 video l'una. Scivolano un poco anche con lo scroll. Stessa altezza per tutti, ogni video tiene le sue proporzioni e la stessa pendenza.
- **Up close**: righe che riempiono la larghezza, foto e video alla stessa altezza, bordi sempre pari. Sul telefono due per riga.
- **Reel e foto a tutto schermo**: si allargano dal punto toccato. Frecce avanti e indietro senza fine, anche col dito e con la tastiera.
- **Scheda**: la scarpa toccata scivola al centro, tutto il resto sparisce, il logo si stampa dietro, poi entrano le informazioni. Si gira a mano in ogni direzione; il tasto Reset compare solo se l'hai girata. Sul telefono i colori stanno in alto a destra, sopra alla scarpa. Accanto alla X c'è Share, solo icona (tre punti collegati), senza riquadro. La scheda finisce a "Next one": l'ultima schermata è tutta sua, con sotto solo i link legali in piccolo (le pagine su cookie e privacy promettono che si trovano in fondo a ogni pagina). Al sito si torna con la X.
- Nessun bottone pausa nel menu. Sotto i titoli dei video c'è solo un link "Pause videos": lo chiede la regola di accessibilità sui contenuti che si muovono da soli (WCAG 2.2.2). Se il dispositivo chiede meno movimento, il sito parte fermo.

## Menu
Trasparente solo a scroll zero. Appena si scorre prende carta nera e filo sotto.

**Sei qui**: un blocco bianco inclinato sta sulla voce della sezione che hai davanti.
- Scivola da una voce all'altra: il bordo davanti parte per primo, quello dietro lo raggiunge. Il testo diventa nero nel punto esatto in cui passa il blocco.
- Spento nella splash e nelle pagine legali. Fra carosello e Process resta su Collection. Una scheda parte da Collection, poi segue le sezioni che ha sotto.
- Toccando una voce il segno ci va subito, senza fermarsi su quelle in mezzo.
- Telefono: si vede a menu aperto. Parte dal bordo dello schermo e si stampa quando il menu si apre.

## Voce
L'inglese è la base, da madrelingua: mai tradotto dall'italiano. Frasi corte, concrete, un po' asciutte.
- Le altre sei lingue dicono la stessa cosa come la direbbe chi vende scarpe lì, non parola per parola. Tono: "tú" in spagnolo, "vous" in francese, forma cortese in giapponese e coreano, "你" in cinese. Prezzi sempre in euro.
- La lingua si cambia con bandierina e sigla: in alto sul computer, in fondo al menu aperto sul telefono (nella sua barra pesava troppo). Sigle dei paesi, che la gente riconosce accanto a una bandiera: JP, KR, CN. Negli indirizzi restano i codici delle lingue: /ja/, /ko/, /zh/.
- "Noi" siamo PRB e disegniamo. Stampa, taglie su misura, spedizione, ristampa e assistenza sono di Zellerfeld, e si dice.
- Niente frasi da negozio qualunque (cuciture, colla, pezzo unico, "made to move with you") e niente ovvietà. Niente promesse ecologiche, niente superlativi.
- "3D printed" senza trattino, una volta in ogni descrizione. Nei testi una parola può aprire un'altra scarpa: `[slide](JA1PUR SLIDE)`.

## Regole fisse
- L4NGA e L4NGA SLIDE: COMING SOON. TOKYO2 GETA e SETTA: COMING THIS SUMMER.
- Cosa è fatto in 3D e con IA sta nel testo alternativo e, in una frase, nella pagina "Legal notice".
- Dati personali: il nome sta solo nella pagina Privacy. Altrove "PRB" e l'email.
- Il giorno in cui è stato letto il prezzo sta solo nella "Legal notice".

## L'app

Icona: il logo PRB bianco su nero, pieno e senza grana. A 32 pixel resta solo la P, perché le tre lettere non si leggono più. Barra di sistema nera, schermo intero, nessun pulsante "installa" dentro il sito: lo propone il browser.
