// Chi risponde del sito nelle pagine legali: il marchio e una mail. Nome e cognome solo nella pagina Privacy (deciso il 27/12/2026).
export const OWNER = {
  name: 'PRB',
  person: 'Valerio Pierbattista', // chi tratta i dati: solo nella pagina Privacy. Vuoto = resta PRB
  email: 'dropitn6@gmail.com',
  // chi ospita il sito
  hosting: 'GitHub Pages (GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, USA)',
  updated: '2026-12-28', // data delle pagine legali: anno-mese-giorno, ogni lingua la scrive a modo suo
  tests: 195, // schermate passate al controllo automatico (dev/accesso.mjs): lo dice la pagina Accessibility
};
export const SITE = 'https://prbfootwear.com/'; // l'indirizzo pubblico: titoli, anteprime e mappa per Google partono da qui
export const GA = 'G-ZEPLWXKPBK'; // Google Analytics, proprieta' prbfootwear.com. Parte solo dopo il si' di chi guarda (consent.js)
// Le guide (/guides/, testi in src/guide): 'on' = su Google e con il link piccolo in fondo alla home, 'preview' = online ma nascoste a Google e senza link, 'off' = non ci sono
export const GUIDES = 'preview';
export const LINKS = {
  instagram: 'https://www.instagram.com/prb.footwear/',
  tiktok: 'https://www.tiktok.com/@prb.footwear',
  zellerfeld: 'https://www.zellerfeld.com/creators/astrothunder',
  zfTerms: 'https://www.zellerfeld.com/policies/terms-of-service',
  zfPrivacy: 'https://www.zellerfeld.com/policies/privacy-policy',
  zfShipping: 'https://www.zellerfeld.com/policies/shipping-policy',
  zfHelp: 'https://help.zellerfeld.com/hc/en-us',
};
