// Pagine legali, scritte su come funziona davvero il sito. Chi risponde e la mail arrivano da owner.js.
import { OWNER, LINKS, GA } from './owner.js';
import { REAL } from './data.js';
import { path } from './root.js';
// foto e video veri: quanti e di quali scarpe
const real = () => { const n = REAL.reduce((a, [k]) => a + k, 0), of = REAL.map(([, s]) => s).join(' and '); return n ? ` Only ${n === 1 ? 'one of them, a photo of' : `${n} of them, of`} ${of}, ${n === 1 ? 'is' : 'are'} real.` : ''; };
const a = (h, t) => `<a href="${h}" target="_blank" rel="noopener noreferrer">${t}</a>`;
const mail = `<a href="mailto:${OWNER.email}">${OWNER.email}</a>`;
const who = `<address>${OWNER.name}<br>Email: ${mail}</address>`;
const whose = OWNER.person ? who.replace(OWNER.name, `${OWNER.person} (${OWNER.name})`) : who; // Privacy: chi tratta i dati
const date = `<p class="date">Updated on ${OWNER.updated}.</p>`;
const choice = '<button type="button" class="linkish" data-cookies>Cookie settings</button>'; // riapre l'avviso (consent.js)

export const LEGAL = {
  privacy: {
    title: 'Privacy',
    html: () => `<p class="lead">In short: no accounts, no forms, no newsletter, no ads. We count visits with Google Analytics, only if you accept. We don’t collect data to profile you.</p>
<h2>Who handles your data</h2>${whose}
<h2>What data, why, for how long</h2>
<table><thead><tr><th>Data</th><th>Why</th><th>Legal basis</th><th>How long</th></tr></thead><tbody>
<tr><td>Browsing data (IP address, browser, time)</td><td>Received by the hosting provider to show and protect the site</td><td>Legitimate interest (Art. 6.1.f GDPR)</td><td>As set by the hosting provider</td></tr>
<tr><td>Visit statistics, only if you accept: the pages and shoes you open and for how long, the links to other sites you press, the site you come from, your browser, device and language, your country and rough area, a random number saved in a cookie</td><td>Knowing how many people visit and which shoes they look at</td><td>Your consent (Art. 6.1.a GDPR)</td><td>2 months for the data of each visit, then only totals. The cookies: up to 6 months</td></tr>
<tr><td>Messages you send us, by email, Instagram or TikTok</td><td>Answering you</td><td>Pre-contractual steps or legitimate interest (Art. 6.1.b and 6.1.f GDPR)</td><td>Up to 12 months after the answer, unless the law requires more</td></tr>
</tbody></table>
<h2>Who else sees them</h2>
<ul><li><strong>Hosting:</strong> ${OWNER.hosting}. Data may go to the United States, under the safeguards of Articles 45 and 46 GDPR.</li>
<li><strong>Google Analytics</strong>, only if you accept: Google Ireland Limited (Gordon House, Barrow Street, Dublin 4, Ireland) counts the visits for us, as our processor. Google uses your IP address to work out the rough area you’re in and to keep the service secure and, if you’re in the European Union, says it doesn’t store it. Data may reach Google LLC in the United States, under the EU-US Data Privacy Framework and standard contractual clauses (Articles 45 and 46 GDPR). Advertising features and data sharing with other Google services are off. ${a('https://policies.google.com/technologies/partner-sites', 'How Google uses this data')}, ${a('https://policies.google.com/privacy', 'Google privacy policy')}.</li>
<li><strong>Zellerfeld:</strong> the “Buy” button opens our partner’s site. Order, payment, measurements and shipping are handled there by Zellerfeld Shoe Company Inc., as an independent controller. We never see your payment data. ${a(LINKS.zfPrivacy, 'Zellerfeld privacy policy')}.</li>
<li><strong>Instagram and TikTok:</strong> here you only find links. They receive nothing until you open one, then their own rules apply: ${a('https://privacycenter.instagram.com/policy', 'Instagram')}, ${a('https://www.tiktok.com/legal/page/eea/privacy-policy/en', 'TikTok')}.</li></ul>
<p>The share buttons load nothing from other companies: on a phone they open its own sharing menu, on a computer they copy a link. What happens next depends on the app you choose.</p>
<h2>Yes or no to statistics</h2><p>It’s up to you, and the site works the same either way. You can change your mind whenever you want: ${choice}, also at the bottom of every page. If you go from yes to no, Google Analytics stops and its cookies are deleted. What it counted before that isn’t affected. More on the <a href="${path.legal('cookies')}">Cookies</a> page.</p>
<h2>Your rights</h2><p>You can ask for access, correction, deletion, restriction, portability, and you can object (Articles 15 to 22 GDPR). Write to ${mail}. If you think something is wrong you can contact the ${a('https://www.garanteprivacy.it', 'Italian data protection authority')} or the one in your country.</p>
<h2>Automated decisions</h2><p>None.</p>${date}`,
  },
  cookies: {
    title: 'Cookies',
    html: () => `<p class="lead">The site works without cookies. If you accept, Google Analytics sets two, to count visits.</p>
<h2>The two cookies</h2>
<table><thead><tr><th>Name</th><th>What it does</th><th>How long</th><th>Who</th></tr></thead><tbody>
<tr><td>_ga</td><td>Tells one visitor from another, with a random number</td><td>6 months</td><td>Google Analytics</td></tr>
<tr><td>_ga_${GA.slice(2)}</td><td>Keeps track of the visit in progress</td><td>6 months</td><td>Google Analytics</td></tr>
</tbody></table>
<p>They only tell us how many people visit and which shoes they look at. No ads. What Google receives, and on what terms, is on the <a href="${path.legal('privacy')}">Privacy</a> page.</p>
<h2>Your choice</h2><p>Until you accept, nothing from Google is loaded. If you decline, or close the notice, it stays that way and the site works the same. Your answer is saved in your browser, with its date, so we don’t ask again for 6 months.</p>
<p>You can change it whenever you want: ${choice}, also at the bottom of every page. If you go from yes to no, Google Analytics stops and its cookies are deleted.</p>
<h2>What else stays in your browser</h2><p>While the tab is open, its history remembers which shoes you saw first, so that the next time you load the page they change, and the colours you picked. It’s not a cookie, nobody else reads it, and it’s gone when you close the tab.</p>
<p>Your browser also keeps a small script of ours, the one that lets you install the site as an app. If you do install it, your device stores a copy of the site’s own files (pages, 3D models, the pictures you’ve seen), so the app opens even without a connection. There’s nothing about you in there and nobody else reads it. To remove it, clear the data of this site in your browser settings.</p>
<h2>Other sites</h2><p>Zellerfeld, Instagram and TikTok are links, not pieces of this page: they can use their own cookies only once you open them, and their own rules apply there.</p>
<h2>If this changes</h2><p>If one day we add something else that needs your consent, we’ll ask first and nothing will start before your yes.</p>${date}`,
  },
  notice: {
    title: 'Legal notice',
    html: () => `<h2>Who runs this site</h2>${who}
<h2>What this site does</h2><p>It shows the shoes designed by PRB. Printing, sale, shipping and support are with our partner: Zellerfeld Shoe Company Inc., 905 West Howard Lane, Building B, Suite 200, Austin, TX 78753, USA. You don’t pay anything here. Before buying, read the ${a(LINKS.zfTerms, 'terms of sale')} and the ${a(LINKS.zfShipping, 'shipping policy')}.</p>
<h2>Prices</h2><p>The prices are the ones on Zellerfeld. If they change, the one that counts is the one you see when you order.</p>
<h2>Images</h2><p>The 3D models come from the production files, lightened for the web. Colours and surfaces may look different on your screen. The videos and photos are made with 3D and artificial intelligence, and the people in them don’t exist.${real()}</p>
<h2>Intellectual property</h2><p>Shoe designs, names, logo, the PRB typeface, texts and images belong to PRB. Zellerfeld, zellerFOAM and the related logo belong to Zellerfeld. Instagram is a trademark of Meta, TikTok of ByteDance.</p>
<h2>Links</h2><p>We don’t control the external sites we link to and we’re not responsible for their content.</p>
<h2>Governing law</h2><p>Italian law. If you are a consumer, the rights and the court of the country where you live still apply.</p>${date}`,
  },
  a11y: {
    title: 'Accessibility',
    html: () => `<p class="lead">This site moves a lot. It also has to work for people who don’t want to, or can’t, watch it move.</p>
<h2>What we aim for</h2><ul><li>Target: WCAG 2.2, level AA.</li><li>Everything works from the keyboard, with a visible focus.</li><li>If your system asks for reduced motion, the site starts calm. “Pause videos”, above the reels, also stops the colours and the sizes that change by themselves in Process.</li><li>Every 3D shoe has a description and its data in text. Every photo and video has a description for screen readers, which also says how it was made.</li><li>The PRB typeface is hard to read, so it’s decorative only: the same text is always there in a readable one too.</li></ul>
<h2>What we checked</h2><ul><li>Automatic test (axe-core, WCAG 2.2 levels A and AA) on 57 screens, at desktop and phone size: no errors found.</li><li>By hand: every section from the keyboard, reduced motion, the contrast of the text over the 3D scenes, 400% zoom, a browser without 3D.</li><li>Not tested yet: screen readers, real phones, Safari and Firefox.</li></ul>
<h2>Known limits</h2><ul><li>3D scenes are not described movement by movement.</li><li>Videos have no sound and no audio description: there is a short description.</li></ul>
<h2>Something wrong?</h2><p>Write to ${mail}: what you were doing, on which device. We’ll answer and fix it.</p><p class="date">Last check: ${OWNER.updated}.</p>`,
  },
};
