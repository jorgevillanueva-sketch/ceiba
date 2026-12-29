/* Lucerna · Capitulum XXIII «Iūstitia» · Gradus III.
   Gerundio y gerundivo; perifrástica pasiva.
   Fuentes: Ulpiano en el Digesto 1, 1, 10 (texto auténtico, s. III d. C.); Cicerón, De officiis I 33 (PerseusDL). */
(function (L) {
  const STORY = [
    {w:'N', la:'Postrīdiē Hadriānus in forō Tarracōnis prō tribūnālī sedēbat ad lītēs audiendās.', es:'Al día siguiente, Adriano estaba sentado en el tribunal del foro de Tarraco para oír los pleitos.', pic:'ius', gl:['ad lītēs audiendās: ut lītēs audīret', 'tribūnal: locus altus iūdicis']},
    {w:'N', la:'Multī hominēs aderant, aliī accūsandī causā, aliī spectandī.', es:'Había muchas personas, unas para acusar, otras para mirar.', pic:'forum', gl:['accūsandī causā: ut accūsārent']},
    {w:'T', la:'Nīcia, cūr tot hominēs adsunt?', es:'Nicias, ¿por qué hay tanta gente?', pic:'puer'},
    {w:'C', la:'Ars iūdicandī difficilis est, et omnēs cupidī sunt imperātōrem audiendī.', es:'El arte de juzgar es difícil, y todos están deseosos de oír al emperador.', pic:'paed', gl:['iūdicandī, audiendī: genetīvus gerundiī']},
    {w:'N', la:'Mercātor quīdam Lūcium accūsāvit: «Ab hōc figulō quīnquāgintā lucernās ēmī, sed multae frāctae advēnērunt. Pecūnia mihi reddenda est!»', es:'Cierto comerciante acusó a Lucio: «A este alfarero le compré cincuenta lámparas, pero muchas llegaron rotas. ¡Se me tiene que devolver el dinero!»', pic:'mercatus', gl:['reddenda est: reddī dēbet']},
    {w:'L', la:'Lucernae integrae erant, cum eās in nāvem trādidī. Tempestās eās frēgit, nōn ego.', es:'Las lámparas estaban enteras cuando las entregué en el barco. Las rompió la tempestad, no yo.', pic:'lucerna', gl:['integer: tōtus, nōn frāctus']},
    {w:'H', la:'Quī accūsat, eī probandum est. Mercātor, habēsne testēs?', es:'Al que acusa le corresponde probar. Comerciante, ¿tienes testigos?', pic:'imperator', gl:['eī probandum est: is probāre dēbet']},
    {w:'N', la:'Mercātor nūllum testem habēbat. Tum nauta quīdam prōcessit et dīxit lucernās in tempestāte frāctās esse.', es:'El comerciante no tenía ningún testigo. Entonces un marinero se adelantó y dijo que las lámparas se habían roto en la tempestad.', pic:'navis'},
    {w:'H', la:'Lūcius absolvendus est: lucernae, cum trāditae sunt, iam mercātōris erant. Rēs perit dominō.', es:'Lucio debe ser absuelto: las lámparas, cuando se entregaron, ya eran del comerciante. La cosa perece para su dueño.', pic:'imperator', gl:['absolvendus est: absolvī dēbet']},
    {w:'T', la:'Nīcia, quid est iūstitia?', es:'Nicias, ¿qué es la justicia?', pic:'puer'},
    {w:'C', la:'Iūris cōnsultī dīcunt iūstitiam esse voluntātem suum cuique tribuendī.', es:'Los juristas dicen que la justicia es la voluntad de dar a cada uno lo suyo.', pic:'paed', gl:['suum cuique: id quod cuiusque est']},
    {w:'L', la:'Hodiē iūstitiam vīdī! Nunc ad hospitium redeundum est… sed prīmum cēnandum!', es:'¡Hoy vi la justicia! Ahora hay que volver a la posada… ¡pero primero hay que cenar!', pic:'cena', gl:['redeundum est: redīre dēbēmus']},
    {w:'N', la:'Omnēs rīsērunt.', es:'Todos se rieron.', pic:'familia'}
  ];

  const VOCAB = {
    postridie:{la:'postrīdiē', def:'diē post', es:'al día siguiente'},
    tribunal:{la:'tribūnal, tribūnālis n.', def:'locus altus ubi iūdex sedet', es:'tribunal', pic:'ius', rad:'tribunal'},
    lis:{la:'līs, lītis f.', def:'contrōversia apud iūdicem', es:'pleito, litigio', rad:'litigio, litigante'},
    ars:{la:'ars, artis f.', def:'scientia aliquid bene faciendī', es:'arte, técnica', rad:'arte, artista, artesano'},
    iudico:{la:'iūdicō, iūdicāre, iūdicāvī, iūdicātum', def:'iūdex sententiam dīcit', es:'juzgar', rad:'juzgar, judicial, juicio'},
    cupidus:{la:'cupidus, -a, -um (+ gen.)', def:'quī valdē cupit', es:'deseoso de', rad:'codicioso (cupiditia)'},
    reddo:{la:'reddō, reddere, reddidī, redditum', def:'iterum dat, restituit', es:'devolver', rad:'rendir, rédito'},
    advenio:{la:'adveniō, advenīre, advēnī, adventum', def:'pervenit', es:'llegar', rad:'advenimiento, adviento'},
    integer:{la:'integer, integra, integrum', def:'tōtus, nōn frāctus', es:'entero, intacto', f:'integer integra integrum integrae integri integros integras', rad:'íntegro, integridad'},
    probo:{la:'probō, probāre, probāvī, probātum', def:'ostendit rem vēram esse', es:'probar, demostrar', rad:'probar, prueba, probable'},
    procedo:{la:'prōcēdō, prōcēdere, prōcessī, prōcessum', def:'prōgreditur, ante alterōs venit', es:'avanzar, adelantarse', rad:'proceder, proceso, procesión'},
    absolvo:{la:'absolvō, absolvere, absolvī, absolūtum', def:'līberat, nōn damnat', es:'absolver', rad:'absolver, absolución'},
    pereo:{la:'pereō, perīre, periī, peritum', def:'perditur, moritur', es:'perecer, perderse', f:'pereo perit pereunt peribat periit perire', rad:'perecer'},
    dominus:{la:'dominus, -ī m.', def:'cuius rēs est', es:'dueño, señor', rad:'dominio, dueño, domingo'},
    iustitia:{la:'iūstitia, -ae f.', def:'virtūs quae suum cuique tribuit', es:'justicia', rad:'justicia'},
    ius:{la:'iūs, iūris n.', def:'quod iūstum est; lēgēs', es:'derecho', pic:'ius', f:'ius iuris iuri iure iura iurium iuribus', rad:'jurídico, jurista, jurisprudencia'},
    iurisconsultus:{la:'iūris cōnsultus, -ī m.', def:'quī iūs bene scit et respondet', es:'jurista, jurisconsulto', rad:'jurisconsulto'},
    voluntas:{la:'voluntās, voluntātis f.', def:'quod aliquis vult', es:'voluntad', rad:'voluntad, voluntario'},
    tribuo:{la:'tribuō, tribuere, tribuī, tribūtum', def:'dat, assignat', es:'atribuir, dar', rad:'tributo, atribuir, distribuir'},
    redeo:{la:'redeō, redīre, rediī, reditum', def:'retrō it, revenit', es:'volver, regresar', f:'redeo redit redeunt redibat rediit redire redeundum', rad:'rédito (cf. reditus)'},
    ceno:{la:'cēnō, cēnāre, cēnāvī, cēnātum', def:'cēnam edit', es:'cenar', rad:'cenar, cenáculo'},
    constans:{la:'cōnstāns, cōnstantis', def:'semper īdem, firmus', es:'constante, firme', rad:'constante, constancia'},
    perpetuus:{la:'perpetuus, -a, -um', def:'quī numquam dēsinit', es:'perpetuo', rad:'perpetuo, perpetuar'},
    praeceptum:{la:'praeceptum, -ī n.', def:'quod faciendum esse dīcitur', es:'precepto, regla', rad:'precepto'},
    honeste:{la:'honestē', def:'cum honōre, bene', es:'honestamente', rad:'honesto'},
    laedo:{la:'laedō, laedere, laesī, laesum', def:'nocet, vulnerat', es:'dañar, herir', rad:'lesión, lesivo, ileso'},
    prudentia:{la:'prūdentia, -ae f.', def:'sapientia in rēbus agendīs', es:'prudencia; saber', rad:'prudencia, jurisprudencia'},
    humanus:{la:'hūmānus, -a, -um', def:'quod ad hominēs pertinet', es:'humano', rad:'humano, humanidad'},
    notitia:{la:'nōtitia, -ae f.', def:'cognitiō', es:'conocimiento', rad:'noticia, notorio'},
    summus:{la:'summus, -a, -um', def:'altissimus, maximus', es:'sumo, supremo', rad:'sumo, suma, sumario'},
    iniuria:{la:'iniūria, -ae f.', def:'quod contrā iūs fit', es:'injusticia, agravio', rad:'injuria'},
    difficilis:{la:'difficilis, -e', def:'nōn facilis', es:'difícil', rad:'difícil, dificultad'},
    onus_p:{la:'onus probandī', def:'necessitās probandī', es:'carga de la prueba', nog:1},
    ratio:{la:'ratiō, ratiōnis f.', def:'mēns quae cōgitat; causa', es:'razón; cálculo', rad:'razón, ración, racional'},
    decido:{la:'dēcīdō, dēcīdere, dēcīdī, dēcīsum', def:'dēcernit, fīnem lītī facit', es:'decidir', rad:'decidir, decisión'},
    noceo:{la:'noceō, nocēre, nocuī, nocitum (+ dat.)', def:'malum facit', es:'dañar, perjudicar', rad:'nocivo, inocente'},
    modus:{la:'modus, -ī m.', def:'ratiō aliquid faciendī; mēnsūra', es:'modo, manera; medida', rad:'modo, moderar, modesto'},
    operor:{la:'operor, operārī, operātus sum', def:'labōrat, opus facit', es:'obrar, trabajar', rad:'operar, operario'}
  };

  const LESSON = [
    {t:'story', step:0, note:['El emperador juez','Los emperadores romanos oían pleitos en persona; las fuentes antiguas cuentan que Adriano juzgaba con juristas a su lado. El caso de Lucio es inventado, pero la regla con que se resuelve es romana: la cosa vendida perece para su dueño.']},
    {t:'mc', step:1, lat:1, kick:'Intellege · responde en latín', q:'Cūr Hadriānus prō tribūnālī sedēbat?', o:['Ad lītēs audiendās.','Ad lucernās emendās.','Ad nāvigandum.'], a:0, ex:'«Ad lītēs audiendās»: para oír los pleitos.', note:['ad + gerundivo','finalidad.']},
    {t:'mc', step:1, listen:1, kick:'Intellege · escucha', q:'¿De qué acusa el comerciante a Lucio?', o:['De que muchas de las cincuenta lámparas llegaron rotas.','De que no le entregó ninguna de las cincuenta lámparas.','De que le cobró dos veces las mismas cincuenta lámparas.'], a:0, ex:'«Multae frāctae advēnērunt. Pecūnia mihi reddenda est!»', note:['El caso','Lámparas rotas en el viaje.']},
    {t:'mc', step:1, kick:'Intellege', q:'¿Por qué Adriano absuelve a Lucio?', o:['Porque el comerciante no probó su acusación y las lámparas ya eran suyas cuando se rompieron.','Porque el comerciante retiró su acusación y las lámparas aparecieron enteras en el puerto.','Porque Lucio pagó las lámparas y el marinero se declaró culpable de haberlas roto.'], a:0, ex:'«Quī accūsat, eī probandum est» y «Rēs perit dominō».', note:['Dos reglas','Quien acusa prueba; la cosa perece para su dueño.']},
    {t:'grammar', step:2, kick:'Invenī · gerundium', q:'ars iūdicandī, accūsandī causā, cupidī audiendī. ¿Qué son estas formas en -nd-?', ex2:[['ars iūdica<b>ndī</b>','el arte de juzgar'],['accūsa<b>ndī</b> causā','para acusar'],['cupidī audie<b>ndī</b>','deseosos de oír']], o:['Gerundios: el verbo usado como sustantivo, «el juzgar, el oír».','Participios de futuro: el verbo usado como adjetivo, «el que va a juzgar».','Imperativos solemnes: el verbo usado como orden, «¡juzga!, ¡oye!».'], a:0, ex:'El gerundio declina el infinitivo: genitivo amandī («de amar»), dativo y ablativo amandō («amando»), acusativo con ad: ad amandum («para amar»). Cicerón: «dandō accipiendō», «dando y recibiendo» (De officiis I 22).', note:['Gerundio','Un sustantivo verbal.']},
    {t:'grammar', step:2, kick:'Invenī · gerundīvum', q:'ad lītēs audiendās; pecūnia reddenda est; Lūcius absolvendus est. ¿Qué expresa esta forma?', ex2:[['ad lītēs audie<b>ndās</b>','para oír los pleitos (adjetivo con lītēs)'],['pecūnia redde<b>nda</b> est','el dinero debe ser devuelto'],['mihi … redde<b>nda</b>','a mí (dativo agente)'],['redeu<b>ndum</b> est','hay que volver']], o:['Es el gerundivo: un adjetivo verbal que expresa lo que debe hacerse.','Es el participio de presente: un adjetivo verbal que expresa lo que se está haciendo.','Es el perfecto pasivo: un tiempo compuesto que expresa lo que ya se hizo.'], a:0, ex:'El gerundivo concuerda como un adjetivo (-ndus, -nda, -ndum). Con sum forma la perifrástica pasiva: «Carthāgō dēlenda est», «Cartago debe ser destruida». La persona que debe hacerlo va en dativo: eī probandum est, «él debe probarlo».', note:['Gerundivo','Lo que debe hacerse.']},
    {t:'rule', r:0, step:2, note:['Gerundio y gerundivo','La tabla completa.']},
    {t:'cloze', step:3, kick:'Exercē · gerundium', text:'Ars iūdica___ difficilis est.', o:['ndī','ndus','re'], a:0, ex:'Genitivo del gerundio: «el arte de juzgar».', note:['Genitivo','-ndī.']},
    {t:'cloze', step:3, kick:'Exercē · gerundium', text:'Multī vēnerant spectandī ___.', o:['causā','ad','ut'], a:0, ex:'Genitivo + causā (pospuesto) = finalidad: «para mirar».', note:['causā','siempre detrás.']},
    {t:'cloze', step:3, kick:'Exercē · gerundīvum', text:'Hadriānus sedēbat ad lītēs audiend___.', o:['ās','um','ī'], a:0, ex:'El gerundivo concuerda con lītēs (femenino, plural, acusativo): audiendās.', note:['Concordancia','como un adjetivo.']},
    {t:'cloze', step:3, kick:'Exercē · perifrastica', text:'Pecūnia mihi redd___ est!', o:['enda','endus','endum'], a:0, ex:'Pecūnia es femenino: reddenda est, «debe ser devuelto».', note:['Perifrástica pasiva','-nda est.']},
    {t:'cloze', step:3, kick:'Exercē · perifrastica', text:'Lūcius absolv___ est.', o:['endus','enda','endī'], a:0, ex:'Lūcius es masculino: absolvendus est.', note:['Perifrástica pasiva','-ndus est.']},
    {t:'build', step:3, kick:'Exercē · dativus auctōris', q:'Ordena: «Al que acusa le corresponde probar.»', words:['Quī','accūsat','eī','probandum','est','probat'], ans:['Quī','accūsat','eī','probandum','est'], ex:'Quī accūsat, eī probandum est.', note:['Dativo agente','quién debe hacerlo.']},
    {t:'pairs', step:3, kick:'Exercē · iūs Latīnum', q:'Une cada expresión jurídica con su significado. Todas llevan gerundio.', pairs:[['onus probandī','carga de la prueba'],['ratiō dēcīdendī','razón de la decisión'],['animus nocendī','intención de dañar'],['modus operandī','manera de obrar']], note:['El latín de los abogados','Expresiones vivas en Colombia.']},
    {t:'mc', step:3, kick:'Exercē · rādīcēs', q:'¿Qué palabra española viene de dominus, «dueño»?', o:['domingo (diēs dominica, «día del Señor»)','dominó como juego de mesa, sin relación','domicilio, que viene de dominus'], a:0, ex:'Diēs dominica › domingo. Domicilio viene de domus, «casa»; dominio sí viene de dominus.', note:['Dominus','señor, dueño.']},
    {t:'reading', step:4, title:'Quid sit iūstitia', src:'Ulpiano, en el Digesto de Justiniano 1, 1, 10 (s. III d. C.) · texto latino auténtico', intro:'Este jurista vivió unos cien años después de Adriano; su definición pasó al Digesto de Justiniano y de ahí a todas las facultades de derecho. Busca un gerundio.', lines:[
      {la:'Iūstitia est cōnstāns et perpetua voluntās iūs suum cuique tribuendī.', es:'La justicia es la voluntad constante y perpetua de dar a cada uno su derecho.'},
      {la:'Iūris praecepta sunt haec: honestē vīvere, alterum nōn laedere, suum cuique tribuere.', es:'Los preceptos del derecho son estos: vivir honestamente, no dañar a otro, dar a cada uno lo suyo.'},
      {la:'Iūris prūdentia est dīvīnārum atque hūmānārum rērum nōtitia, iūstī atque iniūstī scientia.', es:'La jurisprudencia es el conocimiento de las cosas divinas y humanas, la ciencia de lo justo y de lo injusto.'}
    ], an:'Tribuendī es un gerundio en genitivo que depende de voluntās: «voluntad de dar». Los tres preceptos están en infinitivo: el infinitivo es el «nominativo» del verbo; el gerundio, sus otros casos.'},
    {t:'pics', step:5, kick:'Repete · tesserae', note:['Repaso intercalado','Palabras de capítulos anteriores.'], items:[['forum',['forum','thermae','circus']],['mercatus',['mercatus','circus','villa']],['lucerna',['lucerna','liber','tabula']]]},
    {t:'mc', step:6, kick:'Cōgitā · iūs', q:'«Quī accūsat, eī probandum est.» ¿Dónde aparece hoy esa idea en el derecho colombiano?', o:['En el artículo 167 del Código General del Proceso (Ley 1564 de 2012): a las partes les corresponde probar los hechos que alegan.','En el artículo 29 de la Constitución: el acusado debe probar siempre su inocencia ante el juez.','En el artículo 23 de la Constitución: toda persona puede presentar peticiones respetuosas a la autoridad.'], a:0, ex:'Es la carga de la prueba (onus probandī). En el proceso penal pesa sobre la Fiscalía, porque se presume la inocencia (artículo 29 de la Constitución).', note:['Ruta del derecho','Onus probandī.']},
    {t:'mc', step:6, kick:'Cōgitā · philosophia', q:'«Summum iūs, summa iniūria»: ¿qué quiere decir que el derecho aplicado al extremo pueda ser injusto?', o:['Que la letra de la ley, sin atender al caso, puede dañar; por eso existe la equidad.','Que la ley injusta nunca obliga; por eso cada persona decide cuáles cumple.','Que cuanto más severa es la pena, más justo resulta el juez que la impone.'], a:0, ex:'Aristóteles llamó epieíkeia («equidad») a la corrección de la ley donde falla por ser general (Ética a Nicómaco V 10). La Constitución de 1991 (art. 230) nombra la equidad como criterio auxiliar de los jueces.', note:['Equidad','Justicia del caso concreto.']},
    {t:'sent', step:6, note:['Sententia antiqua','Cicerón la cita como proverbio ya muy repetido en su tiempo.']},
    {t:'cando', step:6, note:['Autoevaluación','Ya distingo el gerundio del gerundivo.']}
  ];

  const RULES = [
    {title:'Gerundio y gerundivo', rows:[['caso / uso','gerundio','gerundivo','ejemplo','traducción'],['genitivo','amandī','—','ars amandī','el arte de amar'],['ad + acusativo','ad amandum','ad lītēs audiendās','ad lītēs audiendās','para oír los pleitos'],['ablativo','amandō','—','discimus legendō','aprendemos leyendo'],['causā','amandī causā','—','spectandī causā','para mirar'],['con sum','—','amandus est','Lūcius absolvendus est','Lucio debe ser absuelto']],
      es:['El gerundio es un sustantivo verbal; su nominativo es el infinitivo (vīvere).','El gerundivo es un adjetivo verbal en -ndus, -nda, -ndum que concuerda con su sustantivo.','Con sum, el gerundivo expresa obligación (perifrástica pasiva). La persona obligada va en dativo: mihi legendum est, «tengo que leer».','Neutro sin sujeto: eundum est, «hay que ir»; cēnandum est, «hay que cenar».']}
  ];
  const SENT = {la:'Summum iūs, summa iniūria.', es:'El derecho llevado al extremo es la mayor injusticia.', src:'Cicerón, De officiis I 33 (44 a. C.)', know:['summus','ius','iniuria'], ask:'¿Recuerdas un caso en que cumplir una norma al pie de la letra fue injusto? ¿Qué habría hecho un juez equitativo?'};
  const CANDO = ['Ya reconozco el gerundio en sus casos.','Ya uso el gerundivo para expresar finalidad y obligación.','Ya leí la definición de justicia de Ulpiano en su latín original.','Ya entiendo expresiones jurídicas como onus probandī.'];
  const MOSAIC = ['tribunal','lis','ars','iudico','cupidus','reddo','integer','probo','absolvo','dominus','iustitia','ius','voluntas','tribuo','redeo','constans','perpetuus','praeceptum','laedo','prudentia','summus','iniuria','ratio','modus'];

  L.addChapter({key:'c23', order:23, gradus:3, n:'XXIII', title:'Iūstitia', desc:'Un comerciante acusa a Lucio ante el emperador. Gerundio y gerundivo, y la definición romana de la justicia.',
    story:STORY, vocab:VOCAB, forms:{iuris:'ius', iure:'ius', consulti:'iurisconsultus', summum:'summus', summa:'summus', redeundum:'redeo', traditae:'trado', probandi:'probo', decidendi:'decido', nocendi:'noceo', operandi:'operor', animus:'animus', cuique:'quisque', suum:'suus', iusti:'iustus', iniusti:'iniustus', humanarum:'humanus', divinarum:'divinus', integrae:'integer'}, lesson:LESSON, rules:RULES, sent:SENT, cando:CANDO, mosaic:MOSAIC,
    end:'El viaje termina. En el Capítulo XXIV, Tito vuelve a Emerita y aprende a contar lo que otros dijeron y lo que habría pasado «si…».'});
})(window.LUCERNA);
