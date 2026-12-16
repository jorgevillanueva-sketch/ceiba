/* Lucerna · Capitulum XXXII «Thomās» · Gradus IV.
   El latín escolástico: «dīcendum quod» frente al acusativo con infinitivo; la estructura del artículo;
   el participio sustantivado (prīmum movēns). Fuente verificada (Leonina, en bkv.unifr.ch):
   Tomás de Aquino, Suma de teología I, q. 2, a. 3 (la primera vía). Se conserva la grafía medieval «intelligunt». */
(function (L) {
  const PEOPLE = {X: {name: 'Thomās', color: '#2f2f6b'}, R: {name: 'Rēginaldus', color: '#6b5a2f'}};
  const STORY = [
    {w:'N', la:'Annō MCCLXVI, Rōmae, in conventū Sanctae Sabīnae, frāter Thomās dē Aquīnō librum magnum scrībēbat.', es:'En el año 1266, en Roma, en el convento de Santa Sabina, fray Tomás de Aquino escribía un gran libro.', pic:'liber', gl:['MCCLXVI: mīlle ducentī sexāgintā sex']},
    {w:'N', la:'Ōlim condiscipulī eum «bovem mūtum» vocābant, quia magnus erat et semper tacēbat.', es:'Tiempo atrás, sus compañeros de estudio lo llamaban «el buey mudo», porque era grande y siempre callaba.', pic:'schola', gl:['bōs mūtus: bōs quī nōn loquitur']},
    {w:'N', la:'Sed magister eius Albertus, ut nārrant, dīxit: «Hic bōs mūgītū suō tōtum mundum implēbit.»', es:'Pero su maestro Alberto, según cuentan, dijo: «Este buey llenará el mundo entero con su mugido.»', pic:'vir', gl:['mūgītus: vōx bovis']},
    {w:'N', la:'In cellā Thomae erat lucerna antīqua, quam frātrēs ex Hispāniā attulerant. In eā scrīptum erat: LVCIVS FECIT.', es:'En la celda de Tomás había una lámpara antigua, que unos frailes habían traído de Hispania. En ella estaba escrito: LUCIO LA HIZO.', pic:'lucerna', gl:['cella: parvum cubiculum frātris']},
    {w:'R', la:'Magister, quid scrībis?', es:'Maestro, ¿qué escribes?', pic:'vir'},
    {w:'X', la:'Summam theologiae, Rēginalde, prō incipientibus. Nunc quaerō utrum Deus sit.', es:'Una suma de teología, Reginaldo, para principiantes. Ahora me pregunto si Dios existe.', pic:'liber', gl:['utrum: num (in quaestiōne)', 'incipientēs: quī discere incipiunt']},
    {w:'R', la:'Quōmodo id probārī potest?', es:'¿Cómo se puede probar eso?', pic:'vir'},
    {w:'X', la:'Ā rēbus quās vidēmus. Vidē hanc flammam: movētur. Omne autem quod movētur, ab aliō movētur.', es:'A partir de las cosas que vemos. Mira esta llama: se mueve. Ahora bien, todo lo que se mueve es movido por otro.', pic:'lucerna', gl:['movētur: mūtātur']},
    {w:'R', la:'Et illud aliud ab aliō, et sīc in īnfīnītum?', es:'¿Y eso otro por otro, y así hasta el infinito?', pic:'vir', gl:['īnfīnītus: sine fīne']},
    {w:'X', la:'Nōn. Necesse est dēvenīre ad aliquod prīmum movēns, quod ā nūllō movētur.', es:'No. Es necesario llegar a un primer motor, que no es movido por nada.', pic:'caelum', gl:['prīmum movēns: quod prīmum movet']},
    {w:'N', la:'Thomās ad lūmen lucernae scrīpsit: «Respondeō dīcendum quod…» Lucerna Lūciī, quae Titum et Augustīnum illūmināverat, nunc Thomam illūminābat.', es:'Tomás escribió a la luz de la lámpara: «Respondo diciendo que…». La lámpara de Lucio, que había alumbrado a Tito y a Agustín, ahora alumbraba a Tomás.', pic:'lucerna'}
  ];

  const VOCAB = {
    thomas:{la:'Thomās, -ae m.', def:'Thomās dē Aquīnō (1225–1274), frāter et theologus', es:'Tomás', f:'thomas thomae thomam thoma'},
    aquinum:{la:'Aquīnum, -ī n.', def:'oppidum Italiae', es:'Aquino', f:'aquinum aquino'},
    reginaldus:{la:'Rēginaldus, -ī m.', def:'socius et scrība Thomae', es:'Reginaldo', f:'reginaldus reginalde reginaldo'},
    albertus:{la:'Albertus, -ī m.', def:'Albertus Magnus, magister Thomae', es:'Alberto'},
    sabina:{la:'Sabīna, -ae f.', def:'sāncta Rōmāna; ecclēsia in monte Aventīnō', es:'Sabina', f:'sabina sabinae'},
    sanctus:{la:'sānctus, -a, -um', def:'sacer, Deō dēdicātus', es:'santo', f:'sanctus sanctae sancta', rad:'santo, santidad'},
    bos:{la:'bōs, bovis m./f.', def:'animal magnum quod arat', es:'buey, vaca', f:'bos bovem bovis bove', rad:'bovino'},
    mugitus:{la:'mūgītus, -ūs m.', def:'vōx bovis', es:'mugido', f:'mugitus mugitu', rad:'mugido'},
    impleo:{la:'impleō, implēre, implēvī, implētum', def:'plēnum facit', es:'llenar', f:'impleo implebit implet', rad:'(cf. pleno, cumplir)'},
    cella:{la:'cella, -ae f.', def:'parvum cubiculum', es:'celda', f:'cella cellae cellam', rad:'celda, célula'},
    affero:{la:'afferō, afferre, attulī, allātum', def:'ad aliquem fert', es:'traer', f:'affero attulerant attulit', rad:'aferente'},
    theologia:{la:'theologia, -ae f.', def:'doctrīna dē Deō', es:'teología', f:'theologia theologiae', rad:'teología'},
    incipiens:{la:'incipiēns, incipientis m.', def:'quī discere incipit', es:'principiante', f:'incipiens incipientibus incipientes', rad:'incipiente'},
    utrum:{la:'utrum', def:'num (in quaestiōne)', es:'si (en preguntas)', nog:1},
    flamma:{la:'flamma, -ae f.', def:'ignis lūcēns', es:'llama', f:'flamma flammam flammae', rad:'llama, flamante, inflamar'},
    infinitus:{la:'īnfīnītus, -a, -um', def:'sine fīne', es:'infinito', f:'infinitus infinitum', rad:'infinito'},
    necesse:{la:'necesse (est)', def:'aliter fierī nōn potest', es:'(es) necesario', nog:1, rad:'necesario, necesidad'},
    devenio:{la:'dēveniō, dēvenīre, dēvēnī', def:'tandem advenit', es:'llegar a', f:'devenio devenire devenit'},
    movens:{la:'movēns, moventis', def:'quod movet', es:'motor, lo que mueve', f:'movens moventis', rad:'motor'},
    motus:{la:'mōtus, -ūs m.', def:'mūtātiō, āctiō movendī', es:'movimiento, cambio', f:'motus motu', rad:'motor, emoción'},
    manifestus:{la:'manifestus, -a, -um', def:'clārus, apertus', es:'manifiesto, evidente', f:'manifestus manifestior', rad:'manifiesto'},
    sumo:{la:'sūmō, sūmere, sūmpsī, sūmptum', def:'capit', es:'tomar', f:'sumo sumitur sumit', rad:'asumir, consumir'},
    certus:{la:'certus, -a, -um', def:'sine dubiō', es:'cierto, seguro', f:'certus certum certa', rad:'cierto, certeza'},
    sensus:{la:'sēnsus, -ūs m.', def:'quō sentīmus (vīsus, audītus…)', es:'sentido', f:'sensus sensu', rad:'sentido, sensación'},
    articulus:{la:'articulus, -ī m.', def:'pars quaestiōnis', es:'artículo', rad:'artículo'},
    ordinatio:{la:'ōrdinātiō, ōrdinātiōnis f.', def:'āctiō ōrdinandī', es:'ordenación', rad:'ordenación'},
    communitas:{la:'commūnitās, commūnitātis f.', def:'cīvēs simul', es:'comunidad', f:'communitas communitatis', rad:'comunidad'},
    communis:{la:'commūnis, -e', def:'quod omnium est', es:'común', f:'communis commune', rad:'común, comunicar'},
    promulgo:{la:'prōmulgō, prōmulgāre, prōmulgāvī', def:'palam ēdit (lēgem)', es:'promulgar', f:'promulgo promulgata', rad:'promulgar'}
  };

  const LESSON = [
    {t:'story', step:0, note:['El buey mudo','Tomás de Aquino (1225–1274), fraile dominico, enseñó en París y en Italia. Su Suma de teología une la fe cristiana con la filosofía de Aristóteles. Escribía en un latín sencillo y exacto, sin adornos: el latín de la universidad medieval.']},
    {t:'mc', step:1, lat:1, kick:'Intellege · responde en latín', q:'Cūr condiscipulī Thomam «bovem mūtum» vocābant?', o:['Quia magnus erat et semper tacēbat.','Quia bovēs amābat.','Quia in agrīs labōrābat.'], a:0, ex:'«Quia magnus erat et semper tacēbat.» Según la tradición, Alberto Magno anunció que ese silencio daría que hablar.', note:['Causa','quia + indicativo.']},
    {t:'mc', step:1, listen:1, kick:'Intellege · escucha', q:'¿De qué parte Tomás para probar que hay un primer motor?', o:['De las cosas que vemos moverse, como la llama de la lámpara.','De un libro sagrado.','De un sueño que tuvo.'], a:0, ex:'«Ā rēbus quās vidēmus.» La primera vía parte de la experiencia sensible: algo se mueve, es decir, cambia.', note:['La primera vía','Desde la experiencia.']},
    {t:'mc', step:1, kick:'Intellege · mōtus', q:'En la filosofía de Tomás (y de Aristóteles), ¿qué significa «movimiento»?', o:['Todo cambio: pasar de poder ser algo a serlo de hecho, de la potencia al acto.','Solo el desplazamiento de un lugar a otro.','Solo el movimiento de los planetas.'], a:0, ex:'La madera que se calienta, el niño que crece, la llama que oscila: todo eso es mōtus. Lo que está en potencia solo pasa al acto por algo que ya está en acto.', note:['Potencia y acto','Un concepto clave.']},
    {t:'grammar', step:2, kick:'Invenī · quod', q:'Compara: «Certum est aliqua movērī» y «Respondeō dīcendum quod Deum esse… probārī potest». ¿Qué cambia?', ex2:[['certum est aliqua movērī','acusativo con infinitivo (clásico, c. XX)'],['dīcendum quod… potest','que… puede (quod + indicativo)'],['dīcō quod Deus est','digo que Dios existe (latín tardío)']], o:['En el latín medieval, quod + indicativo puede sustituir al acusativo con infinitivo, como el «que» del español.','Quod es aquí un pronombre relativo neutro.','Quod significa siempre «porque».'], a:0, ex:'Del latín hablado salió así el «que» de las lenguas romances: digo que, dico che, je dis que. Tomás usa las dos construcciones, a veces en la misma frase.', note:['Latín escolástico','quod en lugar del infinitivo.']},
    {t:'grammar', step:2, kick:'Invenī · participium substantīvum', q:'«Prīmum movēns, quod ā nūllō movētur.» ¿Qué clase de palabra es movēns aquí?', ex2:[['movēns','lo que mueve, el motor'],['incipientēs','los que empiezan, los principiantes'],['amantēs','los que aman, los amantes']], o:['Un participio de presente usado como sustantivo.','Un verbo en futuro.','Un adverbio.'], a:0, ex:'El participio puede funcionar como nombre: el español conserva muchos (estudiante, cantante, presidente). Prīmum movēns es neutro: «lo primero que mueve».', note:['Participio sustantivado','El participio como nombre.']},
    {t:'grammar', step:2, kick:'Invenī · articulus', q:'Un artículo de la Suma sigue siempre el mismo orden. ¿Por qué empieza con «Vidētur quod Deus nōn sit»?', ex2:[['Utrum Deus sit','la pregunta'],['Vidētur quod…','las objeciones: parece que no'],['Sed contrā…','una autoridad en contra'],['Respondeō dīcendum quod…','la respuesta del maestro'],['Ad prīmum ergō dīcendum…','respuesta a cada objeción']], o:['Porque el método escolástico empieza exponiendo con honestidad las razones contrarias antes de responder.','Porque Tomás pensaba que Dios no existe.','Porque es un error de los copistas.'], a:0, ex:'Es el método de la disputa universitaria. Primero escuchar al adversario en su mejor versión; después responder; al final, contestar a cada objeción. Sigue siendo una buena regla para cualquier debate.', note:['Método escolástico','Escuchar antes de responder.']},
    {t:'rule', r:0, step:2, note:['El artículo escolástico','La tabla de este capítulo.']},
    {t:'cloze', step:3, kick:'Exercē · quod', text:'Respondeō dīcendum ___ Deum esse quīnque viīs probārī potest.', o:['quod','ut','quia'], a:0, ex:'La fórmula escolástica: «respondeō dīcendum quod…».', note:['quod','latín escolástico.']},
    {t:'cloze', step:3, kick:'Exercē · passīvum', text:'Omne autem quod ___, ab aliō movētur.', o:['movētur','movet','mōvit'], a:0, ex:'Pasiva: movētur, «es movido».', note:['Pasiva','repaso del XIV.']},
    {t:'cloze', step:3, kick:'Exercē · participium', text:'Necesse est dēvenīre ad aliquod prīmum mov___.', o:['ēns','ēre','endum'], a:0, ex:'Participio sustantivado: movēns.', note:['-ns','participio.']},
    {t:'cloze', step:3, kick:'Exercē · utrum', text:'Nunc quaerō ___ Deus sit.', o:['utrum','quod','ut'], a:0, ex:'Utrum introduce una pregunta indirecta con subjuntivo (sit), como en el título de cada artículo.', note:['utrum','pregunta indirecta.']},
    {t:'pairs', step:3, kick:'Exercē · scholastica', q:'Une cada término con su significado.', pairs:[['quaestiō','pregunta'],['articulus','artículo'],['mōtus','movimiento, cambio'],['īnfīnītus','infinito'],['sēnsus','sentido']], note:['Vocabulario','de la universidad medieval.']},
    {t:'mc', step:3, kick:'Exercē · rādīcēs', q:'«Universidad» viene de ūniversitās. ¿Qué significaba esa palabra en la Edad Media?', o:['La corporación o gremio de maestros y estudiantes: ūniversitās magistrōrum et scholārium.','Un edificio con muchas aulas.','El estudio de todo el universo.'], a:0, ex:'Ūniversitās significaba «conjunto, comunidad». La de París, donde enseñó Tomás, era una asociación de personas antes que un edificio.', note:['Ūniversitās','comunidad.']},
    {t:'reading', step:4, title:'Prīma via', src:'Tomás de Aquino, Suma de teología I, cuestión 2, artículo 3 (c. 1266–1268) · texto latino auténtico (edición Leonina, selección)', intro:'Es el comienzo de la respuesta de Tomás a la pregunta «¿existe Dios?». Busca la construcción con quod, el acusativo con infinitivo y el participio sustantivado.', lines:[
      {la:'Respondeō dīcendum quod Deum esse quīnque viīs probārī potest.', es:'Respondo diciendo que la existencia de Dios puede probarse por cinco vías.'},
      {la:'Prīma autem et manifestior via est, quae sūmitur ex parte mōtūs.', es:'La primera y más clara es la que se toma del movimiento.'},
      {la:'Certum est enim, et sēnsū cōnstat, aliqua movērī in hōc mundō.', es:'Es cierto, en efecto, y consta por los sentidos, que en este mundo algunas cosas se mueven.'},
      {la:'Omne autem quod movētur, ab aliō movētur.', es:'Ahora bien, todo lo que se mueve es movido por otro.'},
      {la:'Hīc autem nōn est prōcēdere in īnfīnītum, quia sīc nōn esset aliquod prīmum movēns;', es:'Pero aquí no se puede seguir hasta el infinito, porque así no habría un primer motor;'},
      {la:'ergō necesse est dēvenīre ad aliquod prīmum movēns, quod ā nūllō movētur, et hoc omnēs intelligunt Deum.', es:'luego es necesario llegar a un primer motor que no es movido por nada, y a este todos lo entienden como Dios.'}
    ], an:'Deum esse es acusativo con infinitivo dentro de una oración con quod: Tomás mezcla lo clásico y lo medieval. «Nōn est prōcēdere» (est + infinitivo) significa «no es posible avanzar». Intelligunt es la grafía medieval de intellegunt. En el texto completo, entre la cuarta y la quinta línea, Tomás explica con el ejemplo del fuego que calienta la madera por qué nada se mueve a sí mismo.'},
    {t:'pics', step:5, kick:'Repete · tesserae', note:['Repaso intercalado','Del cielo a la lámpara.'], items:[['caelum',['caelum','fluvius','via']],['lucerna',['lucerna','liber','tabula']],['liber',['liber','circus','cena']]]},
    {t:'mc', step:6, kick:'Cōgitā · philosophia', q:'¿De qué filósofo toma Tomás la idea de un primer motor inmóvil?', o:['De Aristóteles, en la Física (libro VIII) y la Metafísica (libro XII).','De Epicuro.','De Descartes.'], a:0, ex:'Aristóteles llegó al primer motor sin la Biblia. Tomás lo incorpora y lo identifica con el Dios cristiano: «et hoc omnēs intelligunt Deum». ¿Es el mismo Dios el de los filósofos y el de la fe? Esa pregunta sigue abierta.', note:['Aristóteles y Tomás','Fe y razón.']},
    {t:'mc', step:6, kick:'Cōgitā · iūs', q:'Tomás define la ley como «ōrdinātiō rationis ad bonum commūne, ab eō quī cūram commūnitātis habet, prōmulgāta». ¿Qué principio de la Constitución colombiana recoge esa idea de bien común?', o:['El artículo 1: Colombia está fundada, entre otras cosas, en la prevalencia del interés general.','El artículo 1 dice que la ley es la voluntad del gobernante.','Ninguno, porque es una idea religiosa.'], a:0, ex:'Para Tomás (Suma I-II, q. 90, a. 4), una ley que no se ordena al bien común y no es razonable no es plenamente ley. La idea pasó al derecho moderno sin necesidad de compartir su fe.', note:['Ruta del derecho','Ley y bien común.']},
    {t:'sent', step:6, note:['Sententia scholastica','El principio que sostiene toda la primera vía.']},
    {t:'cando', step:6, note:['Autoevaluación','Ya reconozco quod en lugar del infinitivo y la estructura del artículo escolástico.']}
  ];

  const RULES = [
    {title:'El artículo escolástico', rows:[['parte','fórmula latina','función'],['título','Utrum Deus sit','la pregunta'],['objeciones','Vidētur quod Deus nōn sit','razones en contra'],['sed contra','Sed contrā est quod dīcitur…','una autoridad a favor'],['respuesta','Respondeō dīcendum quod…','la tesis del maestro'],['réplicas','Ad prīmum ergō dīcendum quod…','respuesta a cada objeción']],
      es:['En latín medieval, quod + indicativo puede sustituir al acusativo con infinitivo (dīcendum quod…).','El participio de presente puede usarse como sustantivo: prīmum movēns, «el primer motor».','Est + infinitivo puede significar «es posible»: nōn est prōcēdere, «no se puede avanzar».']}
  ];
  const SENT = {la:'Omne autem quod movētur, ab aliō movētur.', es:'Todo lo que se mueve es movido por otro.', src:'Tomás de Aquino, Suma de teología I, q. 2, a. 3 (c. 1266–1268)', know:['omnis','qui','moveo','alius'], ask:'¿Puede algo explicarse por completo a sí mismo? ¿O toda explicación remite a otra?'};
  const CANDO = ['Ya reconozco quod + indicativo en el latín medieval.','Ya entiendo la estructura de un artículo escolástico.','Ya leí la primera vía de Tomás en su latín original.'];
  const MOSAIC = ['thomas','reginaldus','bos','mutus','cella','lucerna','flamma','theologia','incipiens','quaestio','articulus','utrum','probo','moveo','motus','movens','infinitus','necesse','devenio','certus','sensus','manifestus','communis','communitas','promulgo'];

  L.addChapter({key:'c32', order:32, gradus:4, n:'XXXII', title:'Thomās', desc:'En Roma, fray Tomás de Aquino escribe la primera vía junto a una vieja lámpara firmada por Lucio. El latín escolástico.',
    story:STORY, vocab:VOCAB, people:PEOPLE, forms:{alio:'alius', aliquod:'aliquis', conventu:'conventus', sanctae:'sanctus', sabinae:'sabina', aquino:'aquinum', scribebat:'scribo', bovem:'bos', tacebat:'taceo', narrant:'narro', implebit:'impleo', cella:'cella', thomae:'thomas', attulerant:'affero', summam:'summa', theologiae:'theologia', reginalde:'reginaldus', incipientibus:'incipiens', probari:'probo', videmus:'video', movetur:'moveo', moveri:'moveo', infinitum:'infinitus', devenire:'devenio', movens:'movens', illuminaverat:'illumino', illuminabat:'illumino', dicendum:'dico', viis:'via', manifestior:'manifestus', sumitur:'sumo', motus:'motus', certum:'certus', sensu:'sensus', constat:'consto', procedere:'procedo', esset:'sum', intelligunt:'intellego', thomam:'thomas', videtur:'video', rationis:'ratio', bonum:'bonus', commune:'communis', communitatis:'communitas', promulgata:'promulgo', lvcivs:'lucius', mugitu:'mugitus', ordinatio:'ordinatio'}, lesson:LESSON, rules:RULES, sent:SENT, cando:CANDO, mosaic:MOSAIC,
    end:'Has llegado al último capítulo. Te espera la Probātiō IV: un desafío con textos de todos los autores del Gradus IV.'});
})(window.LUCERNA);
