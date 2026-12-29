/* Lucerna · Capitulum XVII «Epistula» · Gradus III.
   Subjuntivo presente: exhortación (eāmus), mandato (cēdant) y finales con ut / nē.
   Fuentes verificadas (PerseusDL): Historia Augusta, Vita Hadriani 12,3; Tácito, Anales I 78; Cicerón, De officiis I 77. */
(function (L) {
  const STORY = [
    {w:'N', la:'Ōlim nūntius Tarracōne Ēmeritam vēnit et Lūciō epistulam dedit.', es:'Un día llegó un mensajero de Tarraco a Emerita y le dio una carta a Lucio.', pic:'liber', gl:['nūntius: quī epistulās portat', 'Tarracōne: ex urbe Tarracōne']},
    {w:'L', la:'Audīte, omnēs! Hadriānus imperātor in Hispāniam venit et Tarracōne hiemābit.', es:'¡Escuchen todos! El emperador Adriano viene a Hispania y pasará el invierno en Tarraco.', pic:'imperator', gl:['hiemābit: hiemem aget']},
    {w:'L', la:'Sacerdōtēs templī Augustī mihi scrībunt: «Mitte nōbīs trecentās lucernās, ut templum lūceat.»', es:'Los sacerdotes del templo de Augusto me escriben: «Envíanos trescientas lámparas, para que el templo brille.»', pic:'lucerna', gl:['ut lūceat: para que brille', 'trecentī: CCC']},
    {w:'F', la:'Trecentās? Quis tot lucernās faciet?', es:'¿Trescientas? ¿Quién hará tantas lámparas?', pic:'femina', gl:['tot: tam multās']},
    {w:'L', la:'Ego et servī meī diū labōrābimus, nē tempus perdāmus.', es:'Mis esclavos y yo trabajaremos mucho tiempo, para no perder tiempo.', pic:'officina', gl:['nē perdāmus: para que no perdamos']},
    {w:'T', la:'Pater, dūc mē tēcum! Volō imperātōrem vidēre!', es:'¡Padre, llévame contigo! ¡Quiero ver al emperador!', pic:'puer', gl:['tēcum = cum tē']},
    {w:'F', la:'Tarracō longē abest. Cūrā, Lūcī, ut puer tūtus sit.', es:'Tarraco está lejos. Procura, Lucio, que el niño esté seguro.', pic:'femina', gl:['abest: longē est', 'ut tūtus sit: que esté a salvo']},
    {w:'C', la:'Ego cum puerō ībō, ut eum custōdiam.', es:'Yo iré con el niño, para cuidarlo.', pic:'paed', gl:['ut custōdiam: para cuidar']},
    {w:'T', la:'Eāmus, eāmus! Videāmus Tarracōnem et mare!', es:'¡Vamos, vamos! ¡Veamos Tarraco y el mar!', pic:'puer', gl:['eāmus: «vamos» (hortātīvus)']},
    {w:'L', la:'Bene. Sed prīmum labōrēmus: lucernae sē ipsae nōn faciunt!', es:'Bien. Pero primero trabajemos: ¡las lámparas no se hacen solas!', pic:'officina', gl:['labōrēmus: «trabajemos»']},
    {w:'U', la:'Et ego? Nōlō domī manēre!', es:'¿Y yo? ¡No quiero quedarme en casa!', pic:'puella', gl:['domī: in domō']},
    {w:'F', la:'Tū mēcum manē, ut aviam adiuvēs. Avia aegrōtat.', es:'Tú quédate conmigo, para que ayudes a la abuela. La abuela está enferma.', pic:'avia', gl:['ut adiuvēs: para que ayudes']},
    {w:'N', la:'Sīc Lūcius cum servīs diū noctūque labōrat, ut lucernae ante hiemem parātae sint.', es:'Así Lucio trabaja con los esclavos de día y de noche, para que las lámparas estén listas antes del invierno.', pic:'lucerna', gl:['noctū: nocte', 'parātae sint: estén listas']}
  ];

  const VOCAB = {
    olim:{la:'ōlim', def:'aliquandō, quondam', es:'una vez, en otro tiempo',},
    hadrianus:{la:'Hadriānus, -ī m.', def:'imperātor Rōmānus (117–138 p. Chr.)', es:'Adriano', pic:'imperator', rad:'Adriano, adrianeo'},
    nuntius:{la:'nūntius, -iī m.', def:'quī epistulās et nova portat', es:'mensajero; noticia', rad:'anunciar, nuncio, denuncia'},
    tarraco:{la:'Tarracō, Tarracōnis f.', def:'urbs Hispāniae ad mare', es:'Tarraco (hoy Tarragona)', pic:'urbs', rad:'tarraconense'},
    hiemo:{la:'hiemō, hiemāre, hiemāvī, hiemātum', def:'hiemem agit', es:'pasar el invierno', rad:'invernar, hibernar'},
    sacerdos:{la:'sacerdōs, sacerdōtis m./f.', def:'quī deīs sacra facit', es:'sacerdote', rad:'sacerdote, sacerdocio'},
    trecenti:{la:'trecentī, -ae, -a', def:'CCC', es:'trescientos', f:'trecenti trecentae trecenta trecentos trecentas trecentis', rad:'trescientos'},
    luceo:{la:'lūceō, lūcēre, lūxī', def:'lūcem dat', es:'brillar, alumbrar', rad:'lucir, lucero, lúcido'},
    tot:{la:'tot (indēclīnābile)', def:'tam multī', es:'tantos'},
    perdo:{la:'perdō, perdere, perdidī, perditum', def:'āmittit', es:'perder', rad:'perder, perdición, pérdida'},
    absum:{la:'absum, abesse, āfuī', def:'nōn adest, procul est', es:'estar lejos, estar ausente', f:'absum abes abest absumus abestis absunt aberat aberit afuit abesse absit', rad:'ausente, ausencia'},
    tutus:{la:'tūtus, -a, -um', def:'sine perīculō', es:'seguro, a salvo', rad:'tutela, tutor'},
    custodio:{la:'custōdiō, custōdīre, custōdīvī, custōdītum', def:'servat et dēfendit', es:'custodiar, cuidar', rad:'custodiar, custodia'},
    maneo:{la:'maneō, manēre, mānsī, mānsum', def:'nōn abit', es:'quedarse, permanecer', rad:'mansión, permanecer, manso'},
    noctu:{la:'noctū', def:'nocte', es:'de noche', rad:'nocturno'},
    paratus:{la:'parātus, -a, -um', def:'quī parātus est, nihil deest', es:'preparado, listo', rad:'preparado, aparato'},
    cedo:{la:'cēdō, cēdere, cessī, cessum', def:'locum dat, abit', es:'ceder, retirarse', rad:'ceder, cesión, proceder'},
    toga:{la:'toga, -ae f.', def:'vestis cīvis Rōmānī in pāce', es:'toga', pic:'ius', rad:'toga, togado'},
    concedo:{la:'concēdō, concēdere, concessī, concessum', def:'cēdit, permittit', es:'ceder, conceder', rad:'conceder, concesión'},
    laurea:{la:'laurea, -ae f.', def:'corōna ex laurō, signum victōriae', es:'corona de laurel', rad:'laurel, laureado'},
    laus:{la:'laus, laudis f.', def:'verba bona dē aliquō', es:'alabanza, gloria', rad:'loa, loar, laudable'},
    impero:{la:'imperō, imperāre, imperāvī, imperātum (+ dat.)', def:'iubet', es:'mandar, ordenar', rad:'imperar, imperativo, emperador'}
  };

  const LESSON = [
    {t:'story', step:0, note:['El templo de Augusto en Tarraco','En el año 15 d. C. los hispanos pidieron permiso para levantar en Tarraco un templo a Augusto, y Tiberio lo concedió (Tácito, Anales I 78). Más de cien años después, Adriano pasó el invierno del 122 al 123 en Tarraco y restauró ese templo con su dinero.']},
    {t:'mc', step:1, lat:1, kick:'Intellege · responde en latín', q:'Quid sacerdōtēs ā Lūciō petunt?', o:['Trecentās lucernās.','Trecentōs servōs.','Epistulam longam.'], a:0, ex:'«Mitte nōbīs trecentās lucernās.»', note:['Comprensión literal','Peto, petere: pedir (Probātiō II).']},
    {t:'mc', step:1, listen:1, lat:1, kick:'Intellege · escucha', q:'Cūr lucernās volunt?', o:['Ut templum lūceat.','Ut imperātor dormiat.','Nē Lūcius labōret.'], a:0, ex:'Ut lūceat: la finalidad, «para que brille».', note:['La pregunta cūr?','La respuesta empieza por ut: la finalidad.']},
    {t:'mc', step:1, lat:1, kick:'Intellege', q:'Quis cum Titō ībit?', o:['Nīciās.','Tullia.','Avia.'], a:0, ex:'«Ego cum puerō ībō, ut eum custōdiam.»', note:['Personajes','El paedagōgus acompaña al niño.']},
    {t:'mc', step:1, kick:'Intellege', q:'¿Por qué Tulia no viaja?', o:['Porque debe quedarse para ayudar a la abuela, que está enferma.','Porque tiene miedo del mar y prefiere quedarse con sus amigas.','Porque su padre no encontró sitio para ella en el barco.'], a:0, ex:'«Tū mēcum manē, ut aviam adiuvēs. Avia aegrōtat.»', note:['Inferencia','La razón está en una oración final.']},
    {t:'grammar', step:2, kick:'Invenī · coniūnctīvus', q:'Mira las formas marcadas. ¿Qué tienen en común?', ex2:[['ut templum lūc<b>e</b>at','para que el templo brill<b>e</b>'],['nē tempus perd<b>ā</b>mus','para que no perd<b>a</b>mos'],['ut eum custōdi<b>a</b>m','para cuidarlo'],['ut aviam adiuv<b>ē</b>s','para que ayud<b>e</b>s']], o:['Son subjuntivo: el latín cambia la vocal, como el español «brilla → brille».','Son futuro: el latín cambia la vocal, como el español «brilla → brillará».','Son imperativo: el latín acorta el verbo, como el español «brillar → ¡brilla!».'], a:0, ex:'El presente de subjuntivo usa -ē- en la 1.ª conjugación (amet) y -ā- en las demás (videat, legat, audiat). Igual que en español: ama → ame, ve → vea.', note:['El modo de lo deseado','El indicativo dice lo que es; el subjuntivo, lo que se quiere, se teme o se busca.']},
    {t:'grammar', step:2, kick:'Invenī · ut / nē', q:'¿Qué expresan ut y nē con subjuntivo?', ex2:[['ībō, <b>ut</b> eum custōdiam','iré <b>para</b> cuidarlo'],['labōrābimus, <b>nē</b> tempus perdāmus','trabajaremos <b>para que no</b> perdamos tiempo'],['cūrā <b>ut</b> puer tūtus sit','procura <b>que</b> el niño esté seguro']], o:['La finalidad (para que…) y el mandato indirecto (que…).','El tiempo (cuando…) y la duración (mientras…).','La comparación (más que…) y la causa (porque…).'], a:0, ex:'Ut = para que / que; nē = para que no / que no. Con verbos de pedir y mandar (rogō, imperō, cūrō) indican lo que se pide.', note:['Oraciones finales','Una de las construcciones más frecuentes del latín.']},
    {t:'grammar', step:2, kick:'Invenī · hortātīvus', q:'«Eāmus! Videāmus! Labōrēmus!» ¿Qué hace aquí el subjuntivo solo?', ex2:[['eāmus','¡vamos!'],['videāmus','¡veamos!'],['cēdant arma togae','que cedan las armas a la toga']], o:['Exhorta o manda: «¡vamos!», «que cedan…».','Pregunta con duda: «¿vamos?», «¿cederán?».','Cuenta lo que pasó: «fuimos», «cedieron».'], a:0, ex:'En 1.ª persona plural anima (exhortativo); en 3.ª persona manda (yusivo). El español hace lo mismo: «¡Vamos!», «¡Que pase!».', note:['Subjuntivo independiente','No necesita ut: va solo.']},
    {t:'rule', r:0, step:2, note:['Presente de subjuntivo','Formación y usos.']},
    {t:'cloze', step:3, kick:'Exercē · coniūnctīvus', text:'Mitte lucernās, ut templum lūce___.', o:['at','t','bit'], a:0, ex:'lūceō (2.ª): lūceat.', note:['2.ª conjugación','-eat.']},
    {t:'cloze', step:3, kick:'Exercē · coniūnctīvus', text:'Labōrāmus, nē tempus perd___.', o:['āmus','imus','ēmus'], a:0, ex:'perdō (3.ª): perdāmus.', note:['3.ª conjugación','-āmus.']},
    {t:'cloze', step:3, kick:'Exercē · coniūnctīvus', text:'Rogō tē ut mē am___.', o:['ēs','ās','is'], a:0, ex:'amō (1.ª): amēs. En la 1.ª conjugación la vocal es -ē-.', note:['1.ª conjugación','-ēs.']},
    {t:'cloze', step:3, kick:'Exercē · sum', text:'Cūrā ut puer tūtus ___.', o:['sit','est','esse'], a:0, ex:'Subjuntivo de sum: sim, sīs, sit, sīmus, sītis, sint.', note:['Irregular','sum → sit.']},
    {t:'cloze', step:3, kick:'Exercē · hortātīvus', text:'Tempus est! ___ Tarracōnem!', o:['Eāmus','Īmus','Ībimus'], a:0, ex:'«¡Vamos!»: exhortativo eāmus.', note:['Exhortativo','eō → eāmus.']},
    {t:'pairs', step:3, kick:'Exercē · indicātīvus et coniūnctīvus', q:'Une el indicativo con su subjuntivo.', pairs:[['amat','amet'],['videt','videat'],['legit','legat'],['audit','audiat'],['est','sit']], note:['Cambio de vocal','A ↔ E: la regla de oro.']},
    {t:'build', step:3, kick:'Exercē · ut', q:'Ordena: «Nicias va para cuidar al niño.»', words:['Nīciās','it','ut','puerum','custōdiat','custōdit','nē'], ans:['Nīciās','it','ut','puerum','custōdiat'], ex:'Nīciās it, ut puerum custōdiat.', note:['Final','ut + subjuntivo.']},
    {t:'mc', step:3, kick:'Exercē · rādīcēs', q:'¿Qué palabra viene de nūntius, «mensajero»?', o:['nuncio, como el embajador del papa','nunca, como lo que jamás llega','nuez, como el fruto que se envía'], a:0, ex:'nūntius › nuncio; de nūntiāre vienen anunciar y denunciar. Nunca viene de numquam y nuez de nux.', note:['Derecho y diplomacia','Denuncia: «dar noticia» de un delito.']},
    {t:'talk', w:'T', step:4, note:['Convencer a papá','Tito quiere ir. Responde con subjuntivo.'], turns:[
      {c:'Pater, cūr Tarracōnem īs?', es:'Padre, ¿por qué vas a Tarraco?', o:['Eō, ut lucernās sacerdōtibus dem.','Eō, ut lucernās sacerdōtibus dō.'], a:0, ex:'Final: ut + subjuntivo (dem).'},
      {c:'Possumne ego quoque venīre?', es:'¿Puedo ir yo también?', o:['Venī, sed cūrā ut bonus sīs.','Venī, sed cūrā ut bonus es.'], a:0, ex:'Cūrā ut + subjuntivo: sīs.'},
      {c:'Quid prīmum faciēmus?', es:'¿Qué haremos primero?', o:['Labōrēmus!','Labōrāmus!'], a:0, ex:'Exhortativo: labōrēmus, «¡trabajemos!».'},
      {c:'Cūr Nīciās nōbīscum venit?', es:'¿Por qué viene Nicias con nosotros?', o:['Ut tē custōdiat.','Ut tē custōdit.'], a:0, ex:'custōdiō (4.ª): custōdiat.'}
    ]},
    {t:'pics', step:5, kick:'Repete · tesserae', note:['Repaso intercalado','Palabras de capítulos anteriores.'], items:[['lucerna',['lucerna','amphora','liber']],['imperator',['imperator','miles','auriga']],['officina',['officina','circus','forum']],['avia',['avia','puella','femina']]]},
    {t:'mc', step:6, kick:'Cōgitā · iūs', q:'Cicerón celebra su verso «Cēdant arma togae»: que las armas cedan ante la toga, el traje civil. ¿Qué principio constitucional expresa?', o:['La supremacía del poder civil: en Colombia la Fuerza Pública «no es deliberante» y obedece a la autoridad civil (art. 219 de la Constitución).','La objeción de conciencia: en Colombia nadie puede ser obligado a actuar contra sus convicciones ni a revelarlas (art. 18 de la Constitución).','La libre empresa: en Colombia la actividad económica es libre dentro de los límites del bien común (art. 333 de la Constitución).'], a:0, ex:'Cicerón presumía de haber salvado la república en el 63 a. C. con la ley y la palabra, sin ejército (De officiis I 77). La idea atraviesa la historia constitucional hasta hoy.', note:['Ruta del derecho','Poder civil y fuerza armada.']},
    {t:'sent', step:6, note:['Sententia antiqua','Cēdant y concēdat son subjuntivos yusivos: «que cedan», «que ceda».']},
    {t:'cando', step:6, note:['Autoevaluación','Ya formo el presente de subjuntivo y lo uso para animar, mandar y expresar finalidad.']}
  ];

  const RULES = [
    {title:'Presente de subjuntivo', rows:[['conjugación','indicativo','subjuntivo','vocal'],['1.ª amō','amat','am<b>e</b>t','-ē-'],['2.ª videō','videt','vid<b>ea</b>t','-eā-'],['3.ª legō','legit','leg<b>a</b>t','-ā-'],['4.ª audiō','audit','aud<b>ia</b>t','-iā-'],['mixta capiō','capit','cap<b>ia</b>t','-iā-'],['sum / possum / eō / volō','est / potest / it / vult','sit / possit / eat / velit','irregulares']],
      es:['Terminaciones: -m, -s, -t, -mus, -tis, -nt (amem, amēs, amet, amēmus, amētis, ament).','Truco: el latín cambia la vocal igual que el español: ama → ame, ve → vea, lee → lea.','Usos de este capítulo: 1) exhortativo, «eāmus» (¡vamos!); 2) yusivo, «cēdant» (que cedan); 3) final, ut / nē + subjuntivo (para que / para que no); 4) mandato indirecto tras rogō, imperō, cūrō: «cūrā ut tūtus sit».']}
  ];
  const SENT = {la:'Cēdant arma togae, concēdat laurea laudī.', es:'Que las armas cedan ante la toga, que el laurel ceda ante la gloria cívica.', src:'Cicerón, verso propio citado en De officiis I 77 (44 a. C.)', know:['cedo','arma','toga','concedo','laurea','laus'], ask:'¿En qué situaciones de la historia de Colombia ha estado en juego que «las armas cedan ante la toga»?'};
  const CANDO = ['Ya formo el presente de subjuntivo cambiando la vocal.','Ya digo «¡vamos!» y «que…» con el subjuntivo solo.','Ya expreso finalidad con ut y nē.','Ya entiendo el verso de Cicerón sobre el poder civil.'];
  const MOSAIC = ['nuntius','tarraco','hiemo','sacerdos','trecenti','luceo','tot','perdo','absum','curo','tutus','custodio','maneo','noctu','paratus','cedo','toga','concedo','laurea','laus','impero'];

  L.addChapter({key:'c17', order:17, gradus:3, n:'XVII', title:'Epistula', desc:'Una carta de Tarraco: Adriano llega a Hispania y piden trescientas lámparas para el templo de Augusto. El presente de subjuntivo.',
    story:STORY, vocab:VOCAB, forms:{eamus:'eo', ibo:'eo', dem:'do', possit:'possum', velit:'volo', sim:'sum', sis:'sum'}, lesson:LESSON, rules:RULES, sent:SENT, cando:CANDO, mosaic:MOSAIC,
    end:'Ya hablas en subjuntivo. En el Capítulo XVIII, Tito, Nicias y Lucio navegan hacia Tarraco… y el mar no está tranquilo.'});
})(window.LUCERNA);
