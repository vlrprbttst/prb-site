// Le guide in spagnolo. Stesso tono e stesse parole di src/strata/lang/es.js: neutro, si da' del tu. Foto, date e fonti stanno in en.js
export default {
  index: {
    title: 'Zapatos impresos en 3D: guías y respuestas claras | PRB Footwear',
    desc: 'Guías breves sobre zapatos y zapatillas impresos en 3D, escritas por quienes los diseñan: cuánto cuestan, cómo se sienten, cuánto duran y qué son las geta.',
    h1: 'Guías', lead: 'Los zapatos impresos en 3D, explicados por quienes los diseñan.',
  },
  words: { shoes: 'Los modelos', sources: 'Fuentes', source: 'Fuente {n}', more: 'Más guías', see: 'Ver todos los modelos', checked: 'Última revisión: {date}.', range: 'entre {a} y {b}' },
  '3d-printed-geta': {
    title: 'Sandalias geta impresas en 3D: qué son y cómo se usan',
    desc: 'Qué son las geta, para qué sirven sus dos dientes, en qué se diferencian de las zori y las setta, y qué cambia cuando se imprimen en 3D en vez de tallarse en madera.',
    short: 'Qué son, para qué sirven los dientes y cómo se camina con ellas.',
    h1: 'Sandalias geta impresas en 3D',
    lead: 'Las geta son las sandalias elevadas de Japón: una base plana, una tira entre los dedos y dos soportes debajo. Durante siglos se han hecho de madera. Ahora también se pueden imprimir.',
    parts: [
      ['¿Qué son las geta?', `<p>Las geta son unas sandalias tradicionales japonesas, normalmente de madera. La base se llama <i lang="ja-Latn">dai</i>. La tira, o <i lang="ja-Latn">hanao</i>, pasa entre el dedo gordo y el segundo dedo. Debajo están los <i lang="ja-Latn">ha</i>, los dientes. La mayoría de las geta tiene dos.</p>
<p>Su historia viene de lejos. Hay rollos ilustrados que muestran a gente con geta ya en el siglo X, y en 1955, el año récord, Japón fabricó 93 millones de pares. [1]</p>`],
      ['¿Para qué sirven los dos dientes?', `<p>Levantan los pies del suelo y los mantienen limpios y secos. [2] Además, sobre el pavimento, la madera hace un clac muy característico. En japonés hay una palabra para ese sonido: <i lang="ja-Latn">karankoron</i>. [3]</p>`],
      ['Geta, zori y setta: ¿en qué se diferencian?', `<table><thead><tr><td></td><th scope="col">Suela</th><th scope="col">Material</th><th scope="col">Uso y origen</th></tr></thead><tbody>
<tr><th scope="row">Geta</th><td>Elevada sobre dientes</td><td>Madera, con tira de tela</td><td>Informales. La pareja clásica de la yukata, el kimono ligero de verano. [2]</td></tr>
<tr><th scope="row">Zori</th><td>Plana</td><td>Paja, o materiales más blandos, como el corcho</td><td>La opción formal para llevar con kimono. [2]</td></tr>
<tr><th scope="row">Setta</th><td>Plana</td><td>Vaina de bambú trenzada por arriba y cuero por abajo</td><td>Un tipo de zori que se remonta al período Edo (1603 a 1867). [1]</td></tr></tbody></table>`],
      ['¿Cómo se usan las geta?', `<p>Las geta tradicionales no se calzan como unas chanclas. Tres cosas que conviene saber: [4]</p>
<ul><li>No metas el pie hasta el fondo. Entre la tira y los dedos debe caber la punta del meñique de la mano.</li><li>Deja que el talón sobresalga dos o tres centímetros por detrás. Así es como van.</li><li>Apoya primero la punta y después el talón, con pasos más cortos de lo habitual.</li></ul>`],
      ['¿Qué cambia cuando se imprimen en 3D?', `<p>Sobre todo, el material. En lugar de madera hay una espuma flexible, más blanda bajo el pie y mucho más silenciosa. Si te gusta el clac, lo echarás de menos.</p>
<p>También cambia la superficie, porque el dibujo puede formar parte de la propia impresión. En nuestra [TOKYO2 GETA](tokyo2-geta), el dibujo lo ponen la veta de la madera y el seigaiha, el patrón de olas tradicional japonés.</p>
<p>Y cada par se hace para una sola persona. Zellerfeld, nuestro socio de impresión, lo imprime bajo pedido, en tallas estándar o con un ajuste a medida.</p>`],
      ['¿Se pueden imprimir unas geta en casa?', `<p>Sí, y en internet hay archivos de sobra. Si piensas caminar con ellas, usa un filamento flexible, como el TPU: los rígidos, como el PLA, pueden partirse con tu peso. [5] Antes, imprime una pequeña pieza de prueba para comprobar la talla.</p>`],
    ],
    intro: 'TOKYO2 GETA se apoya en dos <i lang="ja-Latn">ha</i>, con una tira escultórica y una puntera protectora. TOKYO2 SETTA lleva la misma tira y la misma puntera a una plataforma baja.',
  },
  'how-much-do-3d-printed-shoes-cost': {
    title: '¿Cuánto cuestan los zapatos impresos en 3D? Precio y qué incluye',
    desc: 'Nuestras slides impresas en 3D cuestan {slides} y nuestras sneakers, {sneakers}. Qué incluye el precio, por qué no es más bajo y si sale más barato imprimirlos en casa.',
    short: 'Cuánto cuestan los nuestros, qué incluye el precio y si sale más barato imprimirlos en casa.',
    h1: '¿Cuánto cuestan los zapatos impresos en 3D?',
    lead: 'Nuestras slides cuestan {slides}. Nuestras sneakers, {sneakers}. Esto es lo que pagas.',
    parts: [
      ['¿Qué incluye el precio?', `<p>Zellerfeld imprime y vende nuestros zapatos, y el precio cubre algo más que el par:</p>
<ul><li><b>El ajuste.</b> Tallas estándar, o un ajuste a medida si escaneas tus pies con el teléfono después de hacer el pedido. [1]</li><li><b>Una segunda oportunidad.</b> Si no te quedan bien, su garantía Perfect Fit cubre una nueva impresión con el ajuste corregido. [2]</li><li><b>El envío.</b> Gratis en la UE y en Estados Unidos. En los demás países hay una tarifa fija de 20 dólares, y es posible que tengas que pagar aduana. [3]</li></ul>`],
      ['¿Por qué no son más baratos?', `<p>Porque imprimir lleva tiempo. Un molde saca una suela en minutos. Una impresora construye el zapato línea a línea, y eso son horas.</p>
<p>La parte buena: no se fabrica nada hasta que alguien lo pide, así que al final de la temporada no queda una montaña de zapatos sin vender.</p>`],
      ['¿Sale más barato imprimirlos en casa?', `<p>En material, sí. En tiempo, no. Snapmaker publicó los números de un par de zuecos impresos en casa, adornos incluidos: 790 gramos de filamento y casi 52 horas de impresión. [4] Y eso sin contar la impresora, los intentos fallidos y la tarde que se te irá en ajustes.</p>`],
    ],
  },
  'are-3d-printed-shoes-any-good': {
    title: '¿Valen la pena los zapatos impresos en 3D? Comodidad y duración',
    desc: 'La respuesta sincera de quienes los diseñan: cómo se sienten los zapatos impresos en 3D, cuánto duran, si se pueden lavar y cuándo conviene ponerse otra cosa.',
    short: 'Cómo se sienten, cuánto duran y cuándo conviene ponerse otra cosa.',
    h1: '¿Valen la pena los zapatos impresos en 3D?',
    lead: 'Para el día a día, sí. Son suaves, flexibles y se lavan en la lavadora. Los diseñamos nosotros, así que era de esperar que lo dijéramos. Aquí va la respuesta larga, con lo que todavía nadie puede prometerte.',
    parts: [
      ['¿Cómo se sienten?', `<p>Más suaves de lo que parecen. Los nuestros se imprimen en zellerFOAM, el TPU flexible de Zellerfeld, que es el único material de todo el zapato.</p>
<p>El diseño importa tanto como el material. Las zonas impresas con más densidad mantienen la forma; las más abiertas ceden. Dos pares de la misma espuma pueden sentirse completamente distintos.</p>`],
      ['¿Cuánto duran los zapatos impresos en 3D?', `<p>Todavía no hay una cifra fiable. Buscamos una prueba independiente, de muchos kilómetros, con zapatos impresos por completo, y no la encontramos.</p>
<p>Pistas sí hay. En un estudio de laboratorio de 2026, los investigadores frotaron muestras impresas contra papel de lija, y las más densas se desgastaron menos. [1] Es útil para quien diseña suelas, pero una lija no es una acera.</p>
<p>Zellerfeld, que imprime los nuestros, dice que son aptos para el uso diario. [2]</p>`],
      ['¿Se pueden lavar?', '<p>Sí, puedes meterlos en la lavadora.</p>'],
      ['¿Son impermeables?', '<p>Mejor no confiarse. La [MARRAK3CH](marrak3ch), sin ir más lejos, tiene 34 aberturas: una delicia en pleno verano y no tanto bajo un aguacero.</p>'],
      ['¿Me quedarán bien?', `<p>Pide tu talla de siempre: las hay de Estados Unidos (hombre y mujer), Reino Unido y Europa, medias tallas incluidas. Si prefieres un ajuste a medida, escanea tus pies con el teléfono después de hacer el pedido. Y si aun así no te quedan bien, cuéntale a Zellerfeld qué falla y volverán a imprimir tu par con el ajuste corregido.</p>`],
      ['¿Cuándo conviene ponerse otra cosa?', `<p>Para hacer deporte. Los nuestros son zapatos para el día a día, no para correr.</p>
<p>Y cuando tienes prisa. Zellerfeld imprime cada par después de recibir tu pedido, así que calcula entre 7 y 10 días.</p>`],
    ],
  },
};
