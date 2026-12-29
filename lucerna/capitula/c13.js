/* Lucerna · Capitulum XIII «Aquaeductus» · Gradus II · contenido original (método natural).
   El acueducto de Los Milagros (Mérida) llevaba a Emerita el agua del embalse de Proserpina.
   Sententia verificada: Cicerón, De oratore II 261 (dicho de M. Servilio). */
(function (L) {
  const STORY = [
    {w:'N', la:'Postquam Mārcus in castra rediit, Lūcius līberōs ad aquaeductum dūxit.', es:'Después de que Marco volvió al campamento, Lucio llevó a los niños al acueducto.', pic:'aquaeductus', gl:['postquam: post id tempus quod…']},
    {w:'N', la:'Cum ad aquaeductum pervēnērunt, sōl iam occiderat.', es:'Cuando llegaron al acueducto, el sol ya se había puesto.', pic:'aquaeductus', gl:['occidit → occiderat (ante aliam rem)', 'sōl ☀']},
    {w:'T', la:'Quam altī sunt arcūs! Quis hoc opus fēcit?', es:'¡Qué altos son los arcos! ¿Quién hizo esta obra?', pic:'puer', gl:['arcus, arcūs ⌒', 'opus, operis: rēs facta']},
    {w:'L', la:'Rōmānī. Sed antequam aquaeductum aedificāvērunt, architectī multōs annōs cōgitāverant et omnia parāverant.', es:'Los romanos. Pero antes de construir el acueducto, los arquitectos habían pensado durante muchos años y lo habían preparado todo.', pic:'vir', gl:['cōgitāverant: ante aedificium', 'parāverant: iam parāta erant omnia']},
    {w:'L', la:'Aqua ex lacū magnō venit. Per specum lentē dēcurrit, nam via semper paulum dēscendit.', es:'El agua viene de un gran lago. Baja despacio por el canal, porque el camino siempre desciende un poco.', pic:'aquaeductus', gl:['lacus, lacūs 🌊', 'specus: canālis', 'lentē ↔ celeriter']},
    {w:'U', la:'Et quō aqua it, postquam per arcūs fluxit?', es:'¿Y adónde va el agua después de pasar por los arcos?', pic:'puella', gl:['fluit → fluxit']},
    {w:'L', la:'Ad castellum aquae. Inde ad fontēs, ad thermās, ad domōs dīvitum fluit.', es:'Al depósito del agua. De allí corre a las fuentes, a las termas y a las casas de los ricos.', pic:'aquaeductus', gl:['castellum aquae: ubi aqua dīviditur', 'fōns, fontis ⛲']},
    {w:'T', la:'Antequam aquaeductus erat, unde aquam habēbātis?', es:'Antes de que hubiera acueducto, ¿de dónde sacaban el agua?', pic:'puer', gl:['unde? ex quō locō?']},
    {w:'L', la:'Ex flūmine et ex puteīs aquam hauriēbāmus. Labor magnus erat!', es:'Sacábamos agua del río y de los pozos. ¡Era mucho trabajo!', pic:'fluvius', gl:['puteus: forāmen profundum ad aquam', 'hauriō: aquam sūmō']},
    {w:'U', la:'Hoc opus mīrābile est! Mīrāculum est!', es:'¡Esta obra es admirable! ¡Es un milagro!', pic:'puella', gl:['mīrābilis: quod mīrāmur', 'mīrāculum › milagro']},
    {w:'L', la:'Mīrāculum nōn est, sed labor et scientia. Ut sēmentem fēceris, itā metēs.', es:'No es un milagro, sino trabajo y conocimiento. Según siembres, así cosecharás.', pic:'vir', gl:['fēceris: ante metēs', 'metere: frūmentum colligere']},
    {w:'T', la:'Cum magnus fuerō, architectus erō et aquaeductum aedificābō!', es:'¡Cuando sea grande, seré arquitecto y construiré un acueducto!', pic:'puer', gl:['fuerō: ante erō']}
  ];

  const VOCAB = {
    aquaeductus:{la:'aquaeductus, -ūs m.', def:'opus quod aquam in urbem dūcit', es:'acueducto', pic:'aquaeductus', rad:'acueducto'},
    postquam:{la:'postquam', def:'post id tempus quod…', es:'después de que'},
    antequam:{la:'antequam', def:'ante id tempus quod…', es:'antes de que'},
    pervenio:{la:'perveniō, pervenīre, pervēnī, perventum', def:'ad fīnem venit', es:'llegar', rad:'provenir, sobrevenir, convenir (compuestos de veniō)'},
    sol:{la:'sōl, sōlis m.', def:'☀', es:'sol', rad:'sol, solar, solsticio'},
    occido:{la:'occidō, occidere, occidī, occāsum', def:'sōl occidit: dēscendit vesperī', es:'caer, ponerse (el sol)', rad:'occidente, ocaso'},
    altus:{la:'altus, -a, -um', def:'altus ↔ humilis', es:'alto; profundo', rad:'alto, altura, altitud'},
    arcus:{la:'arcus, -ūs m.', def:'⌒', es:'arco', pic:'aquaeductus', rad:'arco, arcada'},
    opus:{la:'opus, operis n.', def:'rēs facta, labor', es:'obra, trabajo', rad:'obra, ópera, operario, opúsculo'},
    architectus:{la:'architectus, -ī m.', def:'quī aedificia excōgitat', es:'arquitecto', pic:'vir', rad:'arquitecto, arquitectura'},
    cogito:{la:'cōgitō, cōgitāre, cōgitāvī, cōgitātum', def:'mente agit', es:'pensar', rad:'cogitar, «cogito, ergo sum»'},
    lacus:{la:'lacus, -ūs m.', def:'aqua magna in terrā', es:'lago, depósito', rad:'lago, laguna'},
    specus:{la:'specus, -ūs m.', def:'canālis aquae', es:'canal (del acueducto); cueva'},
    lente:{la:'lentē', def:'lentē ↔ celeriter', es:'despacio', rad:'lento'},
    celeriter:{la:'celeriter', def:'celeriter ↔ lentē', es:'rápido', rad:'celeridad, acelerar'},
    decurro:{la:'dēcurrō, dēcurrere, dēcucurrī, dēcursum', def:'dēorsum currit', es:'bajar corriendo', rad:'decurso, discurrir'},
    paulum:{la:'paulum', def:'nōn multum', es:'un poco', rad:'(paulātim: poco a poco)'},
    descendo:{la:'dēscendō, dēscendere, dēscendī, dēscēnsum', def:'dēscendit ↔ ascendit', es:'bajar, descender', rad:'descender, descenso'},
    fluo:{la:'fluō, fluere, flūxī, flūxum', def:'aqua fluit 〰', es:'fluir, correr', f:'fluxit', rad:'fluir, flujo, fluido, influir'},
    castellum:{la:'castellum, -ī n.', def:'parva castra; castellum aquae: ubi aqua dīviditur', es:'fortín; depósito del agua', pic:'aquaeductus', rad:'castillo'},
    inde:{la:'inde', def:'ex eō locō', es:'de allí'},
    fons:{la:'fōns, fontis m.', def:'⛲', es:'fuente', rad:'fuente, fontanero'},
    dives:{la:'dīves, dīvitis', def:'multam pecūniam habet', es:'rico', rad:'(dīvitiae: riquezas)'},
    puteus:{la:'puteus, -ī m.', def:'forāmen profundum ad aquam', es:'pozo', rad:'pozo'},
    haurio:{la:'hauriō, haurīre, hausī, haustum', def:'aquam sūmit', es:'sacar (agua), beber', rad:'exhausto, exhaustivo'},
    flumen:{la:'flūmen, flūminis n.', def:'fluvius', es:'río', pic:'fluvius', rad:'flumen, fluvial'},
    mirabilis:{la:'mīrābilis, -e', def:'quod mīrāmur', es:'admirable', rad:'admirable, maravilla (de mīrābilia)'},
    miraculum:{la:'mīrāculum, -ī n.', def:'rēs mīrābilis', es:'prodigio, milagro', rad:'milagro, milagroso'},
    scientia:{la:'scientia, -ae f.', def:'quod scīmus', es:'conocimiento, ciencia', rad:'ciencia, científico'},
    sementis:{la:'sēmentis, sēmentis f.', def:'sēmina in agrō pōnere', es:'siembra', f:'sementem', rad:'sementera, semental'},
    meto:{la:'metō, metere, messuī, messum', def:'frūmentum colligit 🌾', es:'segar, cosechar', rad:'mies (de messis)'},
    iam:{la:'iam', def:'nunc, nōn posteā', es:'ya', rad:'ya'},
    nam:{la:'nam', def:'enim', es:'pues, porque'},
    si:{la:'sī', def:'condiciō', es:'si', rad:'si'},
    laboro:{la:'labōrō, labōrāre, labōrāvī, labōrātum', def:'opus facit', es:'trabajar', rad:'laborar, laboratorio, labrar'},
    vivo:{la:'vīvō, vīvere, vīxī, vīctum', def:'vītam agit', es:'vivir', rad:'vivir, vivo, vívido'},
    finio:{la:'fīniō, fīnīre, fīnīvī, fīnītum', def:'ad fīnem dūcit', es:'terminar', rad:'finir, finito, definir'},
    necessarius:{la:'necessārius, -a, -um', def:'quō carēre nōn possumus', es:'necesario', rad:'necesario, necesidad'},
    ita:{la:'itā', def:'sīc', es:'así; sí'}
  };

  const LESSON = [
    {t:'story', step:0, note:['Los Milagros','El acueducto de Los Milagros, de época romana, traía a Emerita el agua del embalse de Proserpina. Sus arcos de granito y ladrillo llegan a unos 25 metros. El nombre se lo dieron siglos después los vecinos, asombrados de que siguiera en pie.']},
    {t:'mc', step:1, kick:'Intellege · responde en latín', q:'Unde aqua aquaeductūs venit?', o:['Ex lacū magnō.','Ex marī.','Ex thermīs.'], a:0, ex:'«Aqua ex lacū magnō venit.» Hoy lo llamamos embalse de Proserpina.', note:['Comprensión','Lacū: ablativo de la 4.ª declinación.']},
    {t:'mc', step:1, listen:1, kick:'Intellege · escucha', q:'Quō aqua it post arcūs?', o:['Ad castellum aquae, inde ad fontēs et thermās.','Ad mare, inde ad nāvēs et Tarracōnem.','Ad castra, inde ad mīlitēs et equōs.'], a:0, ex:'El castellum aquae repartía el agua por la ciudad.', note:['Ingeniería','Desde el castellum salían tuberías de plomo (fistulae) a fuentes, termas y casas.']},
    {t:'mc', step:1, kick:'Intellege', q:'Cūr Lūcius dīcit «Mīrāculum nōn est»?', o:['Quia aquaeductus opus labōris et scientiae est.','Quia aquaeductus parvus est neque aquam portat.','Quia deī aquaeductum ūnō diē aedificāvērunt.'], a:0, ex:'«Mīrāculum nōn est, sed labor et scientia.»', note:['Una idea importante','La técnica romana no era magia: medían la pendiente con instrumentos como el chorobates.']},
    {t:'grammar', step:2, kick:'Invenī · plūsquamperfectum', q:'«Sōl iam occiderat» cuando llegaron. ¿Qué indica este tiempo?', ex2:[['occidit','se puso'],['occid<b>erat</b>','se <b>había</b> puesto (antes de otra acción pasada)'],['cōgitāv<b>erant</b>','<b>habían</b> pensado']], o:['Una acción pasada anterior a otra también pasada: el «había + participio» del español.','Una acción futura anterior a otra también futura: el «habré + participio» del español.','Una acción pasada que se repetía muchas veces: el «-aba, -ía» del español.'], a:0, ex:'Pluscuamperfecto = tema de perfecto + eram, erās, erat… (las formas de eram, el imperfecto de sum). Occid- + erat = occiderat.', note:['Un truco fácil','Tema de perfecto + el imperfecto de sum.']},
    {t:'grammar', step:2, kick:'Invenī · futūrum perfectum', q:'«Ut sēmentem fēceris, ita metēs.» ¿Qué pasa primero: sembrar o cosechar?', ex2:[['fēc<b>eris</b>','habrás hecho / hagas (primero)'],['metēs','cosecharás (después)'],['fu<b>erō</b> … erō','cuando sea… seré']], o:['Primero sembrar: el futuro perfecto marca una acción futura anterior a otra futura.','Primero cosechar: el futuro perfecto marca una acción que termina antes que todas.','Las dos a la vez: el futuro perfecto marca acciones simultáneas en el futuro.'], a:0, ex:'Futuro perfecto = tema de perfecto + erō, eris, erit, erimus, eritis, erint (casi el futuro de sum). El español suele traducirlo con presente de subjuntivo: «cuando seas grande» = cum magnus fueris.', note:['Lógica del tiempo','El latín es más preciso que el español: dice que sembrar va antes que cosechar.']},
    {t:'rule', r:0, step:2, note:['Los tiempos del perfecto','Perfecto, pluscuamperfecto y futuro perfecto salen del mismo tema.']},
    {t:'cloze', step:3, kick:'Exercē · plūsquamperfectum', text:'Cum ad aquaeductum pervēnērunt, sōl iam occid___.', o:['erat','it','et'], a:0, ex:'Antes de llegar, el sol ya se había puesto: occiderat.', note:['Pluscuamperfecto','tema de perfecto + -erat.']},
    {t:'cloze', step:3, kick:'Exercē · plūsquamperfectum', text:'Architectī multōs annōs cōgitāv___.', o:['erant','ērunt','ent'], a:0, ex:'Habían pensado (antes de construir): cōgitāverant.', note:['Pluscuamperfecto plural','-erant.']},
    {t:'cloze', step:3, kick:'Exercē · futūrum perfectum', text:'Cum magnus fu___, architectus erō.', o:['erō','eram','ī'], a:0, ex:'Futuro anterior a otro futuro: fuerō.', note:['Futuro perfecto','tema de perfecto + -erō.']},
    {t:'cloze', step:3, kick:'Exercē · futūrum perfectum', text:'Sī bene labōrāv___, bene vīvēs.', o:['eris','erās','istī'], a:0, ex:'Primero trabajar, después vivir bien: labōrāveris.', note:['Futuro perfecto, 2.ª persona','-eris.']},
    {t:'pairs', step:3, kick:'Exercē · tempora', q:'Une cada forma con su tiempo.', pairs:[['vīdit','perfecto'],['vīderat','pluscuamperfecto'],['vīderit','futuro perfecto'],['vidēbit','futuro']], note:['Distinguir tiempos','vīd- es el tema de perfecto; vidē- el de presente.']},
    {t:'mc', step:3, kick:'Exercē · rādīcēs', q:'«Milagro» viene de mīrāculum. ¿Y «maravilla»?', o:['De mīrābilia, «cosas admirables», de la misma raíz mīr-.','Del árabe, como «alcalde» o «aceite», de raíz mar-.','De mare, «mar»: lo que traían los marineros de lejos.'], a:0, ex:'Mīrārī, «admirarse», dio mīrāculum › milagro, mīrābilia › maravilla, y también «mirar».', note:['Una familia de palabras','Mirar, milagro, maravilla, admirar: todo sale de mīr-.']},
    {t:'build', step:3, kick:'Exercē · respōnsa', q:'Unde Rōmānī aquam hauriēbant antequam aquaeductus erat?', words:['Ex','flūmine','et','ex','puteīs','hauriēbant','flūmen','haurient'], ans:['Ex','flūmine','et','ex','puteīs','hauriēbant'], ex:'Ex flūmine et ex puteīs hauriēbant.', note:['Imperfecto en repaso','Costumbre en el pasado: hauriēbant.']},
    {t:'talk', w:'L', step:4, note:['Planes para el futuro','Lucio pregunta por tus planes. Usa el futuro perfecto para lo que pasará antes.'], turns:[
      {c:'Quid faciēs, cum lūdum fīnīveris?', es:'¿Qué harás cuando hayas terminado la escuela?', o:['Cum lūdum fīnīverō, architectus erō.','Cum lūdum fīnīvī, architectus eram.'], a:0, ex:'Futuro perfecto + futuro.'},
      {c:'Quid aedificābis?', es:'¿Qué construirás?', o:['Aquaeductum aedificābō.','Aquaeductum aedificāvī.'], a:0, ex:'Futuro simple: aedificābō.'},
      {c:'Cūr aquaeductum?', es:'¿Por qué un acueducto?', o:['Quia aqua omnibus necessāria est.','Quia aqua nōn est.'], a:0, ex:'Respuesta con quia.'},
      {c:'Bene cōgitāvistī!', es:'¡Bien pensado!', o:['Grātiās, Lūcī!'], a:0, ex:'Vocativo de Lūcius: Lūcī.'}
    ]},
    {t:'pics', step:5, kick:'Repete · tesserae', note:['Repaso intercalado','Palabras de capítulos anteriores.'], items:[['aquaeductus',['aquaeductus','theatrum','forum']],['arcus',['arcus','scutum','amphora']],['castellum',['castellum','macellum','thermae']],['flumen',['flumen','via','domus']]]},
    {t:'mc', step:6, kick:'Cōgitā · ēthica', q:'«Ut sēmentem fēceris, ita metēs.» ¿Con qué idea se relaciona?', o:['Cada uno recoge las consecuencias de lo que hace.','La suerte reparte los frutos sin mirar a quién.','Conviene sembrar solo cuando otros ya cosecharon.'], a:0, ex:'Cicerón la cita como un chiste de Marco Servilio contra un político que insultaba a todos: «Si hablo contra ti, ¿me insultarás como a los demás?» — «Según siembres, así cosecharás.» La idea aparece también en Gálatas 6,7 (Vulgata: quae enim sēmināverit homō, haec et metet).', note:['Responsabilidad','Buen punto de partida para hablar de causa, consecuencia y responsabilidad moral.']},
    {t:'sent', step:6, note:['Sententia antiqua','Fēceris (futuro perfecto) va antes que metēs (futuro).']},
    {t:'cando', step:6, note:['Autoevaluación','Ya uso los tres tiempos del perfecto.']}
  ];

  const RULES = [
    {title:'Pluscuamperfecto y futuro perfecto', rows:[['persona','perfecto','pluscuamperfecto','futuro perfecto'],['ego','vīdī','vīderam','vīderō'],['tū','vīdistī','vīderās','vīderis'],['is, ea','vīdit','vīderat','vīderit'],['nōs','vīdimus','vīderāmus','vīderimus'],['vōs','vīdistis','vīderātis','vīderitis'],['eī, eae','vīdērunt','vīderant','vīderint']],
      es:['Los tres tiempos salen del tema de perfecto (vīd-, amāv-, fu-).','Pluscuamperfecto: acción pasada anterior a otra pasada («había visto»).','Futuro perfecto: acción futura anterior a otra futura («habré visto»; en español suele ir en subjuntivo: «cuando vea»).','Postquam suele llevar perfecto en latín donde el español usa pluscuamperfecto: postquam rediit = «después de que había vuelto».']}
  ];
  const SENT = {la:'Ut sēmentem fēceris, itā metēs.', es:'Según siembres, así cosecharás.', src:'Marco Servilio, citado por Cicerón, Sobre el orador II 261 (55 a. C.)', know:['ut','sementis','facio','ita','meto'], ask:'¿Es siempre verdad que recogemos lo que sembramos? Piensa en un ejemplo donde sí y otro donde la suerte o la injusticia lo impiden.'};
  const CANDO = ['Ya uso el pluscuamperfecto para lo que había pasado antes (occiderat).','Ya uso el futuro perfecto para lo que habrá pasado antes (fēceris).','Ya explico cómo llegaba el agua a una ciudad romana.','Ya relaciono mīrāculum, mīrābilia y «mirar».'];
  const MOSAIC = ['aquaeductus','postquam','antequam','pervenio','sol','occido','altus','arcus','opus','architectus','cogito','lacus','specus','lente','celeriter','descendo','fluo','castellum','fons','puteus','haurio','flumen','mirabilis','miraculum','meto'];

  L.addChapter({key:'c13', order:13, gradus:2, n:'XIII', title:'Aquaeductus', desc:'Lucio lleva a los niños a ver el acueducto de Los Milagros. El pluscuamperfecto y el futuro perfecto.',
    story:STORY, vocab:VOCAB, forms:{fuero:'sum', fueris:'sum', fuerit:'sum', fuerimus:'sum', fueritis:'sum', fuerint:'sum', fueram:'sum', fuerat:'sum', fuerant:'sum'}, lesson:LESSON, rules:RULES, sent:SENT, cando:CANDO, mosaic:MOSAIC,
    end:'Ya manejas todos los tiempos activos. En el Capítulo XIV entrarás en un taller y descubrirás la voz pasiva: «amphora ā figulō fingitur».'});
})(window.LUCERNA);
