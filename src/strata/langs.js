// Le lingue del sito e come si sceglie quella di partenza. Niente DOM: lo usano il sito, tools/pagine.mjs e lo script in testa alle pagine.
// La chiave (ja) e' la cartella nell'indirizzo (/ja/) e il codice che vuole Google. short = la sigla accanto alla bandierina: quella del paese, che la gente riconosce (JP, KR, CN). html = <html lang>. num = come si scrive il prezzo. gap = cosa separa due frasi, se non e' uno spazio. Per aggiungerne una: qui, src/strata/lang/<chiave>.js, lang.js e tools/caratteri.mjs
export const LANGS = {
  en: { flag: '🇬🇧', short: 'EN', name: 'English', html: 'en', num: 'en-IE', date: 'en-GB' },
  es: { flag: '🇪🇸', short: 'ES', name: 'Español', html: 'es', num: 'es-ES', date: 'es-ES' },
  fr: { flag: '🇫🇷', short: 'FR', name: 'Français', html: 'fr', num: 'fr-FR', date: 'fr-FR' },
  ja: { flag: '🇯🇵', short: 'JP', name: '日本語', html: 'ja', num: 'en-IE', date: 'ja-JP', gap: '' },
  ko: { flag: '🇰🇷', short: 'KR', name: '한국어', html: 'ko', num: 'en-IE', date: 'ko-KR' },
  zh: { flag: '🇨🇳', short: 'CN', name: '中文', html: 'zh-Hans', num: 'en-IE', date: 'zh-CN', gap: '' },
  ar: { flag: '🇸🇦', short: 'AR', name: 'العربية', html: 'ar', num: 'en-IE', date: 'ar-EG-u-nu-latn-ca-gregory', rtl: true },
};
export const KEY = 'prb-lang'; // la scelta fatta a mano nella tendina: resta nel browser e vince su tutto
export const money = (lang, n) => { const s = new Intl.NumberFormat(LANGS[lang].num, { style: 'currency', currency: 'EUR', minimumFractionDigits: 0 }).format(n); return lang === 'ar' ? '\u2066' + s + '\u2069' : s; }; // in arabo i due segni invisibili tengono il simbolo dalla parte giusta anche dentro una frase
export const day = (lang, iso) => new Intl.DateTimeFormat(LANGS[lang].date, { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(iso));

// Da quale paese si collega chi guarda lo dice il fuso orario del dispositivo: gratis, senza chiedere permessi e senza mandare niente a nessuno. Paese non in elenco = inglese.
// Due lingue insieme (en|fr) = paese con piu' lingue: decide quella del browser, se no vale la prima. Taiwan, Hong Kong e Macao restano in inglese: li' il cinese si scrive con altri caratteri
export const ZONES = [
  ['es', 'Europe/(Madrid|Andorra)|Atlantic/Canary|Africa/(Ceuta|Malabo)|Mexico/.+|Chile/.+|Cuba|Pacific/(Easter|Galapagos)|America/(Argentina/.+|Asuncion|Bahia_Banderas|Bogota|Buenos_Aires|Cancun|Caracas|Catamarca|Chihuahua|Ciudad_Juarez|Cordoba|Costa_Rica|Coyhaique|El_Salvador|Ensenada|Guatemala|Guayaquil|Havana|Hermosillo|Jujuy|La_Paz|Lima|Managua|Matamoros|Mazatlan|Mendoza|Merida|Mexico_City|Monterrey|Montevideo|Ojinaga|Panama|Puerto_Rico|Punta_Arenas|Rosario|Santa_Isabel|Santiago|Santo_Domingo|Tegucigalpa|Tijuana)'],
  ['fr', 'Europe/(Paris|Monaco)|America/(Cayenne|Guadeloupe|Marigot|Martinique|Miquelon|Port-au-Prince|St_Barthelemy)|Indian/(Antananarivo|Kerguelen|Mayotte|Reunion)|Pacific/(Gambier|Marquesas|Noumea|Tahiti|Wallis)|Africa/(Abidjan|Bamako|Bangui|Brazzaville|Bujumbura|Conakry|Dakar|Douala|Kinshasa|Libreville|Lome|Lubumbashi|Niamey|Ouagadougou|Porto-Novo)'],
  ['ar', 'Asia/(Aden|Amman|Baghdad|Bahrain|Damascus|Dubai|Gaza|Hebron|Kuwait|Muscat|Qatar|Riyadh)|Africa/(Cairo|Khartoum|Tripoli)|Egypt|Libya'],
  ['ja', 'Asia/Tokyo|Japan'], ['ko', 'Asia/Seoul|ROK'], ['zh', 'Asia/(Shanghai|Urumqi|Chongqing|Chungking|Harbin|Kashgar)|PRC'],
  ['ar|fr', 'Africa/(Algiers|Casablanca|El_Aaiun|Nouakchott|Tunis)|Asia/Beirut'], ['fr|ar', 'Africa/(Djibouti|Ndjamena)|Indian/Comoro'],
  ['en|fr', 'Europe/(Brussels|Luxembourg|Zurich)|Canada/.+|America/(Blanc-Sablon|Cambridge_Bay|Coral_Harbour|Creston|Dawson|Dawson_Creek|Edmonton|Fort_Nelson|Glace_Bay|Goose_Bay|Halifax|Inuvik|Iqaluit|Moncton|Montreal|Rankin_Inlet|Regina|Resolute|St_Johns|Swift_Current|Toronto|Vancouver|Whitehorse|Winnipeg)|Africa/Kigali|Pacific/Efate|Indian/(Mahe|Mauritius)'],
  ['en|zh', 'Asia/(Kuala_Lumpur|Kuching|Singapore)|Singapore'],
];
// scritta senza niente di esterno: tools/pagine.mjs la copia cosi' com'e' in testa alle pagine
export function guess(zones, zone, wants) {
  for (const [l, z] of zones) if (new RegExp(`^(${z})$`).test(zone)) { const two = l.split('|'); return wants.map((w) => String(w).slice(0, 2).toLowerCase()).find((w) => two.includes(w)) || two[0]; }
  return 'en';
}
export const zone = () => { try { return Intl.DateTimeFormat().resolvedOptions().timeZone; } catch { return ''; } };
export const inChina = () => guess(ZONES, zone(), []) === 'zh'; // Cina continentale: niente Google Analytics e quindi niente avviso (consent.js)
export const south = () => /^(America\/(Argentina\/.+|Asuncion|Buenos_Aires|Catamarca|Cordoba|Coyhaique|Guayaquil|Jujuy|La_Paz|Lima|Mendoza|Montevideo|Punta_Arenas|Rosario|Santiago)|Chile\/.+|Indian\/(Antananarivo|Kerguelen|Mayotte|Reunion)|Pacific\/(Easter|Galapagos|Gambier|Marquesas|Noumea|Tahiti|Wallis))$/.test(zone()); // emisfero sud: "questa estate" li' e' inverno
