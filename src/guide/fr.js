// Le guide in francese. Stesso tono e stesse parole di src/strata/lang/fr.js: si da' del voi, spazio che non va a capo prima di ? ! ; : e dentro « ». Foto, date e fonti stanno in en.js
export default {
  index: {
    title: 'Chaussures imprimées en 3D : guides et réponses claires | PRB Footwear',
    desc: 'Des guides courts sur les chaussures et les baskets imprimées en 3D, par ceux qui les dessinent : leur prix, leur confort, leur durée de vie, et ce que sont les geta.',
    h1: 'Guides', lead: 'Les chaussures imprimées en 3D, expliquées par ceux qui les dessinent.',
  },
  words: { shoes: 'Les modèles', sources: 'Sources', source: 'Source {n}', more: 'À lire aussi', see: 'Voir tous les modèles', checked: 'Dernière vérification : {date}.', range: 'de {a} à {b}' },
  '3d-printed-geta': {
    title: 'Sandales geta imprimées en 3D : origine et façon de les porter',
    desc: 'Ce que sont les geta, à quoi servent leurs deux dents, ce qui les distingue des zori et des setta, et ce qui change quand on les imprime en 3D au lieu de les tailler dans le bois.',
    short: 'Ce que c’est, à quoi servent les dents, comment marcher avec.',
    h1: 'Sandales geta imprimées en 3D',
    lead: 'Les geta sont les sandales surélevées du Japon : une base plate, une lanière entre les orteils et deux supports en dessous. On les fait en bois depuis des siècles. Aujourd’hui, on peut aussi les imprimer.',
    parts: [
      ['Que sont les geta ?', `<p>Les geta sont des sandales japonaises traditionnelles, le plus souvent en bois. La base s’appelle le <i lang="ja-Latn">dai</i>. La lanière, ou <i lang="ja-Latn">hanao</i>, passe entre le gros orteil et le deuxième. En dessous se trouvent les <i lang="ja-Latn">ha</i>, les dents. La plupart des geta en ont deux.</p>
<p>Leur histoire est longue. Des rouleaux peints montrent des gens chaussés de geta dès le X<sup>e</sup> siècle, et en 1955, année record, le Japon en a fabriqué 93 millions de paires. [1]</p>`],
      ['À quoi servent les deux dents ?', `<p>Elles surélèvent les pieds, qui restent propres et au sec. [2] Et sur le trottoir, le bois claque. Le japonais a même un mot pour ce bruit : <i lang="ja-Latn">karankoron</i>. [3]</p>`],
      ['Geta, zori, setta : quelle différence ?', `<table><thead><tr><td></td><th scope="col">Semelle</th><th scope="col">Matière</th><th scope="col">Usage et origine</th></tr></thead><tbody>
<tr><th scope="row">Geta</th><td>Surélevée par des dents</td><td>Bois, avec une lanière en tissu</td><td>Décontractées. Elles vont de pair avec le yukata, le kimono léger d’été. [2]</td></tr>
<tr><th scope="row">Zori</th><td>Plate</td><td>Paille, ou matières plus souples comme le liège</td><td>Le choix habillé avec un kimono. [2]</td></tr>
<tr><th scope="row">Setta</th><td>Plate</td><td>Gaine de bambou tressée dessus, cuir dessous</td><td>Un type de zori qui remonte à l’époque d’Edo (1603 à 1867). [1]</td></tr></tbody></table>`],
      ['Comment porter des geta ?', `<p>Les geta traditionnelles ne se chaussent pas comme des tongs. Trois choses à savoir : [4]</p>
<ul><li>N’enfoncez pas le pied jusqu’au bout. Entre la lanière et vos orteils, gardez la place de glisser le bout du petit doigt.</li><li>Laissez le talon dépasser de deux ou trois centimètres à l’arrière. C’est voulu.</li><li>Posez d’abord la pointe, puis le talon, à pas plus courts que d’habitude.</li></ul>`],
      ['Qu’est-ce qui change avec l’impression 3D ?', `<p>La matière, surtout. Le bois laisse place à une mousse souple, plus douce sous le pied et bien plus silencieuse. Si vous aimez le claquement, il vous manquera.</p>
<p>La surface change aussi, car le motif peut faire partie de l’impression. Sur la [TOKYO2 GETA](tokyo2-geta), ce sont les veines du bois et le seigaiha, le motif de vagues traditionnel japonais.</p>
<p>Et chaque paire est faite pour une seule personne. Zellerfeld, notre partenaire d’impression, l’imprime à la commande, en pointure standard ou sur mesure.</p>`],
      ['Peut-on imprimer des geta chez soi ?', `<p>Oui, et les fichiers ne manquent pas en ligne. Pour marcher avec, prenez un filament souple comme le TPU : les filaments rigides, comme le PLA, peuvent se fendre sous votre poids. [5] Commencez par imprimer une petite pièce d’essai pour vérifier la pointure.</p>`],
    ],
    intro: 'La TOKYO2 GETA repose sur deux <i lang="ja-Latn">ha</i>, avec une lanière sculpturale et un pare-orteils. La TOKYO2 SETTA reprend la même lanière et le même pare-orteils sur une plateforme basse.',
  },
  'how-much-do-3d-printed-shoes-cost': {
    title: 'Combien coûtent les chaussures imprimées en 3D ? Le prix expliqué',
    desc: 'Nos claquettes imprimées en 3D coûtent {slides} et nos sneakers {sneakers}. Ce que le prix comprend, pourquoi il n’est pas plus bas, et si imprimer les siennes revient moins cher.',
    short: 'Le prix des nôtres, ce qu’il comprend, et si imprimer les siennes revient moins cher.',
    h1: 'Combien coûtent les chaussures imprimées en 3D ?',
    lead: 'Nos claquettes coûtent {slides}. Nos sneakers, {sneakers}. Voici ce que vous payez.',
    parts: [
      ['Que comprend le prix ?', `<p>Zellerfeld imprime et vend nos chaussures, et le prix ne couvre pas que la paire :</p>
<ul><li><b>Le chaussant.</b> Des pointures standard, ou du sur-mesure si vous scannez vos pieds avec votre téléphone après la commande. [1]</li><li><b>Une seconde chance.</b> Si le chaussant ne convient pas, leur garantie Perfect Fit couvre une réimpression avec un chaussant corrigé. [2]</li><li><b>La livraison.</b> Gratuite dans l’UE et aux États-Unis. Ailleurs, c’est un forfait de 20 dollars américains, et des droits de douane peuvent s’y ajouter. [3]</li></ul>`],
      ['Pourquoi ne sont-elles pas moins chères ?', `<p>Parce qu’imprimer prend du temps. Un moule sort une semelle en quelques minutes. Une imprimante construit la chaussure ligne par ligne, et il lui faut des heures.</p>
<p>L’avantage : rien n’est fabriqué avant d’être commandé. Pas de montagne d’invendus en fin de saison.</p>`],
      ['Est-ce moins cher de les imprimer soi-même ?', `<p>En matière, oui. En temps, non. Snapmaker a publié les chiffres d’une paire de sabots imprimée à la maison, breloques comprises : 790 grammes de filament et près de 52 heures d’impression. [4] Et c’est sans compter l’imprimante, les essais ratés et la soirée passée dans les réglages.</p>`],
    ],
  },
  'are-3d-printed-shoes-any-good': {
    title: 'Que valent les chaussures imprimées en 3D ? Confort, usure, lavage',
    desc: 'La réponse honnête de ceux qui les dessinent : le confort des chaussures imprimées en 3D, leur durée de vie, leur lavage, et les jours où mieux vaut porter autre chose.',
    short: 'Leur confort, leur durée de vie, et les jours où mieux vaut porter autre chose.',
    h1: 'Que valent les chaussures imprimées en 3D ?',
    lead: 'Au quotidien, elles valent le coup. Elles sont douces, souples et passent en machine. C’est nous qui les dessinons, vous vous attendiez donc sûrement à cette réponse. Voici la version longue, y compris ce que personne ne peut encore vous promettre.',
    parts: [
      ['Que ressent-on au pied ?', `<p>Plus de douceur qu’on ne l’imagine. Les nôtres sont imprimées en zellerFOAM, le TPU souple de Zellerfeld, et c’est la seule matière de toute la chaussure.</p>
<p>Le dessin compte autant que la matière. Les zones denses gardent leur forme, les zones ajourées cèdent. Avec la même mousse, deux paires peuvent donner des sensations très différentes.</p>`],
      ['Combien de temps durent les chaussures imprimées en 3D ?', `<p>Il n’existe pas encore de chiffre solide. Nous avons cherché un test indépendant, sur longue distance, de chaussures entièrement imprimées. Nous n’en avons trouvé aucun.</p>
<p>Il y a tout de même des indices. Dans une étude de laboratoire de 2026, des chercheurs ont frotté des échantillons imprimés sur du papier de verre : les plus denses se sont moins usés. [1] Utile quand on dessine des semelles, mais le papier de verre n’est pas un trottoir.</p>
<p>Zellerfeld, qui imprime les nôtres, indique qu’elles conviennent à un usage quotidien. [2]</p>`],
      ['Peut-on les laver ?', '<p>Oui, elles passent en machine.</p>'],
      ['Sont-elles imperméables ?', '<p>N’y comptez pas. À elle seule, la [MARRAK3CH](marrak3ch) a 34 ouvertures : un bonheur en plein été, un peu moins sous une averse.</p>'],
      ['Est-ce qu’elles m’iront ?', `<p>Commandez votre pointure habituelle : US homme, US femme, UK ou EU, demi-pointures comprises. Pour du sur-mesure, scannez vos pieds avec votre téléphone après la commande. Si la paire ne va toujours pas, dites à Zellerfeld ce qui cloche : ils la réimpriment avec un chaussant corrigé.</p>`],
      ['Quand vaut-il mieux porter autre chose ?', `<p>Pour le sport. Les nôtres sont faites pour tous les jours, pas pour courir.</p>
<p>Et quand le temps presse. Zellerfeld imprime chaque paire après votre commande : comptez 7 à 10 jours environ.</p>`],
    ],
  },
};
