// Pagine legali, scritte su come funziona davvero il sito. Chi risponde e la mail arrivano da owner.js.
import { OWNER, LINKS } from './owner.js';
import { REAL } from './data.js';
// foto e video veri: quanti e di quali scarpe
const real = () => { const n = REAL.reduce((a, [k]) => a + k, 0), of = REAL.map(([, s]) => s).join(' and '); return n ? ` Only ${n === 1 ? 'one of them, a photo of' : `${n} of them, of`} ${of}, ${n === 1 ? 'is' : 'are'} real.` : ''; };
const a = (h, t) => `<a href="${h}" target="_blank" rel="noopener noreferrer">${t}</a>`;
const mail = `<a href="mailto:${OWNER.email}">${OWNER.email}</a>`;
const who = `<address>${OWNER.name}<br>Email: ${mail}</address>`;
const date = `<p class="date">Updated on ${OWNER.updated}.</p>`;

export const LEGAL = {
  privacy: {
    title: 'Privacy',
    html: () => `<p class="lead">In short: no accounts, no forms, no newsletter, no analytics, no cookies. We don’t collect data to profile you.</p>
<h2>Who handles your data</h2>${who}
<h2>What data, why, for how long</h2>
<table><thead><tr><th>Data</th><th>Why</th><th>Legal basis</th><th>How long</th></tr></thead><tbody>
<tr><td>Browsing data (IP address, browser, time)</td><td>Received by the hosting provider to show and protect the site</td><td>Legitimate interest (Art. 6.1.f GDPR)</td><td>As set by the hosting provider</td></tr>
<tr><td>Messages you send us, by email, Instagram or TikTok</td><td>Answering you</td><td>Pre-contractual steps or legitimate interest (Art. 6.1.b and 6.1.f GDPR)</td><td>Up to 12 months after the answer, unless the law requires more</td></tr>
</tbody></table>
<h2>Who else sees them</h2>
<ul><li><strong>Hosting:</strong> ${OWNER.hosting}. Data may go to the United States, under the safeguards of Articles 45 and 46 GDPR.</li>
<li><strong>Zellerfeld:</strong> the “Buy” button opens our partner’s site. Order, payment, measurements and shipping are handled there by Zellerfeld Shoe Company Inc., as an independent controller. We never see your payment data. ${a(LINKS.zfPrivacy, 'Zellerfeld privacy policy')}.</li>
<li><strong>Instagram and TikTok:</strong> here you only find links. They receive nothing until you open one, then their own rules apply: ${a('https://privacycenter.instagram.com/policy', 'Instagram')}, ${a('https://www.tiktok.com/legal/page/eea/privacy-policy/en', 'TikTok')}.</li></ul>
<p>The “Share” buttons load nothing from other companies: on a phone they open its own sharing menu, on a computer they copy a link. What happens next depends on the app you choose.</p>
<h2>Your rights</h2><p>You can ask for access, correction, deletion, restriction, portability, and you can object (Articles 15 to 22 GDPR). Write to ${mail}. If you think something is wrong you can contact the ${a('https://www.garanteprivacy.it', 'Italian data protection authority')} or the one in your country.</p>
<h2>Automated decisions</h2><p>None.</p>${date}`,
  },
  cookies: {
    title: 'Cookies',
    html: () => `<p class="lead">This site uses no cookies. That’s why there’s no banner asking you about them.</p>
<h2>What stays in your browser</h2><p>While the tab is open, its history remembers which shoes you saw first, so that the next time you load the page they change, and the colours you picked. It’s not a cookie, nobody else reads it, and it’s gone when you close the tab.</p>
<p>Your browser also keeps a small script of ours, the one that lets you install the site as an app. If you do install it, your device stores a copy of the site’s own files (pages, 3D models, the pictures you’ve seen), so the app opens even without a connection. There’s nothing about you in there and nobody else reads it. To remove it, clear the data of this site in your browser settings.</p>
<h2>Other sites</h2><p>Zellerfeld, Instagram and TikTok are links, not pieces of this page: they can use their own cookies only once you open them, and their own rules apply there.</p>
<h2>If this changes</h2><p>If one day we add something that needs your consent, we’ll ask first and nothing will start before your yes.</p>${date}`,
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
<h2>What we checked</h2><ul><li>Automatic test (axe-core, WCAG 2.2 levels A and AA) on 53 screens, at desktop and phone size: no errors found.</li><li>By hand: every section from the keyboard, reduced motion, the contrast of the text over the 3D scenes, 400% zoom, a browser without 3D.</li><li>Not tested yet: screen readers, real phones, Safari and Firefox.</li></ul>
<h2>Known limits</h2><ul><li>3D scenes are not described movement by movement.</li><li>Videos have no sound and no audio description: there is a short description.</li></ul>
<h2>Something wrong?</h2><p>Write to ${mail}: what you were doing, on which device. We’ll answer and fix it.</p><p class="date">Last check: ${OWNER.updated}.</p>`,
  },
};
