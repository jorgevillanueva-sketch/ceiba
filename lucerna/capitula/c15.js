/* Lucerna · Capitulum XV «Circus» · Gradus II · contenido original (método natural).
   El circo de Emerita, uno de los mejor conservados del Imperio.
   Sententia verificada: Cicerón, Laelius de amicitia 28. */
(function (L) {
  const STORY = [
    {w:'N', la:'Hodiē lūdī circēnsēs sunt. Tōta urbs in circum it; circus maior est quam theātrum.', es:'Hoy hay juegos de circo. Toda la ciudad va al circo; el circo es más grande que el teatro.', pic:'circus', gl:['magnus → maior', 'quam: comparātiō']},
    {w:'N', la:'Quattuor factiōnēs sunt: albāta, russāta, prasina, veneta. Quaeque factiō suōs aurīgās et suōs equōs habet.', es:'Hay cuatro facciones: la blanca, la roja, la verde y la azul. Cada facción tiene sus aurigas y sus caballos.', pic:'circus', gl:['albus ⚪ · russus 🔴 · prasinus 🟢 · venetus 🔵']},
    {w:'T', la:'Ego prasinīs faveō! Equī prasinī celeriōrēs sunt quam cēterī.', es:'¡Yo voy con los verdes! Los caballos verdes son más rápidos que los demás.', pic:'puer', gl:['celer → celerior', 'faveō + dat.']},
    {w:'U', la:'Minimē! Venetī meliōrēs sunt. Aurīga venetus est omnium fortissimus.', es:'¡Para nada! Los azules son mejores. El auriga azul es el más valiente de todos.', pic:'puella', gl:['bonus → melior', 'fortis → fortissimus']},
    {w:'N', la:'Quadrīgae in carceribus exspectant. Magistrātus mappam iacit, et quadrīgae ēvolant!', es:'Las cuadrigas esperan en las cocheras de salida. El magistrado lanza el pañuelo, ¡y las cuadrigas salen volando!', pic:'circus', gl:['carcerēs: unde quadrigae exeunt', 'mappa: signum']},
    {w:'N', la:'Septem spatia circum spīnam currunt. Mētae perīculōsissimae sunt.', es:'Corren siete vueltas alrededor de la espina. Las metas son lo más peligroso.', pic:'circus', gl:['spīna: mūrus in mediō circō', 'mēta: fīnis spīnae ⌒']},
    {w:'T', la:'Ecce! Russātus prope mētam cecidit! Equī eius territī sunt.', es:'¡Mira! ¡El rojo se cayó cerca de la meta! Sus caballos están asustados.', pic:'puer', gl:['cadō → cecidī', 'territus: timet']},
    {w:'U', la:'Venetus celerior est quam prasinus! Venetus prīmus est!', es:'¡El azul es más rápido que el verde! ¡El azul va primero!', pic:'puella', gl:['celerior quam…']},
    {w:'N', la:'In ultimō spatiō prasinus celerrimē currit et venetum superat. Prasinus vincit!', es:'En la última vuelta el verde corre rapidísimo y adelanta al azul. ¡Gana el verde!', pic:'circus', gl:['celer → celerrimē', 'superat: praeterit']},
    {w:'T', la:'Vīcimus! Hic est diēs optimus vītae meae!', es:'¡Ganamos! ¡Este es el mejor día de mi vida!', pic:'puer', gl:['bonus → melior → optimus']},
    {w:'L', la:'Victōria iūcunda est, Tite, sed amīcitia iūcundior. Nōlī sorōrem rīdēre.', es:'La victoria es agradable, Tito, pero la amistad lo es más. No te burles de tu hermana.', pic:'vir', gl:['iūcundus → iūcundior']},
    {w:'U', la:'Crās venetī vincent. Et ego laetior erō quam tū hodiē!', es:'Mañana ganarán los azules. ¡Y yo estaré más contenta que tú hoy!', pic:'puella', gl:['laetus → laetior']}
  ];

  const VOCAB = {
    ludi:{la:'lūdī, -ōrum m. pl.', def:'spectācula pūblica', es:'juegos (públicos)', pic:'circus', rad:'lúdico'},
    circensis:{la:'circēnsis, -e', def:'circī', es:'del circo', pic:'circus', rad:'circense'},
    circus:{la:'circus, -ī m.', def:'locus ubi quadrigae currunt', es:'circo', pic:'circus', rad:'circo, cerco, círculo'},
    maior:{la:'maior, maius', def:'magis magnus', es:'mayor, más grande', f:'maior maius maiorem maioris maiores maiorum maximus maxima maximum maxime', rad:'mayor, mayoría, máximo'},
    factio:{la:'factiō, factiōnis f.', def:'pars, grex aurigārum', es:'facción, equipo', pic:'circus', rad:'facción'},
    albatus:{la:'albātus, -a, -um', def:'albus ⚪', es:'blanco (vestido de blanco)', rad:'alba, álbum'},
    russatus:{la:'russātus, -a, -um', def:'russus 🔴', es:'rojo', rad:'rojo (de russeus)'},
    prasinus:{la:'prasinus, -a, -um', def:'viridis 🟢', es:'verde (puerro)'},
    venetus:{la:'venetus, -a, -um', def:'caeruleus 🔵', es:'azul'},
    quisque:{la:'quisque, quaeque, quodque', def:'omnis singulus', es:'cada uno', f:'quaeque quodque quemque cuique'},
    auriga:{la:'aurīga, -ae m.', def:'quī quadrigam regit', es:'auriga', pic:'circus', rad:'auriga'},
    equus:{la:'equus, -ī m.', def:'🐎', es:'caballo', pic:'circus', rad:'ecuestre, equitación (y «yegua» de equa)'},
    faveo:{la:'faveō, favēre, fāvī, fautum', def:'amīcus est + dat.', es:'favorecer, ser hincha de', rad:'favor, favorito, favorecer'},
    celer:{la:'celer, celeris, celere', def:'celer ↔ lentus', es:'rápido', f:'celer celeris celere celerem celeres celerior celeriores celerrimus celerrime', rad:'celeridad, acelerar'},
    ceteri:{la:'cēterī, -ae, -a', def:'aliī omnēs', es:'los demás', rad:'etcétera (et cētera)'},
    melior:{la:'melior, melius', def:'magis bonus', es:'mejor', f:'melior melius meliorem meliores meliorum optimus optima optimum optimi', rad:'mejor, mejorar, óptimo'},
    peior:{la:'peior, peius', def:'magis malus', es:'peor', f:'peior peius peiorem peiores pessimus pessima pessimum pessimi', rad:'peor, pésimo'},
    minor:{la:'minor, minus', def:'magis parvus', es:'menor, más pequeño', f:'minor minus minorem minores minimus minima minimum', rad:'menor, mínimo, minoría'},
    quadriga:{la:'quadrīga, -ae f.', def:'currus cum quattuor equīs', es:'cuadriga', pic:'circus', rad:'cuadriga'},
    carcer:{la:'carcer, carceris m.', def:'unde quadrigae exeunt; custōdia', es:'cochera de salida; cárcel', pic:'circus', rad:'cárcel, carcelero, encarcelar'},
    magistratus:{la:'magistrātus, -ūs m.', def:'vir quī rem pūblicam regit', es:'magistrado', pic:'vir', rad:'magistrado, magistratura'},
    mappa:{la:'mappa, -ae f.', def:'pannus; signum in circō', es:'pañuelo, servilleta', rad:'mapa (de mappa mundī, «paño del mundo»)'},
    iacio:{la:'iaciō, iacere, iēcī, iactum', def:'manū mittit', es:'lanzar', rad:'eyectar, proyectil, «alea iacta est»'},
    evolo:{la:'ēvolō, ēvolāre, ēvolāvī', def:'celeriter exit sīcut avis', es:'salir volando', rad:'volar, volátil'},
    spatium:{la:'spatium, -iī n.', def:'cursus circum spīnam; locus', es:'vuelta (en el circo); espacio', rad:'espacio, espacioso'},
    spina:{la:'spīna, -ae f.', def:'mūrus in mediō circō', es:'espina (muro central del circo)', pic:'circus', rad:'espina, espinazo'},
    meta:{la:'mēta, -ae f.', def:'⌒ fīnis spīnae', es:'meta (poste de giro)', pic:'circus', rad:'meta'},
    periculosus:{la:'perīculōsus, -a, -um', def:'plēnus perīculī', es:'peligroso', rad:'peligroso, peligro'},
    cado:{la:'cadō, cadere, cecidī, cāsum', def:'in terram it ⬇', es:'caer', rad:'caer, caída, caso, cadáver'},
    territus:{la:'territus, -a, -um', def:'timet', es:'asustado', rad:'terror, aterrado'},
    supero:{la:'superō, superāre, superāvī, superātum', def:'vincit, praeterit', es:'superar, adelantar', rad:'superar, superávit'},
    exspecto:{la:'exspectō, exspectāre, exspectāvī, exspectātum', def:'manet dum aliquid venit', es:'esperar, aguardar', rad:'expectativa, expectante'},
    ultimus:{la:'ultimus, -a, -um', def:'postrēmus', es:'último', rad:'último, ultimátum'},
    victoria:{la:'victōria, -ae f.', def:'vincere', es:'victoria', rad:'victoria'},
    iucundus:{la:'iūcundus, -a, -um', def:'quī dēlectat', es:'agradable', rad:'jocundo'},
    amicitia:{la:'amīcitia, -ae f.', def:'amor amīcōrum', es:'amistad', rad:'amistad (de amīcitātem), amigable'},
    soror:{la:'soror, sorōris f.', def:'fīlia eōrundem parentum', es:'hermana', pic:'puella', rad:'sororidad'},
    virtus:{la:'virtūs, virtūtis f.', def:'vīs animī bonī', es:'virtud, valor', rad:'virtud, virtuoso'},
    amabilis:{la:'amābilis, -e', def:'quem amāre possumus', es:'amable, digno de amor', rad:'amable'}
  };

  const LESSON = [
    {t:'story', step:0, note:['El circo de Emerita','El circo de Mérida medía unos 400 metros de largo y recibía a decenas de miles de espectadores. Hacia 122-146 d. C. triunfaba en Roma Gayo Apuleyo Diocles, un auriga lusitano: su inscripción (CIL VI 10048) le atribuye 1462 victorias.']},
    {t:'mc', step:1, kick:'Intellege · responde en latín', q:'Cui factiōnī Titus favet?', o:['Prasinae.','Venetae.','Russātae.'], a:0, ex:'«Ego prasinīs faveō!» Faveō rige dativo.', note:['Hinchas','Las facciones del circo tenían hinchas apasionados, como los equipos de fútbol.']},
    {t:'mc', step:1, listen:1, kick:'Intellege · escucha', q:'Quis in ultimō spatiō vīcit?', o:['Prasinus.','Venetus.','Russātus.'], a:0, ex:'El verde adelanta al azul en la última vuelta.', note:['El final','Siete vueltas: el final decide.']},
    {t:'mc', step:1, kick:'Intellege', q:'Quid Lūcius dīcit dē victōriā?', o:['Victōria iūcunda est, sed amīcitia iūcundior.','Victōria iūcundior est quam amīcitia.','Victōria mala est et amīcitia peior.'], a:0, ex:'Lucio enseña a no burlarse del que pierde.', note:['Valores','Una lección de deportividad.']},
    {t:'grammar', step:2, kick:'Invenī · comparātīvus', q:'¿Cómo dice el latín «más rápido» y «el más rápido»?', ex2:[['celer','rápido'],['celer<b>ior</b> quam…','<b>más</b> rápido <b>que</b>…'],['celer<b>rimus</b>','el más rápido, rapidísimo'],['fort<b>issimus</b>','el más valiente, valentísimo']], o:['Comparativo en -ior (+ quam); superlativo en -issimus (o -rimus si termina en -er).','Comparativo en -issimus (+ quam); superlativo en -ior (o -ius si es neutro).','Comparativo con magis y superlativo con maximē delante, siempre, como en español.'], a:0, ex:'El comparativo (-ior, -ius) se declina por la 3.ª; el superlativo (-issimus, -a, -um) por la 1.ª y 2.ª. Los adjetivos en -er hacen -errimus (celerrimus, pulcherrimus). El español conserva el superlativo: rapidísimo, fortísimo.', note:['-ísimo','El sufijo español -ísimo es el -issimus latino.']},
    {t:'grammar', step:2, kick:'Invenī · comparātiō irrēgulāris', q:'Algunos adjetivos cambian de raíz. ¿Te suenan?', ex2:[['bonus','<b>melior</b> · <b>optimus</b>'],['malus','<b>peior</b> · <b>pessimus</b>'],['magnus','<b>maior</b> · <b>maximus</b>'],['parvus','<b>minor</b> · <b>minimus</b>']], o:['Sí: mejor, óptimo, peor, pésimo, mayor, máximo, menor, mínimo.','Sí: bueno, buenísimo, malo, malísimo, grande, grandísimo.','No: son palabras griegas que el español ya no conserva.'], a:0, ex:'Los irregulares pasaron enteros al español: el comparativo dio «mejor, peor, mayor, menor» y el superlativo los cultismos «óptimo, pésimo, máximo, mínimo».', note:['Herencia intacta','Por eso en español decimos «mejor» y no «más bueno».']},
    {t:'grammar', step:2, kick:'Invenī · ablātīvus comparātiōnis', q:'«Nihil est virtūte amābilius.» Aquí no hay quam. ¿Cómo se expresa el segundo término?', ex2:[['amābilius quam virtūs','más amable que la virtud'],['amābilius <b>virtūte</b>','(lo mismo, en ablativo)']], o:['Con el ablativo, sin quam: virtūte = «que la virtud».','Con el genitivo, sin quam: virtūte = «de la virtud».','Con el dativo, sin quam: virtūte = «para la virtud».'], a:0, ex:'Ablativo de comparación: el término comparado va en ablativo y se omite quam. Equī celeriōrēs sunt quam cēterī = equī celeriōrēs sunt cēterīs.', note:['Dos construcciones','quam + mismo caso, o ablativo solo.']},
    {t:'rule', r:0, step:2, note:['Comparación de adjetivos','Regulares e irregulares.']},
    {t:'cloze', step:3, kick:'Exercē · comparātīvus', text:'Circus mai___ est quam theātrum.', o:['or','us','imus'], a:0, ex:'Circus es masculino: maior (comparativo de magnus).', note:['Comparativo irregular','magnus → maior.']},
    {t:'cloze', step:3, kick:'Exercē · comparātīvus', text:'Equī prasinī celeri___ sunt quam cēterī.', o:['ōrēs','or','us'], a:0, ex:'Masculino plural: celeriōrēs.', note:['Comparativo plural','-iōrēs.']},
    {t:'cloze', step:3, kick:'Exercē · superlātīvus', text:'Aurīga venetus est omnium fort___.', o:['issimus','ior','is'], a:0, ex:'«El más valiente de todos»: fortissimus.', note:['Superlativo','-issimus.']},
    {t:'cloze', step:3, kick:'Exercē · superlātīvus', text:'Hic est diēs ___ vītae meae.', o:['optimus','melior','bonus'], a:0, ex:'«El mejor día»: optimus.', note:['Superlativo irregular','bonus → optimus.']},
    {t:'cloze', step:3, kick:'Exercē · ablātīvus comparātiōnis', text:'Nihil est virtūt___ amābilius.', o:['e','is','em'], a:0, ex:'Ablativo de comparación: virtūte.', note:['Sin quam','El segundo término va en ablativo.']},
    {t:'pairs', step:3, kick:'Exercē · gradūs', q:'Une el adjetivo con su superlativo.', pairs:[['bonus','optimus'],['malus','pessimus'],['magnus','maximus'],['celer','celerrimus']], note:['Superlativos','Regulares e irregulares.']},
    {t:'mc', step:3, kick:'Exercē · rādīcēs', q:'«Mapa» viene de mappa, el pañuelo que daba la salida en el circo. ¿Por qué?', o:['Porque los mapas medievales se pintaban en tela: mappa mundī, «el paño del mundo».','Porque los aurigas dibujaban en ese pañuelo el recorrido de las siete vueltas.','Porque los romanos guardaban envueltos en pañuelos los planos de sus ciudades.'], a:0, ex:'Mappa era una tela o servilleta. Los mapamundis medievales se llamaban mappae mundī.', note:['Historia de una palabra','Del pañuelo del circo al Atlas.']},
    {t:'build', step:3, kick:'Exercē · comparātiō', q:'Quis celerior est, venetus an prasinus?', words:['Prasinus','celerior','est','quam','venetus','celerrimus','venetum'], ans:['Prasinus','celerior','est','quam','venetus'], ex:'Prasinus celerior est quam venetus. Con quam, los dos términos en el mismo caso.', note:['quam + mismo caso','Prasinus … venetus: los dos en nominativo.']},
    {t:'talk', w:'U', step:4, note:['Discutir en el circo','Tulia defiende a los azules. Compara.'], turns:[
      {c:'Venetī meliōrēs sunt quam prasinī!', es:'¡Los azules son mejores que los verdes!', o:['Minimē! Prasinī meliōrēs sunt.','Itā, venetī pessimī sunt.'], a:0, ex:'Melior, comparativo de bonus.'},
      {c:'Sed aurīga venetus fortissimus est!', es:'¡Pero el auriga azul es el más valiente!', o:['Fortis est, sed prasinus celerior est.','Fortis est, sed prasinus celer est quam venetus.'], a:0, ex:'Comparativo: celerior.'},
      {c:'Quis hodiē vīcit?', es:'¿Quién ganó hoy?', o:['Prasinus vīcit!','Prasinus vincet!'], a:0, ex:'Perfecto: vīcit.'},
      {c:'Crās venetī vincent!', es:'¡Mañana ganarán los azules!', o:['Fortasse. Amīcitia victōriā melior est.'], a:0, ex:'Ablativo de comparación: victōriā.'}
    ]},
    {t:'pics', step:5, kick:'Repete · tesserae', note:['Repaso intercalado','Palabras de capítulos anteriores.'], items:[['circus',['circus','officina','aquaeductus']],['quadriga',['quadriga','amphora','lucerna']],['auriga',['auriga','lanius','architectus']],['officina',['officina','castra','theatrum']]]},
    {t:'mc', step:6, kick:'Cōgitā · philosophia', q:'Cicerón dice: «Nihil est virtūte amābilius.» ¿Qué relación ve entre virtud y amistad?', o:['Que amamos a quien es bueno: la virtud del otro es lo que más nos atrae y funda la verdadera amistad.','Que la virtud es un premio que dan los amigos: quien tiene muchos amigos se vuelve bueno por costumbre.','Que la amistad vale más que la virtud: por un verdadero amigo se puede hacer cualquier cosa, incluso injusta.'], a:0, ex:'En Sobre la amistad, Cicerón (por boca de Lelio) sostiene que la amistad verdadera solo existe entre personas buenas, porque nada atrae tanto como la virtud. Es una idea que viene de Aristóteles (Ética a Nicómaco, libro VIII).', note:['Ética y amistad','Debate: ¿puede haber amistad entre personas malas? Aristóteles y Cicerón dicen que no; solo complicidad.']},
    {t:'sent', step:6, note:['Sententia antiqua','Amābilius es comparativo neutro; virtūte es ablativo de comparación.']},
    {t:'cando', step:6, note:['Autoevaluación','Ya comparo con -ior y -issimus y conozco los irregulares.']}
  ];

  const RULES = [
    {title:'Comparación de adjetivos', rows:[['positivo','comparativo','superlativo'],['celer, -eris, -ere','celerior, -ius','celerrimus, -a, -um'],['fortis, -e','fortior, -ius','fortissimus, -a, -um'],['laetus, -a, -um','laetior, -ius','laetissimus, -a, -um'],['bonus','melior, melius','optimus'],['malus','peior, peius','pessimus'],['magnus','maior, maius','maximus'],['parvus','minor, minus','minimus'],['multus','plūs (n.)','plūrimus']],
      es:['Comparativo: -ior (m./f.), -ius (n.), se declina por la 3.ª (gen. -iōris).','Superlativo: -issimus; los adjetivos en -er hacen -errimus; facilis, similis, difficilis hacen -illimus (facillimus).','Segundo término: quam + mismo caso, o ablativo de comparación sin quam (virtūte amābilius).','Adverbios: celeriter → celerius → celerrimē; bene → melius → optimē.']}
  ];
  const SENT = {la:'Nihil est enim virtūte amābilius.', es:'Pues nada hay más digno de amor que la virtud.', src:'Cicerón, Lelio o Sobre la amistad 28 (44 a. C.)', know:['nihil','sum','enim','virtus','amabilis'], ask:'¿Eliges a tus amigos por su virtud, por la diversión o por el interés? Aristóteles distinguía esas tres clases de amistad: ¿cuál dura más?'};
  const CANDO = ['Ya comparo con -ior quam y con el ablativo de comparación.','Ya formo superlativos en -issimus y -errimus.','Ya uso los irregulares melior, optimus, peior, maior, minor.','Ya explico cómo era una carrera en el circo romano.'];
  const MOSAIC = ['ludi','circus','maior','factio','auriga','equus','faveo','celer','ceteri','melior','peior','minor','quadriga','carcer','mappa','iacio','spatium','spina','meta','cado','supero','victoria','iucundus','amicitia','virtus'];

  L.addChapter({key:'c15', order:15, gradus:2, n:'XV', title:'Circus', desc:'Carreras de cuadrigas en el circo de Emerita: verdes contra azules. Comparativos y superlativos.',
    story:STORY, vocab:VOCAB, forms:{optimus:'melior', optima:'melior', optimum:'melior', laetior:'laetus', iucundior:'iucundus', fortissimus:'fortis', periculosissimae:'periculosus', amabilius:'amabilis'}, lesson:LESSON, rules:RULES, sent:SENT, cando:CANDO, mosaic:MOSAIC,
    end:'Ya comparas como un romano. En el Capítulo XVI Nicias leerá fábulas de animales y conocerás los participios: «lupus fame coāctus».'});
})(window.LUCERNA);
