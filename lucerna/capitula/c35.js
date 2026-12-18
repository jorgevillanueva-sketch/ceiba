/* Lucerna · Capitulum XXXV «Caesar». Lectura auténtica: César, De bello Gallico I 1, 1-4 (texto en lectiones.js,
   análisis propio sobre la ed. de Du Pontet). Repaso del relativo, el gerundivo con ad, el superlativo y el ablativo
   de relación. Cōgitā: Constitución de Colombia, arts. 7 y 10 (diversidad étnica y cultural, lenguas). */
LUCERNA.addChapter({
  key:'c35', n:35, grade:3, lectio:'caesar1',
  title:'Capitulum XXXV · Caesar', es:'Toda la Galia', small:'Gradus III · lectura auténtica: César',
  desc:'En las noches del campamento, el tribuno lee a los soldados los comentarios de César. Tito descubre que entiende casi todo: es tu segundo texto auténtico, el comienzo de La guerra de las Galias.',
  sents:{c35:{la:"Ferē libenter hominēs id quod volunt crēdunt.", es:"Por lo general, los hombres creen de buena gana lo que quieren creer.", src:"César, La guerra de las Galias III 18, 6", ask:"César lo escribió hace dos mil años. ¿Cómo se ve hoy en las noticias falsas y en las redes sociales? (En psicología se llama sesgo de confirmación.)"}},
  people:{},
  end:['Ya lees a César', 'Has leído el comienzo de La guerra de las Galias en el latín de César: relativos, gerundivos, superlativos y ablativos al servicio de una descripción geográfica y política.'],
  culture:['César, escritor', 'César escribió sus Comentarios mientras conquistaba la Galia: eran informes para el Senado y propaganda para el pueblo de Roma. Habla de sí mismo en tercera persona, como si fuera un testigo objetivo. Cicerón, su adversario político, admiraba su estilo: desnudo, recto y elegante, «despojado de todo adorno como de un vestido» (Bruto 262). Durante siglos, las escuelas de Europa y de América empezaron a leer latín con esta primera página.'],
  vocab:{
    fere:{la:'ferē', def:'ferē: paene; ut plērumque', es:'casi; por lo general'},
    gallia:{la:'Gallia, -ae f.', def:'terra inter Rhēnum, Pyrēnaeōs, Alpēs et Ōceanum', es:'Galia', nolex:1},
    incolo:{la:'incolō, -ere, incoluī', def:'incolit: habitat', es:'habitar', rad:'(íncola: habitante)'},
    institutum:{la:'īnstitūtum, -ī n.', def:'īnstitūtum: mōs, cōnsuētūdō', es:'institución, costumbre', rad:'instituto, institución'},
    humanitas:{la:'hūmānitās, -ātis f.', def:'hūmānitās: nātūra hominis; cultūra, ērudītiō', es:'humanidad; civilización', rad:'humanidad, humanidades'},
    virtus:{la:'virtūs, -ūtis f.', def:'virtūs: fortitūdō; quod bonum est in homine', es:'valor; virtud', rad:'virtud, virtuoso'},
    contendo:{la:'contendō, -ere, contendī, contentum', def:'contendit: pugnat; magnopere studet', es:'luchar; esforzarse', rad:'contender, contienda'},
    commentarius:{la:'commentārius, -iī m.', def:'commentārius: liber ubi rēs gestae breviter scrībuntur', es:'comentario, memoria', rad:'comentario'}
  },
  pre:[
    {t:'mc', step:0, kick:'Ante lēctiōnem · praevidē', q:'El libro empieza con «Gallia est omnis dīvīsa in partēs trēs». ¿Qué tipo de texto esperas?', o:['Una descripción geográfica antes de narrar la guerra.','Un poema de amor.','Una carta a su familia.'], a:0, ex:'César empieza como un geógrafo: presenta el terreno y los pueblos antes de la acción. Es lo que hace un buen informe.', note:['Estrategia','Anticipar el tipo de texto ayuda a leer.']},
    {t:'pairs', step:0, kick:'Ante lēctiōnem · verba', note:['Vocabulario previo','Palabras que vas a encontrar.'], pairs:[['incolō','habitar'],['īnstitūtum','institución, costumbre'],['flūmen','río'],['proelium','combate'],['fīnēs','territorio']]},
    {t:'mc', step:0, kick:'Ante lēctiōnem · map', q:'¿Qué río separa a los galos de los belgas, según César?', o:['El Marne y el Sena (Matrona et Sequana).','El Tíber.','El Guadiana (Anas).'], a:0, ex:'Lo verás en la tercera frase: Gallōs… ā Belgīs Matrona et Sēquana dīvidit.', note:['Geografía','Lee con un mapa al lado.']}
  ],
  extra:[
    {t:'mc', step:1, kick:'Intellege · argūmentum', q:'¿Por qué, según César, los belgas son los más valientes?', o:['Porque viven lejos de la Provincia romana, los comerciantes casi no llegan y luchan siempre con los germanos.','Porque son más numerosos.','Porque tienen mejores armas.'], a:0, ex:'propterea quod ā cultū atque hūmānitāte prōvinciae longissimē absunt… proximīque sunt Germānīs.', note:['Argumentación','Dos causas encadenadas.']},
    {t:'mc', step:1, kick:'Intellege · argūmentum', q:'¿Quiénes son, para César, los que «en su lengua se llaman celtas»?', o:['Los galos (en latín, Gallī).','Los belgas.','Los germanos.'], a:0, ex:'quī ipsōrum linguā Celtae, nostrā Gallī appellantur.', note:['Nombres','Endónimo y exónimo.']},
    {t:'cloze', step:3, kick:'Exercē · relātīvum', text:'Gallia est dīvīsa in partēs trēs, qu___ ūnam incolunt Belgae.', o:['ārum','ae','ōrum'], a:0, ex:'quārum: genitivo plural femenino (partēs).', note:['Relativo','Concuerda con partēs.']},
    {t:'cloze', step:3, kick:'Exercē · gerundīvum', text:'ea quae ad effēminand___ animōs pertinent', o:['ōs','um','ō'], a:0, ex:'Gerundivo concertado con animōs (masc. acus. pl.).', note:['Gerundivo','Concordancia.']},
    {t:'mc', step:3, kick:'Exercē · fōrmae', q:'«Hī omnēs linguā, īnstitūtīs, lēgibus inter sē differunt.» ¿Qué caso son linguā, īnstitūtīs, lēgibus?', o:['Ablativo (de relación: «en cuanto a»).','Dativo.','Nominativo.'], a:0, ex:'Se diferencian en la lengua, en las instituciones, en las leyes.', note:['Ablativo','De relación o limitación.']},
    {t:'mc', step:6, kick:'Cōgitā · historia', q:'César escribe en tercera persona («César hizo…»). ¿Qué efecto busca?', o:['Parecer un testigo objetivo, aunque es el protagonista e interesado.','Ocultar que él escribió el libro.','Seguir una regla gramatical.'], a:0, ex:'Es una estrategia retórica: la tercera persona da apariencia de informe imparcial. Leer críticamente es preguntarse quién narra y para qué.', note:['Lectura crítica','La voz del narrador.']},
    {t:'mc', step:6, kick:'Cōgitā · iūs', q:'¿Qué dice la Constitución de Colombia sobre las lenguas?', o:['El castellano es oficial, y las lenguas de los grupos étnicos también lo son en sus territorios (art. 10).','Solo el castellano tiene valor jurídico.','No dice nada de las lenguas.'], a:0, ex:'Art. 10. Además, el art. 7 reconoce la diversidad étnica y cultural, y la Ley 1381 de 2010 protege las lenguas nativas. César solo describía la diferencia; un Estado social de derecho la protege.', note:['Diversidad','De la Galia a Colombia.']}
  ],
  mosaic:['incolo','institutum','differo','flumen','humanitas','proximus','virtus','proelium','finis','contendo','commentarius']
});
