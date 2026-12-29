/* Lucerna · Capitulum XXXI «Augustīnus» · Gradus IV.
   dōnec + subjuntivo; el participio de presente (repaso); el latín cristiano y sus ecos bíblicos.
   Fuente verificada (CSEL, en bkv.unifr.ch): Agustín, Confesiones I 1, 1. La edición digital trae la errata
   «mortalitem»; se restituye «mortalitatem», como en todas las ediciones críticas.
   «Tolle, lege» (Conf. VIII 12, 29) solo se usa dentro del relato. */
(function (L) {
  const PEOPLE = {V: {name: 'Augustīnus', color: '#5a3d8a'}, K: {name: 'Monnica', color: '#8a5a3d'}};
  const STORY = [
    {w:'N', la:'Multīs saeculīs post Lūcium, Karthāgine in Āfricā habitābat iuvenis nōmine Aurēlius Augustīnus.', es:'Muchos siglos después de Lucio, en Cartago, en África, vivía un joven llamado Aurelio Agustín.', pic:'urbs', gl:['saeculum: centum annī']},
    {w:'N', la:'In forō Augustīnus lucernam antīquam ēmit. In lucernā scrīptum erat: LVCIVS FECIT.', es:'En el foro Agustín compró una lámpara antigua. En la lámpara estaba escrito: LUCIO LA HIZO.', pic:'lucerna', gl:['figulī nōmen suum in lucernīs scrībēbant']},
    {w:'N', la:'Noctū, ad lūmen lucernae, Augustīnus librum Cicerōnis lēgit, quī Hortēnsius vocātur, et sapientiam amāre coepit.', es:'De noche, a la luz de la lámpara, Agustín leyó un libro de Cicerón llamado Hortensio, y empezó a amar la sabiduría.', pic:'liber', gl:['sapientia: quod sapiēns habet']},
    {w:'V', la:'Sapientiam quaerō, sed nōn inveniō. Cor meum inquiētum est.', es:'Busco la sabiduría, pero no la encuentro. Mi corazón está inquieto.', pic:'vir', gl:['inquiētus ↔ quiētus']},
    {w:'K', la:'Fīlī, prō tē cotīdiē ōrō. Deus tē nōn dēseret.', es:'Hijo, rezo por ti todos los días. Dios no te abandonará.', pic:'femina'},
    {w:'N', la:'Multōs annōs Augustīnus quaesīvit: in rhētoricā, in philosophiā, Rōmae, Mediolānī.', es:'Durante muchos años Agustín buscó: en la retórica, en la filosofía, en Roma, en Milán.', pic:'iter', gl:['Mediolānī: in urbe Mediolānō (locātīvus)']},
    {w:'N', la:'Tandem, in hortō Mediolānī, vōcem puerī audīvit: «Tolle, lege! Tolle, lege!»', es:'Por fin, en un jardín de Milán, oyó la voz de un niño: «¡Toma y lee! ¡Toma y lee!»', pic:'puer', gl:['tolle: cape, sūme']},
    {w:'N', la:'Librum Paulī apostolī aperuit et lēgit, et cor eius tandem quiēvit.', es:'Abrió el libro del apóstol Pablo y leyó, y su corazón por fin descansó.', pic:'liber', gl:['quiēvit: quiētum factum est']},
    {w:'N', la:'Posteā, episcopus Hippōnis, ad eandem lucernam librum scrīpsit, quī Cōnfessiōnēs vocātur.', es:'Después, siendo obispo de Hipona, escribió junto a la misma lámpara un libro llamado Confesiones.', pic:'lucerna', gl:['episcopus: quī ecclēsiam regit']},
    {w:'V', la:'Fēcistī nōs ad tē, Domine, et inquiētum est cor nostrum, dōnec requiēscat in tē.', es:'Nos hiciste para ti, Señor, y nuestro corazón está inquieto hasta que descanse en ti.', pic:'lucerna', gl:['dōnec requiēscat: usque ad tempus quō requiēscat']},
    {w:'N', la:'Lucerna Lūciī, quae ōlim Titō lūxerat, nunc Augustīnō lūcēbat.', es:'La lámpara de Lucio, que en otro tiempo había alumbrado a Tito, ahora alumbraba a Agustín.', pic:'lucerna'}
  ];

  const VOCAB = {
    augustinus:{la:'Augustīnus, -ī m.', def:'Aurēlius Augustīnus (354–430), episcopus Hippōnis', es:'Agustín', f:'augustinus augustini augustino augustinum'},
    monnica:{la:'Monnica, -ae f.', def:'māter Augustīnī', es:'Mónica'},
    aurelius:{la:'Aurēlius, -ī m.', def:'nōmen gentīle Rōmānum', es:'Aurelio'},
    saeculum:{la:'saeculum, -ī n.', def:'centum annī; aetās', es:'siglo; época', f:'saeculum saeculi saeculis saecula', rad:'secular, seglar'},
    africa:{la:'Āfrica, -ae f.', def:'terra trāns mare Internum', es:'África', f:'africa africae africam'},
    hortensius:{la:'Hortēnsius, -ī m.', def:'liber Cicerōnis dē philosophiā (hodiē dēperditus)', es:'Hortensio'},
    sapientia:{la:'sapientia, -ae f.', def:'quod sapiēns habet', es:'sabiduría', f:'sapientia sapientiam sapientiae', rad:'sapiencia'},
    philosophia:{la:'philosophia, -ae f.', def:'amor sapientiae', es:'filosofía', f:'philosophia philosophiam philosophiae'},
    cor:{la:'cor, cordis n.', def:'pars corporis quae palpitat; animus', es:'corazón', f:'cor cordis cordi corde', rad:'cordial, acuerdo, recordar'},
    inquietus:{la:'inquiētus, -a, -um', def:'nōn quiētus', es:'inquieto', f:'inquietus inquietum inquieta', rad:'inquieto, inquietud'},
    quiesco:{la:'quiēscō, quiēscere, quiēvī', def:'quiētus fit', es:'descansar, aquietarse', f:'quiesco quievit quiescit', rad:'quieto'},
    requiesco:{la:'requiēscō, requiēscere, requiēvī', def:'quiēscit post labōrem', es:'descansar', f:'requiesco requiescat requievit', rad:'réquiem'},
    donec:{la:'dōnec', def:'usque ad tempus quō', es:'hasta que', nog:1},
    mediolanum:{la:'Mediolānum, -ī n.', def:'urbs Italiae septentriōnālis', es:'Milán', f:'mediolanum mediolani mediolano'},
    tollo:{la:'tollō, tollere, sustulī, sublātum', def:'levat, capit', es:'levantar, tomar', f:'tollo tolle tollit', rad:'(cf. tolerar)'},
    vox:{la:'vōx, vōcis f.', def:'sonus quī ex ōre venit', es:'voz', f:'vox vocem vocis voce', rad:'voz, vocal, vocación'},
    paulus:{la:'Paulus, -ī m.', def:'apostolus, quī epistulās scrīpsit', es:'Pablo', f:'paulus pauli paulo paulum'},
    apostolus:{la:'apostolus, -ī m.', def:'nūntius (Graecē)', es:'apóstol', f:'apostolus apostoli', rad:'apóstol'},
    episcopus:{la:'episcopus, -ī m.', def:'quī ecclēsiam regit', es:'obispo', f:'episcopus episcopi', rad:'obispo, episcopal'},
    hippo:{la:'Hippō (Rēgius), Hippōnis m.', def:'urbs Āfricae', es:'Hipona', f:'hippo hipponis'},
    confessio:{la:'cōnfessiō, cōnfessiōnis f.', def:'quod quis fatētur; laus Deī', es:'confesión; alabanza', f:'confessio confessiones', rad:'confesión'},
    laudabilis:{la:'laudābilis, -e', def:'quem laudāre decet', es:'digno de alabanza', rad:'loable'},
    portio:{la:'portiō, portiōnis f.', def:'pars', es:'parte, porción', rad:'porción, proporción'},
    creatura:{la:'creātūra, -ae f.', def:'quod creātum est', es:'criatura, creación', f:'creatura creaturae', rad:'criatura'},
    circumfero:{la:'circumferō, circumferre, circumtulī, circumlātum', def:'sēcum fert', es:'llevar consigo, llevar de un lado a otro', f:'circumfero circumferens circumfert'},
    mortalitas:{la:'mortālitās, mortālitātis f.', def:'condiciō mortālis', es:'mortalidad, condición mortal', f:'mortalitas mortalitatem', rad:'mortalidad'},
    testimonium:{la:'testimōnium, -ī n.', def:'quod testis dīcit', es:'testimonio', rad:'testimonio'},
    peccatum:{la:'peccātum, -ī n.', def:'malum factum (contrā Deum)', es:'pecado, falta', f:'peccatum peccati', rad:'pecado, impecable'},
    superbus:{la:'superbus, -a, -um', def:'quī sē aliīs meliōrem putat', es:'soberbio', f:'superbus superbis superbi', rad:'soberbio'},
    resisto:{la:'resistō, resistere, restitī (+ dat.)', def:'contrā stat', es:'resistir', f:'resisto resistis resistit', rad:'resistir'},
    excito:{la:'excitō, excitāre, excitāvī', def:'movet, ē somnō suscitat', es:'despertar, mover', f:'excito excitas excitat', rad:'excitar'}
  };

  const LESSON = [
    {t:'story', step:0, note:['Un salto de siglos','Agustín (354–430) nació en Tagaste, en el norte de África. Estudió en Cartago, enseñó retórica en Roma y en Milán, y murió como obispo de Hipona. Sus Confesiones son, quizá, la primera autobiografía interior de Occidente. La lámpara de Lucio es una invención de nuestra historia; el resto ocurrió.']},
    {t:'mc', step:1, lat:1, kick:'Intellege · responde en latín', q:'Quid in lucernā scrīptum erat?', o:['LVCIVS FECIT','AVGVSTINVS FECIT','ROMA AETERNA'], a:0, ex:'Los alfareros romanos firmaban sus lámparas con un sello: así sabemos hoy quién las hizo.', note:['El sello','La firma del artesano.']},
    {t:'mc', step:1, listen:1, kick:'Intellege · escucha', q:'¿Qué oye Agustín en el jardín de Milán?', o:['La voz de un niño que repite: «¡Toma y lee!».','La voz de su madre que lo llama: «¡Ven a cenar!».','El canto de unos monjes que repiten un salmo.'], a:0, ex:'«Tolle, lege! Tolle, lege!» Agustín lo entendió como una invitación a abrir las cartas de Pablo.', note:['Tolle, lege','Un momento decisivo.']},
    {t:'mc', step:1, kick:'Intellege', q:'¿Qué libro despertó en Agustín, hacia los diecinueve años, el amor por la sabiduría?', o:['El Hortensio de Cicerón, hoy perdido.','La Eneida de Virgilio, muy leída.','Las Metamorfosis de Ovidio, prohibidas.'], a:0, ex:'Lo cuenta en las Confesiones (III 4). Cicerón, a quien leíste en el capítulo XXV, fue su primer maestro de filosofía.', note:['Cicerón otra vez','Los autores se leen entre sí.']},
    {t:'grammar', step:2, kick:'Invenī · dōnec', q:'«Inquiētum est cor nostrum, dōnec requiēscat in tē.» ¿Por qué subjuntivo?', ex2:[['dōnec requiēsc<b>at</b>','hasta que descanse (todavía no)'],['dum dēflu<b>at</b> amnis','hasta que pase el río (c. XXIX)'],['dōnec vīx<b>it</b>','mientras vivió (indicativo)']], o:['Dōnec con subjuntivo es «hasta que», y mira hacia algo que todavía no ha ocurrido.','Dōnec con subjuntivo es «desde que», y mira hacia algo que comenzó en el pasado.','Dōnec con subjuntivo es «aunque», y admite algo para afirmar lo contrario.'], a:0, ex:'Como dum (c. XXIX): con indicativo, un hecho («mientras»); con subjuntivo, una meta esperada («hasta que»). Toda la frase de Agustín es un deseo en camino.', note:['Dōnec','hasta que.']},
    {t:'grammar', step:2, kick:'Invenī · participium praesentis', q:'«Homō circumferēns mortālitātem suam.» ¿Qué forma es circumferēns?', ex2:[['circumfer<b>ēns</b>','que lleva consigo'],['amāns, amantis','que ama'],['legēns, legentis','que lee']], o:['Participio de presente: -ns, -ntis. Describe al sujeto mientras hace algo.','Gerundio en ablativo: -ndō. Explica cómo o por medio de qué se hace algo.','Participio de perfecto: -tus, -ta, -tum. Dice lo que el sujeto ya recibió.'], a:0, ex:'Ya lo viste en el capítulo XVI. Agustín lo repite dos veces (circumferēns… circumferēns) para insistir en el peso que el ser humano lleva encima.', note:['Participio','-ns, -ntis.']},
    {t:'grammar', step:2, kick:'Invenī · sermō Christiānus', q:'«Magnus es, Domine, et laudābilis valdē… et sapientiae tuae nōn est numerus.» ¿De dónde viene este estilo?', ex2:[['magnus Dominus et laudābilis','Salmos 145 (144), 3'],['sapientiae eius nōn est numerus','Salmo 147 (146), 5'],['superbīs resistit','Santiago 4, 6; 1 Pedro 5, 5']], o:['De la Biblia latina: Agustín escribe tejiendo frases de los Salmos y del Nuevo Testamento.','De la comedia de Plauto: Agustín imita las bromas y los diálogos de los esclavos en escena.','De los discursos de Cicerón: Agustín acusa a un enemigo ante un tribunal lleno de jueces.'], a:0, ex:'El latín cristiano conserva la gramática clásica, pero da nuevos sentidos a palabras viejas: cōnfessiō (también «alabanza»), peccātum, grātia, virtūs (poder de Dios).', note:['Latín cristiano','Palabras viejas, sentidos nuevos.']},
    {t:'rule', r:0, step:2, note:['dum y dōnec','La tabla de este capítulo.']},
    {t:'cloze', step:3, kick:'Exercē · dōnec', text:'Inquiētum est cor nostrum, dōnec ___ in tē.', o:['requiēscat','requiēscit','requiēvit'], a:0, ex:'Dōnec «hasta que» + subjuntivo: requiēscat.', note:['dōnec','subjuntivo.']},
    {t:'cloze', step:3, kick:'Exercē · participium', text:'Homō circumfer___ mortālitātem suam.', o:['ēns','ere','endum'], a:0, ex:'Participio de presente: circumferēns.', note:['-ns','participio.']},
    {t:'cloze', step:3, kick:'Exercē · vocātīvus', text:'Magnus es, Domin___, et laudābilis valdē.', o:['e','us','ī'], a:0, ex:'Vocativo de la segunda declinación: Domine (c. V).', note:['Vocativo','repaso.']},
    {t:'cloze', step:3, kick:'Exercē · perfectum', text:'Fēc___ nōs ad tē.', o:['istī','it','imus'], a:0, ex:'Perfecto, segunda persona: fēcistī, «hiciste».', note:['Perfecto','repaso del XI.']},
    {t:'pairs', step:3, kick:'Exercē · sermō Christiānus', q:'Une cada palabra con su significado.', pairs:[['cor','corazón'],['peccātum','pecado'],['episcopus','obispo'],['cōnfessiō','confesión, alabanza'],['requiēscō','descansar']], note:['Vocabulario','cristiano.']},
    {t:'mc', step:3, kick:'Exercē · rādīcēs', q:'Cor, cordis significa «corazón». ¿Qué significa entonces «recordar»?', o:['Volver a pasar algo por el corazón, donde los antiguos situaban la memoria.','Volver a cortar algo por la mitad, como hacían los antiguos con las tablillas.','Volver a atar algo con una cuerda, como quien se hace un nudo en el dedo.'], a:0, ex:'Re- + cor: «volver al corazón». También vienen de cor: cordial, acuerdo, concordia, misericordia.', note:['Cor','corazón y memoria.']},
    {t:'reading', step:4, title:'Inquiētum est cor nostrum', src:'Agustín, Confesiones I 1, 1 (c. 397–400 d. C.) · texto latino auténtico (edición del CSEL)', intro:'Así empiezan las Confesiones: no con «yo nací en…», sino con una oración dirigida a Dios. Busca el participio, el vocativo y el subjuntivo con dōnec.', lines:[
      {la:'Magnus es, Domine, et laudābilis valdē: magna virtūs tua, et sapientiae tuae nōn est numerus.', es:'Grande eres, Señor, y muy digno de alabanza: grande es tu poder, y tu sabiduría no tiene medida.'},
      {la:'Et laudāre tē vult homō, aliqua portiō creātūrae tuae,', es:'Y quiere alabarte el hombre, una pequeña parte de tu creación,'},
      {la:'et homō circumferēns mortālitātem suam, circumferēns testimōnium peccātī suī', es:'el hombre que lleva consigo su condición mortal, que lleva consigo el testimonio de su pecado'},
      {la:'et testimōnium, quia superbīs resistis:', es:'y el testimonio de que resistes a los soberbios;'},
      {la:'et tamen laudāre tē vult homō, aliqua portiō creātūrae tuae.', es:'y, sin embargo, quiere alabarte el hombre, una pequeña parte de tu creación.'},
      {la:'Tū excitās, ut laudāre tē dēlectet,', es:'Tú lo mueves a que se deleite en alabarte,'},
      {la:'quia fēcistī nōs ad tē, et inquiētum est cor nostrum, dōnec requiēscat in tē.', es:'porque nos hiciste para ti, y nuestro corazón está inquieto hasta que descanse en ti.'}
    ], an:'Mira la estructura en anillo: «laudāre tē vult homō, aliqua portiō creātūrae tuae» aparece dos veces y encierra la parte central, la fragilidad humana. Ad tē expresa dirección y meta: no solo «por ti», sino «hacia ti». Requiēscat está en subjuntivo porque el descanso todavía no ha llegado.'},
    {t:'pics', step:5, kick:'Repete · tesserae', note:['Repaso intercalado','La lámpara y el libro.'], items:[['lucerna',['lucerna','tabula','canis']],['liber',['liber','pons','navis']],['urbs',['urbs','villa','via']]]},
    {t:'mc', step:6, kick:'Cōgitā · philosophia', q:'En La ciudad de Dios (XI 26) Agustín escribió: «Sī enim fallor, sum», «si me engaño, existo». ¿Qué filósofo moderno llegó a una idea muy parecida?', o:['René Descartes, con «pienso, luego existo» (Discurso del método, 1637).','Baruch Spinoza, con «Dios o la naturaleza» (Ética, 1677).','Immanuel Kant, con «atrévete a saber» (¿Qué es la Ilustración?, 1784).'], a:0, ex:'Ante el escéptico que dice «quizá te engañas», Agustín responde: para engañarme, tengo que existir. Doce siglos después, Descartes hará de la duda el punto de partida de la filosofía moderna.', note:['Agustín y Descartes','La certeza de uno mismo.']},
    {t:'mc', step:6, kick:'Cōgitā · iūs', q:'Agustín buscó durante años su camino espiritual, y cambió de convicciones varias veces. ¿Qué derechos protegen hoy esa búsqueda en Colombia?', o:['La libertad de conciencia (artículo 18) y la libertad de cultos (artículo 19) de la Constitución.','El derecho de petición (artículo 23) y el derecho de reunión (artículo 37) de la Constitución.','El derecho al trabajo (artículo 25) y la libertad de oficio (artículo 26) de la Constitución.'], a:0, ex:'Nadie puede ser molestado por sus convicciones ni obligado a revelarlas (art. 18), y toda persona puede profesar libremente su religión o no profesar ninguna (art. 19).', note:['Ruta del derecho','Conciencia y cultos.']},
    {t:'sent', step:6, note:['Sententia Christiāna','Quizá la frase más citada de la literatura cristiana latina. Habla de una inquietud que muchos reconocen, crean o no.']},
    {t:'cando', step:6, note:['Autoevaluación','Ya reconozco dōnec con subjuntivo y los ecos bíblicos del latín cristiano.']}
  ];

  const RULES = [
    {title:'dum y dōnec', rows:[['conjunción','modo','sentido','ejemplo'],['dum','indicativo','mientras','dum loquimur'],['dum','subjuntivo','hasta que','dum dēfluat amnis'],['dōnec','indicativo','mientras, hasta que (hecho)','dōnec vīxit'],['dōnec','subjuntivo','hasta que (meta esperada)','dōnec requiēscat in tē'],['participio de presente','-ns, -ntis','que hace algo','homō circumferēns']],
      es:['Con indicativo, dum y dōnec presentan un hecho; con subjuntivo, algo esperado que todavía no ocurre.','El latín cristiano mantiene la gramática clásica y la llena de ecos bíblicos.','Ad + acusativo expresa dirección y meta: ad tē, «hacia ti».']}
  ];
  const SENT = {la:'Fēcistī nōs ad tē, et inquiētum est cor nostrum, dōnec requiēscat in tē.', es:'Nos hiciste para ti, y nuestro corazón está inquieto hasta que descanse en ti.', src:'Agustín, Confesiones I 1, 1 (c. 397–400 d. C.)', know:['facio','cor','inquietus','donec','requiesco'], ask:'¿Qué buscas tú que todavía no encuentras? ¿Crees que hay algo que podría aquietar del todo el corazón humano?'};
  const CANDO = ['Ya entiendo dōnec con subjuntivo.','Ya reconozco ecos de la Biblia latina en un texto cristiano.','Ya leí el comienzo de las Confesiones en su latín original.'];
  const MOSAIC = ['augustinus','monnica','saeculum','lucerna','sapientia','philosophia','cor','inquietus','quiesco','requiesco','donec','tollo','vox','paulus','episcopus','confessio','laudabilis','virtus','creatura','mortalitas','testimonium','peccatum','superbus','resisto','excito'];

  L.addChapter({key:'c31', order:31, gradus:4, n:'XXXI', title:'Augustīnus', desc:'Siglos después, una lámpara de Lucio alumbra a un joven inquieto de África, que un día escribirá las Confesiones. dōnec y el latín cristiano.',
    story:STORY, vocab:VOCAB, people:PEOPLE, forms:{lvcivs:'lucius', avgvstinvs:'augustinus', aliqua:'aliquis', saeculis:'saeculum', karthagine:'karthago', emit:'emo', scriptum:'scribo', ciceronis:'cicero', vocatur:'voco', coepit:'coepi', quaesivit:'quaero', mediolani:'mediolanum', audivit:'audio', aperuit:'aperio', eius:'is', eandem:'idem', scripsit:'scribo', fecisti:'facio', luxerat:'luceo', lucebat:'luceo', vult:'volo', creaturae:'creatura', virtus:'virtus', vixit:'vivo', apostoli:'apostolus', hipponis:'hippo', confessiones:'confessio', deus:'deus', deseret:'desero'}, lesson:LESSON, rules:RULES, sent:SENT, cando:CANDO, mosaic:MOSAIC,
    end:'En el Capítulo XXXII, en Roma, un fraile corpulento y callado escribe, a la luz de una vieja lámpara, las cinco vías: Tomás de Aquino.'});
})(window.LUCERNA);
