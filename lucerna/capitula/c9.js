/* Lucerna · Capitulum IX «Mīles» · Gradus II · contenido original (método natural).
   La Legio VII Gemina tenía su campamento en el actual León (de «Legiōnem») desde el año 74. */
(function (L) {
  const STORY = [
    {w:'N', la:'Hodiē Mārcus, frāter Lūciī, ad urbem Ēmeritam venit.', es:'Hoy Marco, el hermano de Lucio, llega a la ciudad de Emerita.', pic:'miles', gl:['urbs → ad urbem']},
    {w:'N', la:'Mārcus mīles legiōnis septimae Geminae est. Castra legiōnis procul ab Ēmeritā sunt.', es:'Marco es soldado de la legión séptima Gemina. El campamento de la legión está lejos de Emerita.', pic:'miles', gl:['legiō, legiōnis: multī mīlitēs', 'castra: domus mīlitum']},
    {w:'N', la:'Līberī patruum suum salūtant: «Salvē, patrue!»', es:'Los niños saludan a su tío: «¡Hola, tío!»', pic:'familia', gl:['patruus → «patrue!»']},
    {w:'T', la:'Patrue, quid mīlitēs in castrīs faciunt?', es:'Tío, ¿qué hacen los soldados en el campamento?', pic:'puer', gl:['mīles → mīlitēs']},
    {w:'M', la:'Mīlitēs multa faciunt: ambulant, mūrōs aedificant, arma cūrant.', es:'Los soldados hacen muchas cosas: marchan, construyen murallas, cuidan las armas.', pic:'miles', gl:['mūrus ▬', 'aedificant 🧱', 'arma: gladius, scūtum, pīlum']},
    {w:'M', la:'Mīles gladium, scūtum et pīlum habet. Mīles fortis est; mīlitēs fortēs sunt.', es:'El soldado tiene espada, escudo y jabalina. El soldado es valiente; los soldados son valientes.', pic:'miles', gl:['gladius 🗡', 'scūtum 🛡', 'pīlum ↗']},
    {w:'U', la:'Quis est dux legiōnis?', es:'¿Quién es el jefe de la legión?', pic:'puella', gl:['dux, ducis: quī dūcit']},
    {w:'M', la:'Lēgātus dux legiōnis est. Centuriō octōgintā mīlitēs dūcit.', es:'El legado es el jefe de la legión. Un centurión manda a ochenta soldados.', pic:'miles', gl:['centuriō, centuriōnis', 'LXXX']},
    {w:'M', la:'Ego nōn centuriō, sed signifer sum: signum centuriae portō.', es:'Yo no soy centurión, sino portaestandarte: llevo la insignia de la centuria.', pic:'miles', gl:['signifer = quī signum fert', 'centuria: LXXX mīlitēs']},
    {w:'T', la:'Estne vīta mīlitis dūra?', es:'¿Es dura la vida del soldado?', pic:'puer', gl:['dūrus ↔ mollis']},
    {w:'M', la:'Dūra est: hieme frīgus, aestāte calor, semper labor.', es:'Es dura: en invierno frío, en verano calor, siempre trabajo.', pic:'miles', gl:['hiems ❄ ↔ aestās ☀', 'semper ↔ numquam']},
    {w:'M', la:'Sed post vīgintī quīnque annōs mīles praemium accipit: pecūniam aut agrum.', es:'Pero después de veinticinco años el soldado recibe un premio: dinero o un terreno.', pic:'miles', gl:['annus: XII mēnsēs', 'ager 🌾']},
    {w:'L', la:'Sīcut veterānī Augustī: Ēmerita urbs veterānōrum est!', es:'¡Como los veteranos de Augusto: Emerita es una ciudad de veteranos!', pic:'urbs', gl:['veterānus = mīles ēmeritus']},
    {w:'N', la:'Mārcus līberīs dōna dat: Titō parvum gladium ligneum, Tulliae ānulum.', es:'Marco les da regalos a los niños: a Tito una espada pequeña de madera, a Tulia un anillo.', pic:'familia', gl:['ligneus: ē lignō', 'ānulus 💍']},
    {w:'U', la:'Grātiās tibi agō, patrue! Ānulus pulcher est.', es:'¡Gracias, tío! El anillo es precioso.', pic:'puella', gl:['grātiās agō = «grātiās!»']}
  ];

  const VOCAB = {
    legio:{la:'legiō, legiōnis f.', def:'multī mīlitēs (circiter V mīlia)', es:'legión', pic:'miles', rad:'legión, legionario, León (de Legiōnem)'},
    septimus:{la:'septimus, -a, -um', def:'VII', es:'séptimo', rad:'séptimo, septiembre'},
    geminus:{la:'geminus, -a, -um', def:'geminī: duo similēs', es:'gemelo; Gemina (nombre de legión)', rad:'gemelo, Géminis'},
    castra:{la:'castra, -ōrum n. pl.', def:'domus mīlitum', es:'campamento militar', pic:'miles', rad:'castro, -caster (Lancaster), alcázar (del árabe, de castrum)'},
    murus:{la:'mūrus, -ī m.', def:'▬ circum urbem', es:'muro, muralla', rad:'muro, mural, amurallar'},
    aedifico:{la:'aedificō, aedificāre, aedificāvī, aedificātum', def:'🧱 domum facit', es:'construir, edificar', rad:'edificar, edificio'},
    arma:{la:'arma, -ōrum n. pl.', def:'gladius, scūtum, pīlum', es:'armas', pic:'miles', rad:'arma, armar, armada, armadura'},
    curo:{la:'cūrō, cūrāre, cūrāvī, cūrātum', def:'cūram habet, servat', es:'cuidar, ocuparse de', rad:'curar, cura, curador, procurar'},
    gladius:{la:'gladius, -iī m.', def:'🗡', es:'espada', pic:'miles', rad:'gladiador, gladiolo'},
    scutum:{la:'scūtum, -ī n.', def:'🛡', es:'escudo', pic:'miles', rad:'escudo, escudero'},
    pilum:{la:'pīlum, -ī n.', def:'hasta Rōmāna ↗', es:'jabalina, pilo', pic:'miles'},
    dux:{la:'dux, ducis m.', def:'quī dūcit', es:'jefe, guía, general', pic:'imperator', rad:'duque, dux, conducir'},
    duco:{la:'dūcō, dūcere, dūxī, ductum', def:'ante aliōs it, imperat', es:'conducir, guiar, mandar', f:'duc', rad:'conducir, aducir, acueducto, dúctil'},
    legatus:{la:'lēgātus, -ī m.', def:'dux legiōnis', es:'legado (comandante de legión); embajador', pic:'imperator', rad:'legado, delegado'},
    centuria:{la:'centuria, -ae f.', def:'LXXX mīlitēs cum centuriōne', es:'centuria', pic:'miles', rad:'centuria, centurión'},
    centurio:{la:'centuriō, centuriōnis m.', def:'dux centuriae (LXXX mīlitum)', es:'centurión', pic:'miles', rad:'centurión, centuria'},
    signifer:{la:'signifer, signiferī m.', def:'quī signum fert', es:'portaestandarte', pic:'miles'},
    signum:{la:'signum, -ī n.', def:'imāgō in hastā quam mīlitēs sequuntur', es:'señal, insignia, estandarte', rad:'seña, señal, signo, insignia'},
    durus:{la:'dūrus, -a, -um', def:'dūrus ↔ mollis', es:'duro', rad:'duro, dureza, durar'},
    mollis:{la:'mollis, -e', def:'mollis ↔ dūrus', es:'blando, suave', rad:'muelle, molicie'},
    hiems:{la:'hiems, hiemis f.', def:'tempus frīgidum ❄', es:'invierno', rad:'invierno (de hībernum), hibernar'},
    aestas:{la:'aestās, aestātis f.', def:'tempus calidum ☀', es:'verano', rad:'estío, estival'},
    frigus:{la:'frīgus, frīgoris n.', def:'frīgus ↔ calor ❄', es:'frío', rad:'frío, frigorífico'},
    calor:{la:'calor, calōris m.', def:'calor ↔ frīgus 🔥', es:'calor', rad:'calor, caloría'},
    semper:{la:'semper', def:'semper ↔ numquam', es:'siempre', rad:'siempre'},
    numquam:{la:'numquam', def:'numquam ↔ semper', es:'nunca', rad:'nunca'},
    annus:{la:'annus, -ī m.', def:'XII mēnsēs', es:'año', rad:'año, anual, aniversario'},
    praemium:{la:'praemium, -iī n.', def:'dōnum prō labōre', es:'premio, recompensa', rad:'premio, premiar'},
    accipio:{la:'accipiō, accipere, accēpī, acceptum', def:'accipit ↔ dat', es:'recibir, aceptar', rad:'aceptar, acepción'},
    ager:{la:'ager, agrī m.', def:'🌾 terra culta', es:'campo, terreno', rad:'agrario, agricultura, agro'},
    sicut:{la:'sīcut', def:'ut, quōmodo', es:'así como, como'},
    veteranus:{la:'veterānus, -ī m.', def:'mīles ēmeritus', es:'veterano', pic:'miles', rad:'veterano'},
    ligneus:{la:'ligneus, -a, -um', def:'ē lignō', es:'de madera', rad:'leño, leña (de ligna), lignito'},
    anulus:{la:'ānulus, -ī m.', def:'💍', es:'anillo', rad:'anillo, anular'},
    lex:{la:'lēx, lēgis f.', def:'quod populus iubet', es:'ley', rad:'ley, legal, legislar, legítimo'},
    sileo:{la:'sileō, silēre, siluī', def:'nihil dīcit 🤫', es:'callar', rad:'silencio, silente'},
    enim:{la:'enim', def:'nam', es:'pues, en efecto'},
    nomen:{la:'nōmen, nōminis n.', def:'Titus, Tullia: nōmina', es:'nombre', rad:'nombre, nominal, nómina'},
    octoginta:{la:'octōgintā', def:'LXXX', es:'ochenta', rad:'ochenta, octogenario'},
    facilis:{la:'facilis, -e', def:'facilis ↔ difficilis', es:'fácil', rad:'fácil, facilidad'},
    mare:{la:'mare, maris n.', def:'aqua magna salsa 🌊', es:'mar', rad:'mar, marino, marea'}
  };

  const LESSON = [
    {t:'story', step:0, note:['El ejército romano','Una legión tenía unos 5000 soldados ciudadanos que servían 25 años. Al licenciarse recibían dinero o tierras: así nació Emerita. La Legio VII Gemina acampó en el norte de Hispania, y su campamento dio nombre a la ciudad de León (Legiōnem).']},
    {t:'mc', step:1, kick:'Intellege · responde en latín', q:'Quid Mārcus in legiōne est?', o:['Signifer.','Centuriō.','Lēgātus.'], a:0, ex:'«Ego nōn centuriō, sed signifer sum.» El signifer llevaba la insignia de su centuria; el águila de la legión la llevaba el aquilifer.', note:['Nōn… sed…','La estructura «no… sino…» ayuda a localizar la respuesta.']},
    {t:'mc', step:1, listen:1, kick:'Intellege · escucha', q:'Quid mīles post vīgintī quīnque annōs accipit?', o:['Praemium: pecūniam aut agrum.','Gladium: ligneum aut novum.','Nihil: iterum mīles est.'], a:0, ex:'El veterano recibía un premio: dinero o tierra para cultivar.', note:['Historia social','El premio del veterano explica la fundación de colonias como Emerita.']},
    {t:'mc', step:1, kick:'Intellege', q:'Quid Mārcus Tulliae dat?', o:['Ānulum.','Gladium.','Scūtum.'], a:0, ex:'A Tito le da una espada de madera; a Tulia, un anillo.', note:['Dativo en repaso','Titō, Tulliae: el dativo del Capítulo VII.']},
    {t:'grammar', step:2, kick:'Invenī · tertia dēclīnātiō', q:'Mira cómo cambian estas palabras. ¿Qué tienen en común?', ex2:[['mīles, <b>mīlitis</b>','mīlit<b>ēs</b>, mīlit<b>um</b>'],['dux, <b>ducis</b>','duc<b>em</b>, duc<b>ī</b>'],['legiō, <b>legiōnis</b>','legiōn<b>em</b>, legiōn<b>e</b>'],['frīgus, <b>frīgoris</b> (n.)','frīgor<b>a</b>']], o:['El nominativo es muy variado, pero todas hacen el genitivo en -is y siguen con la misma raíz.','El nominativo siempre termina en -us y el genitivo en -ī, con raíces que cambian en cada caso.','Son todas neutras: el nominativo y el acusativo son iguales y el plural termina en -a.'], a:0, ex:'Es la tercera declinación. El nominativo es impredecible (mīles, dux, legiō), por eso hay que aprender el genitivo: de él sale la raíz (mīlit-, duc-, legiōn-) para los demás casos.', note:['La declinación más grande','Casi la mitad de los sustantivos latinos son de la 3.ª. Por eso el diccionario siempre da el genitivo.']},
    {t:'rule', r:0, step:2, note:['Tercera declinación','Los sustantivos españoles vienen de la raíz del acusativo: mīlitem › (cultismo) militar; legiōnem › legión; leōnem › león.']},
    {t:'cloze', step:3, kick:'Exercē · tertia dēclīnātiō', text:'Centuriō multōs mīlit___ dūcit.', o:['ēs','is','um'], a:0, ex:'Objeto directo plural: mīlitēs.', note:['Acusativo plural de la 3.ª','-ēs, igual que el nominativo plural.']},
    {t:'cloze', step:3, kick:'Exercē · tertia dēclīnātiō', text:'Lēgātus dux legiōn___ est.', o:['is','em','e'], a:0, ex:'«De la legión»: genitivo legiōnis.', note:['Genitivo de la 3.ª','-is.']},
    {t:'cloze', step:3, kick:'Exercē · tertia dēclīnātiō', text:'Mārcus cum mīlit___ ambulat.', o:['ibus','ēs','um'], a:0, ex:'Cum pide ablativo; plural de la 3.ª: mīlitibus.', note:['Ablativo plural','-ibus, igual que el dativo plural.']},
    {t:'cloze', step:3, kick:'Exercē · tertia dēclīnātiō', text:'Hieme frīgus est; aestāte calor est. Mīlitēs frīgor___ nōn timent.', o:['a','ēs','em'], a:0, ex:'Frīgus es neutro: plural frīgora.', note:['Neutros de la 3.ª','Nominativo y acusativo plural en -a.']},
    {t:'cloze', step:3, kick:'Exercē · adiectīva', text:'Mīlitēs fort___ sunt.', o:['ēs','is','ī'], a:0, ex:'Fortis en plural: fortēs.', note:['Adjetivos de la 3.ª','Se declinan como los sustantivos de la 3.ª.']},
    {t:'pairs', step:3, kick:'Exercē · genetīvus', q:'Une cada nominativo con su genitivo.', pairs:[['mīles','mīlitis'],['dux','ducis'],['legiō','legiōnis'],['nōmen','nōminis']], note:['Aprender el genitivo','Es la clave de la 3.ª declinación.']},
    {t:'mc', step:3, kick:'Exercē · rādīcēs', q:'¿Por qué la ciudad de León se llama así?', o:['Por el campamento de la Legio VII Gemina: Legiōnem › León.','Por un león que defendió la ciudad: leōnem › León.','Por el emperador León, que la refundó: Leōnis › León.'], a:0, ex:'Del acusativo Legiōnem: se perdió la -m final y luego la -g- entre vocales, y así quedó León. El león del escudo de la ciudad es posterior, un «escudo parlante».', note:['Toponimia','Muchos nombres de lugar conservan palabras latinas: Mérida (Emerita), Zaragoza (Caesaraugusta), León (Legiōnem).']},
    {t:'build', step:3, kick:'Exercē · respōnsa', q:'Quis est dux legiōnis?', words:['Lēgātus','dux','legiōnis','est','legiō','ducem'], ans:['Lēgātus','dux','legiōnis','est'], ex:'Lēgātus dux legiōnis est.', note:['Genitivo de la 3.ª','Legiōnis, no legiō.']},
    {t:'build', step:3, kick:'Exercē · respōnsa', q:'Quid mīles habet?', words:['Mīles','gladium','et','scūtum','habet','mīlitēs'], ans:['Mīles','gladium','et','scūtum','habet'], ex:'Mīles gladium et scūtum habet.', note:['Repaso de casos','Nominativo de la 3.ª y acusativos de la 2.ª.']},
    {t:'talk', w:'M', step:4, note:['Hablar con el tío Marco','Marco pregunta y responde sobre la vida militar. Se practica la 3.ª declinación en situación.'], turns:[
      {c:'Salvē! Ego Mārcus sum, mīles. Quis es tū?', es:'¡Hola! Soy Marco, soldado. ¿Quién eres?', o:['Salvē, Mārce! Discipulus sum.','Salvē, Mārcus! Mīles sum.'], a:0, ex:'Vocativo Mārce.'},
      {c:'Quot mīlitēs centuriō dūcit?', es:'¿A cuántos soldados manda un centurión?', o:['Octōgintā mīlitēs dūcit.','Centum mīlitēs dūcit.'], a:0, ex:'A pesar del nombre (centum), en la época imperial la centuria tenía 80 hombres.'},
      {c:'Estne vīta mīlitis facilis?', es:'¿Es fácil la vida del soldado?', o:['Minimē! Vīta mīlitis dūra est.','Itā, vīta mīlitis mollis est.'], a:0, ex:'Frío, calor y trabajo: vida dura.'},
      {c:'Bene dīcis. Valē!', es:'Dices bien. ¡Adiós!', o:['Valē, patrue!'], a:0, ex:'Patruus → patrue.'}
    ]},
    {t:'pics', step:5, kick:'Repete · tesserae', note:['Repaso intercalado','Palabras del Gradus I y del nuevo capítulo.'], items:[['miles',['miles','senex','discipulus']],['gladius',['gladius','stilus','strigilis']],['scutum',['scutum','tabula','sporta']],['thermae',['thermae','castra','forum']]]},
    {t:'mc', step:6, kick:'Cōgitā · rādīcēs', q:'Signum dio dos palabras españolas. ¿Cuál es la patrimonial?', o:['seña','signo','insignia'], a:0, ex:'signum › seña (patrimonial, con -gn- › -ñ-), como lignum › leño. Signo e insignia son cultismos.', note:['Grupo -gn-','El grupo latino -gn- dio -ñ- en castellano: pugnum › puño.']},
    {t:'mc', step:6, kick:'Cōgitā · iūs', q:'«Silent enim lēgēs inter arma.» ¿Qué quiere decir Cicerón?', o:['Que en la guerra las leyes callan: la violencia suspende el derecho.','Que los soldados deben callar: hablar en campaña es delito.','Que las leyes prohíben las armas: ningún ciudadano puede llevarlas.'], a:0, ex:'Cicerón lo dice para defender a Milón, que mató a Clodio en una pelea armada. La frase se discute hoy en el derecho internacional humanitario: ¿deben callar las leyes en la guerra?', note:['Ruta del derecho','El Derecho Internacional Humanitario y el Bloque de Constitucionalidad colombiano (art. 93 y 214 de la Constitución) responden que no: hay reglas también en la guerra.']},
    {t:'sent', step:6, note:['Sententia antiqua','Lēgēs es plural de lēx, lēgis (3.ª declinación). La frase sirve para un debate en Filosofía del Derecho.']},
    {t:'cando', step:6, note:['Autoevaluación','La 3.ª declinación se domina aprendiendo siempre el genitivo con el nominativo.']}
  ];

  const RULES = [
    {title:'Tercera declinación', rows:[['caso','m./f. sg. (mīles)','m./f. pl.','neutro sg. (nōmen)','neutro pl.'],['nominativo','mīles','mīlitēs','nōmen','nōmina'],['vocativo','mīles','mīlitēs','nōmen','nōmina'],['acusativo','mīlitem','mīlitēs','nōmen','nōmina'],['genitivo','mīlitis','mīlitum','nōminis','nōminum'],['dativo','mīlitī','mīlitibus','nōminī','nōminibus'],['ablativo','mīlite','mīlitibus','nōmine','nōminibus']],
      es:['El nominativo es impredecible: hay que aprender el genitivo (mīles, mīlitis), que da la raíz.','Temas en -i (urbs, mare, fortis): genitivo plural -ium (urbium), ablativo -ī en los neutros (marī), plural neutro -ia (maria).','Los adjetivos de la 3.ª (fortis, ingēns, ācer) siguen este modelo con temas en -i.']}
  ];
  const SENT = {la:'Silent enim lēgēs inter arma.', es:'Porque las leyes callan en medio de las armas.', src:'Cicerón, En defensa de Milón 11 (52 a. C.)', know:['inter','arma','lex'], ask:'Cicerón usa la frase para justificar a un cliente que mató en una pelea. ¿Es aceptable? ¿Hay leyes que nunca deben callar, ni en la guerra?'};
  const CANDO = ['Ya declino sustantivos de la 3.ª a partir de su genitivo.','Ya distingo los neutros de la 3.ª (nōmen, nōmina).','Ya explico por qué León se llama León.','Ya describo un soldado romano y su equipo.'];
  const MOSAIC = ['legio','castra','murus','aedifico','arma','curo','gladius','scutum','dux','duco','centurio','signum','durus','hiems','aestas','frigus','calor','semper','numquam','annus','praemium','accipio','ager','lex','nomen'];

  L.addChapter({key:'c9', order:9, gradus:2, n:'IX', title:'Mīles', desc:'Llega el tío Marco, portaestandarte de la Legio VII Gemina. La tercera declinación.',
    story:STORY, vocab:VOCAB, lesson:LESSON, rules:RULES, sent:SENT, cando:CANDO, mosaic:MOSAIC,
    end:'Ya manejas la 3.ª declinación. En el Capítulo X Marco cuenta su viaje por la Vía de la Plata y aprenderás a hablar del pasado y del futuro: ambulābat, ambulābit.'});
})(window.LUCERNA);
