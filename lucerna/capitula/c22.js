/* Lucerna · Capitulum XXII «Hannibal» · Gradus III.
   Verbos deponentes e irregulares (volō, nōlō, mālō, ferō, eō, fīō).
   Fuentes verificadas (PerseusDL): Cornelio Nepote, Aníbal 2 (texto auténtico); Séneca, Epístolas 107, 11. */
(function (L) {
  const STORY = [
    {w:'N', la:'Vesperī, in hospitiō, Titus Nīciam interrogāre cōnābātur, sed Nīciās dormīre mālēbat.', es:'Por la tarde, en la posada, Tito intentaba hacerle preguntas a Nicias, pero Nicias prefería dormir.', pic:'domus', gl:['cōnābātur: temptābat (dēpōnēns)', 'mālēbat: magis volēbat']},
    {w:'T', la:'Nīcia, nōlī dormīre! Loquere mihi dē Carthāgine Novā: quis eam condidit?', es:'¡Nicias, no te duermas! Háblame de Cartago Nova: ¿quién la fundó?', pic:'puer', gl:['loquere: imperātīvus ā loquor', 'condidit: prīmus aedificāvit']},
    {w:'C', la:'Poenī eam condidērunt. Posteā Hannibal hinc profectus est, ut Rōmānōs aggrederētur.', es:'La fundaron los cartagineses. Después Aníbal partió de aquí para atacar a los romanos.', pic:'paed', gl:['profectus est: discessit', 'aggrederētur: oppugnāret']},
    {w:'T', la:'Hannibal? Ille quī cum elephantīs Alpēs trānsiit?', es:'¿Aníbal? ¿Aquel que cruzó los Alpes con elefantes?', pic:'puer', gl:['trānsiit: ā trānseō']},
    {w:'C', la:'Ipse. Audī: cum novem annōs nātus esset, cum patre Hamilcare in Hispāniam proficīscī voluit.', es:'El mismo. Escucha: cuando tenía nueve años, quiso partir con su padre Amílcar a Hispania.', pic:'paed', gl:['novem annōs nātus: IX annōrum']},
    {w:'C', la:'Pater eī dīxit: «Sī mēcum venīre vīs, iūrā tē numquam amīcum Rōmānōrum futūrum esse.»', es:'Su padre le dijo: «Si quieres venir conmigo, jura que nunca serás amigo de los romanos.»', pic:'paed', gl:['vīs: ā volō', 'iūrā: iūs iūrandum dā']},
    {w:'N', la:'Puer ad āram accessit et iūrāvit.', es:'El niño se acercó al altar y juró.', pic:'paed', gl:['āra: ubi deīs sacra fīunt']},
    {w:'T', la:'Et iūs iūrandum servāvit?', es:'¿Y cumplió el juramento?', pic:'puer', gl:['iūs iūrandum: prōmissum deīs testibus']},
    {w:'C', la:'Servāvit. Multōs annōs cum Rōmānīs pugnāvit; tandem victus procul ā patriā mortuus est.', es:'Lo cumplió. Luchó muchos años contra los romanos; al final, vencido, murió lejos de su patria.', pic:'paed', gl:['mortuus est: ā morior (dēpōnēns)']},
    {w:'T', la:'Quid fīet, sī Rōmānī et Poenī iterum pugnābunt?', es:'¿Qué pasará si romanos y cartagineses vuelven a luchar?', pic:'puer', gl:['fīet: futūrum ā fīō']},
    {w:'C', la:'Nihil timē: Carthāgō iam diū colōnia Rōmāna facta est.', es:'No temas nada: Cartago se hizo colonia romana hace ya mucho tiempo.', pic:'paed', gl:['facta est: ā fīō']},
    {w:'T', la:'Ego mālō amīcus esse quam hostis!', es:'¡Yo prefiero ser amigo que enemigo!', pic:'puer', gl:['mālō… quam: prefiero… a']},
    {w:'N', la:'Fābulā fīnītā, Titus dormīre cōnātus est; sed diū dē Hannibale cōgitābat.', es:'Terminada la historia, Tito intentó dormir; pero pensó largo rato en Aníbal.', pic:'domus', gl:['cōnātus est: temptāvit']}
  ];

  const VOCAB = {
    vesperi:{la:'vesperī', def:'tempore vespertīnō, sōle cadente', es:'al atardecer, por la tarde', rad:'víspera, vespertino'},
    interrogo:{la:'interrogō, interrogāre, interrogāvī, interrogātum', def:'quaestiōnēs facit', es:'preguntar, interrogar', rad:'interrogar, interrogatorio'},
    conor:{la:'cōnor, cōnārī, cōnātus sum', def:'temptat', es:'intentar', rad:'conato (intento)'},
    malo:{la:'mālō, mālle, māluī', def:'magis vult', es:'preferir', f:'malo mavis mavult malumus mavultis malunt malebam malebat malebant malam malet maluit malle mallem mallet'},
    condo:{la:'condō, condere, condidī, conditum', def:'prīmus aedificat; abscondit', es:'fundar; guardar', rad:'(cf. esconder, recóndito)'},
    poenus:{la:'Poenus, -ī m.', def:'Carthāginiēnsis', es:'cartaginés, púnico', rad:'púnico'},
    postea:{la:'posteā', def:'post id tempus', es:'después'},
    hinc:{la:'hinc', def:'ex hōc locō', es:'de aquí'},
    proficiscor:{la:'proficīscor, proficīscī, profectus sum', def:'iter incipit, discēdit', es:'partir, ponerse en camino'},
    aggredior:{la:'aggredior, aggredī, aggressus sum', def:'oppugnat, ad aliquem it', es:'atacar; emprender', rad:'agredir, agresión'},
    elephantus:{la:'elephantus, -ī m.', def:'🐘 bēstia ingēns', es:'elefante', rad:'elefante'},
    alpes:{la:'Alpēs, Alpium f. pl.', def:'montēs altissimī inter Italiam et Galliam', es:'los Alpes', f:'alpes alpium alpibus', rad:'alpino'},
    transeo:{la:'trānseō, trānsīre, trānsiī, trānsitum', def:'ab ūnā parte in alteram it', es:'atravesar, cruzar', f:'transeo transis transit transimus transeunt transibat transibit transiit transierunt transire transeat transiret', rad:'tránsito, transeúnte'},
    hannibal:{la:'Hannibal, Hannibalis m.', def:'dux Poenōrum (247–183 a. Chr.)', es:'Aníbal', f:'hannibal hannibalis hannibali hannibalem hannibale', rad:'Aníbal'},
    hamilcar:{la:'Hamilcar, Hamilcaris m.', def:'pater Hannibalis', es:'Amílcar', f:'hamilcar hamilcaris hamilcarem hamilcare', rad:'Amílcar'},
    iuro:{la:'iūrō, iūrāre, iūrāvī, iūrātum', def:'deōs testēs vocat', es:'jurar', rad:'jurar, juramento, perjurio'},
    accedo:{la:'accēdō, accēdere, accessī, accessum', def:'prope venit', es:'acercarse', rad:'acceder, acceso, accesible'},
    ara:{la:'āra, -ae f.', def:'ubi deīs sacra fīunt', es:'altar', rad:'(cf. «en aras de»)'},
    iusiurandum:{la:'iūs iūrandum, iūris iūrandī n.', def:'prōmissum deīs testibus', es:'juramento', f:'iusiurandum iurandum iurandi iurando', rad:'juramento'},
    pugno:{la:'pugnō, pugnāre, pugnāvī, pugnātum', def:'proelium facit', es:'luchar', rad:'pugna, pugnar, impugnar'},
    morior:{la:'morior, morī, mortuus sum', def:'vītam fīnit', es:'morir', rad:'morir, mortal, moribundo'},
    patria:{la:'patria, -ae f.', def:'terra patrum', es:'patria', rad:'patria, patriota, expatriar'},
    fatum:{la:'fātum, -ī n.', def:'quod deī dīxērunt futūrum esse', es:'destino, hado', rad:'hado, fatal, fatalismo'},
    traho:{la:'trahō, trahere, trāxī, tractum', def:'vī post sē dūcit', es:'arrastrar, tirar de', rad:'traer, tracción, tractor'},
    sequor:{la:'sequor, sequī, secūtus sum', def:'post aliquem it', es:'seguir', rad:'seguir, secuela, consecuencia'},
    utor:{la:'ūtor, ūtī, ūsus sum (+ abl.)', def:'aliquā rē ad aliquid facit', es:'usar, servirse de', rad:'usar, uso, útil'},
    puerulus:{la:'puerulus, -ī m.', def:'puer parvus', es:'niñito', rad:'pueril'},
    utpote:{la:'utpote', def:'quippe, ut quī', es:'como que, puesto que'},
    amplius:{la:'amplius', def:'plūs', es:'más', rad:'ampliar, amplio'},
    iuppiter:{la:'Iuppiter, Iovis m.', def:'rēx deōrum', es:'Júpiter', f:'iuppiter iovis iovi iovem iove', rad:'jovial, jueves (Iovis diēs)'},
    hostia:{la:'hostia, -ae f.', def:'animal quod deīs immolātur', es:'víctima (de un sacrificio)', rad:'hostia'},
    immolo:{la:'immolō, immolāre, immolāvī, immolātum', def:'hostiam deīs offert', es:'sacrificar, inmolar', rad:'inmolar'},
    conficio:{la:'cōnficiō, cōnficere, cōnfēcī, cōnfectum', def:'ad fīnem dūcit', es:'realizar, terminar', rad:'confección'},
    castra:{la:'castra, -ōrum n. pl.', def:'locus mūnītus ubi mīlitēs habitant', es:'campamento', f:'castra castrorum castris'},
    libenter:{la:'libenter', def:'cum gaudiō, nōn invītus', es:'con gusto'},
    coepi:{la:'coepī, coepisse', def:'incēpī', es:'comencé, empecé', f:'coepi coepit coeperunt coepissem coepisset coepisse'},
    dubito:{la:'dubitō, dubitāre, dubitāvī, dubitātum', def:'nōn certus est', es:'dudar', rad:'dudar, duda, dubitativo'},
    postulo:{la:'postulō, postulāre, postulāvī, postulātum', def:'petit, poscit', es:'pedir, exigir', rad:'postular, postulado'},
    adduco:{la:'addūcō, addūcere, addūxī, adductum', def:'ad aliquem locum dūcit', es:'conducir, llevar', rad:'aducir'},
    instituo:{la:'īnstituō, īnstituere, īnstituī, īnstitūtum', def:'incipit, cōnstituit', es:'empezar; establecer', rad:'instituto, institución'},
    removeo:{la:'removeō, removēre, remōvī, remōtum', def:'aliō movet', es:'apartar, retirar', rad:'remover, remoto'},
    iubeo:{la:'iubeō, iubēre, iussī, iussum', def:'imperat', es:'mandar, ordenar', rad:'yusivo (subjuntivo de mandato)'},
    amicitia:{la:'amīcitia, -ae f.', def:'amor inter amīcōs', es:'amistad', rad:'amistad, amigable'},
    usque:{la:'usque', def:'sine intermissiōne, ad…', es:'hasta, continuamente'},
    aetas:{la:'aetās, aetātis f.', def:'annī vītae; tempus', es:'edad, época', rad:'edad'},
    conservo:{la:'cōnservō, cōnservāre, cōnservāvī, cōnservātum', def:'servat, nōn perdit', es:'conservar, guardar', rad:'conservar, conservador'},
    quin:{la:'quīn', def:'post «nōn dubitō»: quod', es:'que (tras «no dudar»)'},
    reliquus:{la:'reliquus, -a, -um', def:'quī restat', es:'restante, que queda', rad:'reliquia'},
    divinus:{la:'dīvīnus, -a, -um', def:'quod ad deōs pertinet', es:'divino, sagrado', rad:'divino, adivinar'},
    dum:{la:'dum', def:'eō tempore quō', es:'mientras'},
    simul:{la:'simul', def:'eōdem tempore', es:'al mismo tiempo', rad:'simultáneo'},
    apud:{la:'apud (+ acc.)', def:'prope, in domō…', es:'junto a, en casa de'},
    sacrifico:{la:'sacrificō, sacrificāre, sacrificāvī, sacrificātum', def:'sacra facit, hostiam deīs offert', es:'sacrificar', rad:'sacrificio'},
    dubius:{la:'dubius, -a, -um', def:'nōn certus', es:'dudoso', rad:'dudoso, dubio («in dubio pro reo»)'},
    karthago:{la:'Karthāgō (Carthāgō), Karthāginis f.', def:'urbs Poenōrum in Āfricā', es:'Cartago', f:'karthago karthaginis karthagine karthaginem', rad:'cartaginés'}
  };

  const LESSON = [
    {t:'story', step:0, note:['Aníbal y Cartago Nova','Asdrúbal, cuñado de Aníbal, fundó Cartago Nova (Cartagena) hacia el 227 a. C. Desde allí partió Aníbal en el 218 a. C. para cruzar los Pirineos y los Alpes con su ejército y sus elefantes. Cornelio Nepote (s. I a. C.) cuenta, con palabras del propio Aníbal, el juramento que hizo de niño.']},
    {t:'mc', step:1, lat:1, kick:'Intellege · responde en latín', q:'Quid Nīciās facere mālēbat?', o:['Dormīre.','Loquī dē Hannibale.','Cantāre.'], a:0, ex:'«Nīciās dormīre mālēbat.» Mālō = magis volō.', note:['Mālō','preferir.']},
    {t:'mc', step:1, listen:1, lat:1, kick:'Intellege · escucha', q:'Quot annōs Hannibal nātus erat, cum iūrāvit?', o:['Novem.','Vīgintī.','Trēs.'], a:0, ex:'«Cum novem annōs nātus esset.»', note:['La edad en latín','novem annōs nātus: «nacido hace nueve años».']},
    {t:'mc', step:1, lat:1, kick:'Intellege', q:'Quid Hannibal iūrāvit?', o:['Sē numquam amīcum Rōmānōrum futūrum esse.','Sē Rōmānōs semper amātūrum esse.','Sē numquam in Hispāniam reditūrum esse.'], a:0, ex:'Iūrā tē numquam amīcum Rōmānōrum futūrum esse.', note:['AcI con futuro','Repaso del Capítulo XX.']},
    {t:'mc', step:1, kick:'Intellege', q:'¿Por qué Nicias tranquiliza a Tito?', o:['Porque Cartago es colonia romana desde hace mucho: ya no hay guerra.','Porque Aníbal vive en Tarraco y ya es amigo del emperador.','Porque los romanos tienen ahora más elefantes que los cartagineses.'], a:0, ex:'«Carthāgō iam diū colōnia Rōmāna facta est.» Augusto refundó Cartago como colonia romana.', note:['Historia','De enemiga a colonia.']},
    {t:'grammar', step:2, kick:'Invenī · dēpōnentia', q:'cōnābātur, loquere, profectus est, mortuus est: tienen forma pasiva. ¿Qué significan?', ex2:[['cōn<b>ābātur</b>','intentaba (no «era intentado»)'],['loque<b>re</b>!','¡habla!'],['profectus <b>est</b>','partió'],['mortuus <b>est</b>','murió']], o:['Significan en activa: son verbos deponentes, que «dejaron» la forma activa.','Significan en pasiva: el sujeto recibe la acción de otra persona no mencionada.','Significan en futuro: anuncian lo que el sujeto va a hacer más adelante.'], a:0, ex:'Dēpōnēns viene de dēpōnō, «dejar»: estos verbos dejaron sus formas activas y usan las pasivas con sentido activo. El participio perfecto es activo: profectus = «habiendo partido».', note:['Verbos deponentes','Forma pasiva, sentido activo.']},
    {t:'grammar', step:2, kick:'Invenī · volō, nōlō, mālō', q:'Tres verbos de la voluntad. ¿Cómo se relacionan?', ex2:[['volō, vīs, vult','quiero, quieres, quiere'],['nōlō (= nē + volō)','no quiero'],['mālō (= magis + volō)','prefiero'],['nōlī dormīre!','¡no duermas!']], o:['Nōlō y mālō son compuestos de volō; nōlī + infinitivo sirve para prohibir.','Los tres son deponentes de la 1.ª; nōlī + subjuntivo sirve para desear.','Vienen de volō, «volar»; nōlī + infinitivo sirve para dar permiso.'], a:0, ex:'Mālō… quam: «prefiero… a». Nōlī / nōlīte + infinitivo es la prohibición cortés: nōlī timēre, «no temas».', note:['Irregulares de voluntad','Muy frecuentes.']},
    {t:'grammar', step:2, kick:'Invenī · fīō', q:'«Quid fīet?» «Carthāgō colōnia facta est.» ¿Qué verbo es fīō?', ex2:[['fīō, fīs, fit','me hago, te haces, se hace'],['fīet','sucederá, se hará'],['facta est','se hizo, llegó a ser']], o:['Funciona como pasiva de faciō: «hacerse, llegar a ser, suceder».','Funciona como futuro de faciō: «haré, harás, hará» en cada persona.','Funciona como activa de fidō: «confiar, fiarse, tener confianza».'], a:0, ex:'Presente fīō, fīs, fit; imperfecto fīēbam; futuro fīam, fīēs, fīet; perfecto factus sum. Infinitivo fierī.', note:['La pasiva de faciō','También «suceder».']},
    {t:'rule', r:0, step:2, note:['Deponentes e irregulares','Las formas que más se repiten.']},
    {t:'cloze', step:3, kick:'Exercē · dēpōnentia', text:'Titus dormīre cōnā___ est.', o:['tus','vit','re'], a:0, ex:'Deponente: perfecto con forma pasiva cōnātus est.', note:['Perfecto deponente','participio + sum.']},
    {t:'cloze', step:3, kick:'Exercē · dēpōnentia', text:'Nīcia, loque___ mihi dē Hannibale!', o:['re','','te'], a:0, ex:'Imperativo singular de un deponente: loquere («¡habla!»).', note:['Imperativo deponente','-re.']},
    {t:'cloze', step:3, kick:'Exercē · dēpōnentia', text:'Hannibal ex Hispāniā profect___ est.', o:['us','um','a'], a:0, ex:'Concuerda con Hannibal (masculino singular): profectus.', note:['Concordancia','como en la pasiva.']},
    {t:'cloze', step:3, kick:'Exercē · volō', text:'Sī mēcum venīre ___, iūrā!', o:['vīs','vult','volō'], a:0, ex:'2.ª persona singular de volō: vīs.', note:['volō, vīs, vult','irregular.']},
    {t:'cloze', step:3, kick:'Exercē · mālō', text:'Ego ___ amīcus esse quam hostis.', o:['mālō','nōlō','volō'], a:0, ex:'«Prefiero… a…»: mālō… quam.', note:['mālō… quam','preferencia.']},
    {t:'cloze', step:3, kick:'Exercē · fīō', text:'Quid ___, sī iterum pugnābunt?', o:['fīet','faciet','fit'], a:0, ex:'«¿Qué sucederá?»: futuro fīet.', note:['fīō','suceder.']},
    {t:'pairs', step:3, kick:'Exercē · dēpōnentia', q:'Une el deponente con su significado.', pairs:[['loquor','hablar'],['sequor','seguir'],['proficīscor','partir'],['morior','morir'],['ūtor','usar']], note:['Deponentes frecuentes','Apréndelos de memoria.']},
    {t:'build', step:3, kick:'Exercē · nōlī', q:'Ordena: «¡No temas, Tito!»', words:['Nōlī','timēre','Tite','timē','nōn'], ans:['Nōlī','timēre','Tite'], ex:'Nōlī timēre, Tite!', note:['Prohibición','nōlī + infinitivo.']},
    {t:'mc', step:3, kick:'Exercē · rādīcēs', q:'¿Por qué el jueves se llama así?', o:['Porque viene de Iovis diēs, «día de Júpiter».','Porque viene de iocus, «juego»: día libre.','Porque viene de iuvenis, «joven»: día de clase.'], a:0, ex:'Iuppiter, Iovis › jueves (Iovis diēs). También «jovial»: los astrólogos decían que el planeta Júpiter daba buen humor.', note:['Los días de la semana','Lunes (Lūna), martes (Mārs), miércoles (Mercurius), jueves (Iuppiter), viernes (Venus).']},
    {t:'reading', step:4, title:'Iūs iūrandum Hannibalis', src:'Cornelio Nepote, Aníbal 2 (s. I a. C.) · texto latino auténtico', intro:'Aníbal, ya anciano y exiliado, le cuenta al rey Antíoco su juramento de niño. Busca un deponente (proficīscēns, proficīscī) y el verbo volō en subjuntivo (vellem).', lines:[
      {la:'«Pater meus» inquit «Hamilcar puerulō mē, utpote nōn amplius novem annōs nātō, in Hispāniam imperātor proficīscēns Karthāgine Iovī optimō maximō hostiās immolāvit.', es:'«Mi padre Amílcar», dijo, «siendo yo un niño de no más de nueve años, al partir de Cartago hacia Hispania como general, sacrificó víctimas a Júpiter Óptimo Máximo.'},
      {la:'Quae dīvīna rēs dum cōnficiēbātur, quaesīvit ā mē vellemne sēcum in castra proficīscī.', es:'Mientras se realizaba el rito, me preguntó si quería ir con él al campamento.'},
      {la:'Id cum libenter accēpissem atque ab eō petere coepissem nē dubitāret dūcere, tum ille “faciam” inquit “sī mihi fidem quam postulō dederis.”', es:'Como yo lo aceptara con gusto y empezara a pedirle que no dudara en llevarme, él dijo: “Lo haré, si me das la palabra que te pido.”'},
      {la:'Simul mē ad āram addūxit, apud quam sacrificāre īnstituerat, eamque cēterīs remōtīs tenentem iūrāre iussit numquam mē in amīcitiā cum Rōmānīs fore.', es:'Al mismo tiempo me llevó al altar en que había empezado a sacrificar y, apartados los demás, me hizo jurar, con la mano sobre él, que nunca estaría en amistad con los romanos.'},
      {la:'Id ego iūs iūrandum patrī datum usque ad hanc aetātem itā cōnservāvī, ut nēminī dubium esse dēbeat quīn reliquō tempore eādem mente sim futūrus.»', es:'Ese juramento dado a mi padre lo he guardado hasta esta edad, de modo que nadie debe dudar de que el resto de mi vida seguiré pensando lo mismo.»'}
    ], an:'Este pasaje reúne casi todo el Gradus III: ablativo absoluto (puerulō mē… nātō, cēterīs remōtīs), pregunta indirecta (vellemne), cum con subjuntivo (cum accēpissem), ut nē (nē dubitāret), AcI (mē… fore) y consecutiva (ita… ut).'},
    {t:'pics', step:5, kick:'Repete · tesserae', note:['Repaso intercalado','Palabras de capítulos anteriores.'], items:[['navis',['navis','circus','pons']],['imperator',['imperator','nauta','auriga']],['miles',['miles','vir','puer']]]},
    {t:'mc', step:6, kick:'Cōgitā · iūs', q:'Aníbal juró a los nueve años. ¿Qué diría hoy el derecho civil colombiano de una promesa hecha por un niño de esa edad?', o:['Que no lo obliga por sí solo: los impúberes son absolutamente incapaces (art. 1504 del Código Civil).','Que lo obliga para toda la vida, si juró ante su padre.','Que lo obliga desde los catorce años, aunque no la repita.'], a:0, ex:'Otra cosa es la fuerza moral de una promesa y la idea de que los pactos se cumplen (pacta sunt servanda, art. 26 de la Convención de Viena sobre el Derecho de los Tratados, 1969). ¿Debía Aníbal cumplir un juramento que no eligió libremente?', note:['Ruta del derecho','Capacidad, voluntad libre y fuerza de las promesas.']},
    {t:'sent', step:6, note:['Sententia antiqua','Volentem y nōlentem son participios de volō y nōlō: «al que quiere», «al que no quiere».']},
    {t:'cando', step:6, note:['Autoevaluación','Ya reconozco y traduzco los deponentes y uso volō, nōlō, mālō y fīō.']}
  ];

  const RULES = [
    {title:'Deponentes e irregulares', rows:[['verbo','presente','perfecto','infinitivo','significado'],['cōnor (1.ª)','cōnor, cōnāris, cōnātur','cōnātus sum','cōnārī','intentar'],['loquor (3.ª)','loquor, loqueris, loquitur','locūtus sum','loquī','hablar'],['proficīscor (3.ª)','proficīscor, -eris, -itur','profectus sum','proficīscī','partir'],['volō · nōlō · mālō','vult · nōn vult · māvult','voluī · nōluī · māluī','velle · nōlle · mālle','querer · no querer · preferir'],['fīō','fīō, fīs, fit','factus sum','fierī','hacerse, suceder']],
      es:['Los deponentes tienen forma pasiva y significado activo. Su participio perfecto es activo: secūtus, «habiendo seguido».','Imperativo deponente: -re (loquere, sequere); plural -minī.','Nōlī / nōlīte + infinitivo: prohibición («no hagas»).','Los compuestos de eō (trānseō, redeō, abeō) y de ferō (afferō, referō) siguen al simple.']}
  ];
  const SENT = {la:'Dūcunt volentem fāta, nōlentem trahunt.', es:'El destino guía al que quiere y arrastra al que no quiere.', src:'Séneca, Epístolas 107, 11 (s. I d. C.), traduciendo al estoico Cleantes', know:['duco','volo','fatum','nolo','traho'], ask:'Si hay cosas que no podemos cambiar, ¿qué depende de nosotros? ¿Aceptar es lo mismo que rendirse?'};
  const CANDO = ['Ya reconozco un verbo deponente y lo traduzco en activa.','Ya uso volō, nōlō y mālō, y prohíbo con nōlī.','Ya entiendo fīō como «hacerse, suceder».','Ya leí a Nepote en su latín original.'];
  const MOSAIC = ['interrogo','conor','malo','condo','poenus','proficiscor','aggredior','elephantus','transeo','hannibal','iuro','accedo','ara','iusiurandum','pugno','morior','patria','fatum','traho','sequor','utor','hostia','castra','iubeo','amicitia','aetas'];

  L.addChapter({key:'c22', order:22, gradus:3, n:'XXII', title:'Hannibal', desc:'En la posada de Tarraco, Nicias cuenta el juramento que Aníbal hizo a los nueve años. Deponentes y verbos irregulares.',
    story:STORY, vocab:VOCAB, forms:{maximo:'magnus', secum:'se', dubium:'dubius', fiet:'fio', fit:'fio', facta:'fio', vis:'volo', volentem:'volo', nolentem:'nolo', vellemne:'volo', vellem:'volo', esset:'sum', fore:'sum', futurus:'sum', nato:'nascor', natus:'nascor'}, lesson:LESSON, rules:RULES, sent:SENT, cando:CANDO, mosaic:MOSAIC,
    end:'Tito sueña con elefantes. En el Capítulo XXIII asistirá a un juicio presidido por el emperador y descubrirá qué es la justicia para los juristas romanos.'});
})(window.LUCERNA);
