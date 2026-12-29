/* Lucerna · Probātiō III «Trēs partēs» · cierre del Gradus III.
   Relato original de repaso + texto auténtico: César, Guerra de las Galias I 1, 1–4 (PerseusDL, phi0448.phi001). */
(function (L) {
  const STORY = [
    {w:'N', la:'Ūnō mēnse post, Titus in scholam Orbiliī rediit.', es:'Un mes después, Tito volvió a la escuela de Orbilio.', pic:'schola'},
    {w:'O', la:'Tite, cum tam longum iter fēceris, nārrā nōbīs quid vīderis.', es:'Tito, como has hecho un viaje tan largo, cuéntanos qué has visto.', pic:'schola', gl:['cum fēceris: quia fēcistī', 'quid vīderis: quaestiō oblīqua']},
    {w:'T', la:'Hispānia est omnis dīvīsa in partēs trēs: Baeticam, Lūsitāniam, Tarracōnēnsem.', es:'Hispania entera está dividida en tres partes: la Bética, la Lusitania y la Tarraconense.', pic:'map', gl:['dīvīsa: ā dīvidō']},
    {w:'O', la:'Ō Tite, Caesarem imitāris!', es:'¡Ay, Tito, estás imitando a César!', pic:'schola', gl:['imitāris: dēpōnēns']},
    {w:'T', la:'Nāvem cōnscendimus ut Tarracōnem nāvigārēmus; tempestāte ortā, paene mersī sumus.', es:'Subimos a un barco para navegar hasta Tarraco; cuando se levantó una tempestad, casi nos hundimos.', pic:'navis', gl:['tempestāte ortā: ablātīvus absolūtus', 'paene: ferē']},
    {w:'T', la:'Sī nāvis mersa esset, hīc nōn adessem!', es:'¡Si el barco se hubiera hundido, no estaría aquí!', pic:'puer'},
    {w:'T', la:'Imperātor ipse dīxit lucernās patris optimās esse.', es:'El propio emperador dijo que las lámparas de mi padre eran las mejores.', pic:'imperator'},
    {w:'T', la:'Vīdī etiam eum iūs dīcentem. Ars iūdicandī difficilis est!', es:'También lo vi administrar justicia. ¡El arte de juzgar es difícil!', pic:'ius'},
    {w:'O', la:'Bene, Tite. Nunc Caesar ipse legendus est. Audīte omnēs!', es:'Bien, Tito. Ahora hay que leer al propio César. ¡Escuchen todos!', pic:'schola', gl:['legendus est: legī dēbet']},
    {w:'N', la:'Discipulī, librīs apertīs, Caesarem legere coepērunt.', es:'Los alumnos, abiertos los libros, empezaron a leer a César.', pic:'liber', gl:['librīs apertīs: ablātīvus absolūtus']}
  ];

  const VOCAB = {
    schola:{la:'schola, -ae f.', def:'locus ubi puerī discunt', es:'escuela', pic:'schola', rad:'escuela, escolar'},
    pars:{la:'pars, partis f.', def:'quod ex tōtō sūmitur', es:'parte', f:'pars partis parti partem parte partes partium partibus', rad:'parte, partir, partícula'},
    divido:{la:'dīvidō, dīvidere, dīvīsī, dīvīsum', def:'in partēs secat', es:'dividir', rad:'dividir, división'},
    baetica:{la:'Baetica, -ae f.', def:'prōvincia Hispāniae ubi Hispalis est', es:'la Bética', rad:'bético'},
    lusitania:{la:'Lūsitānia, -ae f.', def:'prōvincia Hispāniae ad Ōceanum', es:'Lusitania', rad:'lusitano'},
    imitor:{la:'imitor, imitārī, imitātus sum', def:'similiter facit ac alius', es:'imitar', rad:'imitar, imitación'},
    orior:{la:'orior, orīrī, ortus sum', def:'nāscitur, incipit', es:'surgir, nacer', rad:'oriente, origen'},
    paene:{la:'paene', def:'ferē, nōn omnīnō', es:'casi', rad:'península (paene īnsula)'},
    discipulus:{la:'discipulus, -ī m.', def:'quī discit', es:'alumno, discípulo', pic:'schola', rad:'discípulo, disciplina'},
    gallia:{la:'Gallia, -ae f.', def:'terra inter Pyrēnaeōs et Rhēnum', es:'la Galia', rad:'galo, galicismo'},
    incolo:{la:'incolō, incolere, incoluī', def:'habitat', es:'habitar', rad:'(cf. íncola)'},
    belga:{la:'Belgae, -ārum m. pl.', def:'populus Galliae septentriōnālis', es:'los belgas', f:'belgae belgarum belgis belgas', rad:'belga'},
    aquitanus:{la:'Aquītānī, -ōrum m. pl.', def:'populus Galliae ad Pyrēnaeōs', es:'los aquitanos', f:'aquitani aquitanorum aquitanis aquitanos', rad:'Aquitania'},
    celta:{la:'Celtae, -ārum m. pl.', def:'Gallī suā linguā', es:'los celtas', f:'celtae celtarum', rad:'celta'},
    gallus:{la:'Gallus, -ī m.', def:'homō Galliae', es:'galo', f:'galli gallorum gallis gallos', rad:'galo'},
    appello:{la:'appellō, appellāre, appellāvī, appellātum', def:'nōmine vocat', es:'llamar, nombrar', rad:'apelar, apellido'},
    institutum:{la:'īnstitūtum, -ī n.', def:'mōs, cōnsuētūdō', es:'costumbre, institución', rad:'instituto, institución'},
    differo:{la:'differō, differre, distulī, dīlātum', def:'dissimilis est', es:'diferenciarse', f:'differo differt differunt', rad:'diferir, diferente'},
    garumna:{la:'Garumna, -ae m.', def:'flūmen Galliae', es:'el Garona'},
    matrona_fl:{la:'Mātrona, -ae m.', def:'flūmen Galliae', es:'el Marne', f:'matrona'},
    sequana:{la:'Sēquana, -ae m.', def:'flūmen Galliae (Lutētiae)', es:'el Sena'},
    propterea:{la:'proptereā', def:'ob eam rem (proptereā quod: quia)', es:'por eso (proptereā quod: porque)'},
    cultus:{la:'cultus, -ūs m.', def:'vīta ōrnāta et ērudīta', es:'cultura, refinamiento', rad:'culto, cultura'},
    humanitas:{la:'hūmānitās, hūmānitātis f.', def:'mōrēs hūmānī et ērudītī', es:'civilización, cultura', rad:'humanidad, humanidades'},
    commeo:{la:'commeō, commeāre, commeāvī', def:'saepe it et redit', es:'ir y venir', rad:'(cf. comercio)'},
    effemino:{la:'effēminō, effēmināre, effēmināvī, effēminātum', def:'mollem reddit', es:'ablandar, debilitar', rad:'afeminar'},
    pertineo:{la:'pertineō, pertinēre, pertinuī', def:'ad aliquid spectat', es:'tender a; pertenecer', rad:'pertenecer, pertinente'},
    importo:{la:'importō, importāre, importāvī, importātum', def:'in terram fert', es:'importar, traer', rad:'importar, importación'},
    proximus:{la:'proximus, -a, -um', def:'quī prope est, maximē propinquus', es:'muy cercano, vecino', rad:'próximo, prójimo'},
    germanus:{la:'Germānī, -ōrum m. pl.', def:'populus trāns Rhēnum', es:'los germanos', f:'germani germanorum germanis germanos', rad:'germano'},
    trans:{la:'trāns (+ acc.)', def:'ultrā, in alterā parte', es:'al otro lado de', rad:'trans-: transatlántico'},
    rhenus:{la:'Rhēnus, -ī m.', def:'flūmen magnum inter Galliam et Germāniam', es:'el Rin', f:'rhenus rhenum rheno rheni'},
    continenter:{la:'continenter', def:'sine intermissiōne', es:'continuamente', rad:'continente, continuo'},
    bellum:{la:'bellum, -ī n.', def:'pugna inter populōs', es:'guerra', rad:'bélico, beligerante'},
    caesar:{la:'Caesar, Caesaris m.', def:'Gāius Iūlius Caesar (100–44 a. Chr.)', es:'César', f:'caesar caesaris caesari caesarem caesare', rad:'césar, cesáreo, káiser'}
  };

  const LESSON = [
    {t:'story', step:0, note:['Probātiō: lectura nueva','Tito cuenta su viaje en la escuela usando todo el Gradus III: subjuntivo, cum, preguntas indirectas, ablativo absoluto, infinitivos, deponentes, gerundio y condicionales. Después leerás a César en su latín. En la Probātiō cuenta solo el primer acierto, y se aprueba con 60 %.']},
    {t:'mc', step:1, lat:1, kick:'Probātiō · intellege', q:'In quot partēs Hispānia dīvīsa est?', o:['In trēs.','In duās.','In quattuor.'], a:0, ex:'Baetica, Lūsītānia, Tarracōnēnsis: así la dividió Augusto.', note:['Comprensión literal','Las tres provincias de Hispania.']},
    {t:'mc', step:1, lat:1, kick:'Probātiō · intellege', q:'Cūr Orbilius dīcit Titum Caesarem imitārī?', o:['Quia Titus verbīs Caesaris ūtitur: «est omnis dīvīsa in partēs trēs».','Quia Titus librum Caesaris in itinere āmīsit et eum quaerit.','Quia Titus mīlitēs dūcere et bellum in Galliā gerere vult.'], a:0, ex:'Tito copia el famoso comienzo de César sobre la Galia.', note:['Inferencia','Para entender el chiste hay que conocer a César.']},
    {t:'mc', step:1, kick:'Probātiō · intellege', q:'«Sī nāvis mersa esset, hīc nōn adessem.» ¿Qué dice Tito?', o:['Que, si el barco se hubiera hundido, ahora no estaría aquí.','Que el barco se hundió y él llegó nadando a la costa.','Que, si el barco se hunde otra vez, él no viajará nunca más.'], a:0, ex:'Pluscuamperfecto (pasado irreal) + imperfecto (presente irreal): una condicional mixta.', note:['Condicional mixta','Capítulo XXIV.']},
    {t:'reading', step:1, title:'Gallia est omnis dīvīsa', src:'Julio César, Guerra de las Galias I 1, 1–4 (mediados del s. I a. C.) · texto latino auténtico', intro:'El comienzo más famoso de la prosa latina. César escribe con claridad y sin adornos. Busca un relativo, un gerundivo y una causal.', lines:[
      {la:'Gallia est omnis dīvīsa in partēs trēs, quārum ūnam incolunt Belgae, aliam Aquītānī, tertiam quī ipsōrum linguā Celtae, nostrā Gallī appellantur.', es:'La Galia entera está dividida en tres partes: una la habitan los belgas, otra los aquitanos, y la tercera los que en su propia lengua se llaman celtas y en la nuestra galos.'},
      {la:'Hī omnēs linguā, īnstitūtīs, lēgibus inter sē differunt. Gallōs ab Aquītānīs Garumna flūmen, ā Belgīs Mātrona et Sēquana dīvidit.', es:'Todos ellos se diferencian entre sí por la lengua, las costumbres y las leyes. A los galos los separa de los aquitanos el río Garona; de los belgas, el Marne y el Sena.'},
      {la:'Hōrum omnium fortissimī sunt Belgae, proptereā quod ā cultū atque hūmānitāte prōvinciae longissimē absunt, minimēque ad eōs mercātōrēs saepe commeant atque ea quae ad effēminandōs animōs pertinent important,', es:'De todos ellos los más valientes son los belgas, porque están lejísimos del refinamiento y la cultura de la Provincia, y rarísima vez llegan hasta ellos los comerciantes a llevarles lo que sirve para ablandar los ánimos;'},
      {la:'proximīque sunt Germānīs, quī trāns Rhēnum incolunt, quibuscum continenter bellum gerunt.', es:'y son vecinos de los germanos, que viven al otro lado del Rin, con quienes están continuamente en guerra.'}
    ], an:'Quārum y quibuscum son relativos (quibuscum = cum quibus). Ad effēminandōs animōs es ad + gerundivo de finalidad (Capítulo XXIII). Fortissimī y longissimē son superlativos. Fíjate en que César habla de sí mismo en tercera persona en toda la obra.'},
    {t:'mc', step:1, kick:'Probātiō · Caesar', q:'Según César, ¿por qué los belgas son los más valientes?', o:['Porque están lejos de la cultura de la Provincia, les llegan pocos comerciantes y luchan sin cesar con los germanos.','Porque son los más numerosos, viven junto al mar y sus ciudades tienen las murallas más altas de toda la Galia.','Porque aprendieron de los romanos el arte de la guerra y compran cada año las mejores armas en la Provincia.'], a:0, ex:'Proptereā quod… = porque. César une tres razones con -que y atque.', note:['Causa','proptereā quod.']},
    {t:'mc', step:1, kick:'Probātiō · Caesar', q:'¿Qué separa a los galos de los belgas?', o:['El Marne y el Sena (Mātrona et Sēquana), según César.','El Ródano y el Garona (Rhodanus et Garumna), según César.','El Rin y los Alpes (Rhēnus et Alpēs), según César.'], a:0, ex:'«Ā Belgīs Mātrona et Sēquana dīvidit.» El verbo va en singular porque los dos ríos forman una sola frontera.', note:['Comprensión literal','Geografía de la Galia.']},
    {t:'cloze', step:3, kick:'Probātiō · formae', text:'Nāvem cōnscendimus ut Tarracōnem nāvigā___.', o:['rēmus','mus','bimus'], a:0, ex:'Ut final tras un tiempo pasado: imperfecto de subjuntivo.', note:['Subjuntivo final','Capítulos XVII y XVIII.']},
    {t:'cloze', step:3, kick:'Probātiō · formae', text:'Nārrā nōbīs quid vīd___.', o:['eris','istī','ēs'], a:0, ex:'Pregunta indirecta: subjuntivo (perfecto) vīderis.', note:['Pregunta indirecta','Capítulo XIX.']},
    {t:'cloze', step:3, kick:'Probātiō · formae', text:'Cum tam longum iter fēc___, nārrā!', o:['eris','istī','it'], a:0, ex:'Cum causal: subjuntivo fēceris.', note:['Cum + subjuntivo','Capítulo XIX.']},
    {t:'cloze', step:3, kick:'Probātiō · formae', text:'Imperātor dīxit lucernās optimās ___.', o:['esse','sunt','esset'], a:0, ex:'Acusativo con infinitivo.', note:['AcI','Capítulo XX.']},
    {t:'cloze', step:3, kick:'Probātiō · formae', text:'Tempestāte ort___, paene mersī sumus.', o:['ā','am','ae'], a:0, ex:'Ablativo absoluto: el participio concuerda con tempestāte (ablativo femenino).', note:['Ablativo absoluto','Capítulo XXI.']},
    {t:'cloze', step:3, kick:'Probātiō · formae', text:'Ō Tite, Caesarem imitā___!', o:['ris','s','tur'], a:0, ex:'Deponente, 2.ª persona singular: imitāris («imitas»).', note:['Deponentes','Capítulo XXII.']},
    {t:'cloze', step:3, kick:'Probātiō · formae', text:'Ars iūdica___ difficilis est.', o:['ndī','ndum','re'], a:0, ex:'Genitivo del gerundio.', note:['Gerundio','Capítulo XXIII.']},
    {t:'cloze', step:3, kick:'Probātiō · formae', text:'Nunc Caesar ipse leg___ est.', o:['endus','enda','ere'], a:0, ex:'Perifrástica pasiva: Caesar es masculino, legendus est.', note:['Gerundivo','Capítulo XXIII.']},
    {t:'cloze', step:3, kick:'Probātiō · formae', text:'Sī nāvis mersa ___, hīc nōn adessem.', o:['esset','est','erit'], a:0, ex:'Irreal de pasado: pluscuamperfecto de subjuntivo (mersa esset).', note:['Condicionales','Capítulo XXIV.']},
    {t:'pairs', step:3, kick:'Probātiō · syntaxis', q:'Une cada frase con lo que ilustra.', pairs:[['ut nāvigārēmus','subjuntivo final'],['quid vīderis','pregunta indirecta'],['librīs apertīs','ablativo absoluto'],['legendus est','perifrástica pasiva'],['imitāris','verbo deponente']], note:['Síntesis','Todo el Gradus III.']},
    {t:'mc', step:6, kick:'Probātiō · rādīcēs', q:'¿Por qué la «península» se llama así?', o:['Porque procede de paene īnsula, «casi isla», según su etimología.','Porque viene de pinus, «pino»: tierra cubierta de pinos.','Porque viene de poena, «castigo»: tierra de desterrados.'], a:0, ex:'Paene = casi. La Península Ibérica es «casi una isla»: tierra rodeada de agua menos por un lado.', note:['Paene','«casi».']},
    {t:'mc', step:6, kick:'Cōgitā · historia', q:'César escribe sobre sí mismo en tercera persona («Caesar… iussit»). ¿Qué efecto busca?', o:['Parecer un relato objetivo, aunque es la versión del propio protagonista.','Ocultar que él escribió el libro, porque el Senado se lo había prohibido.','Seguir una regla de la gramática latina, que no admite «yo» en la historia.'], a:0, ex:'Los Comentarios son a la vez historia y propaganda política. Leer críticamente es preguntarse quién habla y para qué.', note:['Lectura crítica','La fuente también tiene intereses.']}
  ];

  L.addChapter({key:'p3', kind:'probatio', order:24.5, gradus:3, n:'P', title:'Trēs partēs', desc:'Tito cuenta su viaje en la escuela… al estilo de César. Demuestra todo lo del Gradus III.',
    story:STORY, vocab:VOCAB, forms:{rediit:'redeo', divisa:'divido', orta:'orior', mersi:'mergo', mersa:'mergo', adessem:'adsum', apertis:'aperio', quarum:'qui', quibuscum:'qui', aliam:'alius', matrona:'matrona_fl', leges:'lex', legibus:'lex'}, lesson:LESSON, rules:[], mosaic:['schola','divido','imitor','orior','paene','discipulus','gallia','incolo','appello','bellum','trans','proximus','caesar'],
    end:'Terminaste el Gradus III. En el Gradus IV, «Auctōrēs», Tito será mayor y leerá con Orbilio a los grandes autores: Cicerón, Catulo, Virgilio, Ovidio, Horacio, Séneca, Agustín y Tomás de Aquino.'});
})(window.LUCERNA);
