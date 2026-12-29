/* Lucerna · Capitulum XXVII «Vergilius» · Gradus IV.
   El hexámetro dactílico y el lenguaje poético (plural poético, genitivo en -um, hipérbaton).
   Fuente verificada (PerseusDL, phi0690.phi003): Virgilio, Eneida I 1–11. */
(function (L) {
  const STORY = [
    {w:'N', la:'Vēre Lūcius novam lucernam fēcit, in quā vir senem in umerīs portābat et puerum manū dūcēbat.', es:'En primavera Lucio hizo una lámpara nueva, en la que un hombre llevaba a un anciano sobre los hombros y guiaba a un niño de la mano.', pic:'lucerna', gl:['umerī: ubi bracchia corporī iunguntur']},
    {w:'T', la:'Pater, quis est ille vir?', es:'Papá, ¿quién es ese hombre?', pic:'puer'},
    {w:'L', la:'Aenēās est, quī, Trōiā ārdente, patrem Anchīsēn umerīs portāvit et fīlium Ascanium sēcum dūxit.', es:'Es Eneas, que, mientras ardía Troya, llevó a hombros a su padre Anquises y se llevó consigo a su hijo Ascanio.', pic:'vir', gl:['Troiā ārdente: ablātīvus absolūtus', 'Anchīsēn: accūsātīvus Graecus']},
    {w:'L', la:'Rōmānī eum ob pietātem laudant: deōs, patriam, parentēs colēbat.', es:'Los romanos lo alaban por su piedad: honraba a los dioses, a la patria y a los padres.', pic:'vir', gl:['pietās: amor et officium ergā deōs, patriam, parentēs']},
    {w:'N', la:'In scholā Orbilius carmen Vergiliī recitāvit et pedēs digitīs numerāvit.', es:'En la escuela, Orbilio recitó el poema de Virgilio y fue contando los pies con los dedos.', pic:'schola'},
    {w:'O', la:'Audīte: «Arma virumque canō…» Sex pedēs habet: dactylōs et spondēōs.', es:'Escuchen: «Canto las armas y al hombre…» Tiene seis pies: dáctilos y espondeos.', pic:'schola'},
    {w:'Q', la:'Cūr Vergilius dīcit «canō», nōn «nārrō»?', es:'¿Por qué Virgilio dice «canto» y no «narro»?', pic:'puer'},
    {w:'O', la:'Quia poēta epicus nōn sōlum nārrat, sed cantat, sīcut Homērus.', es:'Porque el poeta épico no solo narra, sino que canta, como Homero.', pic:'schola'},
    {w:'N', la:'Domum regressus, Titus patrem fessum vīdit.', es:'De vuelta en casa, Tito vio a su padre cansado.', pic:'domus', gl:['regressus: postquam rediit (dēpōnēns)']},
    {w:'T', la:'Pater, sīcut Aenēās, tē iuvābō. Dā mihi illās lucernās portandās!', es:'Papá, como Eneas, te ayudaré. ¡Dame esas lámparas para llevarlas!', pic:'puer', gl:['portandās: ut eās portem']},
    {w:'L', la:'Ecce Aenēās noster!', es:'¡Aquí está nuestro Eneas!', pic:'vir'}
  ];

  const VOCAB = {
    ver:{la:'vēr, vēris n.', def:'tempus annī post hiemem', es:'primavera', rad:'primavera (prīmum vēr), verano'},
    umerus:{la:'umerus, -ī m.', def:'pars corporis ubi bracchium incipit', es:'hombro', rad:'húmero'},
    aeneas:{la:'Aenēās, -ae m.', def:'hērōs Troiānus, Rōmānōrum auctor', es:'Eneas', f:'aeneas aeneae aeneam aenea', rad:'Eneida'},
    troia:{la:'Trōia, -ae f.', def:'urbs Asiae ā Graecīs dēlēta', es:'Troya', rad:'troyano'},
    ardeo:{la:'ārdeō, ārdēre, ārsī, ārsum', def:'flammīs ūritur', es:'arder', rad:'arder, ardiente'},
    anchises:{la:'Anchīsēs, -ae m.', def:'pater Aenēae', es:'Anquises', f:'anchises anchisen anchisae anchise'},
    ascanius:{la:'Ascanius, -ī m.', def:'fīlius Aenēae (quī et Iūlus)', es:'Ascanio'},
    pietas:{la:'pietās, pietātis f.', def:'amor et officium ergā deōs, patriam, parentēs', es:'piedad, sentido del deber', rad:'piedad, piadoso'},
    colo:{la:'colō, colere, coluī, cultum', def:'cūrat, honōrat; agrum labōrat', es:'cultivar; honrar', rad:'cultivo, culto, colono'},
    vergilius:{la:'Vergilius, -ī m.', def:'Pūblius Vergilius Marō (70–19 a. Chr.), poēta', es:'Virgilio', rad:'virgiliano'},
    recito:{la:'recitō, recitāre, recitāvī, recitātum', def:'vōce clārā legit', es:'recitar', rad:'recitar, recital'},
    pes:{la:'pēs, pedis m.', def:'pars corporis quā ambulāmus; pars versūs', es:'pie', rad:'pie, pedestre, pedal'},
    digitus:{la:'digitus, -ī m.', def:'pars manūs (quīnque in manū)', es:'dedo', rad:'dígito, digital'},
    dactylus:{la:'dactylus, -ī m.', def:'pēs: longa, brevis, brevis', es:'dáctilo', rad:'dáctilo (del griego «dedo»)'},
    spondeus:{la:'spondēus, -ī m.', def:'pēs: longa, longa', es:'espondeo', rad:'espondeo'},
    cano:{la:'canō, canere, cecinī, cantum', def:'cantat', es:'cantar', rad:'canto, cantar'},
    epicus:{la:'epicus, -a, -um', def:'quī dē hērōibus canit', es:'épico', rad:'épico, epopeya'},
    homerus:{la:'Homērus, -ī m.', def:'poēta Graecus, Īliadis et Odysseae auctor', es:'Homero'},
    iuvo:{la:'iuvō, iuvāre, iūvī, iūtum', def:'auxilium fert', es:'ayudar', rad:'ayudar, ayuda'},
    profugus:{la:'profugus, -a, -um', def:'quī ā patriā fugit', es:'prófugo, desterrado', rad:'prófugo'},
    litus:{la:'lītus, lītoris n.', def:'terra ad mare', es:'costa, playa', rad:'litoral'},
    superi:{la:'superī, -ōrum m. pl.', def:'deī quī in caelō sunt', es:'los dioses de arriba', f:'superi superum superorum superis'},
    saevus:{la:'saevus, -a, -um', def:'crūdēlis', es:'cruel, feroz', rad:'(cf. sevicia)'},
    memor:{la:'memor, memoris', def:'quī meminit', es:'que recuerda; rencoroso', rad:'memoria'},
    iuno:{la:'Iūnō, Iūnōnis f.', def:'rēgīna deōrum, uxor Iovis', es:'Juno', rad:'junio (mēnsis Iūnius)'},
    patior:{la:'patior, patī, passus sum', def:'fert, tolerat', es:'sufrir, soportar', rad:'pasión, paciente, pasivo'},
    infero:{la:'īnferō, īnferre, intulī, illātum', def:'in locum fert', es:'llevar a, introducir', f:'infero infert inferret intulit'},
    latium:{la:'Latium, -ī n.', def:'regiō Italiae ubi Rōma est', es:'el Lacio', rad:'latín, latino'},
    genus:{la:'genus, generis n.', def:'gēns, stirps; modus', es:'linaje, raza; clase', rad:'género, generación'},
    latinus:{la:'Latīnus, -a, -um', def:'quod ad Latium pertinet', es:'latino', rad:'latino, latín'},
    albanus:{la:'Albānus, -a, -um', def:'quod ad Albam Longam pertinet', es:'albano, de Alba Longa'},
    moenia:{la:'moenia, -ium n. pl.', def:'mūrī urbis', es:'murallas', f:'moenia moenium moenibus', rad:'(cf. munición)'},
    musa:{la:'Mūsa, -ae f.', def:'dea carminum', es:'musa', rad:'musa, museo, música'},
    memoro:{la:'memorō, memorāre, memorāvī, memorātum', def:'nārrat, in memoriam revocat', es:'recordar, contar', rad:'memorable'},
    numen:{la:'nūmen, nūminis n.', def:'vīs et voluntās deī', es:'voluntad divina, divinidad', rad:'numinoso'},
    doleo:{la:'doleō, dolēre, doluī', def:'dolōrem sentit', es:'doler, sentir dolor', rad:'doler, dolor, doliente'},
    regina:{la:'rēgīna, -ae f.', def:'uxor rēgis; fēmina quae regit', es:'reina', rad:'reina, regio'},
    volvo:{la:'volvō, volvere, volvī, volūtum', def:'in orbem vertit', es:'hacer girar; pasar por', rad:'volver, revolución, volumen'},
    casus:{la:'cāsus, -ūs m.', def:'quod accidit; cāsus nōminis', es:'caída; desgracia; caso', rad:'caso, casual, ocaso'},
    insignis:{la:'īnsignis, -e', def:'clārus, nōtus', es:'insigne, ilustre', rad:'insigne, insignia'},
    labor:{la:'labor, labōris m.', def:'opus difficile', es:'trabajo, fatiga', rad:'labor, laborioso'},
    impello:{la:'impellō, impellere, impulī, impulsum', def:'ad aliquid movet, cōgit', es:'impulsar, empujar', rad:'impeler, impulso'},
    caelestis:{la:'caelestis, -e', def:'quod in caelō est', es:'celeste', rad:'celeste, celestial'},
    ira:{la:'īra, -ae f.', def:'animus īrātus', es:'ira, cólera', rad:'ira, iracundo'},
    ora_c:{la:'ōra, -ae f.', def:'fīnis, lītus', es:'costa, orilla, región', rad:'orilla'},
    lavinius:{la:'Lāvīnius, -a, -um', def:'quod ad Lāvīnium urbem pertinet', es:'de Lavinio'},
    rex:{la:'rēx, rēgis m.', def:'quī rēgnum regit', es:'rey', rad:'rey, real, regio'},
    ob:{la:'ob (+ acc.)', def:'propter', es:'a causa de, por'},
    adeo_v:{la:'adeō, adīre, adiī, aditum', def:'ad aliquem it; subit', es:'acercarse; afrontar', f:'adire adit adeunt'},
    regredior:{la:'regredior, regredī, regressus sum', def:'redit', es:'regresar', rad:'regresar, regresión'}
  };

  const LESSON = [
    {t:'story', step:0, note:['Eneas en las lámparas','Las lámparas romanas de barro llevaban escenas en el disco central. Eneas huyendo de Troya con su padre a hombros y su hijo de la mano era un motivo muy querido: la imagen de la pietās romana. Virgilio (70–19 a. C.) contó su historia en la Eneida.']},
    {t:'mc', step:1, lat:1, kick:'Intellege · responde en latín', q:'Quem Aenēās umerīs portāvit?', o:['Patrem Anchīsēn.','Fīlium Ascanium.','Rēgem Trōiae.'], a:0, ex:'«Patrem Anchīsēn umerīs portāvit et fīlium Ascanium sēcum dūxit.»', note:['Comprensión literal','Tres generaciones.']},
    {t:'mc', step:1, listen:1, kick:'Intellege · escucha', q:'¿Por qué Virgilio dice «canto» y no «narro»?', o:['Porque el poeta épico canta, como Homero.','Porque el poeta épico no conoce la historia que cuenta.','Porque «narro» no existe en latín y tuvo que buscar otra palabra.'], a:0, ex:'«Poēta epicus nōn sōlum nārrat, sed cantat, sīcut Homērus.» La Odisea empieza igual: «Háblame, Musa…».', note:['La épica','Canto, no relato.']},
    {t:'mc', step:1, kick:'Intellege', q:'¿Por qué Lucio llama a Tito «nuestro Eneas»?', o:['Porque Tito quiere ayudar a su padre cansado, como Eneas ayudó al suyo.','Porque Tito quiere viajar a Italia y fundar allí una ciudad nueva.','Porque Tito dibujó a Eneas en la lámpara nueva de su padre.'], a:0, ex:'Tito practica la pietās: el deber y el cariño hacia los padres.', note:['Pietās','Más que «piedad».']},
    {t:'grammar', step:2, kick:'Invenī · hexameter', q:'Arma vi|rumque ca|nō, Trō|iae quī | prīmus ab | ōrīs. ¿Cuántos pies tiene el verso?', ex2:[['Arma vi-','dáctilo (— ∪ ∪)'],['-rumque ca-','dáctilo'],['-nō, Trō-','espondeo (— —)'],['-iae quī','espondeo'],['prīmus ab','dáctilo (5.º pie)'],['ōrīs','6.º pie, dos sílabas']], o:['Seis: es un hexámetro dactílico.','Cinco: es un pentámetro elegíaco.','Ocho: es un verso octosílabo.'], a:0, ex:'El quinto pie casi siempre es dáctilo y el sexto tiene dos sílabas: por eso los finales de hexámetro suenan «— ∪ ∪ | — —» (prīmus ab ōrīs).', note:['El hexámetro','El verso de la épica.']},
    {t:'grammar', step:2, kick:'Invenī · sermō poēticus', q:'Lāvīnia lītora, superum, deum, Anchīsēn. ¿Qué rasgos poéticos ves?', ex2:[['lītora','plural poético: una costa, en plural'],['superum, deum','genitivo plural en -um (= superōrum, deōrum)'],['Anchīsēn','acusativo griego en -ēn'],['saevae memorem Iūnōnis ob īram','hipérbaton: palabras que van juntas aparecen separadas']], o:['Plural poético, genitivo en -um, formas griegas e hipérbaton.','Prosa jurídica, dativos en -bus, palabras técnicas y repeticiones.','Latín cristiano, infinitivos en -ier, préstamos hebreos y rimas.'], a:0, ex:'La poesía latina separa el adjetivo de su sustantivo (saevae… Iūnōnis) para crear tensión y belleza. En español lo hacía Góngora.', note:['Lengua poética','Libertades del verso.']},
    {t:'rule', r:0, step:2, note:['El hexámetro y la lengua poética','La tabla de este capítulo.']},
    {t:'mc', step:3, kick:'Exercē · hexameter', q:'En «prīmus ab ōrīs», ¿qué pies hay?', o:['Un dáctilo (prīmus ab) y un final de dos sílabas (ōrīs).','Dos espondeos (prī-mus y ab ō-) y una sílaba suelta (rīs).','Un espondeo (prīmus) y un dáctilo al final (ab ōrīs).'], a:0, ex:'prī-mus ab: — ∪ ∪; ō-rīs: — —. Es el final típico del hexámetro.', note:['Final de hexámetro','— ∪ ∪ | — —.']},
    {t:'mc', step:3, kick:'Exercē · sermō poēticus', q:'«Rēgīna deum». ¿Qué significa deum aquí?', o:['De los dioses: genitivo plural poético (= deōrum).','A la diosa: dativo singular poético (= deae).','Oh dios: vocativo singular antiguo (= dee).'], a:0, ex:'Juno es «la reina de los dioses». En poesía, deum puede ser genitivo plural.', note:['Genitivo en -um','Cuidado con el contexto.']},
    {t:'cloze', step:3, kick:'Exercē · verba', text:'Arma virumque ___, Trōiae quī prīmus ab ōrīs', o:['canō','canit','cantāmus'], a:0, ex:'Primera persona: «canto». El poeta habla en primera persona.', note:['Eneida I 1','memorízalo.']},
    {t:'cloze', step:3, kick:'Exercē · verba', text:'Tantaene animīs caelestibus ___?', o:['īrae','īra','īrās'], a:0, ex:'Nominativo plural, sujeto de un est implícito: «¿tantas iras (hay) en los ánimos celestes?»', note:['Eneida I 11','pregunta retórica.']},
    {t:'cloze', step:3, kick:'Exercē · ablātīvus absolūtus', text:'Trōiā ārdent___, Aenēās patrem portāvit.', o:['e','em','ī'], a:0, ex:'Ablativo absoluto con participio de presente: ārdente.', note:['Repaso','Capítulo XXI.']},
    {t:'pairs', step:3, kick:'Exercē · Aenēis', q:'Une cada personaje con quién es.', pairs:[['Aenēās','héroe troyano'],['Anchīsēs','padre de Eneas'],['Ascanius','hijo de Eneas'],['Iūnō','diosa enemiga de los troyanos']], note:['Personajes','de la Eneida.']},
    {t:'mc', step:3, kick:'Exercē · rādīcēs', q:'¿De dónde viene la palabra «verano»?', o:['De vēr, «primavera»: de vērānum tempus, la estación que seguía a la primavera temprana.','De vērus, «verdadero»: de vērānum tempus, la estación más auténtica de todo el año.','De videō, «ver»: de vidērānum tempus, la estación en que hay más luz para ver.'], a:0, ex:'Vēr › verano; prīmum vēr («el comienzo del vēr») › primavera.', note:['Estaciones','Del latín.']},
    {t:'reading', step:4, title:'Arma virumque canō', src:'Virgilio, Eneida I 1–11 (19 a. C.) · texto latino auténtico', intro:'El comienzo de la epopeya de Roma. Primero el poeta anuncia el tema (1–7); luego invoca a la Musa (8–11). Lee en voz alta, marcando los seis pies.', lines:[
      {la:'Arma virumque canō, Trōiae quī prīmus ab ōrīs', es:'Canto las armas y al hombre que, el primero, desde las costas de Troya'},
      {la:'Ītaliam, fātō profugus, Lāvīniaque vēnit', es:'llegó a Italia, prófugo por el destino, y a las costas de Lavinio,'},
      {la:'lītora, multum ille et terrīs iactātus et altō', es:'muy zarandeado por tierra y por mar'},
      {la:'vī superum saevae memorem Iūnōnis ob īram;', es:'por la fuerza de los dioses, a causa de la ira rencorosa de la cruel Juno;'},
      {la:'multa quoque et bellō passus, dum conderet urbem,', es:'y que mucho sufrió también en la guerra, hasta fundar una ciudad'},
      {la:'īnferretque deōs Latiō, genus unde Latīnum,', es:'y llevar sus dioses al Lacio; de donde vienen el linaje latino,'},
      {la:'Albānīque patrēs, atque altae moenia Rōmae.', es:'los padres albanos y las murallas de la alta Roma.'},
      {la:'Mūsa, mihi causās memorā, quō nūmine laesō,', es:'Musa, recuérdame las causas: por qué ofensa a su divinidad'},
      {la:'quidve dolēns, rēgīna deum tot volvere cāsūs', es:'o dolida por qué, la reina de los dioses obligó a un hombre'},
      {la:'īnsignem pietāte virum, tot adīre labōrēs', es:'insigne por su piedad a pasar por tantas desgracias, a afrontar tantos trabajos.'},
      {la:'impulerit. Tantaene animīs caelestibus īrae?', es:'¿Tan grandes iras caben en los ánimos celestes?'}
    ], an:'Busca: dum conderet (dum + subjuntivo: «hasta que fundara»), quō nūmine laesō (ablativo absoluto en pregunta indirecta), impulerit (perfecto de subjuntivo en pregunta indirecta). La épica latina cabe entera en estos once versos: viaje, guerra, dioses y destino.'},
    {t:'pics', step:5, kick:'Repete · tesserae', note:['Repaso intercalado','Palabras de la historia.'], items:[['vir',['vir','femina','canis']],['urbs',['urbs','villa','navis']],['lucerna',['lucerna','liber','domus']]]},
    {t:'mc', step:6, kick:'Cōgitā · iūs', q:'La pietās romana incluía cuidar a los padres ancianos. ¿Qué dice la Constitución colombiana sobre eso?', o:['Que el Estado, la sociedad y la familia concurrirán a proteger y asistir a las personas de la tercera edad (artículo 46).','Que los ancianos deben valerse por sí mismos y que el Estado solo interviene cuando no tienen familia (artículo 46).','Que solo los hijos mayores responden por los padres ancianos, y que lo hacen con una cuota fija mensual (artículo 44).'], a:0, ex:'El artículo 46 reparte el deber entre Estado, sociedad y familia. Eneas cargando a Anquises es la imagen antigua de ese deber.', note:['Ruta del derecho','Solidaridad entre generaciones.']},
    {t:'sent', step:6, note:['Sententia antiqua','Virgilio se pregunta si los dioses pueden tener pasiones tan humanas.']},
    {t:'cando', step:6, note:['Autoevaluación','Ya mido un hexámetro y reconozco rasgos de la lengua poética.']}
  ];

  const RULES = [
    {title:'El hexámetro y la lengua poética', rows:[['rasgo','forma poética','forma corriente','ejemplo'],['hexámetro','6 pies (— ∪ ∪ o — —)','—','Arma vi|rumque ca|nō…'],['genitivo plural','-um','-ōrum','deum = deōrum'],['perfecto 3.ª plural','-ēre','-ērunt','tenuēre = tenuērunt'],['plural poético','lītora','lītus','Lāvīnia lītora'],['acusativo griego','-ēn','-em','Anchīsēn']],
      es:['El quinto pie del hexámetro casi siempre es dáctilo; el sexto tiene dos sílabas.','La cesura es una pausa dentro del verso, normalmente en el tercer pie (canō, | Troiae).','El hipérbaton separa palabras que concuerdan: saevae memorem Iūnōnis ob īram.']}
  ];
  const SENT = {la:'Tantaene animīs caelestibus īrae?', es:'¿Tan grandes iras caben en los ánimos celestes?', src:'Virgilio, Eneida I 11 (19 a. C.)', know:['tantus','animus','caelestis','ira'], ask:'¿Por qué a veces les atribuimos a los poderosos (o a los dioses) nuestras propias pasiones?'};
  const CANDO = ['Ya mido un hexámetro dactílico.','Ya reconozco el plural poético, el genitivo en -um y el hipérbaton.','Ya leí el comienzo de la Eneida en su latín.'];
  const MOSAIC = ['ver','umerus','aeneas','troia','pietas','colo','vergilius','pes','cano','iuvo','profugus','litus','saevus','iuno','patior','genus','moenia','musa','numen','regina','casus','labor','caelestis','ira'];

  L.addChapter({key:'c27', order:27, gradus:4, n:'XXVII', title:'Vergilius', desc:'Lucio hace una lámpara con Eneas, y Tito aprende a recitar el hexámetro. Métrica épica y lengua poética.',
    story:STORY, vocab:VOCAB, forms:{regem:'rex', adire:'adeo_v', ora:'ora_c', oris:'ora_c', italiam:'italia', laviniaque:'lavinius', lavinia:'lavinius', iactatus:'iacto', alto:'altus', vi:'vis', superum:'superi', deum:'deus', passus:'patior', inferret:'infero', laeso:'laedo', quidve:'quis', casus:'casus', impulerit:'impello', tantaene:'tantus', regressus:'regredior', spondeos:'spondeus', dactylos:'dactylus', ardente:'ardeo'}, lesson:LESSON, rules:RULES, sent:SENT, cando:CANDO, mosaic:MOSAIC,
    end:'En el Capítulo XXVIII, Tito sueña con volar, y Orbilio le cuenta la historia de Dédalo e Ícaro según Ovidio.'});
})(window.LUCERNA);
