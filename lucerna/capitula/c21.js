/* Lucerna · Capitulum XXI «Hortus» · Gradus III.
   Ablativo absoluto.
   Fuentes: Historia Augusta, Vita Hadriani 12,4 (texto verificado en PerseusDL); el episodio del esclavo en el jardín de Tarraco (Vita Hadriani 12,5) se narra adaptado, sin citar su latín.
   Sentencia verificada: Cicerón, De officiis II 73. */
(function (L) {
  const STORY = [
    {w:'N', la:'Conventū fīnītō, Hadriānus in hortō hospitis suī ambulābat.', es:'Terminada la asamblea, Adriano paseaba por el jardín de su anfitrión.', pic:'villa', gl:['conventū fīnītō: ablātīvus absolūtus', 'hospes: quī aliōs in domum recipit']},
    {w:'N', la:'Lūcius et Titus, ab hospite invītātī, quoque aderant.', es:'Lucio y Tito, invitados por el anfitrión, también estaban allí.', pic:'villa', gl:['invītātī: participium perfectī']},
    {w:'N', la:'Subitō servus hospitis, gladiō strictō, in imperātōrem cucurrit!', es:'De repente un esclavo del anfitrión, con la espada desenvainada, corrió contra el emperador.', pic:'miles', gl:['gladiō strictō: con la espada desenvainada']},
    {w:'T', la:'Pater! Servus gladium habet!', es:'¡Padre! ¡El esclavo tiene una espada!', pic:'puer', gl:['gladius 🗡']},
    {w:'N', la:'Hadriānus autem, nūllō timōre mōtus, servum manibus suīs retinuit.', es:'Adriano, en cambio, sin inmutarse por ningún temor, sujetó al esclavo con sus propias manos.', pic:'imperator', gl:['retinuit: tenuit, nōn dīmīsit']},
    {w:'N', la:'Mīlitibus accurrentibus, imperātor servum eīs trādidit.', es:'Al acudir corriendo los soldados, el emperador se lo entregó.', pic:'miles', gl:['mīlitibus accurrentibus: ablātīvus absolūtus']},
    {w:'L', la:'Quam fortis est imperātor! Sē ipsum servāvit!', es:'¡Qué valiente es el emperador! ¡Se salvó él mismo!', pic:'vir', gl:['quam fortis! qué valiente']},
    {w:'N', la:'Rē cognitā, medicī dīxērunt servum furiōsum esse.', es:'Examinado el asunto, los médicos dijeron que el esclavo estaba loco.', pic:'vir', gl:['rē cognitā: ablātīvus absolūtus', 'furiōsus: mente turbātus']},
    {w:'C', la:'Servus mente aegrōtat: nescit quid fēcerit.', es:'El esclavo está enfermo de la mente: no sabe lo que hizo.', pic:'paed', gl:['quid fēcerit: qué hizo (interrogātiō oblīqua)']},
    {w:'N', la:'Hadriānus servum nōn pūnīvit, sed medicīs cūrandum dedit.', es:'Adriano no castigó al esclavo, sino que lo entregó a los médicos para que lo curaran.', pic:'imperator', gl:['cūrandum dedit: dedit ut cūrārētur']},
    {w:'T', la:'Cūr imperātor eum nōn pūnīvit?', es:'¿Por qué el emperador no lo castigó?', pic:'puer', gl:['pūnīre: poenam dare']},
    {w:'L', la:'Quia servus, mente turbātā, culpam nōn habet. Quī nōn intellegit quid faciat, pūnīrī nōn dēbet.', es:'Porque el esclavo, con la mente trastornada, no tiene culpa. Quien no entiende lo que hace no debe ser castigado.', pic:'vir', gl:['mente turbātā: ablātīvus absolūtus', 'culpa: quod nōs reōs facit']},
    {w:'C', la:'Hadriānō imperante, etiam furiōsī cūrantur.', es:'Siendo emperador Adriano, hasta los locos son atendidos.', pic:'paed', gl:['Hadriānō imperante: mientras Adriano gobierna']}
  ];

  const VOCAB = {
    villa:{la:'vīlla, -ae f.', def:'domus rūstica aut magna domus cum hortō', es:'villa, casa de campo', pic:'villa', rad:'villa, villano'},
    marius:{la:'Marius Maximus, Mariī Maximī m.', def:'scrīptor vītārum imperātōrum', es:'Mario Máximo (biógrafo de emperadores, s. III)'},
    autem:{la:'autem', def:'sed (post prīmum verbum)', es:'pero, en cambio'},
    invito:{la:'invītō, invītāre, invītāvī, invītātum', def:'aliquem venīre rogat', es:'invitar', rad:'invitar, invitación'},
    stringo:{la:'stringō, stringere, strīnxī, strictum', def:'gladium ē vāgīnā ēdūcit; premit', es:'desenvainar; apretar', rad:'estricto, estrechar'},
    timor:{la:'timor, timōris m.', def:'metus', es:'miedo, temor', rad:'temor, timorato'},
    moveo:{la:'moveō, movēre, mōvī, mōtum', def:'locum mūtāre facit', es:'mover, conmover', rad:'mover, motor, emoción'},
    retineo:{la:'retineō, retinēre, retinuī, retentum', def:'tenet, nōn sinit abīre', es:'retener, sujetar', rad:'retener, retención'},
    cognosco:{la:'cognōscō, cognōscere, cognōvī, cognitum', def:'discit, intellegit', es:'conocer, examinar', rad:'conocer, cognitivo, incógnita'},
    medicus:{la:'medicus, -ī m.', def:'quī aegrōtōs cūrat', es:'médico', rad:'médico, medicina'},
    furiosus:{la:'furiōsus, -a, -um', def:'mente turbātus, īnsānus', es:'loco, enajenado', rad:'furioso, furia'},
    punio:{la:'pūniō, pūnīre, pūnīvī, pūnītum', def:'poenam dat', es:'castigar', rad:'punir, punible, impune'},
    culpa:{la:'culpa, -ae f.', def:'quod nōs reōs facit', es:'culpa', rad:'culpa, culpable, inculpar'},
    turbo:{la:'turbō, turbāre, turbāvī, turbātum', def:'ōrdinem tollit', es:'perturbar, trastornar', rad:'turbar, disturbio, perturbar'},
    intellego:{la:'intellegō, intellegere, intellēxī, intellēctum', def:'mente capit', es:'entender', rad:'inteligencia, intelecto'},
    etsi:{la:'etsī', def:'quamquam', es:'aunque'},
    natura:{la:'nātūra, -ae f.', def:'vīs quae omnia gignit et regit', es:'naturaleza', rad:'naturaleza, natural'},
    congrego:{la:'congregō, congregāre, congregāvī, congregātum', def:'in ūnum gregem cōgit', es:'reunir, congregar', rad:'congregar, congregación, grey'},
    tamen:{la:'tamen', def:'sed, nihilōminus', es:'sin embargo'},
    custodia:{la:'custōdia, -ae f.', def:'actiō custōdiendī', es:'custodia, protección', rad:'custodia'},
    praesidium:{la:'praesidium, -iī n.', def:'quod dēfendit', es:'protección, defensa', rad:'presidio, presidir'},
  };

  const LESSON = [
    {t:'story', step:0, note:['El esclavo del jardín','La Historia Augusta (Adriano 12) cuenta que en Tarraco, mientras Adriano paseaba por un jardín, un esclavo de su anfitrión se lanzó contra él con una espada. Adriano lo sujetó, lo entregó a sus servidores y, cuando se comprobó que estaba loco, lo confió a los médicos «sin inmutarse en absoluto». Aquí se cuenta adaptado.']},
    {t:'mc', step:1, lat:1, kick:'Intellege · responde en latín', q:'Quid servus fēcit?', o:['Gladiō strictō in imperātōrem cucurrit.','Lucernās Lūciī in hortō frēgit.','Hospitī suō gladium vēndidit.'], a:0, ex:'«Servus hospitis, gladiō strictō, in imperātōrem cucurrit!»', note:['Comprensión literal','Gladiō strictō: ablativo absoluto.']},
    {t:'mc', step:1, listen:1, lat:1, kick:'Intellege · escucha', q:'Quid Hadriānus fēcit?', o:['Servum manibus suīs retinuit.','Fūgit et mīlitēs vocāvit.','Servum gladiō interfēcit.'], a:0, ex:'Adriano, sin temor, lo sujetó él mismo.', note:['El protagonista','Valor y calma.']},
    {t:'mc', step:1, lat:1, kick:'Intellege', q:'Quid medicī dīxērunt?', o:['Servum furiōsum esse.','Servum fūrem esse.','Servum bonum esse.'], a:0, ex:'AcI del capítulo anterior: servum furiōsum esse.', note:['Repaso del AcI','dīxērunt + acusativo + infinitivo.']},
    {t:'mc', step:1, kick:'Intellege', q:'¿Por qué, según Lucio, el esclavo no debe ser castigado?', o:['Porque, con la mente trastornada, no entiende lo que hace y no tiene culpa.','Porque el emperador es amigo de su dueño y no quiere ofenderlo.','Porque la espada era de madera y no podía herir a nadie.'], a:0, ex:'«Quī nōn intellegit quid faciat, pūnīrī nōn dēbet.»', note:['Razonamiento moral y jurídico','La culpa exige comprender.']},
    {t:'grammar', step:2, kick:'Invenī · ablātīvus absolūtus', q:'Fíjate en estos grupos en ablativo. ¿Qué tienen en común?', ex2:[['<b>conventū fīnītō</b>','terminada la asamblea'],['<b>gladiō strictō</b>','con la espada desenvainada'],['<b>mīlitibus accurrentibus</b>','al acudir los soldados'],['<b>rē cognitā</b>','examinado el asunto']], o:['Un sustantivo y un participio en ablativo, sueltos de la oración principal: indican la circunstancia.','Un sustantivo y un adjetivo en acusativo, unidos al verbo: indican lo que recibe la acción.','Un sustantivo y un infinitivo en ablativo, unidos al sujeto: indican quién hace la acción.'], a:0, ex:'Absolūtus significa «suelto»: el grupo no depende de ninguna palabra de la oración. Funciona como una oración circunstancial: cuando, porque, aunque, con…', note:['Una joya del latín','Muy breve y muy frecuente en César y Livio.']},
    {t:'grammar', step:2, kick:'Invenī · tempus', q:'¿Qué cambia entre «mīlitibus accurrentibus» y «rē cognitā»?', ex2:[['mīlitibus <b>accurrentibus</b>','<b>al acudir</b> los soldados (a la vez)'],['rē <b>cognitā</b>','<b>examinado</b> el asunto (antes)']], o:['Participio presente = acción simultánea; participio perfecto = acción anterior (y pasiva).','Participio presente = acción anterior; participio perfecto = acción futura (y activa).','El caso: el primer grupo está en dativo plural y el segundo, en nominativo singular.'], a:0, ex:'Se traduce de muchas maneras: «al + infinitivo», gerundio («acudiendo los soldados»), «una vez que…», «después de…», «cuando…».', note:['Elige la traducción','La más natural en español.']},
    {t:'grammar', step:2, kick:'Invenī · sine participiō', q:'«Hadriānō imperante» tiene participio; pero ¿y «duce nātūrā»?', ex2:[['Hadriānō imperante','gobernando Adriano'],['Hadriānō imperātōre','siendo emperador Adriano'],['duce nātūrā','con la naturaleza como guía']], o:['El latín no tiene participio presente de sum: dos sustantivos (o sustantivo y adjetivo) bastan.','El participio de sum se escribe aparte, en la oración siguiente, y por eso aquí no se ve.','Es un nominativo con valor de sujeto: «la naturaleza es la guía de los hombres».'], a:0, ex:'Así se fechaban los años: «Cicerōne et Antōniō cōnsulibus», «siendo cónsules Cicerón y Antonio» (63 a. C.).', note:['Ablativo absoluto nominal','Sin verbo.']},
    {t:'rule', r:0, step:2, note:['Ablativo absoluto','Formas y traducciones.']},
    {t:'cloze', step:3, kick:'Exercē · ablātīvus absolūtus', text:'Convent___ fīnītō, Hadriānus ambulābat.', o:['ū','us','um'], a:0, ex:'Conventus es de la 4.ª declinación: ablativo conventū.', note:['Ablativo de la 4.ª','-ū.']},
    {t:'cloze', step:3, kick:'Exercē · ablātīvus absolūtus', text:'Gladiō strict___, servus cucurrit.', o:['ō','us','um'], a:0, ex:'El participio concuerda con gladiō (ablativo): strictō.', note:['Concordancia','sustantivo y participio en ablativo.']},
    {t:'cloze', step:3, kick:'Exercē · ablātīvus absolūtus', text:'Mīlitibus accurrent___, imperātor servum trādidit.', o:['ibus','ēs','em'], a:0, ex:'Participio presente en ablativo plural: accurrentibus.', note:['Participio de presente','3.ª declinación: -ibus.']},
    {t:'cloze', step:3, kick:'Exercē · ablātīvus absolūtus', text:'R___ cognitā, medicī locūtī sunt.', o:['ē','ēs','em'], a:0, ex:'Rēs, reī (5.ª): ablativo rē.', note:['Ablativo de la 5.ª','-ē.']},
    {t:'cloze', step:3, kick:'Exercē · ablātīvus absolūtus nōminālis', text:'Hadriānō imperātōr___, Hispānia tūta est.', o:['e','is','em'], a:0, ex:'Imperātor (3.ª): ablativo imperātōre.', note:['Sin participio','Dos sustantivos en ablativo.']},
    {t:'pairs', step:3, kick:'Exercē · interpretātiō', q:'Une cada ablativo absoluto con una buena traducción.', pairs:[['rē cognitā','una vez examinado el asunto'],['mīlitibus accurrentibus','al acudir los soldados'],['mente turbātā','con la mente trastornada'],['Hadriānō imperātōre','siendo Adriano emperador']], note:['Traducir con libertad','Lo importante es el sentido.']},
    {t:'build', step:3, kick:'Exercē · ablātīvus absolūtus', q:'Ordena: «Terminada la cena, Tito durmió.»', words:['Cēnā','fīnītā','Titus','dormīvit','cēna','fīnīta'], ans:['Cēnā','fīnītā','Titus','dormīvit'], ex:'Cēnā fīnītā, Titus dormīvit.', note:['Ablativo absoluto','al principio de la frase.']},
    {t:'mc', step:3, kick:'Cōgitā · iūs', q:'El Código Penal colombiano llama «inimputable» a quien, al cometer el hecho, no podía comprender que era ilícito o actuar según esa comprensión, por ejemplo por un trastorno mental (art. 33 de la Ley 599 de 2000). ¿Cómo encaja con la historia?', o:['Adriano trató al esclavo como hoy se trata a un inimputable: no lo castigó, sino que lo puso en manos de médicos.','Adriano actuó como un juez de hoy ante un delito común: comprobó el hecho y aplicó la pena más alta de la ley.','Adriano aplicó la legítima defensa: como el esclavo atacó primero, no hacía falta médico ni juicio alguno.'], a:0, ex:'El latín jurídico ya distinguía al furiōsus, que no responde de sus actos. «Culpa» e «imputar» vienen del latín: culpa y imputāre, «poner en la cuenta de alguien».', note:['Ruta del derecho','Imputabilidad: sin comprensión no hay culpa.']},
    {t:'talk', w:'U', step:4, note:['Contar lo del jardín','Tulia pregunta por carta. Responde con ablativo absoluto.'], turns:[
      {c:'Quandō servus cucurrit?', es:'¿Cuándo corrió el esclavo?', o:['Conventū fīnītō.','Conventum fīnītum.'], a:0, ex:'Ablativo absoluto: conventū fīnītō.'},
      {c:'Quōmodo cucurrit?', es:'¿Cómo corrió?', o:['Gladiō strictō.','Gladius strictus.'], a:0, ex:'Ablativo: gladiō strictō.'},
      {c:'Quid imperātor fēcit, mīlitibus accurrentibus?', es:'¿Qué hizo el emperador al llegar los soldados?', o:['Servum eīs trādidit.','Servum eōs trādidit.'], a:0, ex:'Trādō alicui: dativo eīs.'},
      {c:'Cūr servus nōn pūnītus est?', es:'¿Por qué no castigaron al esclavo?', o:['Quia, mente turbātā, culpam nōn habet.','Quia mentem turbātam culpam nōn habet.'], a:0, ex:'Ablativo absoluto: mente turbātā.'}
    ]},
    {t:'reading', step:5, title:'Conventus Tarracōnēnsis', src:'Historia Augusta, Adriano 12,4 (s. IV d. C.) · texto latino auténtico', intro:'Una sola frase de la Historia Augusta, con tres ablativos absolutos. Búscalos.', lines:[
      {la:'Omnibus Hispānīs Tarracōnem in conventum vocātīs', es:'Convocados todos los hispanos a una asamblea en Tarraco,'},
      {la:'dīlēctumque ioculāriter, ut verba ipsa pōnit Marius Maximus, retractantibus Italicīs,', es:'y poniendo reparos a la leva en broma —como dice textualmente Mario Máximo— los Itálicos,'},
      {la:'vehementissimē cēterīs, prūdenter et cautē cōnsuluit.', es:'y con muchísima vehemencia los demás, él tomó medidas con prudencia y cautela.'}
    ], an:'Tres ablativos absolutos: omnibus Hispānīs… vocātīs (anterior), retractantibus Italicīs (simultáneo) y, sobrentendido el participio, vehementissimē cēterīs. Mario Máximo fue un biógrafo de emperadores cuya obra se perdió.'},
    {t:'pics', step:5, kick:'Repete · tesserae', note:['Repaso intercalado','Palabras de capítulos anteriores.'], items:[['imperator',['imperator','miles','nauta']],['miles',['miles','vir','puer']],['villa',['villa','circus','thermae']]]},
    {t:'mc', step:6, kick:'Cōgitā · philosophia', q:'Cicerón dice que los hombres se reunían por naturaleza, pero fundaron ciudades «con la esperanza de proteger sus bienes». ¿Qué filósofo moderno defendió una idea parecida?', o:['John Locke (s. XVII): el fin principal del Estado es proteger la vida, la libertad y la propiedad.','Platón (s. IV a. C.): los guardianes de la ciudad no deben tener ninguna propiedad privada.','Karl Marx (s. XIX): la propiedad privada de los medios de producción debe abolirse.'], a:0, ex:'Locke, en el Segundo tratado sobre el gobierno, retoma esta tradición. Aristóteles, en cambio, pensaba que la ciudad existe para «vivir bien», no solo para proteger bienes. En Colombia, el art. 58 de la Constitución garantiza la propiedad, pero con «función social».', note:['Ruta de la filosofía','¿Para qué existe el Estado?']},
    {t:'sent', step:6, note:['Sententia antiqua','Duce nātūrā es un ablativo absoluto nominal: «con la naturaleza como guía».']},
    {t:'cando', step:6, note:['Autoevaluación','Ya reconozco el ablativo absoluto, con participio o sin él, y lo traduzco de varias maneras.']}
  ];

  const RULES = [
    {title:'Ablativo absoluto', rows:[['tipo','ejemplo','traducción posible'],['participio presente (simultáneo)','mīlitibus accurrentibus','al acudir los soldados'],['participio perfecto (anterior, pasivo)','rē cognitā','examinado el asunto, una vez examinado'],['nominal (sin participio)','Hadriānō imperātōre · duce nātūrā','siendo Adriano emperador · con la naturaleza como guía']],
      es:['Sustantivo (o pronombre) + participio, ambos en ablativo, «sueltos» del resto de la oración.','Su sujeto no suele coincidir con el sujeto de la oración principal.','Se traduce como una oración circunstancial: «al + infinitivo», gerundio, «cuando…», «como…», «aunque…», «después de…».','Así se fechaban los años romanos: «Cicerōne et Antōniō cōnsulibus».']}
  ];
  const SENT = {la:'Etsī duce nātūrā congregābantur hominēs, tamen spē custōdiae rērum suārum urbium praesidia quaerēbant.', es:'Aunque los hombres se reunían guiados por la naturaleza, buscaban sin embargo la protección de las ciudades con la esperanza de conservar sus bienes.', src:'Cicerón, De officiis II 73 (44 a. C.)', know:['etsi','dux','natura','congrego','homo','tamen','spes','custodia','res','suus','urbs','praesidium','quaero'], ask:'Según tú, ¿para qué existe el Estado: para proteger bienes, para vivir bien juntos, o para ambas cosas?'};
  const CANDO = ['Ya reconozco el ablativo absoluto.','Ya distingo el simultáneo (presente) del anterior (perfecto).','Ya traduzco un ablativo absoluto de varias maneras.','Ya relaciono la culpa con la capacidad de comprender.'];
  const MOSAIC = ['hortus','invito','stringo','timor','moveo','retineo','accurro','cognosco','medicus','furiosus','punio','culpa','turbo','intellego','etsi','natura','dux','congrego','tamen','custodia','praesidium','spes'];

  L.addChapter({key:'c21', order:21, gradus:3, n:'XXI', title:'Hortus', desc:'En un jardín de Tarraco, un esclavo enloquecido ataca a Adriano. El ablativo absoluto.',
    story:STORY, vocab:VOCAB, forms:{aderant:'adsum', aderat:'adsum', vehementissime:'vehementer', italicis:'italicensis', natura:'natura', naturam:'natura', naturae:'natura', fecerit:'facio', curandum:'curo', vocatis:'voco', retractantibus:'retracto'}, lesson:LESSON, rules:RULES, sent:SENT, cando:CANDO, mosaic:MOSAIC,
    end:'Adriano mostró valor y clemencia. En el Capítulo XXII, de vuelta en la posada, Nicias le cuenta a Tito la historia de otro gran personaje que juró algo cuando tenía nueve años: Aníbal.'});
})(window.LUCERNA);
