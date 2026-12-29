/* Lucerna · Capitulum XIX «Imperātor» · Gradus III.
   Cum con subjuntivo, pluscuamperfecto de subjuntivo e interrogativas indirectas.
   Fuentes verificadas (PerseusDL): Historia Augusta, Vita Hadriani 12,3; Tácito, Anales I 78; Horacio, Odas I 9,13. */
(function (L) {
  const STORY = [
    {w:'N', la:'Cum Tarracōnem pervēnissent, Lūcius lucernās ad templum Augustī portāvit.', es:'Cuando llegaron a Tarraco, Lucio llevó las lámparas al templo de Augusto.', pic:'urbs', gl:['cum pervēnissent: cuando hubieron llegado']},
    {w:'N', la:'Templum tam magnificum erat ut Titus oculīs suīs vix crēderet.', es:'El templo era tan magnífico que Tito apenas creía a sus ojos.', pic:'urbs', gl:['vix: paene nōn', 'crēdō + dat.']},
    {w:'N', la:'Cum sacerdōtēs lucernās numerārent, subitō multī mīlitēs in āream intrāvērunt.', es:'Mientras los sacerdotes contaban las lámparas, de repente muchos soldados entraron en la explanada.', pic:'miles', gl:['cum numerārent: mientras contaban', 'ārea: locus apertus']},
    {w:'T', la:'Nīcia, dīc mihi quis sit ille vir barbātus!', es:'¡Nicias, dime quién es aquel hombre con barba!', pic:'puer', gl:['quis sit: quién es (interrogātiō oblīqua)', 'barbātus: quī barbam habet']},
    {w:'C', la:'Hadriānus ipse est! Vidē quam simpliciter vestītus sit.', es:'¡Es el mismo Adriano! Mira qué sencillamente va vestido.', pic:'imperator', gl:['quam vestītus sit: qué vestido va']},
    {w:'T', la:'Sed cūr imperātor barbam gerit? Cēterī Rōmānī barbam nōn gerunt.', es:'¿Pero por qué el emperador lleva barba? Los demás romanos no llevan barba.', pic:'puer', gl:['gerit: habet, portat']},
    {w:'C', la:'Multī rogant cūr barbam gerat. Nēmō certē scit; fortasse quia philosophōs Graecōs amat.', es:'Muchos preguntan por qué lleva barba. Nadie lo sabe con certeza; quizá porque ama a los filósofos griegos.', pic:'paed', gl:['cūr gerat: por qué lleva']},
    {w:'N', la:'Cum Hadriānus lucernās vīdisset, rogāvit quis eās fēcisset.', es:'Cuando Adriano vio las lámparas, preguntó quién las había hecho.', pic:'imperator', gl:['quis fēcisset: quién había hecho']},
    {w:'L', la:'Ego, imperātor. Lūcius sum, figulus Ēmeritēnsis.', es:'Yo, emperador. Soy Lucio, alfarero de Emerita.', pic:'vir', gl:['Emeritēnsis: ex urbe Emeritā']},
    {w:'H', la:'Pulcherrimae sunt! Quamdiū in hīs lucernīs labōrāvistī?', es:'¡Son hermosísimas! ¿Cuánto tiempo trabajaste en estas lámparas?', pic:'imperator', gl:['quamdiū? quantum tempus?']},
    {w:'L', la:'Trēs mēnsēs, imperātor, cum servīs meīs diū noctūque.', es:'Tres meses, emperador, con mis esclavos, de día y de noche.', pic:'vir', gl:['mēnsis: XXX diēs']},
    {w:'H', la:'Cum tam dīligēns sīs, opus tuum omnibus laudābō.', es:'Como eres tan diligente, alabaré tu obra ante todos.', pic:'imperator', gl:['cum sīs: como eres (causa)']},
    {w:'N', la:'Titus tam laetus erat ut nescīret quid dīceret.', es:'Tito estaba tan contento que no sabía qué decir.', pic:'puer', gl:['quid dīceret: qué decir']}
  ];

  const VOCAB = {
    magnificus:{la:'magnificus, -a, -um', def:'magnus et pulcher', es:'magnífico', rad:'magnífico, magnificencia'},
    oculus:{la:'oculus, -ī m.', def:'👁 per oculōs vidēmus', es:'ojo', rad:'ojo, ocular, oculista'},
    vix:{la:'vix', def:'paene nōn', es:'apenas'},
    credo:{la:'crēdō, crēdere, crēdidī, crēditum (+ dat.)', def:'vērum esse putat', es:'creer, confiar', rad:'creer, crédito, credo'},
    area:{la:'ārea, -ae f.', def:'locus apertus et plānus', es:'explanada, patio', rad:'área'},
    barba:{la:'barba, -ae f.', def:'pilī in mentō virī', es:'barba', rad:'barba, barbero, imberbe'},
    barbatus:{la:'barbātus, -a, -um', def:'quī barbam habet', es:'barbudo', rad:'barbado'},
    simpliciter:{la:'simpliciter', def:'sine ōrnāmentīs', es:'sencillamente', rad:'simple, simplicidad'},
    vestio:{la:'vestiō, vestīre, vestīvī, vestītum', def:'vestem dat aut induit', es:'vestir', rad:'vestir, vestido, investidura'},
    scio:{la:'sciō, scīre, scīvī, scītum', def:'bene nōvit', es:'saber', rad:'ciencia, consciente'},
    nescio:{la:'nesciō, nescīre, nescīvī, nescītum', def:'nōn scit', es:'no saber, ignorar', rad:'necio'},
    certe:{la:'certē', def:'sine dubiō', es:'con certeza, ciertamente', rad:'cierto, certeza'},
    philosophus:{la:'philosophus, -ī m.', def:'quī sapientiam amat et quaerit', es:'filósofo', rad:'filósofo, filosofía'},
    accido:{la:'accidō, accidere, accidī', def:'fit, ēvenit', es:'suceder, ocurrir', rad:'accidente'},
    tarraconensis:{la:'Tarracōnēnsis, -e', def:'ex urbe Tarracōne', es:'tarraconense', rad:'tarraconense'},
    hispanus:{la:'Hispānus, -a, -um', def:'ex Hispāniā', es:'hispano', rad:'hispano, hispánico'},
    emeritensis:{la:'Ēmeritēnsis, -e', def:'ex urbe Emeritā', es:'emeritense, de Mérida', rad:'emeritense'},
    quamdiu:{la:'quamdiū?', def:'quantum tempus?', es:'¿cuánto tiempo?'},
    laudo:{la:'laudō, laudāre, laudāvī, laudātum', def:'bona dē aliquō dīcit', es:'alabar', rad:'loar, laudable'},
    sumptus:{la:'sūmptus, -ūs m.', def:'pecūnia quae impenditur', es:'gasto', rad:'suntuoso'},
    aedes:{la:'aedēs, aedis f.', def:'templum; in plūrālī: domus', es:'templo; (pl.) casa', rad:'edificio, edil'},
    restituo:{la:'restituō, restituere, restituī, restitūtum', def:'iterum novum facit, reddit', es:'restaurar, restituir', rad:'restituir, restitución'},
    struo:{la:'struō, struere, strūxī, strūctum', def:'aedificat', es:'construir, levantar', rad:'construir, estructura, instruir'},
    permitto:{la:'permittō, permittere, permīsī, permissum', def:'sinit, nōn vetat', es:'permitir', rad:'permitir, permiso'},
    colonia:{la:'colōnia, -ae f.', def:'urbs cīvium Rōmānōrum in prōvinciā', es:'colonia', rad:'colonia, colono'},
    exemplum:{la:'exemplum, -ī n.', def:'quod aliī imitārī possunt', es:'ejemplo, precedente', rad:'ejemplo, ejemplar'},
  };

  const LESSON = [
    {t:'story', step:0, note:['Adriano, el emperador viajero','Adriano (117-138 d. C.) recorrió casi todo el Imperio. Su familia venía de Itálica, junto a la actual Sevilla, aunque la Historia Augusta dice que nació en Roma. Fue el primer emperador que se dejó retratar con barba, y amaba la cultura griega.']},
    {t:'mc', step:1, lat:1, kick:'Intellege · responde en latín', q:'Quid accidit, cum sacerdōtēs lucernās numerārent?', o:['Multī mīlitēs in āream intrāvērunt.','Lucernae omnēs dē mēnsā cecidērunt.','Hadriānus Tarracōne fūgit.'], a:0, ex:'Cum + imperfecto de subjuntivo: «mientras contaban».', note:['Cum temporal','Dos acciones a la vez.']},
    {t:'mc', step:1, listen:1, lat:1, kick:'Intellege · escucha', q:'Quid Titus ā Nīciā quaerit?', o:['Quis sit ille vir barbātus.','Ubi sit templum.','Quot lucernae sint.'], a:0, ex:'«Dīc mihi quis sit ille vir barbātus!»', note:['Pregunta indirecta','La pregunta va dentro de otra oración.']},
    {t:'mc', step:1, lat:1, kick:'Intellege', q:'Quid Hadriānus rogāvit, cum lucernās vīdisset?', o:['Quis eās fēcisset.','Cūr barbam gereret.','Ubi Titus esset.'], a:0, ex:'Rogāvit quis eās fēcisset: «quién las había hecho».', note:['Pluscuamperfecto de subjuntivo','Anterior a rogāvit.']},
    {t:'mc', step:1, kick:'Intellege', q:'¿Por qué Adriano alabará la obra de Lucio?', o:['Porque Lucio es muy diligente: trabajó tres meses de día y de noche.','Porque Lucio es su amigo: se conocieron en Roma cuando eran jóvenes soldados.','Porque las lámparas son baratas: Lucio las vendió por la mitad de su precio.'], a:0, ex:'«Cum tam dīligēns sīs, opus tuum laudābō.» Aquí cum significa «como, ya que».', note:['Cum causal','El mismo cum, otro sentido.']},
    {t:'grammar', step:2, kick:'Invenī · plūsquamperfectum coniūnctīvī', q:'pervēnisse-nt, vīdisse-t, fēcisse-t: ¿de qué forma sale este tiempo?', ex2:[['pervēnisse → pervēnisse<b>nt</b>','hubieran llegado'],['vīdisse → vīdisse<b>t</b>','hubiera visto'],['fēcisse → fēcisse<b>t</b>','hubiera hecho'],['fuisse → fuisse<b>m</b>','hubiera sido']], o:['Del infinitivo perfecto (-isse) + -m, -s, -t…','Del infinitivo presente (-re) + -m, -s, -t…','Del participio perfecto (-tus) + sum, es, est…'], a:0, ex:'Es la misma idea del imperfecto de subjuntivo, pero con el infinitivo perfecto: fēcisse + t = fēcisset.', note:['Regla gemela','Infinitivo + terminaciones.']},
    {t:'grammar', step:2, kick:'Invenī · cum + coniūnctīvus', q:'Cum con subjuntivo tiene tres sentidos. ¿Cuál es cada uno?', ex2:[['<b>Cum</b> sacerdōtēs numerārent…','<b>Mientras</b> los sacerdotes contaban…'],['<b>Cum</b> Hadriānus vīdisset…','<b>Cuando</b> Adriano hubo visto…'],['<b>Cum</b> tam dīligēns sīs…','<b>Como</b> eres tan diligente…']], o:['Temporal-narrativo (cuando, mientras), causal (como, ya que) y concesivo (aunque).','Final (para que), condicional (si) y comparativo (como si).','De compañía (con), de instrumento (con) y de lugar (junto a).'], a:0, ex:'Cum + ablativo es la preposición «con» (cum servīs). Cum + subjuntivo es una conjunción: el contexto decide si es cuando, como o aunque.', note:['Cum histórico','El más frecuente en los historiadores.']},
    {t:'grammar', step:2, kick:'Invenī · interrogātiō oblīqua', q:'Compara la pregunta directa y la indirecta.', ex2:[['Quis est ille vir?','¿Quién es ese hombre?'],['Dīc mihi quis <b>sit</b> ille vir.','Dime quién es ese hombre.'],['Quis eās fēcit?','¿Quién las hizo?'],['Rogāvit quis eās <b>fēcisset</b>.','Preguntó quién las había hecho.']], o:['La pregunta indirecta lleva el verbo en subjuntivo, con concordancia de tiempos.','La pregunta indirecta lleva el verbo en infinitivo y el sujeto en acusativo.','La pregunta indirecta copia la directa sin cambiar el modo del verbo.'], a:0, ex:'Tras dīc, rogō, sciō, nesciō, videō, la pregunta pasa a subjuntivo. En español se queda en indicativo: «dime quién es».', note:['Pregunta dentro de otra','quis, quid, cūr, ubi, quot, quam, -ne, num.']},
    {t:'rule', r:0, step:2, note:['Cum, pluscuamperfecto de subjuntivo y preguntas indirectas','Resumen del capítulo.']},
    {t:'cloze', step:3, kick:'Exercē · plūsquamperfectum', text:'Cum Tarracōnem pervēnisse___, templum vīdērunt.', o:['nt','t','mus'], a:0, ex:'Sujeto plural (ellos): pervēnissent.', note:['Pluscuamperfecto de subjuntivo','-isse- + nt.']},
    {t:'cloze', step:3, kick:'Exercē · cum', text:'Cum sacerdōtēs lucernās numerā___, mīlitēs intrāvērunt.', o:['rent','nt','bant'], a:0, ex:'Cum narrativo con imperfecto de subjuntivo: numerārent.', note:['Cum histórico','imperfecto de subjuntivo.']},
    {t:'cloze', step:3, kick:'Exercē · interrogātiō oblīqua', text:'Dīc mihi quis ille vir ___.', o:['sit','est','esse'], a:0, ex:'Pregunta indirecta con dīc (presente): sit.', note:['Subjuntivo presente','concordancia con dīc.']},
    {t:'cloze', step:3, kick:'Exercē · interrogātiō oblīqua', text:'Hadriānus rogāvit quis lucernās fēcis___.', o:['set','sit','it'], a:0, ex:'Rogāvit es pasado y la acción es anterior: pluscuamperfecto fēcisset.', note:['Anterioridad en pasado','pluscuamperfecto de subjuntivo.']},
    {t:'cloze', step:3, kick:'Exercē · interrogātiō oblīqua', text:'Multī rogant cūr imperātor barbam ger___.', o:['at','it','eret'], a:0, ex:'Rogant es presente: subjuntivo presente gerat.', note:['Concordancia','presente → presente.']},
    {t:'pairs', step:3, kick:'Exercē · cum', q:'Une cada frase con el sentido de su cum.', pairs:[['cum servīs','con (preposición)'],['cum numerārent','mientras'],['cum vīdisset','cuando'],['cum dīligēns sīs','como, ya que']], note:['Un cum, cuatro sentidos','El modo y el caso deciden.']},
    {t:'build', step:3, kick:'Exercē · interrogātiō oblīqua', q:'Ordena: «No sé dónde está Nicias.»', words:['Nesciō','ubi','Nīciās','sit','est','quis'], ans:['Nesciō','ubi','Nīciās','sit'], ex:'Nesciō ubi Nīciās sit.', note:['Pregunta indirecta','nesciō + subjuntivo.']},
    {t:'mc', step:3, kick:'Exercē · rādīcēs', q:'«Necio» viene del latín nesciō. ¿Qué significaba originalmente?', o:['«No sé»: el necio es el que no sabe.','«No nací»: el necio es el que parece un recién nacido.','«No necesito»: el necio es el que rechaza ayuda.'], a:0, ex:'nesciō = ne + sciō, «no saber». De sciō, «saber», viene ciencia, y de cōnsciō, conciencia.', note:['Una palabra con historia','El insulto era, al principio, una descripción.']},
    {t:'talk', w:'C', step:4, note:['Preguntas en el templo','Nicias te prueba: responde con preguntas indirectas.'], turns:[
      {c:'Scīsne quis ille vir sit?', es:'¿Sabes quién es ese hombre?', o:['Sciō: Hadriānus est.','Sciō: Hadriānus sit.'], a:0, ex:'La respuesta es directa: est.'},
      {c:'Quid Hadriānus rogāvit?', es:'¿Qué preguntó Adriano?', o:['Rogāvit quis lucernās fēcisset.','Rogāvit quis lucernās fēcit.'], a:0, ex:'Pregunta indirecta en pasado: fēcisset.'},
      {c:'Cūr Hadriānus opus Lūciī laudat?', es:'¿Por qué Adriano alaba la obra de Lucio?', o:['Cum Lūcius tam dīligēns sit.','Cum Lūcius tam dīligēns est.'], a:0, ex:'Cum causal con subjuntivo: sit.'},
      {c:'Quid Titus nesciēbat?', es:'¿Qué no sabía Tito?', o:['Quid dīceret.','Quid dīcit.'], a:0, ex:'Nesciēbat (pasado) → imperfecto de subjuntivo.'}
    ]},
    {t:'reading', step:5, title:'Tarracō et templum Augustī', src:'Tácito, Anales I 78 (s. II d. C.) e Historia Augusta, Adriano 12,3 · textos latinos auténticos', intro:'Dos historiadores, separados por siglos, hablan del templo de nuestra historia. Busca los subjuntivos.', lines:[
      {la:'Templum ut in colōniā Tarracōnēnsī struerētur Augustō petentibus Hispānīs permissum,', es:'Se permitió, a petición de los hispanos, que se levantara en la colonia de Tarraco un templo a Augusto,'},
      {la:'datumque in omnīs prōvinciās exemplum.', es:'y se dio con ello un precedente para todas las provincias.'},
      {la:'Post haec Hispāniās petiit et Tarracōne hiemāvit,', es:'Después de esto se dirigió a las Hispanias y pasó el invierno en Tarraco,'},
      {la:'ubi sūmptū suō aedem Augustī restituit.', es:'donde restauró a su costa el templo de Augusto.'}
    ], an:'Tácito usa ut struerētur (subjuntivo imperfecto tras un verbo de permitir en pasado: Capítulo XVIII). Omnīs es una forma antigua de omnēs. Petentibus Hispānīs es un ablativo absoluto: lo estudiarás en el Capítulo XXI.'},
    {t:'pics', step:5, kick:'Repete · tesserae', note:['Repaso intercalado','Palabras de capítulos anteriores.'], items:[['imperator',['imperator','miles','nauta']],['navis',['navis','pons','circus']],['miles',['miles','vir','puer']]]},
    {t:'mc', step:6, kick:'Cōgitā · philosophia', q:'Horacio aconseja: «Qué será mañana, deja de preguntarlo.» ¿Qué actitud propone?', o:['Vivir el presente con serenidad, sin angustiarse por un futuro que no controlamos (una idea de raíz epicúrea).','Consultar cada día a los astrólogos, para no llegar desprevenidos a la desgracia (una práctica muy romana).','Sacrificar todo el presente por el futuro, porque lo único que vale es lo que dejaremos (una idea estoica).'], a:0, ex:'Horacio sigue: «cada día que la Fortuna te dé, cuéntalo como ganancia». Se puede discutir con Cicerón (Capítulo XVIII), que valora sembrar para el futuro: ¿se contradicen o se complementan?', note:['Ruta de la filosofía','Presente y futuro: Horacio frente a Cicerón.']},
    {t:'sent', step:6, note:['Sententia antiqua','Quid sit futūrum es una pregunta indirecta: por eso sit va en subjuntivo.']},
    {t:'cando', step:6, note:['Autoevaluación','Ya uso cum con subjuntivo, formo el pluscuamperfecto de subjuntivo y construyo preguntas indirectas.']}
  ];

  const RULES = [
    {title:'Cum, pluscuamperfecto de subjuntivo y preguntas indirectas', rows:[['construcción','ejemplo','traducción'],['pluscuamperfecto de subjuntivo: infinitivo perfecto + -m, -s, -t…','fēcisse<b>t</b>, fuisse<b>nt</b>','hubiera hecho, hubieran sido'],['cum temporal (imperfecto / pluscuamperfecto)','cum numerārent · cum vīdisset','mientras contaban · cuando hubo visto'],['cum causal','cum dīligēns sīs','como eres diligente'],['cum concesivo','cum dīves sit, avārus nōn est','aunque es rico, no es avaro'],['pregunta indirecta','rogāvit quis eās fēcisset','preguntó quién las había hecho']],
      es:['La pregunta indirecta depende de verbos como rogō, quaerō, sciō, nesciō, dīc, videō, y lleva subjuntivo según la concordancia de tiempos.','Simultánea: presente (tras presente) o imperfecto (tras pasado). Anterior: perfecto de subjuntivo (tras presente) o pluscuamperfecto (tras pasado).','No confundas cum + ablativo (con) con cum + subjuntivo (cuando, como, aunque).']}
  ];
  const SENT = {la:'Quid sit futūrum crās, fuge quaerere.', es:'Qué será mañana, deja de preguntarlo.', src:'Horacio, Odas I 9, 13 (hacia 23 a. C.)', know:['quis','sum','cras','fugio','quaero'], ask:'¿Te angustia el futuro? ¿Qué te diría Horacio y qué te diría Cicerón?'};
  const CANDO = ['Ya distingo cum + ablativo de cum + subjuntivo.','Ya formo el pluscuamperfecto de subjuntivo.','Ya construyo preguntas indirectas con subjuntivo.','Ya leí a Tácito y a la Historia Augusta sobre el templo de Tarraco.'];
  const MOSAIC = ['magnificus','oculus','vix','credo','numero','area','barba','simpliciter','vestio','gero','ceteri','scio','nescio','philosophus','mensis','diligens','opus','laudo','aedes','restituo','struo','permitto','exemplum','quaero'];

  L.addChapter({key:'c19', order:19, gradus:3, n:'XIX', title:'Imperātor', desc:'En el templo de Augusto, en Tarraco, aparece Adriano en persona. Cum con subjuntivo y preguntas indirectas.',
    story:STORY, vocab:VOCAB, forms:{ceteris:'ceteri', ceteros:'ceteri', ceterae:'ceteri', cetera:'ceteri', ceteras:'ceteri', ceterorum:'ceteri', petiit:'peto', futurum:'sum', pervenissent:'pervenio', vidisset:'video', fecisset:'facio', sis:'sum', hiemavit:'hiemo', petentibus:'peto', permissum:'permitto', omnis:'omnis', struerentur:'struo', datum:'do', datumque:'do'}, lesson:LESSON, rules:RULES, sent:SENT, cando:CANDO, mosaic:MOSAIC,
    end:'Adriano alabó las lámparas de Lucio. En el Capítulo XX el emperador reúne a todos los hispanos en asamblea, y oirás lo que dicen unos de otros.'});
})(window.LUCERNA);
