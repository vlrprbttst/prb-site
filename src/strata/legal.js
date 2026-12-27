// Pagine legali, scritte su come funziona davvero il sito. Chi risponde e la mail arrivano da owner.js.
import { OWNER, LINKS, GA } from './owner.js';
import { REAL } from './data.js';
import { path } from './root.js';
// foto e video veri: quanti e di quali scarpe
const real = () => { const n = REAL.reduce((a, [k]) => a + k, 0), of = REAL.map(([, s]) => s).join(' and '); return n ? (n === 1 ? ` The one exception is a real photo of ${of}.` : ` The exceptions are ${n} real photos and videos of ${of}.`) : ''; };
const a = (h, t) => `<a href="${h}" target="_blank" rel="noopener noreferrer">${t}</a>`;
const mail = `<a href="mailto:${OWNER.email}">${OWNER.email}</a>`;
const who = `<address>${OWNER.name}<br>Email: ${mail}</address>`;
const whose = OWNER.person ? who.replace(OWNER.name, `${OWNER.person} (${OWNER.name})`) : who; // Privacy: chi tratta i dati
const date = `<p class="date">Updated on ${OWNER.updated}.</p>`;
const choice = '<button type="button" class="linkish" data-cookies>Cookie settings</button>'; // riapre l'avviso (consent.js)

export const LEGAL = {
  privacy: {
    title: 'Privacy',
    html: () => `<p class="lead">In short: no accounts, no forms, no newsletter, no ads. We count visits with Google Analytics, but only if you accept, and we never use your data to build a profile of you.</p>
<h2>Who is responsible for your data</h2>${whose}
<h2>What we collect, why and for how long</h2>
<table><thead><tr><th>Data</th><th>Why</th><th>Legal basis</th><th>How long</th></tr></thead><tbody>
<tr><td>Technical data (IP address, browser, time of the visit)</td><td>Our hosting provider needs it to deliver the site and keep it secure</td><td>Legitimate interest (Art. 6(1)(f) GDPR)</td><td>Set by the hosting provider</td></tr>
<tr><td>Visit statistics, only if you accept: the pages and shoes you open and for how long, the links to other sites you click, the site you came from, your browser, device and language, your country and approximate location, and a random number stored in a cookie</td><td>To see how many people visit and which shoes they look at</td><td>Your consent (Art. 6(1)(a) GDPR)</td><td>2 months for the details of each visit, then only totals. Cookies last up to 6 months</td></tr>
<tr><td>Messages you send us by email, Instagram or TikTok</td><td>To reply to you</td><td>Pre-contractual steps or legitimate interest (Art. 6(1)(b) and (f) GDPR)</td><td>Up to 12 months after our last reply, unless the law requires longer</td></tr>
</tbody></table>
<h2>Who else receives it</h2>
<ul><li><strong>Hosting:</strong> ${OWNER.hosting}. Data may be transferred to the United States under the safeguards of Articles 45 and 46 GDPR.</li>
<li><strong>Google Analytics</strong>, only if you accept: Google Ireland Limited (Gordon House, Barrow Street, Dublin 4, Ireland) counts visits on our behalf, as our processor. Google uses your IP address to estimate your approximate location and to keep the service secure. If you’re in the European Union, Google states that it doesn’t store it. Data may reach Google LLC in the United States, under the EU-US Data Privacy Framework and standard contractual clauses (Articles 45 and 46 GDPR). Advertising features and data sharing with other Google services are turned off. ${a('https://policies.google.com/technologies/partner-sites', 'How Google uses this data')}, ${a('https://policies.google.com/privacy', 'Google privacy policy')}.</li>
<li><strong>Email:</strong> our inbox is on Gmail, so Google also handles the emails you send us, under its own privacy policy.</li>
<li><strong>Zellerfeld:</strong> the “Buy” button opens our partner’s site. Zellerfeld Shoe Company Inc. handles orders, payments, foot scans and shipping there, as an independent controller. We never see your payment details. ${a(LINKS.zfPrivacy, 'Zellerfeld privacy policy')}.</li>
<li><strong>Instagram and TikTok:</strong> we only link to them. They receive nothing until you open a link. From then on, their own policies apply: ${a('https://privacycenter.instagram.com/policy', 'Instagram')}, ${a('https://www.tiktok.com/legal/page/eea/privacy-policy/en', 'TikTok')}.</li></ul>
<p>The share buttons don’t load anything from other companies. On a phone they open your device’s own share menu, on a computer they copy a link. What happens next depends on the app you choose.</p>
<h2>Your choice about statistics</h2><p>It’s up to you, and the site works the same either way. You can change your mind at any time: ${choice}, also at the bottom of every page. If you withdraw your consent, Google Analytics stops and its cookies are deleted. Visits counted before then aren’t affected. There’s more on the <a href="${path.legal('cookies')}">Cookies</a> page.</p>
<h2>Your rights</h2><p>You have the right to access, correct, delete, restrict or transfer your data, and to object to its use (Articles 15 to 22 GDPR). Write to ${mail}. If you think something isn’t right, you can also file a complaint with the ${a('https://www.garanteprivacy.it', 'Italian data protection authority')} or with the one in your country.</p>
<h2>Automated decisions</h2><p>None.</p>${date}`,
  },
  cookies: {
    title: 'Cookies',
    html: () => `<p class="lead">This site works without cookies. If you accept, Google Analytics sets two of them to count visits.</p>
<h2>The two cookies</h2>
<table><thead><tr><th>Name</th><th>What it does</th><th>How long it lasts</th><th>Set by</th></tr></thead><tbody>
<tr><td>_ga</td><td>Tells visitors apart with a random number</td><td>6 months</td><td>Google Analytics</td></tr>
<tr><td>_ga_${GA.slice(2)}</td><td>Keeps track of the current visit</td><td>6 months</td><td>Google Analytics</td></tr>
</tbody></table>
<p>They only tell us how many people visit and which shoes they look at. No ads. The <a href="${path.legal('privacy')}">Privacy</a> page explains what Google receives and on what terms.</p>
<h2>Your choice</h2><p>Nothing from Google loads until you accept. If you decline or close the notice, it stays that way and the site works the same. Your choice is saved in your browser, with the date, so we don’t ask again for 6 months.</p>
<p>You can change it at any time: ${choice}, also at the bottom of every page. If you withdraw your consent, Google Analytics stops and its cookies are deleted.</p>
<h2>What else stays in your browser</h2><p>While the tab is open, its history remembers which shoes you saw first, so you see different ones when you reload, and the colours you picked. It isn’t a cookie, nobody else can read it, and it disappears when you close the tab.</p>
<p>Your browser also keeps a small script of ours that lets you install the site as an app. If you install it, your device stores a copy of the site’s own files (pages, 3D models and the pictures you’ve seen), so the app opens even when you’re offline. None of it is about you, and nobody else can read it. To remove it, clear this site’s data in your browser settings.</p>
<h2>Other sites</h2><p>Zellerfeld, Instagram and TikTok are links, not part of this page. They can only set their own cookies once you open them, and their own policies apply there.</p>
<h2>If this changes</h2><p>If we ever add something else that needs your consent, we’ll ask first. Nothing will start until you say yes.</p>${date}`,
  },
  notice: {
    title: 'Legal notice',
    html: () => `<h2>Who runs this site</h2>${who}
<h2>What this site does</h2><p>It shows the shoes designed by PRB. Our partner Zellerfeld Shoe Company Inc. (905 West Howard Lane, Building B, Suite 200, Austin, TX 78753, USA) prints, sells and ships them, and handles customer support. You don’t pay for anything on this site. Before you buy, read Zellerfeld’s ${a(LINKS.zfTerms, 'terms of use')} and ${a(LINKS.zfShipping, 'shipping policy')}.</p>
<h2>Prices</h2><p>The prices here are the ones shown on Zellerfeld. If they change, the price you see there when you order is the one that applies.</p>
<h2>Images</h2><p>The 3D models come from the production files, simplified for the web. Colours and surfaces may look different on your screen. The videos and photos are made with 3D software and artificial intelligence, and the people in them don’t exist.${real()}</p>
<h2>Intellectual property</h2><p>The shoe designs, names, logo, PRB typeface, texts and images belong to PRB. Zellerfeld, zellerFOAM, ZellerMesh and the Zellerfeld logo belong to Zellerfeld. Instagram is a trademark of Meta, and TikTok is a trademark of ByteDance.</p>
<h2>Links</h2><p>We don’t control the external sites we link to, and we aren’t responsible for their content.</p>
<h2>Governing law</h2><p>This site is governed by Italian law. If you’re a consumer, the protections and the courts of the country where you live still apply.</p>${date}`,
  },
  a11y: {
    title: 'Accessibility',
    html: () => `<p class="lead">This site moves a lot. It also has to work for people who don’t want to, or can’t, watch it move.</p>
<h2>What we aim for</h2><ul><li>Our target is WCAG 2.2, level AA.</li><li>Everything works with a keyboard, and you can always see where the focus is.</li><li>If your device is set to reduce motion, the site stays calm from the start. “Pause videos”, above the clips, also stops the colours and sizes that change on their own in Process.</li><li>Every 3D shoe also has its description and details in text. Every photo and video has a description for screen readers, which also says how it was made.</li><li>The PRB typeface is hard to read, so we only use it as decoration. The same words are always there in a readable typeface too.</li></ul>
<h2>What we checked</h2><ul><li>Automated test (axe-core, WCAG 2.2 levels A and AA) on 57 screens, at desktop and phone sizes: no errors found.</li><li>By hand: every section with the keyboard, reduced motion, text contrast over the 3D scenes, 400% zoom and a browser without 3D.</li><li>Not tested yet: screen readers, real phones, Safari and Firefox.</li></ul>
<h2>Known limits</h2><ul><li>3D scenes aren’t described movement by movement.</li><li>Videos have no sound and no audio description, only a short text description.</li></ul>
<h2>Something wrong?</h2><p>Write to ${mail} and tell us what you were doing and on which device. We’ll get back to you and fix it.</p><p class="date">Last check: ${OWNER.updated}.</p>`,
  },
};
