/* Lucerna · Capitulum XXIV «Phaedrus». Primera lectura auténtica completa: Fedro, Fábulas I 1 (Lupus et agnus).
   El texto, el análisis y las preguntas generadas están en lectiones.js (herramientas/lectiones). Aquí van la
   introducción, los ejercicios propios y el cierre del Gradus II. */
LUCERNA.addChapter({
  key:'c24', n:24, grade:2, lectio:'phaedrus1',
  title:'Capitulum XXIV · Phaedrus', es:'El lobo y el cordero', small:'Gradus II · primera lectura auténtica',
  desc:'De vuelta en el mar, Tito y Nicias leen la primera fábula del rollo: el lobo y el cordero. Es tu primer texto latino auténtico completo, tal como lo escribió Fedro hace casi dos mil años.',
  sents:{c24:{la:"Duplex libellī dōs est: quod rīsum movet, et quod prūdentī vītam cōnsiliō monet.", es:"El librito tiene una doble dote: hace reír y aconseja la vida con prudente consejo.", src:"Fedro, Fábulas I, prólogo 3-4 (siglo I d. C.)", ask:"¿Puede una historia que nos hace reír enseñarnos también a vivir? Piensa en una fábula, un chiste o una caricatura que te haya enseñado algo sin sermones."}},
  people:{},
  end:['Ya lees a un autor romano', 'Has leído una fábula completa de Fedro en su latín original. El Gradus II está terminado: ya eres cīvis Rōmānus de la lengua.'],
  culture:['De Esopo a Samaniego', 'Las fábulas de animales vienen de Esopo, un esclavo griego del siglo VI a. C. Fedro las pasó al latín en verso; en la Edad Media se copiaron en las escuelas, y en el siglo XVII La Fontaine las rehízo en francés. En español las adaptaron Félix María Samaniego (1781) y Tomás de Iriarte. En Colombia, Rafael Pombo escribió fábulas y cuentos en verso que muchos niños aprenden de memoria. El lobo y el cordero, en todas sus versiones, enseña lo mismo: el poderoso injusto siempre encuentra pretextos.'],
  vocab:{
    duplex:{la:'duplex, -icis', def:'duplex: bis tantum, geminus', es:'doble', rad:'dúplex, duplicar'},
    libellus:{la:'libellus, -ī m.', def:'libellus: parvus liber', es:'librito', rad:'libelo'},
    dos:{la:'dōs, dōtis f.', def:'dōs: dōnum, bona quae quis habet', es:'dote, cualidad', rad:'dote, dotar, dotado'},
    prudens:{la:'prūdēns, -entis', def:'prūdēns: sapiēns, cautus', es:'prudente, sabio', rad:'prudente, prudencia'},
    sitis:{la:'sitis, -is f.', def:'sitis: cupiditās bibendī', es:'sed', f:[['sitī','ablativo singular (sitim, acusativo)']], rad:'(sitibundo: sediento)'},
    rivus:{la:'rīvus, -ī m.', def:'rīvus: parvum flūmen', es:'arroyo', pic:'fluvius', rad:'río, rival (los que comparten el mismo arroyo)'},
    iurgium:{la:'iūrgium, -iī n.', def:'iūrgium: rixa verbīs', es:'riña, pelea'},
    innocens:{la:'innocēns, -entis', def:'innocēns: quī nihil malī fēcit', es:'inocente', rad:'inocente, inocencia'},
    opprimo:{la:'opprimō, -ere, oppressī, oppressum', def:'opprimit: vī premit', es:'oprimir, aplastar', rad:'oprimir, opresión'},
    fingo:{la:'fingō, -ere, fīnxī, fictum', def:'fingit: facit (ex argillā); mentītur', es:'modelar; inventar, fingir', rad:'fingir, ficción, figura'},
    porta:{la:'porta, -ae f.', def:'porta: per eam in urbem aut domum intrāmus', es:'puerta (de ciudad), portón', rad:'puerta, portero, portal'},
    antea:{la:'anteā', def:'anteā = ante hoc tempus', es:'antes', nogen:1},
    nex:{la:'nex, necis f.', def:'nex: mors violenta', es:'muerte (violenta)', rad:'(necāre: matar)'}
  },
  pre:[
    {t:'mc', step:0, kick:'Ante lēctiōnem · praevidē', q:'Vas a leer «El lobo y el cordero». ¿Qué esperas que pase?', o:['El lobo busca pretextos para comerse al cordero.','El cordero engaña al lobo y escapa.','Se hacen amigos y comparten el arroyo.'], a:0, ex:'Si conoces la fábula, ya sabes el final. Leer sabiendo qué esperar es una estrategia de lectura: el contexto ayuda a adivinar las palabras desconocidas.', note:['Antes de leer','Anticipar el contenido facilita la comprensión de un texto auténtico.']},
    {t:'pairs', step:0, kick:'Ante lēctiōnem · verba', note:['Vocabulario previo','Siete palabras que vas a encontrar.'], pairs:[['rīvus','arroyo'],['sitis','sed'],['iūrgium','riña'],['laniger','el lanudo (el cordero)'],['innocēns','inocente']]}
  ],
  extra:[
    {t:'mc', step:1, kick:'Intellege · argūmentum', q:'¿Por qué el primer argumento del lobo es absurdo?', o:['Porque el lobo estaba más arriba: el agua bajaba de él hacia el cordero.','Porque el cordero no bebía.','Porque el agua estaba limpia.'], a:0, ex:'Superior stābat lupus, longēque īnferior agnus: el agua corre de arriba abajo.', note:['Lógica del relato','La fábula muestra argumentos falsos.'], keep:1},
    {t:'mc', step:1, kick:'Intellege · argūmentum', q:'Cuando el cordero demuestra que no había nacido, el lobo…', o:['acusa a su padre y se lo come igual.','le pide perdón.','busca otro arroyo.'], a:0, ex:'Pater hercle tuus… male dīxit mihi. Atque ita correptum lacerat.', note:['La injusticia','Cuando no hay razones, el poderoso usa la fuerza.']},
    {t:'cloze', step:3, kick:'Exercē · participium', text:'Ad rīvum eundem lupus et agnus vēnerant, sitī compuls___.', o:['ī','us','a'], a:0, ex:'compulsī concuerda con lupus et agnus (masc. pl.).', note:['Participio concertado','Dos sujetos: plural.']},
    {t:'mc', step:6, kick:'Cōgitā · iūs', q:'«La responsabilidad penal es personal»: nadie responde por los actos de su padre. ¿Qué argumento del lobo viola este principio?', o:['«Pater hercle tuus male dīxit mihi.»','«Cūr turbulentam fēcistī mihi aquam?»','«Ante hōs sex mēnsēs male dīxistī mihi.»'], a:0, ex:'Castigar al hijo por la culpa del padre es lo que el derecho moderno prohíbe: la pena es personal. En Colombia, la responsabilidad por infracciones exige probar la conducta de quien se sanciona: por eso la Corte Constitucional (C-038 de 2020) rechazó sancionar automáticamente al dueño del vehículo por una fotomulta sin identificar al conductor.', note:['Derecho','De la fábula al principio de culpabilidad.']}
  ],
  mosaic:['sitis','rivus','iurgium','innocens','opprimo','fingo','nex','lupus','agnus','aqua','pater','fabula']
});
