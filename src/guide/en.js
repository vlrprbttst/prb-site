// Le guide: pagine a parte, in /guides/, per chi arriva cercando su Google. Non stanno nel menu ne' nella home. Si vedono uguali per tutti, persone e robot.
// Accese o spente: GUIDES in src/strata/owner.js. Le costruisce tools/guide.mjs, aspetto in guide.css.
// pic = la foto in alto (scarpa, colore), shoes = le scarpe in fondo. Nei testi: [JA1PUR](ja1pur) apre quella scarpa; {ja1pur} e' il suo prezzo di adesso, preso dal catalogo, {ja1pur+marrak3ch} quello di tutte e due ("€189 each"); [1] e' la fonte numero 1 dell'elenco. Regole dei testi: noi disegniamo, tutto il resto lo fa Zellerfeld.
// Una guida nuova: si aggiunge qui. day = quando e' uscita, seen = quando sono stati ricontrollati i fatti
export const INDEX = {
  title: '3D Printed Shoes: Guides and Straight Answers | PRB Footwear',
  desc: 'Short guides to 3D printed shoes from the people who design them: what they cost, how they wear, and what geta are.',
  h1: 'Guides', lead: '3D printed shoes, explained by people who design them.',
};
export const WORDS = { guides: 'Guides', shoes: 'The shoes', sources: 'Sources', more: 'More guides', see: 'See all the shoes', checked: 'Last checked on', skip: 'Skip to content', home: 'home' };
export const GUIDES_EN = [
  {
    id: '3d-printed-geta', day: '2026-12-28', seen: '2026-12-28', pic: ['tokyo2-geta', 'lilac'], shoes: ['tokyo2-geta', 'tokyo2-setta'],
    title: '3D Printed Geta Sandals: What They Are, How to Wear Them',
    desc: 'What geta are, what the two teeth are for, how they differ from zori and setta, and what changes when a geta is 3D printed instead of carved.',
    short: 'What they are, what the teeth are for, how to walk in them.',
    h1: '3D printed geta sandals',
    lead: 'Geta are Japan’s raised sandals: a flat base, a strap between the toes and two supports underneath. They’ve been made of wood for centuries. Now they can be printed too.',
    parts: [
      ['What are geta?', `<p>Geta are traditional Japanese sandals, usually made of wood. The base is called the <i lang="ja-Latn">dai</i>. The strap, or <i lang="ja-Latn">hanao</i>, runs between the big toe and the second toe. Underneath are the <i lang="ja-Latn">ha</i>, or teeth. Most geta have two.</p>
<p>They have a long history. Picture scrolls show people wearing geta as early as the 10th century, and in 1955, the peak year, Japan made 93 million pairs. [1]</p>`],
      ['What are the two teeth for?', `<p>They lift your feet off the ground and keep them clean and dry. [2] On pavement, wooden teeth also make a sharp clack. Japanese has a word for that sound: <i lang="ja-Latn">karankoron</i>. [3]</p>`],
      ['Geta, zori and setta: what’s the difference?', `<table><thead><tr><td></td><th scope="col">Sole</th><th scope="col">Made of</th><th scope="col">Good to know</th></tr></thead><tbody>
<tr><th scope="row">Geta</th><td>Raised on teeth</td><td>Wood, with a fabric strap</td><td>Casual. The classic match for a yukata, the light summer kimono. [2]</td></tr>
<tr><th scope="row">Zori</th><td>Flat</td><td>Straw, or softer materials such as cork</td><td>The formal choice with a kimono. [2]</td></tr>
<tr><th scope="row">Setta</th><td>Flat</td><td>Woven bamboo sheath on top, leather underneath</td><td>A type of zori that goes back to the Edo period (1603 to 1867). [1]</td></tr></tbody></table>`],
      ['How do you wear geta?', `<p>Traditional geta don’t fit like flip-flops. Three things to know: [4]</p>
<ul><li>Don’t push your foot all the way forward. Leave enough room between the strap and your toes for the tip of your little finger.</li><li>Let your heel hang two or three centimetres off the back. It’s meant to.</li><li>Step from toe to heel, with shorter strides than usual.</li></ul>`],
      ['What changes when geta are 3D printed?', `<p>Mostly the material. Instead of wood you get a flexible foam, softer underfoot and far quieter. If you love the clack, you’ll miss it.</p>
<p>The surface changes too, because the pattern can be part of the print. On our [TOKYO2 GETA](tokyo2-geta), that means wood grain and seigaiha, the traditional Japanese wave pattern.</p>
<p>And each pair is made for one person. Zellerfeld, our printing partner, prints to order in standard sizes or a custom fit.</p>`],
      ['Can you 3D print geta at home?', `<p>Yes, and there are plenty of files online. If you plan to walk in them, use a flexible filament such as TPU: rigid ones like PLA can crack under your weight. [5] Print a small test piece first to check the size.</p>`],
    ],
    intro: 'TOKYO2 GETA stands on two <i lang="ja-Latn">ha</i>, with a sculptural strap and a protective toe cover. TOKYO2 SETTA brings the same strap and toe cover down to a low platform.',
    sources: [['Traditional Footwear, Nipponia no. 21, Web Japan', 'https://web-japan.org/nipponia/nipponia21/en/topic/index02.html'], ['Geta and Zōri: Traditional Japanese Footwear, Nippon.com', 'https://www.nippon.com/en/articles/-/14004'], ['Geta (footwear), Wikipedia', 'https://en.wikipedia.org/wiki/Geta_(footwear)'], ['How to Properly Wear Geta, All About Japan', 'https://allabout-japan.com/en/article/3830/'], ['How to 3D Print Clogs, Snapmaker', 'https://www.snapmaker.com/blog/3d-printed-clogs/']],
  },
  {
    id: 'how-much-do-3d-printed-shoes-cost', day: '2026-12-28', seen: '2026-12-28', pic: ['ja1pur-slide', 'oat'], shoes: ['ja1pur-slide', 'ja1pur', 'marrak3ch'],
    title: 'How Much Do 3D Printed Shoes Cost? Real Prices Compared',
    desc: 'Most 3D printed shoes cost between €119 and €189. What you pay for slides and sneakers, what’s included, and whether printing your own is cheaper.',
    short: 'Real prices, what they include, and whether printing your own is cheaper.',
    h1: 'How much do 3D printed shoes cost?',
    lead: 'Most cost between €119 and €189. That’s where about three in four of the shoes on Zellerfeld’s homepage sat when we counted all 123 of them on 28 December 2026. The cheapest was €99, the most expensive €349.',
    parts: [
      ['How much are slides and sneakers?', `<p>Slides are usually the cheapest way in. Ours, the [JA1PUR SLIDE](ja1pur-slide), is {ja1pur-slide}. Our slip-on sneakers, [JA1PUR](ja1pur) and [MARRAK3CH](marrak3ch), are {ja1pur+marrak3ch}.</p>
<p>The big brands are in the same range. adidas launched its 3D printed Climacool at €140 in May 2025. [1] Nike’s Air Max 1000 was listed at €179 on Zellerfeld in December 2026. [2]</p>`],
      ['What’s included in the price?', `<p>Zellerfeld prints and sells our shoes, and the price covers more than the pair:</p>
<ul><li><b>The fit.</b> Standard sizes, or a custom fit if you scan your feet with your phone after ordering. [3]</li><li><b>A second chance.</b> If the fit is off, their Perfect Fit Guarantee covers a reprint with an updated fit. [2]</li><li><b>Shipping.</b> Free in the EU and the US. Elsewhere it’s a flat $20, and customs duties may apply. [4]</li></ul>`],
      ['Why aren’t they cheaper?', `<p>Because printing is slow. A mould turns out a sole in minutes. A printer builds the shoe line by line, and that takes hours.</p>
<p>The upside: nothing is made until someone orders it, so there’s no pile of unsold shoes at the end of the season.</p>`],
      ['Is it cheaper to print your own?', `<p>In materials, yes. In time, no. Snapmaker published the numbers for a pair of clogs printed at home, charms included: 790 grams of filament and almost 52 hours of printing. [5] That’s before the printer, the failed attempts and the evening you’ll lose to settings.</p>`],
    ],
    sources: [['Adidas Launches 3D Printed Climacool Slip-On Globally Today, 3DPrint.com', 'https://3dprint.com/317290/adidas-launches-3d-printed-climacool-slip-on-globally-today/'], ['Zellerfeld, homepage seen on 28 December 2026', 'https://www.zellerfeld.com/'], ['How to scan your feet, Zellerfeld', 'https://www.zellerfeld.com/pages/how-to-scan-your-feet'], ['Shipping Policy, Zellerfeld', 'https://www.zellerfeld.com/policies/shipping-policy'], ['How to 3D Print Clogs, Snapmaker', 'https://www.snapmaker.com/blog/3d-printed-clogs/']],
  },
  {
    id: 'are-3d-printed-shoes-any-good', day: '2026-12-28', seen: '2026-12-28', pic: ['marrak3ch', 'stone'], shoes: ['ja1pur', 'marrak3ch', 'ja1pur-slide'],
    title: 'Are 3D Printed Shoes Any Good? Comfort, Wear and Washing',
    desc: 'An honest answer from people who design them: how 3D printed shoes feel, how long they last, whether you can wash them, and when to wear something else.',
    short: 'How they feel, how long they last, and when to wear something else.',
    h1: 'Are 3D printed shoes any good?',
    lead: 'For everyday wear, yes. They’re soft, flexible and machine washable. We design them, so you’d expect us to say that. Here’s the longer answer, including what nobody can promise you yet.',
    parts: [
      ['What do they feel like?', `<p>Softer than they look. Ours are printed in zellerFOAM, Zellerfeld’s flexible TPU, and it’s the only material in the whole shoe.</p>
<p>The design matters as much as the material. Densely printed areas hold their shape, open ones give. Two pairs in the same foam can feel nothing alike.</p>`],
      ['How long do 3D printed shoes last?', `<p>There’s no solid number yet. We looked for an independent, long-distance test of fully printed shoes and came up empty.</p>
<p>There are clues, though. In a 2026 lab study, researchers rubbed printed samples against sandpaper, and the denser ones wore down less. [1] Useful if you design soles, but sandpaper isn’t a pavement.</p>
<p>Zellerfeld, who print ours, say they’re suitable for everyday wear. [2]</p>`],
      ['Can you wash them?', '<p>Yes, they’re machine washable.</p>'],
      ['Are they waterproof?', '<p>Don’t count on it. [MARRAK3CH](marrak3ch) alone has 34 vents, which is lovely in July and less so in a downpour.</p>'],
      ['Will they fit?', `<p>Order your usual size: US men’s, US women’s, UK or EU, half sizes included. For a custom fit, scan your feet with your phone after ordering. If the pair still isn’t right, send Zellerfeld your fit feedback and they’ll reprint it with an updated fit.</p>`],
      ['When should you wear something else?', `<p>For sport. Ours are everyday shoes, not running shoes.</p>
<p>And when you’re in a hurry. Each pair is printed after you order it, so allow about 7 to 10 days.</p>`],
    ],
    sources: [['Effects of gyroid lattice relative density on wear and mechanical performance of 3D printed TPU and flexible nylon for footwear, iScience, 2026', 'https://www.cell.com/iscience/fulltext/S2589-0042(26)01243-5'], ['Is the footwear suitable for everyday wear?, Zellerfeld', 'https://help.zellerfeld.com/hc/en-us/articles/40256093463057-Is-the-footwear-suitable-for-everyday-wear']],
  },
];
