// Testi legali IT + EN. I dati del titolare arrivano da owner.js. Bozza accurata, da far leggere a un professionista prima del lancio.
import { OWNER, LINKS } from './owner.js';
import { PRICE_DATE } from './data.js';
const ph = (s) => (/^\[.*\]$/.test(s) ? `<mark class="ph">${s}</mark>` : s);
const a = (h, t) => `<a href="${h}" target="_blank" rel="noopener noreferrer">${t}</a>`;
const who = (l) => `<address>${ph(OWNER.name)}<br>${ph(OWNER.address)}<br>Email: ${ph(OWNER.email)}<br>${l === 'it' ? 'Partita IVA' : 'VAT number'}: ${ph(OWNER.vat)}</address>`;

export const LEGAL = {
  privacy: {
    title: { it: 'Privacy', en: 'Privacy' },
    html: {
      it: () => `<p class="lead">In breve: questo sito non ha account, moduli, newsletter o statistiche. Non raccogliamo dati su di te per profilarti.</p>
<h2>Chi tratta i dati</h2>${who('it')}
<h2>Quali dati, perché, per quanto</h2>
<table><thead><tr><th>Dati</th><th>Perché</th><th>Base giuridica</th><th>Quanto restano</th></tr></thead><tbody>
<tr><td>Dati di navigazione (indirizzo IP, browser, ora)</td><td>Li riceve chi ospita il sito per mostrartelo e proteggerlo</td><td>Legittimo interesse (art. 6.1.f GDPR)</td><td>Secondo i tempi di chi ospita il sito</td></tr>
<tr><td>Lingua, preferenza sui movimenti, scelta sui cookie</td><td>Ricordare come vuoi il sito</td><td>Servizio richiesto da te (art. 122 Codice Privacy)</td><td>Nel tuo browser, finché non li cancelli. La scelta sui cookie vale 6 mesi</td></tr>
<tr><td>Messaggi che ci scrivi tu, via email o Instagram</td><td>Risponderti</td><td>Misure precontrattuali o legittimo interesse (art. 6.1.b e 6.1.f GDPR)</td><td>Fino a 12 mesi dalla risposta, salvo obblighi di legge</td></tr>
</tbody></table>
<h2>Chi altro li vede</h2>
<ul><li><strong>Hosting:</strong> ${OWNER.hosting}. I dati possono andare negli Stati Uniti, con le garanzie previste dagli articoli 45 e 46 del GDPR.</li>
<li><strong>Zellerfeld:</strong> se premi “Compra” esci da questo sito. Ordine, pagamento, misure e spedizione li gestisce Zellerfeld Shoe Company Inc. come titolare autonomo. Noi non vediamo i tuoi dati di pagamento. ${a(LINKS.zfPrivacy, 'Privacy di Zellerfeld')}.</li>
<li><strong>Instagram:</strong> solo se accetti di mostrare il profilo dentro il sito, Meta Platforms Ireland Ltd riceve il tuo indirizzo IP e usa i suoi cookie. ${a('https://privacycenter.instagram.com/policy', 'Privacy di Instagram')}.</li></ul>
<h2>I tuoi diritti</h2><p>Puoi chiedere accesso, correzione, cancellazione, limitazione, portabilità e puoi opporti (articoli 15-22 GDPR). Puoi togliere il consenso quando vuoi, da “Preferenze cookie” in fondo al sito. Scrivi a ${ph(OWNER.email)}. Se pensi che qualcosa non vada, puoi rivolgerti al ${a('https://www.garanteprivacy.it', 'Garante per la protezione dei dati personali')}.</p>
<h2>Decisioni automatiche</h2><p>Nessuna.</p><p class="date">Aggiornata il ${OWNER.updated.it}.</p>`,
      en: () => `<p class="lead">In short: this site has no accounts, forms, newsletter or analytics. We don’t collect data to profile you.</p>
<h2>Who handles your data</h2>${who('en')}
<h2>What data, why, for how long</h2>
<table><thead><tr><th>Data</th><th>Why</th><th>Legal basis</th><th>How long</th></tr></thead><tbody>
<tr><td>Browsing data (IP address, browser, time)</td><td>Received by the hosting provider to show and protect the site</td><td>Legitimate interest (Art. 6.1.f GDPR)</td><td>As set by the hosting provider</td></tr>
<tr><td>Language, motion preference, cookie choice</td><td>Remembering how you want the site</td><td>Service you asked for (Art. 122 Italian Privacy Code)</td><td>In your browser, until you delete them. The cookie choice lasts 6 months</td></tr>
<tr><td>Messages you send us, by email or Instagram</td><td>Answering you</td><td>Pre-contractual steps or legitimate interest (Art. 6.1.b and 6.1.f GDPR)</td><td>Up to 12 months after the answer, unless the law requires more</td></tr>
</tbody></table>
<h2>Who else sees them</h2>
<ul><li><strong>Hosting:</strong> ${OWNER.hosting}. Data may go to the United States, under the safeguards of Articles 45 and 46 GDPR.</li>
<li><strong>Zellerfeld:</strong> when you press “Buy” you leave this site. Order, payment, measurements and shipping are handled by Zellerfeld Shoe Company Inc. as an independent controller. We never see your payment data. ${a(LINKS.zfPrivacy, 'Zellerfeld privacy policy')}.</li>
<li><strong>Instagram:</strong> only if you agree to show the profile inside the site, Meta Platforms Ireland Ltd receives your IP address and uses its own cookies. ${a('https://privacycenter.instagram.com/policy', 'Instagram privacy policy')}.</li></ul>
<h2>Your rights</h2><p>You can ask for access, correction, deletion, restriction, portability, and you can object (Articles 15 to 22 GDPR). You can withdraw consent at any time from “Cookie preferences” at the bottom of the site. Write to ${ph(OWNER.email)}. If you think something is wrong you can contact the ${a('https://www.garanteprivacy.it', 'Italian data protection authority')} or the one in your country.</p>
<h2>Automated decisions</h2><p>None.</p><p class="date">Updated on ${OWNER.updated.en}.</p>`,
    },
  },
  cookies: {
    title: { it: 'Cookie', en: 'Cookies' },
    html: {
      it: () => `<p class="lead">Il sito funziona senza cookie di profilazione. Usa solo la memoria del tuo browser per ricordare tre cose.</p>
<h2>Tecnici, sempre attivi</h2><table><thead><tr><th>Nome</th><th>A cosa serve</th><th>Durata</th></tr></thead><tbody>
<tr><td><code>prb.lang</code></td><td>Ricorda la lingua</td><td>Finché non lo cancelli</td></tr><tr><td><code>prb.motion</code></td><td>Ricorda se hai fermato i movimenti</td><td>Finché non lo cancelli</td></tr><tr><td><code>prb.consent</code></td><td>Ricorda la tua scelta sui cookie</td><td>6 mesi</td></tr></tbody></table>
<p>Sono salvati nella memoria locale del browser e non vengono letti da altri.</p>
<h2>Instagram, solo col tuo sì</h2><p>Se accetti, il sito mostra il profilo @prb.footwear dentro un riquadro di Instagram. Da quel momento Meta Platforms Ireland Ltd può usare i suoi cookie, anche di profilazione. ${a('https://privacycenter.instagram.com/policies/cookies/', 'Elenco e durata dei cookie di Meta')}.</p>
<h2>Cambiare idea</h2><p><button type="button" class="linkish" data-consent-open>Apri le preferenze cookie</button>. Il link è sempre anche in fondo al sito. Chiudere il banner con la X vale come un no. La domanda torna dopo 6 mesi, o prima se cambia qualcosa di importante.</p><p class="date">Aggiornata il ${OWNER.updated.it}.</p>`,
      en: () => `<p class="lead">The site works without profiling cookies. It only uses your browser’s storage to remember three things.</p>
<h2>Technical, always on</h2><table><thead><tr><th>Name</th><th>What it does</th><th>Duration</th></tr></thead><tbody>
<tr><td><code>prb.lang</code></td><td>Remembers the language</td><td>Until you delete it</td></tr><tr><td><code>prb.motion</code></td><td>Remembers whether you stopped motion</td><td>Until you delete it</td></tr><tr><td><code>prb.consent</code></td><td>Remembers your cookie choice</td><td>6 months</td></tr></tbody></table>
<p>They live in your browser’s local storage and nobody else reads them.</p>
<h2>Instagram, only with your yes</h2><p>If you accept, the site shows the @prb.footwear profile inside an Instagram frame. From then on Meta Platforms Ireland Ltd may use its own cookies, profiling ones included. ${a('https://privacycenter.instagram.com/policies/cookies/', 'List and duration of Meta’s cookies')}.</p>
<h2>Changing your mind</h2><p><button type="button" class="linkish" data-consent-open>Open cookie preferences</button>. The link is always at the bottom of the site too. Closing the banner with the X counts as a no. We ask again after 6 months, or sooner if something important changes.</p><p class="date">Updated on ${OWNER.updated.en}.</p>`,
    },
  },
  notice: {
    title: { it: 'Note legali', en: 'Legal notice' },
    html: {
      it: () => `<h2>Chi gestisce il sito</h2>${who('it')}<p>PEC: ${ph(OWNER.pec)}<br>Registro imprese: ${ph(OWNER.register)}</p>
<h2>Cosa fa questo sito</h2><p>È una vetrina. Non si compra qui: ogni acquisto avviene su Zellerfeld, che vende, produce, spedisce e assiste. Venditore: Zellerfeld Shoe Company Inc., 905 West Howard Lane, Building B, Suite 200, Austin, TX 78753, USA. Prima di comprare leggi le loro ${a(LINKS.zfTerms, 'condizioni di vendita')} e le regole di ${a(LINKS.zfShipping, 'spedizione')}.</p>
<h2>Prezzi</h2><p>I prezzi mostrati sono quelli letti su Zellerfeld il ${PRICE_DATE.it}. Possono cambiare. Vale quello indicato da Zellerfeld al momento dell’ordine.</p>
<h2>Immagini</h2><p>I modelli 3D derivano dai file di produzione, alleggeriti per il web. Colori e superfici possono apparire diversi sul tuo schermo. L’interno che si vede quando una scarpa si apre a fette è illustrativo. Le immagini e i video generati o modificati con intelligenza artificiale sono indicati come tali. Le persone che vi compaiono non esistono.</p>
<h2>Proprietà intellettuale</h2><p>Design delle scarpe, nomi, logo, carattere tipografico PRB, testi e immagini appartengono a PRB. Zellerfeld, zellerFOAM e il relativo logo appartengono a Zellerfeld. Instagram è un marchio di Meta.</p>
<h2>Link</h2><p>Non controlliamo i siti esterni a cui rimandiamo e non rispondiamo dei loro contenuti.</p>
<h2>Legge applicabile</h2><p>Legge italiana. Se sei un consumatore restano validi i diritti e il giudice previsti dal Paese in cui vivi.</p><p class="date">Aggiornate il ${OWNER.updated.it}.</p>`,
      en: () => `<h2>Who runs this site</h2>${who('en')}<p>Certified email (PEC): ${ph(OWNER.pec)}<br>Company register: ${ph(OWNER.register)}</p>
<h2>What this site does</h2><p>It’s a showcase. You don’t buy here: every purchase happens on Zellerfeld, which sells, makes, ships and supports. Seller: Zellerfeld Shoe Company Inc., 905 West Howard Lane, Building B, Suite 200, Austin, TX 78753, USA. Before buying, read their ${a(LINKS.zfTerms, 'terms of sale')} and ${a(LINKS.zfShipping, 'shipping policy')}.</p>
<h2>Prices</h2><p>The prices shown were read on Zellerfeld on ${PRICE_DATE.en}. They can change. The one that counts is the one Zellerfeld shows when you order.</p>
<h2>Images</h2><p>The 3D models come from the production files, lightened for the web. Colours and surfaces may look different on your screen. The inside you see when a shoe opens into slices is illustrative. Images and videos generated or edited with artificial intelligence are labelled as such. The people in them don’t exist.</p>
<h2>Intellectual property</h2><p>Shoe designs, names, logo, the PRB typeface, texts and images belong to PRB. Zellerfeld, zellerFOAM and the related logo belong to Zellerfeld. Instagram is a trademark of Meta.</p>
<h2>Links</h2><p>We don’t control the external sites we link to and we’re not responsible for their content.</p>
<h2>Governing law</h2><p>Italian law. If you are a consumer, the rights and the court of the country where you live still apply.</p><p class="date">Updated on ${OWNER.updated.en}.</p>`,
    },
  },
  a11y: {
    title: { it: 'Accessibilità', en: 'Accessibility' },
    html: {
      it: () => `<p class="lead">È un sito che si muove molto. Deve funzionare anche per chi non vuole, o non può, vederlo muoversi.</p>
<h2>Cosa abbiamo fatto</h2><ul><li>Obiettivo: WCAG 2.2, livello AA.</li><li>Si usa tutto da tastiera, con il focus sempre visibile.</li><li>Un tasto ferma i movimenti. Se nel tuo sistema hai scelto “riduci movimento”, il sito parte già calmo.</li><li>Ogni scarpa in 3D ha una descrizione e i dati in testo.</li><li>Il carattere PRB, difficile da leggere, è solo decorativo: lo stesso testo c’è sempre anche in un carattere leggibile.</li></ul>
<h2>Limiti noti</h2><ul><li>Le scene 3D non sono descritte movimento per movimento.</li><li>I video non hanno audio e non hanno audiodescrizione: c’è una descrizione breve.</li><li>Il riquadro di Instagram dipende da Instagram.</li></ul>
<h2>Qualcosa non va?</h2><p>Scrivi a ${ph(OWNER.email)}: cosa stavi facendo, con quale dispositivo. Rispondiamo e sistemiamo.</p><p class="date">Aggiornata il ${OWNER.updated.it}, dopo controlli automatici e prove da tastiera.</p>`,
      en: () => `<p class="lead">This site moves a lot. It also has to work for people who don’t want to, or can’t, watch it move.</p>
<h2>What we did</h2><ul><li>Target: WCAG 2.2, level AA.</li><li>Everything works from the keyboard, with a visible focus.</li><li>One button stops motion. If your system asks for reduced motion, the site starts calm.</li><li>Every 3D shoe has a description and its data in text.</li><li>The PRB typeface is hard to read, so it’s decorative only: the same text is always there in a readable one too.</li></ul>
<h2>Known limits</h2><ul><li>3D scenes are not described movement by movement.</li><li>Videos have no sound and no audio description: there is a short description.</li><li>The Instagram frame depends on Instagram.</li></ul>
<h2>Something wrong?</h2><p>Write to ${ph(OWNER.email)}: what you were doing, on which device. We’ll answer and fix it.</p><p class="date">Updated on ${OWNER.updated.en}, after automated checks and keyboard testing.</p>`,
    },
  },
};
