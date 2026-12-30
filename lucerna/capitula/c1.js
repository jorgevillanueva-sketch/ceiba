/* Lucerna · Capitulum I «Ēmerita Augusta» · Gradus I · contenido original.
   Inspirado en el método natural de H. H. Ørberg (Lingua Latina per se illustrata) sin reproducir su texto. */
(function (L) {
/* Lege: el episodio. pic = dibujo al margen; gl = glosas en latín (método natural) */
  const STORY = [
    {w:'N', la:'Ecce Ēmerita Augusta!', es:'¡Mira! Emerita Augusta.', pic:'urbs', gl:['ecce = ☞']},
    {w:'N', la:'Ēmerita Augusta urbs Rōmāna est.', es:'Emerita Augusta es una ciudad romana.', pic:'urbs', gl:['urbs: Rōma, Ēmerita']},
    {w:'N', la:'Ēmerita in Hispāniā est. Hispānia Rōmāna est.', es:'Emerita está en Hispania. Hispania es romana.', pic:'map', gl:['Hispānia ≈ España + Portugal']},
    {w:'N', la:'Anas fluvius est. In Hispāniā multī fluviī sunt: Anas, Tagus, Baetis.', es:'El Anas es un río. En Hispania hay muchos ríos: el Anas, el Tajo, el Betis.', pic:'fluvius', gl:['fluvius ≈ aqua', 'multī ↔ ūnus']},
    {w:'N', la:'Ecce pōns! Pōns nōn parvus est: pōns magnus et longus est.', es:'¡Mira, un puente! El puente no es pequeño: es grande y largo.', pic:'pons', gl:['magnus ↔ parvus']},
    {w:'N', la:'Lūcius vir Rōmānus est. Lūcius figulus est.', es:'Lucio es un hombre romano. Lucio es alfarero.', pic:'vir', gl:['figulus: lucernās facit']},
    {w:'L', la:'Ecce lucerna! Lucerna parva est.', es:'¡Mira, una lámpara! La lámpara es pequeña.', pic:'lucerna', gl:['lucerna = ☀ in nocte']},
    {w:'N', la:'Flāvia fēmina Rōmāna est. Titus puer est, Tullia puella est.', es:'Flavia es una mujer romana. Tito es un niño; Tulia es una niña.', pic:'familia', gl:['vir ↔ fēmina', 'puer ↔ puella']},
    {w:'N', la:'Lūcius et Flāvia Rōmānī sunt. Titus et Tullia līberī sunt.', es:'Lucio y Flavia son romanos. Tito y Tulia son sus hijos.', pic:'familia', gl:['līberī = puer + puella']},
    {w:'U', la:'Ubi est Ferōx?', es:'¿Dónde está Ferox?', pic:'canis', gl:['ubi? — in viā']},
    {w:'T', la:'Ferōx in viā est!', es:'¡Ferox está en la calle!', pic:'via', gl:['via: Ferōx in viā est']},
    {w:'C', la:'Quis est Ferōx? Estne Ferōx puer?', es:'¿Quién es Ferox? ¿Es Ferox un niño?', pic:'paed', gl:['quis? — Titus, Tullia', '-ne = ?']},
    {w:'U', la:'Minimē! Ferōx nōn puer est. Ferōx canis est.', es:'¡Para nada! Ferox no es un niño. Ferox es un perro.', pic:'canis', gl:['minimē ↔ ita']},
    {w:'C', la:'Ego nōn Rōmānus sum. Graecus sum: Nīciās paedagōgus sum.', es:'Yo no soy romano. Soy griego: soy Nicias, el pedagogo.', pic:'paed', gl:['ego sum ↔ is est', 'paedagōgus: magister Graecus']}
  ];

  /* Vocabulario del capítulo: clave → ficha. def es una glosa en latín; es, el significado. */
  const VOCAB = {
    ecce:{la:'ecce', def:'☞ «vidē!»', es:'¡mira!, he aquí', pic:'urbs'},
    urbs:{la:'urbs, urbis f.', def:'Rōma urbs est.', es:'ciudad', pic:'urbs', rad:'urbano, urbanidad'},
    romanus:{la:'Rōmānus, -a, -um', def:'Lūcius vir Rōmānus est.', es:'romano', pic:'vir', rad:'romano, románico, romance'},
    sum:{la:'sum, esse, fuī', def:'ego sum, tū es, is est; sunt (plūrēs)', es:'ser, estar', rad:'esencia, ente', f:'sum es est sumus estis sunt eram erās erat erāmus erātis erant erō eris erit erimus eritis erunt fuī fuistī fuit fuimus fuistis fuērunt fueram fuerat fuerant sim sīs sit sīmus sītis sint essem essēs esset essent esse este estō fore futūrus'},
    in:{la:'in (+ abl.)', def:'Ferōx in viā est.', es:'en', pic:'via'},
    hispania:{la:'Hispānia, -ae f.', def:'prōvincia Rōmāna', es:'Hispania (la península ibérica)', pic:'map', rad:'España, hispano'},
    provincia:{la:'prōvincia, -ae f.', def:'Hispānia, Graecia: prōvinciae', es:'provincia', pic:'map', rad:'provincia, provinciano'},
    anas:{la:'Anas, -ae m.', def:'fluvius in Hispāniā', es:'el Anas (hoy Guadiana)', pic:'fluvius', rad:'Guadiana (wādī + Anas)'},
    tagus:{la:'Tagus, -ī m.', def:'fluvius in Hispāniā', es:'el Tajo', pic:'fluvius'},
    baetis:{la:'Baetis, -is m.', def:'fluvius in Hispāniā', es:'el Betis (hoy Guadalquivir)', pic:'fluvius', rad:'Bética'},
    fluvius:{la:'fluvius, -iī m.', def:'Anas fluvius est.', es:'río', pic:'fluvius', rad:'fluvial, fluir'},
    multus:{la:'multus, -a, -um', def:'multī ↔ ūnus', es:'mucho; multī: muchos', rad:'mucho, multitud, múltiple'},
    pons:{la:'pōns, pontis m.', def:'Ecce pōns!', es:'puente', pic:'pons', rad:'puente, pontífice, pontón'},
    non:{la:'nōn', def:'Ferōx nōn puer est.', es:'no', rad:'no'},
    parvus:{la:'parvus, -a, -um', def:'parvus ↔ magnus', es:'pequeño', pic:'lucerna', rad:'párvulo'},
    magnus:{la:'magnus, -a, -um', def:'magnus ↔ parvus', es:'grande', pic:'pons', rad:'magno, magnífico, magnate'},
    et:{la:'et', def:'Titus et Tullia', es:'y', rad:'y (et > e > y)'},
    longus:{la:'longus, -a, -um', def:'pōns longus est', es:'largo', pic:'pons', rad:'longitud, luengo'},
    lucius:{la:'Lūcius, -iī m.', def:'vir Rōmānus, figulus', es:'Lucio', pic:'vir'},
    vir:{la:'vir, virī m.', def:'vir ↔ fēmina', es:'hombre, varón', pic:'vir', rad:'viril, virtud'},
    figulus:{la:'figulus, -ī m.', def:'figulus lucernās facit', es:'alfarero', pic:'vir', rad:'figura, ficción (de fingere, modelar)'},
    lucerna:{la:'lucerna, -ae f.', def:'lucerna in nocte lūcet', es:'lámpara de aceite', pic:'lucerna', rad:'lucerna, lucir, luz'},
    flavia:{la:'Flāvia, -ae f.', def:'fēmina Rōmāna', es:'Flavia', pic:'femina'},
    femina:{la:'fēmina, -ae f.', def:'fēmina ↔ vir', es:'mujer', pic:'femina', rad:'hembra, femenino'},
    titus:{la:'Titus, -ī m.', def:'puer Rōmānus', es:'Tito', pic:'puer'},
    puer:{la:'puer, puerī m.', def:'puer ↔ puella', es:'niño, muchacho', pic:'puer', rad:'pueril, puericultura'},
    tullia:{la:'Tullia, -ae f.', def:'puella Rōmāna', es:'Tulia', pic:'puella'},
    puella:{la:'puella, -ae f.', def:'puella ↔ puer', es:'niña, muchacha', pic:'puella'},
    liberi:{la:'līberī, -ōrum m. pl.', def:'puer + puella (Titus et Tullia)', es:'los hijos', pic:'familia'},
    ubi:{la:'ubi?', def:'ubi est Ferōx? — in viā', es:'¿dónde?', rad:'ubicar, ubicuo'},
    ferox:{la:'Ferōx, -ōcis', def:'canis Lūciī', es:'Ferox («Fiero»)', pic:'canis', rad:'feroz'},
    via:{la:'via, -ae f.', def:'Ferōx in viā est.', es:'calle, camino', pic:'via', rad:'vía, viaje'},
    quis:{la:'quis?', def:'quis est? — Titus, Tullia', es:'¿quién?'},
    ne:{la:'-ne', def:'Estne Ferōx puer? = ?', es:'partícula de pregunta (¿…?)'},
    minime:{la:'minimē', def:'minimē ↔ ita', es:'¡para nada!, no'},
    ita:{la:'itā', def:'ita ↔ minimē', es:'sí, así'},
    canis:{la:'canis, canis m./f.', def:'Ferōx canis est.', es:'perro, perra', pic:'canis', rad:'can, canino'},
    ego:{la:'ego', def:'ego sum ↔ is est', es:'yo', rad:'ego, egoísmo', f:'ego me mihi mihī mēcum'},
    graecus:{la:'Graecus, -a, -um', def:'Nīciās Graecus est.', es:'griego', pic:'paed', rad:'griego'},
    nicias:{la:'Nīciās, -ae m.', def:'paedagōgus Graecus', es:'Nicias', pic:'paed', f:'nicia niciam'},
    paedagogus:{la:'paedagōgus, -ī m.', def:'magister Graecus līberōrum', es:'pedagogo (esclavo o liberto griego que acompañaba y enseñaba a los niños)', pic:'paed', rad:'pedagogo, pedagogía'},
    augusta:{la:'Augusta', def:'Ēmerita Augusta', es:'Augusta (en honor de Augusto)', rad:'augusto, agosto'},
    emerita:{la:'Ēmerita, -ae f.', def:'urbs in Hispāniā', es:'Emerita (hoy Mérida)', pic:'urbs', rad:'Mérida, emérito'},
    homo:{la:'homō, hominis m.', def:'vir, fēmina, puer, puella: hominēs', es:'ser humano, persona', rad:'hombre, homicida, humano'},
    humanus:{la:'hūmānus, -a, -um', def:'quod hominis est', es:'humano', rad:'humano, humanidad, humanismo'},
    nihil:{la:'nihil', def:'nihil ↔ multa', es:'nada', rad:'nihilismo, aniquilar'},
    ab:{la:'ā, ab (+ abl.)', def:'ā mē = ex mē', es:'de, desde; por (agente)', f:'a ab abs'},
    alienus:{la:'aliēnus, -a, -um', def:'nōn meus', es:'ajeno, extraño', rad:'ajeno, alienar, alienígena'},
    puto:{la:'putō, putāre, putāvī, putātum', def:'cōgitō, iūdicō', es:'pensar, considerar', rad:'computar, disputar, reputación'},
    graecia:{la:'Graecia, -ae f.', def:'prōvincia ubi Graecī habitant', es:'Grecia', pic:'map'},
    italia:{la:'Italia, -ae f.', def:'Rōma in Italiā est', es:'Italia', pic:'map'},
    salve:{la:'salvē! salvēte!', def:'«Salvē, magister!»', es:'¡hola! (¡que estés sano!)', f:'salve salvete', rad:'salvar, saludo'},
    vale:{la:'valē! valēte!', def:'salvē ↔ valē', es:'¡adiós! (¡que estés bien!)', f:'vale valete', rad:'valer, valiente'},
    magister:{la:'magister, magistrī m.', def:'magister docet, discipulus discit', es:'maestro', pic:'paed', rad:'maestro, magisterio, magistral'},
    optime:{la:'optimē', def:'bene, melius, optimē', es:'¡muy bien!', rad:'óptimo'}
  };
  /* forma (minúsculas, sin macrones) → clave */
  const FORMS = {ecce:'ecce', urbs:'urbs', romana:'romanus', romanus:'romanus', romani:'romanus', est:'sum', sunt:'sum', sum:'sum', es:'sum', estne:'sum', in:'in',
    hispania:'hispania', provincia:'provincia', anas:'anas', tagus:'tagus', baetis:'baetis', fluvius:'fluvius', fluvii:'fluvius', multi:'multus',
    pons:'pons', non:'non', parvus:'parvus', parva:'parvus', magnus:'magnus', et:'et', longus:'longus', lucius:'lucius', vir:'vir', figulus:'figulus',
    lucerna:'lucerna', flavia:'flavia', femina:'femina', titus:'titus', puer:'puer', tullia:'tullia', puella:'puella', liberi:'liberi', ubi:'ubi',
    ferox:'ferox', via:'via', quis:'quis', minime:'minime', ita:'ita', canis:'canis', ego:'ego', graecus:'graecus', nicias:'nicias',
    paedagogus:'paedagogus', augusta:'augusta', emerita:'emerita'};

  /* Pasos del ciclo: 0 Lege, 1 Intellege, 2 Invenī, 3 Exercē, 4 Loquere, 5 Repete, 6 Cōgitā */
  const LESSON = [
    {t:'story', step:0, note:['Lectura con inducción contextual','El episodio está escrito solo en latín. El significado sale del dibujo, del contexto y de glosas en latín como «magnus ↔ parvus», a la manera del método natural de Ørberg. La traducción existe, pero hay que pedirla: así el cerebro intenta comprender antes de apoyarse en el español (input comprensible, Krashen, 1982).']},
    {t:'mc', step:1, item:'loc', kick:'Intellege · responde en latín', q:'Ubi est Ēmerita Augusta?', o:['In Hispāniā.','In Graeciā.','In Italiā.'], a:0, ex:'El texto dice: «Ēmerita in Hispāniā est.» Graecia e Italia no salen en el episodio, pero se adivinan por Graecus y por el mapa: eso es inducción.', note:['Comprensión antes que análisis','Las preguntas van en latín, como en los ejercicios de preguntas del método natural. Primero se comprueba que el sentido llegó; la gramática vendrá después.']},
    {t:'mc', step:1, item:'adj', listen:1, kick:'Intellege · escucha', q:'Estne pōns parvus?', o:['Minimē! Pōns magnus et longus est.','Itā, pōns parvus et pulcher est.','Minimē! Pōns in Italiā est.'], a:0, ex:'«Pōns nōn parvus est: pōns magnus et longus est.» Minimē niega con fuerza; ita afirma.', note:['Escucha activa','La pregunta se oye antes de leerse. La partícula -ne (estne?) convierte una afirmación en pregunta: el latín no necesita signos de interrogación para preguntar.']},
    {t:'mc', step:1, item:'voc', kick:'Intellege', lat:1, q:'Quis figulus est?', o:['Lūcius','Titus','Nīciās'], a:0, ex:'«Lūcius figulus est»: Lucio es alfarero y hace lucernas, las lámparas de aceite que dan nombre a esta app.', note:['Vocabulario en contexto','Figulus no se tradujo: se dedujo de la escena (un hombre, una lámpara de barro). Cada palabra nueva vuelve varias veces en el capítulo para fijarse.']},
    {t:'grammar', step:2, item:'num', kick:'Invenī · descubre la regla', q:'Mira las palabras resaltadas. ¿Qué cambia cuando hablamos de más de uno?', ex2:[['Lūcius Rōmān<b>us</b> <b>est</b>.','Lūcius et Flāvia Rōmān<b>ī</b> <b>sunt</b>.'],['Anas fluvi<b>us</b> <b>est</b>.','Multī fluvi<b>ī</b> <b>sunt</b>.']], o:['El verbo pasa de est a sunt y la terminación -us pasa a -ī.','Solo cambia el verbo: est pasa a sunt.','No cambia nada: el latín no distingue el plural.'], a:0, ex:'Exacto: en latín la terminación lleva la información. -us es singular y -ī es plural; est es singular y sunt es plural.', note:['Enfoque en la forma, por descubrimiento','La regla no se da: se descubre comparando frases que el estudiante ya entendió (Long, 1991). Luego se formula y se contrasta con el español.']},
    {t:'rule', step:2, note:['Contraste con el español','Los errores típicos del hispanohablante vienen de su lengua: busca artículos (el latín no los tiene), traduce est siempre como «es» (también significa «está») y no mira el final de la palabra.']},
    {t:'cloze', step:3, item:'est', kick:'Exercē · formae', text:'Tullia puella ___.', o:['est','sunt'], a:0, ex:'Tullia es una sola persona: est.', note:['Práctica de recuperación','Elegir obliga a recuperar la regla de memoria, lo que fortalece el recuerdo más que releerla (Roediger y Karpicke, 2006).']},
    {t:'cloze', step:3, item:'est', kick:'Exercē · formae', text:'Titus et Tullia līberī ___.', o:['est','sunt'], a:1, ex:'Titus y Tullia son dos: sunt. Fíjate también en līber-ī, que ya está en plural.', note:['Concordancia','El sujeto compuesto (Titus et Tullia) pide verbo en plural, igual que en español.']},
    {t:'cloze', step:3, item:'adj', kick:'Exercē · terminaciones', text:'Flāvia fēmina Rōmān___ est.', o:['a','us','ī'], a:0, ex:'Fēmina es femenina y termina en -a: el adjetivo concuerda, Rōmān-a. Vir Rōmān-us, fēmina Rōmān-a.', note:['Ejercicio de terminaciones','Completar solo la terminación centra la atención en la morfología, el corazón del latín. Es el tipo de ejercicio más característico del método natural.']},
    {t:'cloze', step:3, item:'num', kick:'Exercē · terminaciones', text:'In Hispāniā multī fluvi___ sunt.', o:['ī','us','a'], a:0, ex:'Multī y sunt anuncian plural masculino: fluvi-ī.', note:['Pistas redundantes','Multī, sunt y la terminación -ī dicen lo mismo tres veces: el latín es redundante y eso ayuda a leer.']},
    {t:'pairs', step:3, item:'voc', kick:'Exercē · verba', q:'Une cada palabra con su contrario.', pairs:[['magnus','parvus'],['vir','fēmina'],['puer','puella'],['itā','minimē']], note:['Antónimos en lugar de traducción','Ørberg define muchas palabras por su contrario (magnus ↔ parvus). Así el vocabulario se organiza en latín, sin pasar por el español.']},
    {t:'mc', step:3, item:'voc', kick:'Exercē · verba', pic:'pons', lat:1, q:'Quid est?', o:['Pōns est.','Fluvius est.','Urbs est.'], a:0, ex:'Es el puente romano de Emerita sobre el Anas, uno de los puentes romanos más largos que se conservan.', note:['Imagen y palabra','Asociar la palabra con la imagen, sin español de por medio, imita la inducción del texto ilustrado (Comenio, Orbis pictus, 1658).']},
    {t:'build', step:3, item:'ord', kick:'Exercē · respōnsa', q:'Quis est Titus?', words:['Titus','puer','est','puella','sunt'], ans:['Titus','puer','est'], ex:'Titus puer est. El verbo suele ir al final de la oración latina.', note:['Responder en latín','Ordenar palabras para responder obliga a producir una oración completa, con un andamio que evita la frustración.']},
    {t:'build', step:3, item:'ord', kick:'Exercē · respōnsa', q:'Ubi est Ēmerita?', words:['Ēmerita','in','Hispāniā','est','viā','sunt'], ans:['Ēmerita','in','Hispāniā','est'], ex:'Ēmerita in Hispāniā est. Con in, la a final es larga (Hispāniā): esa ā es una marca de caso que verás en el capítulo III.', note:['Andamiaje','Las palabras distractoras (viā, sunt) obligan a pensar en el sentido y en el número, no solo en el orden.']},
    {t:'talk', step:4, note:['Latín vivo y colloquia','Los escolares romanos bilingües practicaban diálogos de la vida diaria (Dickey, 2016). Hablar, aunque sea poco, fija la pronunciación y la cantidad de las vocales. La grabación queda solo en tu dispositivo.'], turns:[
      {c:'Salvē! Ego Nīciās sum.', es:'¡Hola! Yo soy Nicias.', o:['Salvē, magister!','Valē, magister!'], a:0, ex:'Salvē saluda al llegar; valē despide.'},
      {c:'Ubi est Ēmerita?', es:'¿Dónde está Emerita?', o:['Ēmerita in Hispāniā est.','Ēmerita in viā est.'], a:0, ex:'Emerita está en Hispania; Ferox es el que está en la calle.'},
      {c:'Estne Anas fluvius parvus?', es:'¿Es el Anas un río pequeño?', o:['Minimē! Anas fluvius magnus est.','Itā, Anas puella est.'], a:0, ex:'El Anas es un río grande. Y no es una niña…'},
      {c:'Optimē! Valē!', es:'¡Muy bien! ¡Adiós!', o:['Valē, magister!'], a:0, ex:'Valē: «que estés bien», la despedida romana.'}
    ]},
    {t:'pics', step:5, kick:'Repete · tesserae', note:['Repaso espaciado','Cada palabra dominada coloca una tesela en el mosaico. Las que fallas vuelven antes; las que aciertas, más tarde (Cepeda et al., 2006).'], items:[['canis',['canis','puer','vir']],['lucerna',['lucerna','pons','urbs']],['puella',['puella','femina','puer']],['fluvius',['fluvius','via','pons']]]},
    {t:'mc', step:6, item:'rad', kick:'Cōgitā · rādīcēs', q:'De fēmina salieron dos palabras españolas. ¿Cuál cambió en boca del pueblo durante siglos (palabra patrimonial)?', o:['hembra','femenino'], a:0, ex:'fēmina › fémna › hembra: la f- inicial pasó a h- y el grupo -mn- se volvió -mbr- (como en hominem › hombre). Femenino es un cultismo: se tomó del latín escrito y casi no cambió.', note:['Del latín al español','Patrimoniales y cultismos muestran que el español es latín que siguió vivo. Esta ruta conecta con Lengua Castellana y le da sentido inmediato al latín.']},
    {t:'mc', step:6, item:'rad', kick:'Cōgitā · rādīcēs', q:'El español heredó los sustantivos del acusativo latino. ¿Qué palabra viene de pontem (acusativo de pōns)?', o:['puente','pontífice','pontón'], a:0, ex:'pŏntem › puente: la o breve tónica diptonga en ue. Pontífice es culto: pontifex, «el que hace puentes», título del sumo sacerdote romano que hoy lleva el papa.', note:['Rigor filológico','Se parte del acusativo (pontem) y no del nominativo (pōns) porque de ahí vienen casi todos los sustantivos españoles.']},
    {t:'sent', step:6, note:['Sententia antiqua','Cada capítulo cierra con una frase auténtica que ya se puede leer en parte. Sirve de puente con Filosofía: la frase de Terencio se cita en debates sobre la dignidad humana y los derechos humanos.']},
    {t:'cando', step:6, note:['Autoevaluación','Los enunciados «Ya puedo…» hacen visible el logro y ayudan a regular el propio aprendizaje. Al docente le dicen qué reforzar.']}
  ];

  const RULE = {
    title:'Singular y plural',
    rows:[['','singular','plural'],['masculino (-us)','fluvius, Rōmānus','fluviī, Rōmānī'],['femenino (-a)','puella, Rōmāna','puellae, Rōmānae'],['verbo','est','sunt']],
    es:['El latín no tiene artículos: urbs es «la ciudad» o «una ciudad».','Est sirve para «es» y para «está»: Ferōx in viā est.','El verbo suele ir al final: Lūcius figulus est.','El adjetivo copia el género y el número: vir Rōmānus, fēmina Rōmāna, Rōmānī sunt.']
  };
  const SENT = {la:'Homō sum; hūmānī nihil ā mē aliēnum putō.', es:'Soy humano; nada de lo humano lo considero ajeno a mí.', src:'Terencio, Heautontimorumenos, verso 77 (163 a. C.)', know:['sum'], ask:'¿Ves la palabra sum? Ya la conoces. ¿Qué significaría hoy esta frase para la convivencia en tu colegio?'};
  const CANDO = ['Ya puedo decir qué es algo o alguien en latín (Lūcius figulus est).','Ya distingo el singular del plural (est / sunt, -us / -ī).','Ya pregunto y respondo con ubi?, quis? y -ne.','Ya pronuncio c, v y ae como un romano del siglo I.'];
  const MOSAIC = ['ecce','urbs','romanus','sum','hispania','ita','fluvius','multus','pons','magnus','parvus','vir','figulus','lucerna','femina','puer','puella','liberi','ubi','via','quis','minime','canis','paedagogus'];

  
  L.addChapter({key:'c1', order:1, gradus:1, n:'I', title:'Ēmerita Augusta', desc:'Una ciudad, un puente, una familia y un perro. Singular y plural, est y sunt.',
    story:STORY, vocab:VOCAB, forms:FORMS, lesson:LESSON, rules:[RULE], sent:SENT, cando:CANDO, mosaic:MOSAIC,
    end:'Leíste 14 frases latinas sin diccionario. En el Capítulo II conocerás a la avia Pompōnia y el genitivo: Tullia fīlia Lūciī est.'});
})(window.LUCERNA);
