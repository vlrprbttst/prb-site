// Catalogo. Per mettere in vendita un modello: status 'live', price e buy. Nient'altro da toccare.
export const PRICE_DATE = { it: '25 dicembre 2026', en: '25 December 2026' };

export const PRODUCTS = [
  {
    id: 'ja1pur', n: 1, views: ['rear', 'sole', 'top'], name: 'JA1PUR', status: 'live', price: 249, buy: 'https://www.zellerfeld.com/products/ja1pur', color: 'yellow',
    kind: { it: 'Slip-on', en: 'Slip-on' },
    tag: { it: 'Scolpita, non assemblata.', en: 'Sculpted, not assembled.' },
    short: { it: 'Tutta curve, nessuno spigolo.', en: 'All curves, no hard edges.' },
    text: {
      it: 'Una slip-on che sembra colata, non costruita. Una curva sola parte dal tallone, arriva alla punta e sotto il piede diventa onda. Si muove anche quando stai fermo.',
      en: 'A slip-on that looks poured, not built. One curve leaves the heel, reaches the toe and breaks into waves under your foot. It moves even when you stand still.',
    },
    facts: { it: ['Un pezzo solo, nessuna cucitura', 'Suola a onde', 'Si infila, senza lacci'], en: ['One piece, no stitching', 'Wave outsole', 'Slip-on, no laces'] },
    reels: ['ja1pur-citta', 'ja1pur-stampe'], photos: ['ja1pur-spiaggia', 'ja1pur-gomma', 'ja1pur-fumo', 'ja1pur-rosso', 'ja1pur-notte', 'ja1pur-salto'],
  },
  {
    id: 'ja1pur-slide', n: 1, views: ['rear', 'toe', 'sole'], name: 'JA1PUR SLIDE', status: 'live', price: 119, buy: 'https://www.zellerfeld.com/products/ja1pur-slide', color: 'lilac',
    kind: { it: 'Slide', en: 'Slide' },
    tag: { it: 'Metà ciabatta, metà scultura.', en: 'Half slide, half sculpture.' },
    short: { it: 'Così comoda che te la dimentichi.', en: 'So comfortable you forget it.' },
    text: {
      it: 'Nessun angolo dove l’occhio possa riposare. Così comoda che ti dimentichi di averla ai piedi. Così strana che gli altri no.',
      en: 'No single angle where the eye can rest. Comfortable enough to forget you have it on. Strange enough that no one else will.',
    },
    facts: { it: ['Un pezzo solo, nessuna cucitura', 'Aperta davanti e dietro', 'Suola a onde'], en: ['One piece, no stitching', 'Open toe, open heel', 'Wave outsole'] },
    reels: ['slide-torre', 'slide-pavimenti'], photos: ['slide-lilla', 'slide-giallo', 'slide-stone', 'slide-oat', 'slide-nero', 'slide-volo', 'slide-coppia', 'slide-fumo'],
  },
  {
    id: 'tokyo2-geta', n: 2, views: ['low', 'side', 'strap'], name: 'TOKYO2 GETA', status: 'soon', color: 'black',
    kind: { it: 'Infradito coi denti', en: 'Flip-flop with teeth' },
    tag: { it: 'Linee antiche, materia futura.', en: 'Ancient lines, future material.' },
    short: { it: 'Due denti. Nessun morso.', en: 'Two teeth. No bite.' },
    text: {
      it: 'La geta giapponese, rifatta in schiuma. Due denti ti alzano da terra, come il legno ha fatto per secoli. Stavolta il legno si piega.',
      en: 'The Japanese geta, rebuilt in foam. Two teeth lift you off the ground the way wood did for centuries. This time the wood bends.',
    },
    facts: { it: ['Due denti, come le geta vere', 'Venature del legno incise', 'Onde seigaiha sul cordone'], en: ['Two teeth, like real geta', 'Engraved wood grain', 'Seigaiha waves on the strap'] },
    reels: ['geta-galleria', 'geta-eclissi'], photos: [],
  },
  {
    id: 'tokyo2-setta', n: 2, views: ['sole', 'side', 'strap'], name: 'TOKYO2 SETTA', status: 'soon', color: 'yellow',
    kind: { it: 'Infradito', en: 'Flip-flop' },
    tag: { it: 'La geta, più vicina a terra.', en: 'The geta, closer to the ground.' },
    short: { it: 'Bassa, silenziosa, veloce.', en: 'Low, quiet, quick.' },
    text: {
      it: 'Stesso cordone, stessa città, qualche piano più in basso. Niente denti: solchi a V sotto il piede e via.',
      en: 'Same strap, same city, a few floors down. No teeth: V grooves under your foot and off you go.',
    },
    facts: { it: ['Suola bassa con solchi a V', 'Venature del legno incise', 'Onde seigaiha sul cordone'], en: ['Low sole with V grooves', 'Engraved wood grain', 'Seigaiha waves on the strap'] },
    reels: ['setta-piscina', 'setta-inchiostro'], photos: [],
  },
  {
    id: 'marrak3ch', n: 3, views: ['rear', 'side', 'heel'], name: 'MARRAK3CH', status: 'live', price: 249, buy: 'https://www.zellerfeld.com/products/marrak3ch', color: 'oat',
    kind: { it: 'Slip-on in mesh', en: 'Mesh slip-on' },
    tag: { it: 'Tira la linguetta, entra, vai.', en: 'Pull the tab, slip in, go.' },
    short: { it: 'L’aria passa. Tu pure.', en: 'Air moves through. So do you.' },
    text: {
      it: 'Una rete morbida che abbraccia il piede senza trattenerlo, 34 fori che fanno passare l’aria, una linguetta sul tallone. Sotto, una suola a isole come ciottoli. Niente lacci, niente attese.',
      en: 'Soft mesh that hugs the foot without holding it back, 34 holes that let the air through, a pull tab on the heel. Underneath, a sole cut like pebbles. No laces, no waiting.',
    },
    facts: { it: ['Tomaia in mesh stampata', '34 fori passanti', 'Linguetta sul tallone'], en: ['Printed mesh upper', '34 through holes', 'Pull tab on the heel'] },
    reels: ['marrak3ch-specchi', 'marrak3ch-notte'], photos: ['vera-coppia', 'vera-suola', 'vera-mano', 'vera-sedia', 'vera-piastrelle', 'vera-balcone', 'marrak3ch-newyork', 'marrak3ch-medina', 'marrak3ch-pioggia', 'marrak3ch-deserto', 'marrak3ch-lente', 'marrak3ch-salto', 'marrak3ch-studio', 'marrak3ch-calligrafia'],
  },
  {
    id: 'l4nga', n: 4, views: ['side', 'top', 'rear'], name: 'L4NGA', status: 'soon', color: 'stone',
    kind: { it: 'Slip-on', en: 'Slip-on' },
    tag: { it: 'Un’onda che non si rompe.', en: 'A wave that never breaks.' },
    short: { it: 'Mare mosso, piede calmo.', en: 'Rough sea, calm foot.' },
    text: {
      it: 'Le onde partono dal tallone e avvolgono la tomaia, una griglia fine la fa respirare, la suola rotola con te. È la più disegnata di tutte. E si vede.',
      en: 'Waves start at the heel and wrap the upper, a fine grid lets it breathe, the sole rolls with you. The most drawn of them all. And it shows.',
    },
    facts: { it: ['Onde in rilievo', 'Griglia fine sulla tomaia', 'Fasce in mesh'], en: ['Raised waves', 'Fine grid on the upper', 'Mesh bands'] },
    reels: ['l4nga-metro', 'l4nga-pezzi'], photos: [],
  },
  {
    id: 'l4nga-slide', n: 4, views: ['toe', 'side', 'top'], name: 'L4NGA SLIDE', status: 'soon', color: 'black',
    kind: { it: 'Slide', en: 'Slide' },
    tag: { it: 'Bassa marea.', en: 'Low tide.' },
    short: { it: 'L’onda, senza le pareti.', en: 'The wave, without the walls.' },
    text: {
      it: 'La stessa onda, aperta davanti e dietro. Tutto quello che serve sta in mezzo.',
      en: 'The same wave, open at the front and at the back. Everything you need is in the middle.',
    },
    facts: { it: ['Aperta davanti e dietro', 'Onde in rilievo', 'Fascia traforata'], en: ['Open toe, open heel', 'Raised waves', 'Perforated band'] },
    reels: ['l4nga-slide-vite', 'l4nga-slide-lampi'], photos: [],
  },
];
export const byId = (id) => PRODUCTS.find((p) => p.id === id);
export const isLive = (p) => p.status === 'live';
export const COLORS = {
  black: { it: 'Nero', en: 'Black' }, oat: { it: 'Avena', en: 'Oat' }, stone: { it: 'Pietra', en: 'Stone' }, yellow: { it: 'Giallo', en: 'Yellow' }, lilac: { it: 'Lilla', en: 'Lilac' },
};

// Foto: real = scattate davvero al campione. Tutte le altre sono generate con IA e lo dicono (AI Act, art. 50).
export const PHOTO_ALT = {
  'ja1pur-spiaggia': { it: 'Un ragazzo su una sdraio in spiaggia con ai piedi le JA1PUR gialle; dietro, una nave fuma all’orizzonte', en: 'A guy on a beach chair wearing yellow JA1PUR; behind him a ship smokes on the horizon' },
  'ja1pur-gomma': { it: 'Ragazza in nero che fa una bolla con la gomma, ai piedi le JA1PUR nere', en: 'Girl in black blowing a bubble-gum bubble, wearing black JA1PUR' },
  'ja1pur-fumo': { it: 'JA1PUR nere su un piano di luce bianca, nel fumo', en: 'Black JA1PUR on a white light table, in smoke' },
  'ja1pur-rosso': { it: 'Persona con trecce rosse e occhiali da sole, ai piedi le JA1PUR nere', en: 'Person with red braids and sunglasses, wearing black JA1PUR' },
  'ja1pur-notte': { it: 'Coppia di JA1PUR nere su fondo scuro', en: 'Pair of black JA1PUR on a dark background' },
  'ja1pur-salto': { it: 'Gambe sospese a mezz’aria con le JA1PUR nere', en: 'Legs hanging mid-air wearing black JA1PUR' },
  'slide-lilla': { it: 'Look tutto lilla con JA1PUR SLIDE lilla', en: 'All-lilac look with lilac JA1PUR SLIDE' },
  'slide-giallo': { it: 'Look tutto giallo con JA1PUR SLIDE gialle', en: 'All-yellow look with yellow JA1PUR SLIDE' },
  'slide-stone': { it: 'Look grigio chiaro con JA1PUR SLIDE pietra', en: 'Light grey look with stone JA1PUR SLIDE' },
  'slide-oat': { it: 'Look avena con JA1PUR SLIDE avena', en: 'Oat look with oat JA1PUR SLIDE' },
  'slide-nero': { it: 'Look tutto nero con JA1PUR SLIDE nere', en: 'All-black look with black JA1PUR SLIDE' },
  'slide-volo': { it: 'Gambe a mezz’aria, una JA1PUR SLIDE avena si sta sfilando', en: 'Legs in mid-air, one oat JA1PUR SLIDE slipping off' },
  'slide-coppia': { it: 'Coppia di JA1PUR SLIDE avena su fondo caldo', en: 'Pair of oat JA1PUR SLIDE on a warm background' },
  'slide-fumo': { it: 'JA1PUR SLIDE avena su un piano di luce, nel fumo', en: 'Oat JA1PUR SLIDE on a light table, in smoke' },
  'marrak3ch-newyork': { it: 'MARRAK3CH nere su una strada di città, taxi gialli sullo sfondo', en: 'Black MARRAK3CH on a city street, yellow cabs behind' },
  'marrak3ch-medina': { it: 'MARRAK3CH nere in un vicolo rosa bagnato dalla pioggia', en: 'Black MARRAK3CH in a pink alley, wet with rain' },
  'marrak3ch-pioggia': { it: 'Coppia di MARRAK3CH nere impilate sotto la pioggia', en: 'Pair of black MARRAK3CH stacked in the rain' },
  'marrak3ch-deserto': { it: 'Coppia di MARRAK3CH nere nella sabbia del deserto', en: 'Pair of black MARRAK3CH in desert sand' },
  'marrak3ch-lente': { it: 'Figura in nero vista dal basso con lente a occhio di pesce, MARRAK3CH in primo piano', en: 'Figure in black seen from below through a fisheye lens, MARRAK3CH up close' },
  'marrak3ch-salto': { it: 'Salto in una pozzanghera con le MARRAK3CH nere', en: 'Jumping in a puddle wearing black MARRAK3CH' },
  'marrak3ch-studio': { it: 'Coppia di MARRAK3CH nere in studio, su fondo nero', en: 'Pair of black MARRAK3CH in the studio, on black' },
  'marrak3ch-calligrafia': { it: 'Ragazza accovacciata davanti alla scritta MARRAK3CH calligrafica', en: 'Girl crouching in front of a calligraphic MARRAK3CH lettering' },
  'vera-coppia': { it: 'La prima coppia di MARRAK3CH nere, su un asciugamano bianco davanti a piastrelle arancioni', en: 'The first pair of black MARRAK3CH, on a white towel in front of orange tiles' },
  'vera-suola': { it: 'La suola a ciottoli della MARRAK3CH nera', en: 'The pebble outsole of the black MARRAK3CH' },
  'vera-mano': { it: 'Una MARRAK3CH nera tenuta in mano', en: 'A black MARRAK3CH held in one hand' },
  'vera-sedia': { it: 'Coppia di MARRAK3CH nere su una sedia di legno, in balcone', en: 'Pair of black MARRAK3CH on a wooden chair, on a balcony' },
  'vera-piastrelle': { it: 'Coppia di MARRAK3CH nere davanti a piastrelle anni Settanta', en: 'Pair of black MARRAK3CH in front of seventies tiles' },
  'vera-balcone': { it: 'Una MARRAK3CH nera vista di tre quarti, dietro un balcone con piante', en: 'A black MARRAK3CH in three-quarter view, plants on a balcony behind' },
};
export const isReal = (photo) => photo.startsWith('vera-');
export const REEL_ALT = {
  'ja1pur-citta': { it: "JA1PUR gialle ai piedi, su un tetto di terra rossa", en: "Yellow JA1PUR on someone’s feet, on a red clay rooftop" },
  'ja1pur-stampe': { it: "JA1PUR lilla su stampe a retino bianche e nere", en: "Lilac JA1PUR on black and white halftone prints" },
  'slide-torre': { it: "JA1PUR SLIDE gialla che attraversa un muro di fotografie", en: "A yellow JA1PUR SLIDE crossing a wall of photographs" },
  'slide-pavimenti': { it: "JA1PUR SLIDE lilla su tappeti e pavimenti decorati", en: "Lilac JA1PUR SLIDE on rugs and patterned floors" },
  'marrak3ch-specchi': { it: "MARRAK3CH lilla moltiplicata in un caleidoscopio", en: "A lilac MARRAK3CH multiplied in a kaleidoscope" },
  'marrak3ch-notte': { it: "MARRAK3CH nera di notte, tra luci colorate e calligrafie", en: "A black MARRAK3CH at night, among coloured lights and calligraphy" },
  'geta-eclissi': { it: "TOKYO2 GETA nera davanti a un’eclissi", en: "A black TOKYO2 GETA in front of an eclipse" },
  'geta-galleria': { it: "Viaggio in una galleria fatta di TOKYO2 GETA gialle", en: "A ride through a tunnel made of yellow TOKYO2 GETA" },
  'setta-inchiostro': { it: "TOKYO2 SETTA nera che diventa inchiostro", en: "A black TOKYO2 SETTA turning into ink" },
  'setta-piscina': { it: "TOKYO2 SETTA gialla che galleggia in una piscina", en: "A yellow TOKYO2 SETTA floating in a pool" },
  'l4nga-metro': { it: "L4NGA avena davanti a un treno della metro con la scritta L4NGA", en: "An oat L4NGA in front of a metro train with L4NGA written on it" },
  'l4nga-pezzi': { it: "L4NGA nera che si apre a fette e si ricompone", en: "A black L4NGA opening into slices and closing again" },
  'l4nga-slide-lampi': { it: "L4NGA SLIDE pietra che cade a scatti, come sotto un flash", en: "A stone L4NGA SLIDE falling frame by frame, as if under a strobe" },
  'l4nga-slide-vite': { it: "L4NGA SLIDE avena che si avvita su se stessa", en: "An oat L4NGA SLIDE twisting around itself" },
  'extra-unidentified': { it: "Una MARRAK3CH gigante galleggia sopra la città al tramonto", en: "A giant MARRAK3CH floats above the city at sunset" },
  'extra-infinito': { it: "Zoom infinito dentro i fori di una scarpa lilla", en: "An infinite zoom through the holes of a lilac shoe" },
  'extra-affissioni': { it: "Una persona cammina davanti ai manifesti PRB", en: "Someone walks past PRB posters" },
};
