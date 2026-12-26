// Testi legali. I dati del titolare arrivano da owner.js. Bozza accurata, da far leggere a un professionista prima del lancio.
import { OWNER, LINKS } from './owner.js';
import { PRICE_DATE } from './data.js';
const ph = (s) => (/^\[.*\]$/.test(s) ? `<mark class="ph">${s}</mark>` : s);
const a = (h, t) => `<a href="${h}" target="_blank" rel="noopener noreferrer">${t}</a>`;
const who = () => `<address>${ph(OWNER.name)}<br>${ph(OWNER.address)}<br>Email: ${ph(OWNER.email)}<br>VAT number: ${ph(OWNER.vat)}</address>`;
const date = `<p class="date">Updated on ${OWNER.updated}.</p>`;

export const LEGAL = {
  privacy: {
    title: 'Privacy',
    html: () => `<p class="lead">In short: this site has no accounts, forms, newsletter or analytics. We don’t collect data to profile you.</p>
<h2>Who handles your data</h2>${who()}
<h2>What data, why, for how long</h2>
<table><thead><tr><th>Data</th><th>Why</th><th>Legal basis</th><th>How long</th></tr></thead><tbody>
<tr><td>Browsing data (IP address, browser, time)</td><td>Received by the hosting provider to show and protect the site</td><td>Legitimate interest (Art. 6.1.f GDPR)</td><td>As set by the hosting provider</td></tr>
<tr><td>Cookie choice</td><td>Remembering what you decided</td><td>Service you asked for (Art. 122 Italian Privacy Code)</td><td>In your browser, 6 months or until you delete it</td></tr>
<tr><td>Messages you send us, by email or Instagram</td><td>Answering you</td><td>Pre-contractual steps or legitimate interest (Art. 6.1.b and 6.1.f GDPR)</td><td>Up to 12 months after the answer, unless the law requires more</td></tr>
</tbody></table>
<h2>Who else sees them</h2>
<ul><li><strong>Hosting:</strong> ${OWNER.hosting}. Data may go to the United States, under the safeguards of Articles 45 and 46 GDPR.</li>
<li><strong>Zellerfeld:</strong> when you press “Buy” you leave this site. Order, payment, measurements and shipping are handled by Zellerfeld Shoe Company Inc. as an independent controller. We never see your payment data. ${a(LINKS.zfPrivacy, 'Zellerfeld privacy policy')}.</li>
<li><strong>Instagram:</strong> only if you agree to show the profile inside the site, Meta Platforms Ireland Ltd receives your IP address and uses its own cookies. ${a('https://privacycenter.instagram.com/policy', 'Instagram privacy policy')}.</li></ul>
<h2>Your rights</h2><p>You can ask for access, correction, deletion, restriction, portability, and you can object (Articles 15 to 22 GDPR). You can withdraw consent at any time from “Cookie preferences” at the bottom of the site. Write to ${ph(OWNER.email)}. If you think something is wrong you can contact the ${a('https://www.garanteprivacy.it', 'Italian data protection authority')} or the one in your country.</p>
<h2>Automated decisions</h2><p>None.</p>${date}`,
  },
  cookies: {
    title: 'Cookies',
    html: () => `<p class="lead">The site works without profiling cookies. It uses your browser’s storage to remember one thing: your cookie choice.</p>
<h2>Technical, always on</h2><table><thead><tr><th>Name</th><th>What it does</th><th>Duration</th></tr></thead><tbody>
<tr><td><code>prb.consent</code></td><td>Remembers your cookie choice</td><td>6 months</td></tr></tbody></table>
<p>It lives in your browser’s local storage and nobody else reads it.</p>
<h2>Instagram, only with your yes</h2><p>If you accept, the site shows the @prb.footwear profile inside an Instagram frame. From then on Meta Platforms Ireland Ltd may use its own cookies, profiling ones included. ${a('https://privacycenter.instagram.com/policies/cookies/', 'List and duration of Meta’s cookies')}.</p>
<h2>Changing your mind</h2><p><button type="button" class="linkish" data-consent-open>Open cookie preferences</button>. The link is always at the bottom of the site too. Closing the banner with the X counts as a no. We ask again after 6 months, or sooner if something important changes.</p>${date}`,
  },
  notice: {
    title: 'Legal notice',
    html: () => `<h2>Who runs this site</h2>${who()}<p>Certified email (PEC): ${ph(OWNER.pec)}<br>Company register: ${ph(OWNER.register)}</p>
<h2>What this site does</h2><p>It’s a showcase. You don’t buy here: every purchase happens on Zellerfeld, which sells, makes, ships and supports. Seller: Zellerfeld Shoe Company Inc., 905 West Howard Lane, Building B, Suite 200, Austin, TX 78753, USA. Before buying, read their ${a(LINKS.zfTerms, 'terms of sale')} and ${a(LINKS.zfShipping, 'shipping policy')}.</p>
<h2>Prices</h2><p>The prices shown are the Zellerfeld ones on ${PRICE_DATE}. They can change. The one that counts is the one Zellerfeld shows when you order.</p>
<h2>Images</h2><p>The 3D models come from the production files, lightened for the web. Colours and surfaces may look different on your screen. Images and videos generated or edited with artificial intelligence are labelled as such. The people in them don’t exist.</p>
<h2>Intellectual property</h2><p>Shoe designs, names, logo, the PRB typeface, texts and images belong to PRB. Zellerfeld, zellerFOAM and the related logo belong to Zellerfeld. Instagram is a trademark of Meta.</p>
<h2>Links</h2><p>We don’t control the external sites we link to and we’re not responsible for their content.</p>
<h2>Governing law</h2><p>Italian law. If you are a consumer, the rights and the court of the country where you live still apply.</p>${date}`,
  },
  a11y: {
    title: 'Accessibility',
    html: () => `<p class="lead">This site moves a lot. It also has to work for people who don’t want to, or can’t, watch it move.</p>
<h2>What we aim for</h2><ul><li>Target: WCAG 2.2, level AA.</li><li>Everything works from the keyboard, with a visible focus.</li><li>If your system asks for reduced motion, the site starts calm.</li><li>Every 3D shoe has a description and its data in text.</li><li>The PRB typeface is hard to read, so it’s decorative only: the same text is always there in a readable one too.</li></ul>
<h2>What we checked</h2><ul><li>Automatic test (axe-core, WCAG 2.2 levels A and AA) on 41 screens, at desktop and phone size: no errors found.</li><li>By hand: every section from the keyboard, reduced motion, the contrast of the text over the 3D scenes, 400% zoom, a browser without 3D.</li><li>Not tested yet: screen readers, real phones, Safari and Firefox.</li></ul>
<h2>Known limits</h2><ul><li>3D scenes are not described movement by movement.</li><li>Videos have no sound and no audio description: there is a short description.</li><li>The Instagram frame depends on Instagram.</li></ul>
<h2>Something wrong?</h2><p>Write to ${ph(OWNER.email)}: what you were doing, on which device. We’ll answer and fix it.</p><p class="date">Last check: ${OWNER.updated}.</p>`,
  },
};
