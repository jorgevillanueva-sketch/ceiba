/* Lucerna · Capitulum XXVI «Catullus» · Gradus IV.
   Cantidad de las sílabas, el dístico elegíaco y la elisión.
   Fuentes verificadas (PerseusDL, phi0472.phi001): Catulo, poemas 101 y 85. */
(function (L) {
  const STORY = [
    {w:'N', la:'Hieme Pompōnia avia, plēna annōrum, placidē mortua est.', es:'En invierno murió serenamente la abuela Pomponia, llena de años.', pic:'avia', gl:['plēna annōrum: senex']},
    {w:'N', la:'Tōta familia trīstis erat; Titus diū flēbat.', es:'Toda la familia estaba triste; Tito lloró largo rato.', pic:'familia', gl:['flēbat: lacrimās fundēbat']},
    {w:'N', la:'Post fūnus Lūcius et Titus ad sepulcrum iērunt, quod prope viam positum erat.', es:'Después del funeral, Lucio y Tito fueron al sepulcro, que estaba junto al camino.', pic:'via', gl:['Rōmānī sepulcra extrā urbem, prope viās, pōnēbant']},
    {w:'L', la:'Tite, avia tua tē valdē amābat. Quid eī dīcere vīs?', es:'Tito, tu abuela te quería mucho. ¿Qué quieres decirle?', pic:'vir'},
    {w:'T', la:'Nesciō, pater. Trīstis sum, sed etiam grātus. Utrumque sentiō.', es:'No sé, papá. Estoy triste, pero también agradecido. Siento las dos cosas.', pic:'puer', gl:['utrumque: et hoc et illud']},
    {w:'N', la:'Posteā in scholā Orbilius, cum Titum trīstem vīdisset, carmen Catullī lēgit.', es:'Después, en la escuela, Orbilio, al ver triste a Tito, leyó un poema de Catulo.', pic:'schola'},
    {w:'O', la:'Catullus frātrem in Asiā āmīserat. Longum iter fēcit, ut eī ad sepulcrum «avē atque valē» dīceret.', es:'Catulo había perdido a su hermano en Asia. Hizo un largo viaje para decirle ante su tumba «salve y adiós».', pic:'schola', gl:['avē: salūtātiō', 'valē: salūtātiō ultima']},
    {w:'T', la:'Catullus igitur idem sentiēbat quod ego.', es:'Entonces Catulo sentía lo mismo que yo.', pic:'puer'},
    {w:'O', la:'Poētae verba inveniunt quae nōs nōn invenīmus. Ideō eōs legimus.', es:'Los poetas encuentran las palabras que nosotros no encontramos. Por eso los leemos.', pic:'schola'},
    {w:'N', la:'Postrīdiē Titus ad sepulcrum rediit et lucernam patris accendit.', es:'Al día siguiente Tito volvió al sepulcro y encendió una lámpara de su padre.', pic:'lucerna', gl:['Rōmānī lucernās in sepulcrīs accendēbant']},
    {w:'T', la:'Avia cārissima, avē atque valē.', es:'Abuela queridísima, salve y adiós.', pic:'puer'}
  ];

  const VOCAB = {
    placide:{la:'placidē', def:'tranquillē, sine dolōre', es:'serenamente', rad:'plácido'},
    fleo:{la:'fleō, flēre, flēvī, flētum', def:'lacrimās fundit', es:'llorar'},
    funus:{la:'fūnus, fūneris n.', def:'pompa mortuī', es:'funeral', rad:'funeral, fúnebre, funesto'},
    sepulcrum:{la:'sepulcrum, -ī n.', def:'locus ubi mortuus pōnitur', es:'sepulcro, tumba', rad:'sepulcro, sepultura'},
    gratus:{la:'grātus, -a, -um', def:'quī grātiās agit; iūcundus', es:'agradecido; grato', rad:'grato, gratitud'},
    uterque:{la:'uterque, utraque, utrumque', def:'et hic et ille', es:'ambos, cada uno de los dos', f:'uterque utraque utrumque utriusque utrique utrosque'},
    catullus:{la:'Catullus, -ī m.', def:'Gāius Valerius Catullus (c. 84–54 a. Chr.), poēta Vērōnēnsis', es:'Catulo', rad:'Catulo'},
    carmen:{la:'carmen, carminis n.', def:'poēma; cantus', es:'poema, canto', rad:'(cf. «carmina», poemas)'},
    asia:{la:'Asia, -ae f.', def:'prōvincia Rōmāna trāns mare Aegaeum', es:'Asia (la provincia, en la actual Turquía)'},
    igitur:{la:'igitur', def:'itaque', es:'por tanto, entonces'},
    poeta:{la:'poēta, -ae m.', def:'quī carmina facit', es:'poeta', rad:'poeta, poético'},
    ideo:{la:'ideō', def:'ob eam rem', es:'por eso'},
    gens:{la:'gēns, gentis f.', def:'populus, nātiō', es:'pueblo, nación', rad:'gente, gentilicio'},
    aequor:{la:'aequor, aequoris n.', def:'mare (verbum poēticum)', es:'mar, llanura del mar', rad:'(cf. ecuánime, igual)'},
    veho:{la:'vehō, vehere, vexī, vectum', def:'portat; passīvē: nāvigat, equitat', es:'llevar; (pasiva) viajar', rad:'vehículo'},
    miser:{la:'miser, misera, miserum', def:'īnfēlīx', es:'desdichado, triste', f:'miser misera miserum miseras miseri miserum', rad:'mísero, miseria'},
    inferiae:{la:'īnferiae, -ārum f. pl.', def:'dōna quae mortuīs dantur', es:'ofrendas fúnebres', f:'inferiae inferias inferiis'},
    postremus:{la:'postrēmus, -a, -um', def:'ultimus', es:'último', rad:'postrero'},
    dono:{la:'dōnō, dōnāre, dōnāvī, dōnātum', def:'dōnum dat', es:'regalar, honrar con un don', rad:'donar, donación'},
    munus:{la:'mūnus, mūneris n.', def:'dōnum; officium', es:'regalo, ofrenda; deber', rad:'municipio, remunerar'},
    mors:{la:'mors, mortis f.', def:'fīnis vītae', es:'muerte', rad:'muerte, mortal'},
    mutus:{la:'mūtus, -a, -um', def:'quī nōn loquitur', es:'mudo', rad:'mudo'},
    nequiquam:{la:'nēquīquam', def:'frūstrā, sine fructū', es:'en vano'},
    adloquor:{la:'adloquor, adloquī, adlocūtus sum', def:'loquitur ad aliquem', es:'dirigir la palabra a', rad:'alocución'},
    cinis:{la:'cinis, cineris m.', def:'quod post ignem restat', es:'ceniza', rad:'ceniza, cinerario'},
    quandoquidem:{la:'quandoquidem', def:'quoniam', es:'puesto que'},
    tete:{la:'tēte', def:'tē (cum vī)', es:'a ti (enfático)', nog:1},
    aufero:{la:'auferō, auferre, abstulī, ablātum', def:'ā locō fert, ēripit', es:'llevarse, arrebatar', f:'aufero aufert auferunt abstulit abstulisti ablatum', rad:'ablativo (caso de «quitar»)'},
    heu:{la:'heu', def:'vōx dolōris', es:'¡ay!'},
    indigne:{la:'indignē', def:'iniūstē, nōn meritō', es:'injustamente', rad:'indigno'},
    adimo:{la:'adimō, adimere, adēmī, adēmptum', def:'aufert', es:'quitar, arrebatar', rad:'(cf. redimir)'},
    interea:{la:'intereā', def:'eōdem tempore', es:'entretanto'},
    priscus:{la:'prīscus, -a, -um', def:'antīquus', es:'antiguo', rad:'prístino'},
    parens:{la:'parēns, parentis m./f.', def:'pater aut māter; pl. maiōrēs', es:'padre o madre; antepasados', rad:'pariente (falso amigo: en latín es padre o madre)'},
    fraternus:{la:'frāternus, -a, -um', def:'frātris', es:'fraterno, de hermano', rad:'fraterno, fraternidad'},
    mano:{la:'mānō, mānāre, mānāvī', def:'fluit', es:'fluir, gotear', rad:'manar, manantial'},
    fletus:{la:'flētus, -ūs m.', def:'lacrimae', es:'llanto', rad:'(cf. flēbilis)'},
    ave_i:{la:'avē! avēte!', def:'salūtātiō', es:'¡salve!, ¡hola!', rad:'Ave María'},
    tristitia:{la:'trīstitia, -ae f.', def:'animus trīstis', es:'tristeza', rad:'tristeza'},
    solus:{la:'sōlus, -a, -um', def:'ūnus, sine aliīs', es:'solo', rad:'solo, soledad'},
    gaudium:{la:'gaudium, -ī n.', def:'laetitia', es:'alegría, gozo', rad:'gozo'},
    odi:{la:'ōdī, ōdisse', def:'odium habeō', es:'odio (perfecto con sentido presente)', f:'odi odisti odit oderunt odisse'},
    quare:{la:'quārē', def:'cūr', es:'por qué'},
    requiro:{la:'requīrō, requīrere, requīsīvī, requīsītum', def:'quaerit', es:'preguntar; buscar', rad:'requerir, requisito'},
    sentio:{la:'sentiō, sentīre, sēnsī, sēnsum', def:'sēnsibus percipit; cōgitat', es:'sentir', rad:'sentir, sentimiento, sensación'},
    excrucio:{la:'excruciō, excruciāre, excruciāvī, excruciātum', def:'cruciātū afficit', es:'atormentar; (pasiva) sufrir', rad:'(cf. crucifixión)'}
  };

  const LESSON = [
    {t:'story', step:0, note:['Un capítulo triste','Los romanos enterraban a sus muertos fuera de la ciudad, junto a los caminos, y encendían lámparas en las tumbas. Catulo (s. I a. C.) escribió poemas de amor, de burla y de duelo; el poema 101 es la despedida de su hermano.']},
    {t:'mc', step:1, lat:1, kick:'Intellege · responde en latín', q:'Quid Titus sentit?', o:['Et trīstitiam et grātiam.','Neque īram neque trīstitiam.','Gaudium sōlum et spem.'], a:0, ex:'«Trīstis sum, sed etiam grātus. Utrumque sentiō.»', note:['Sentimientos','Dos a la vez.']},
    {t:'mc', step:1, listen:1, kick:'Intellege · escucha', q:'¿Por qué Catulo hizo un viaje tan largo?', o:['Para despedirse de su hermano ante su tumba en Asia.','Para conocer al rey de Asia y dedicarle un libro de poemas.','Para buscar a su hermano, que se había perdido en una guerra.'], a:0, ex:'«Ut eī ad sepulcrum ‘avē atque valē’ dīceret.»', note:['Ut final','Capítulo XVII.']},
    {t:'mc', step:1, kick:'Intellege', q:'Según Orbilio, ¿para qué leemos a los poetas?', o:['Porque encuentran las palabras que nosotros no encontramos.','Porque sus versos enseñan a contar y a medir mejor el tiempo.','Porque todo lo que dicen los poetas ocurrió de verdad alguna vez.'], a:0, ex:'«Poētae verba inveniunt quae nōs nōn invenīmus.»', note:['Para qué la poesía','Una pregunta de siempre.']},
    {t:'grammar', step:2, kick:'Invenī · quantitās', q:'La poesía latina no cuenta acentos, sino sílabas largas (—) y breves (∪). ¿Cuándo es larga una sílaba?', ex2:[['māter, Rōma','larga por naturaleza (vocal larga, con macrón)'],['per-gen-tēs','larga por posición: vocal seguida de dos consonantes'],['ae, au, oe','los diptongos siempre son largos'],['amō','a breve, mō largo']], o:['Cuando su vocal es larga o va seguida de dos consonantes.','Cuando lleva el acento de la palabra o va al comienzo del verso.','Cuando la palabra tiene más de tres sílabas o termina en vocal.'], a:0, ex:'Por eso los macrones de Lucerna no son adornos: son la música del verso. Un pie dáctilo es — ∪ ∪ (lar-ga, bre-ve, bre-ve); un espondeo es — — .', note:['Cantidad silábica','La base de la métrica.']},
    {t:'grammar', step:2, kick:'Invenī · distichon', q:'Ōdī et amō. quārē id faciam fortasse requīris? / nesciō, sed fierī sentiō et excrucior. ¿Qué forma tiene este poema?', ex2:[['verso 1: hexámetro','seis pies (dáctilos o espondeos)'],['verso 2: pentámetro','dos mitades de dos pies y medio'],['Ōd(ī) et','elisión: la vocal final se pierde ante vocal'],['senti(ō) et','otra elisión']], o:['Es un dístico elegíaco: un hexámetro y un pentámetro, con elisiones.','Es prosa rítmica: dos frases sin medida fija, separadas por una pausa.','Son dos endecasílabos: once sílabas cada uno, como en un soneto.'], a:0, ex:'El dístico elegíaco es el metro del duelo y del amor: lo usan Catulo, Ovidio y los epitafios. Al leer en voz alta, la vocal final que va ante otra vocal (o ante h) se omite.', note:['El dístico elegíaco','Hexámetro + pentámetro.']},
    {t:'rule', r:0, step:2, note:['Métrica básica','La tabla de este capítulo.']},
    {t:'mc', step:3, kick:'Exercē · quantitās', q:'En «multās per gentēs», ¿por qué es larga la sílaba gen?', o:['Por posición: la e va seguida de dos consonantes (n y t).','Por naturaleza: la e de gēns es larga por ser el nominativo.','Por el acento: toda sílaba acentuada es larga en latín.'], a:0, ex:'Larga por posición. La sílaba tēs es larga por naturaleza (ē).', note:['Larga por posición','dos consonantes.']},
    {t:'mc', step:3, kick:'Exercē · ēlīsiō', q:'¿Cómo se lee en voz alta «Ōdī et amō» al recitar el verso?', o:['«Ōd et amō»: la ī final se elide ante la vocal siguiente, según la métrica.','«Ō-dī-et-a-mō»: se pronuncian todas las vocales, separadas y sin prisa.','«Ōdī t\'amō»: la e de et se pierde y la t se une a la palabra siguiente.'], a:0, ex:'Elisión: una vocal final (o vocal + m) desaparece si la palabra siguiente empieza por vocal o h.', note:['Elisión','Se escribe, pero no se pronuncia.']},
    {t:'cloze', step:3, kick:'Exercē · verba', text:'Ōdī et ___. quārē id faciam fortasse requīris?', o:['amō','amās','amat'], a:0, ex:'Ōdī et amō: «odio y amo», en primera persona.', note:['Catulo 85','memorízalo.']},
    {t:'cloze', step:3, kick:'Exercē · verba', text:'atque in perpetuum, frāter, avē atque ___.', o:['valē','venī','vīve'], a:0, ex:'La fórmula de despedida: avē atque valē.', note:['Catulo 101','el último verso.']},
    {t:'pairs', step:3, kick:'Exercē · métrica', q:'Une cada término con su definición.', pairs:[['dáctilo','larga, breve, breve'],['espondeo','larga, larga'],['elisión','pérdida de una vocal final'],['dístico','hexámetro + pentámetro']], note:['Vocabulario de métrica','Del griego.']},
    {t:'mc', step:3, kick:'Exercē · rādīcēs', q:'¿Por qué el ablativo se llama así?', o:['Porque procede de ablātus, participio de auferō, «llevarse»: así se llamó el caso de la separación.','Porque procede de ablūtus, «lavado»: el caso «limpio», sin preposición ni adornos.','Porque procede de oblātus, «ofrecido»: el caso de aquello que se da a otro.'], a:0, ex:'Auferō, abstulī, ablātum. El caso «ablativo» expresa separación (ā, ab, ē, ex), además de medio y lugar.', note:['Nombres gramaticales','también son latín.']},
    {t:'reading', step:4, title:'Avē atque valē · Ōdī et amō', src:'Catulo, poemas 101 y 85 (s. I a. C.) · textos latinos auténticos', intro:'Lee en voz alta, despacio. El 101 es la despedida del hermano; el 85, dos versos sobre el amor y el odio. Ambos en dísticos elegíacos.', lines:[
      {la:'Multās per gentēs et multa per aequora vectus', es:'Llevado a través de muchos pueblos y muchos mares,'},
      {la:'adveniō hās miserās, frāter, ad īnferiās,', es:'llego, hermano, a estas tristes ofrendas fúnebres,'},
      {la:'ut tē postrēmō dōnārem mūnere mortis', es:'para honrarte con el último regalo que se da a la muerte'},
      {la:'et mūtam nēquīquam adloquerer cinerem,', es:'y hablarle en vano a tu ceniza muda,'},
      {la:'quandoquidem fortūna mihi tēte abstulit ipsum,', es:'puesto que la fortuna me arrebató a ti mismo,'},
      {la:'heu miser indignē frāter adēmpte mihi.', es:'¡ay, hermano desdichado, quitado a mí injustamente!'},
      {la:'Nunc tamen intereā haec, prīscō quae mōre parentum', es:'Ahora, sin embargo, recibe estas ofrendas, que según la antigua costumbre de los antepasados'},
      {la:'trādita sunt trīstī mūnere ad īnferiās,', es:'se entregan como triste regalo a los muertos;'},
      {la:'accipe frāternō multum mānantia flētū,', es:'acéptalas, empapadas del llanto de tu hermano,'},
      {la:'atque in perpetuum, frāter, avē atque valē.', es:'y para siempre, hermano, salve y adiós.'},
      {la:'Ōdī et amō. quārē id faciam fortasse requīris?', es:'Odio y amo. ¿Por qué hago eso?, quizá preguntes.'},
      {la:'nesciō, sed fierī sentiō et excrucior.', es:'No lo sé, pero siento que sucede, y me atormento.'}
    ], an:'En el 101 busca el ut final con imperfecto de subjuntivo (dōnārem, adloquerer: Capítulo XVIII) y el vocativo adēmpte. En el 85 hay ocho verbos en dos versos: el poema es pura acción interior. Excrucior es pasivo: «soy crucificado, me atormento».'},
    {t:'pics', step:5, kick:'Repete · tesserae', note:['Repaso intercalado','Palabras de la familia.'], items:[['avia',['avia','femina','puella']],['familia',['familia','miles','puer']],['lucerna',['lucerna','tabula','liber']]]},
    {t:'mc', step:6, kick:'Cōgitā · philosophia', q:'Catulo dice que odia y ama a la vez. ¿Es eso una contradicción?', o:['No necesariamente: los sentimientos pueden ser ambivalentes, aunque una afirmación lógica no pueda ser verdadera y falsa a la vez.','Sí: quien dice que ama y odia a la vez está mintiendo, porque un sentimiento anula al otro de inmediato y por completo.','No: Catulo usa las dos palabras como sinónimos, porque en latín ōdī y amō significaban casi lo mismo en poesía.'], a:0, ex:'El principio de no contradicción (Aristóteles) rige las proposiciones, no los afectos. La psicología llama «ambivalencia» a sentir cosas opuestas por la misma persona.', note:['Lógica y afectos','No contradicción y ambivalencia.']},
    {t:'mc', step:6, kick:'Cōgitā · philosophia', q:'Epicuro escribió que «la muerte no es nada para nosotros». Catulo, en cambio, llora a su hermano. ¿Qué diferencia hay?', o:['Epicuro habla de la propia muerte (cuando ella está, nosotros no estamos); Catulo sufre la pérdida de otro, que sí duele.','Epicuro cree en la vida después de la muerte y por eso no la teme; Catulo, en cambio, es ateo y por eso llora.','Ninguna de fondo: los dos piensan que la muerte es el mayor de los males y que hay que evitar hablar de ella.'], a:0, ex:'Una cosa es temer la propia muerte y otra es el duelo por quien amamos. ¿Te consuela más una razón o un poema?', note:['Muerte y duelo','Dos miradas antiguas.']},
    {t:'sent', step:6, note:['Sententia antiqua','Dos verbos opuestos unidos por et: así de simple y así de hondo.']},
    {t:'cando', step:6, note:['Autoevaluación','Ya distingo sílabas largas y breves y reconozco un dístico elegíaco.']}
  ];

  const RULES = [
    {title:'Métrica básica', rows:[['término','esquema','ejemplo','nota'],['sílaba larga','—','mā-ter, gen-tēs','vocal larga, diptongo o dos consonantes'],['sílaba breve','∪','a-mō (a)','vocal breve ante una consonante o vocal'],['dáctilo','— ∪ ∪','Multa per','el pie más usado'],['espondeo','— —','Ōdī','dos largas'],['elisión','(se omite)','Ōd(ī) et','vocal final ante vocal o h']],
      es:['El hexámetro tiene seis pies: los cuatro primeros dáctilos o espondeos, el quinto casi siempre dáctilo y el sexto de dos sílabas.','El pentámetro tiene dos mitades de dos pies y medio, con una pausa en medio.','Hexámetro + pentámetro = dístico elegíaco.','Una sílaba es larga por naturaleza (vocal larga) o por posición (vocal seguida de dos consonantes, x o z).']}
  ];
  const SENT = {la:'Ōdī et amō.', es:'Odio y amo.', src:'Catulo, poema 85 (s. I a. C.)', know:['odi','amo'], ask:'¿Has sentido dos cosas opuestas por la misma persona o la misma situación? ¿Cómo lo dirías en dos versos?'};
  const CANDO = ['Ya distingo sílabas largas y breves.','Ya reconozco el dístico elegíaco y la elisión.','Ya leí dos poemas de Catulo en su latín.'];
  const MOSAIC = ['sepulcrum','funus','fleo','carmen','poeta','gens','aequor','veho','miser','munus','mors','mutus','cinis','aufero','heu','parens','fletus','odi','sentio','excrucio'];

  L.addChapter({key:'c26', order:26, gradus:4, n:'XXVI', title:'Catullus', desc:'Muere la abuela Pomponia. Tito encuentra en Catulo las palabras de la despedida. Métrica y dístico elegíaco.',
    story:STORY, vocab:VOCAB, forms:{vectus:'veho', adempte:'adimo', mihi:'ego', tradita:'trado', manantia:'mano', ave:'ave_i', has:'hic', haec:'hic', fieri:'fio', faciam:'facio', ierunt:'eo', positum:'pono', accendit:'accendo', carissima:'carus'}, lesson:LESSON, rules:RULES, sent:SENT, cando:CANDO, mosaic:MOSAIC,
    end:'En el Capítulo XXVII, Lucio fabrica una lámpara con la figura de Eneas, y Tito aprende a recitar el hexámetro de Virgilio.'});
})(window.LUCERNA);
