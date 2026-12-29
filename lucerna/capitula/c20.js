/* Lucerna · Capitulum XX «Conventus» · Gradus III.
   Acusativo con infinitivo (AcI) y los seis infinitivos.
   Fuentes verificadas (PerseusDL): Historia Augusta, Vita Hadriani 12,4 (la asamblea de Tarraco y la leva); Cicerón, Tusculanas V 114. */
(function (L) {
  const STORY = [
    {w:'N', la:'Hadriānus omnēs Hispānōs Tarracōnem in conventum vocāvit.', es:'Adriano convocó a todos los hispanos a una asamblea en Tarraco.', pic:'forum', gl:['conventus: multī hominēs quī conveniunt']},
    {w:'C', la:'Audiō imperātōrem novōs mīlitēs quaerere.', es:'Oigo que el emperador busca nuevos soldados.', pic:'paed', gl:['imperātōrem quaerere: que el emperador busca (AcI)']},
    {w:'T', la:'Putāsne patrem mīlitem futūrum esse?', es:'¿Crees que papá será soldado?', pic:'puer', gl:['futūrum esse: īnfīnītīvus futūrī']},
    {w:'C', la:'Minimē! Lūcium nimis senem esse sciō. Sed imperātor dīcit legiōnēs novīs mīlitibus egēre.', es:'¡Para nada! Sé que Lucio es demasiado viejo. Pero el emperador dice que las legiones necesitan soldados nuevos.', pic:'paed', gl:['egēre + abl.: necesitar']},
    {w:'N', la:'Lēgātī Italicēnsēs rīdentēs dīxērunt sē mīlitēs nōn datūrōs esse.', es:'Los delegados de Itálica dijeron, riendo, que ellos no darían soldados.', pic:'vir', gl:['sē = lēgātī ipsī', 'datūrōs esse: darían']},
    {w:'N', la:'Cēterī Hispānī vehementer clāmāvērunt dīlēctum iniūstum esse.', es:'Los demás hispanos gritaron con vehemencia que la leva era injusta.', pic:'forum', gl:['dīlēctus: mīlitum lēctiō']},
    {w:'T', la:'Nīcia, nōnne imperātōrem īrātum fore putās?', es:'Nicias, ¿no crees que el emperador se enojará?', pic:'puer', gl:['fore = futūrum esse', 'nōnne…? exspectat «itā»']},
    {w:'C', la:'Hadriānum prūdentem esse omnēs sciunt. Vidē!', es:'Todos saben que Adriano es prudente. ¡Mira!', pic:'paed', gl:['prūdēns: sapiēns in agendō']},
    {w:'N', la:'Hadriānus prūdenter et cautē respondit sē Hispānōs amāre et eōrum verba audīvisse.', es:'Adriano respondió con prudencia y cautela que él amaba a los hispanos y que había escuchado sus palabras.', pic:'imperator', gl:['audīvisse: īnfīnītīvus perfectī']},
    {w:'L', la:'Videō imperātōrem ā Hispānīs nōn timērī, sed amārī.', es:'Veo que el emperador no es temido por los hispanos, sino amado.', pic:'vir', gl:['timērī, amārī: īnfīnītīvus passīvus']},
    {w:'T', la:'Ego crēdō Hadriānum optimum imperātōrem esse!', es:'¡Yo creo que Adriano es el mejor emperador!', pic:'puer', gl:['optimus: superlātīvus ā bonus']},
    {w:'C', la:'Fortasse. Sed Rōmae multī dīcunt eum nimis diū ab urbe abesse.', es:'Quizá. Pero en Roma muchos dicen que él está demasiado tiempo lejos de la ciudad.', pic:'paed', gl:['Rōmae: in urbe Rōmā']},
    {w:'N', la:'Itā conventus fīnītus est, et omnēs ad hospitia rediērunt.', es:'Así terminó la asamblea, y todos volvieron a sus alojamientos.', pic:'urbs', gl:['hospitium: domus ubi hospitēs manent']}
  ];

  const VOCAB = {
    conventus:{la:'conventus, -ūs m.', def:'multī hominēs quī in ūnum locum veniunt', es:'asamblea, reunión', rad:'convento, convención'},
    iuvenis:{la:'iuvenis, iuvenis m.', def:'nōn puer, nōn senex', es:'joven', rad:'joven, juventud, juvenil'},
    egeo:{la:'egeō, egēre, eguī (+ abl.)', def:'nōn habet quod necesse est', es:'necesitar, carecer', rad:'(cf. indigente)'},
    italicensis:{la:'Italicēnsis, -e', def:'ex urbe Italicā, prope Hispalim', es:'de Itálica', rad:'italicense'},
    vehementer:{la:'vehementer', def:'magnā vī', es:'con vehemencia, fuertemente', rad:'vehemente'},
    dilectus:{la:'dīlēctus, -ūs m.', def:'mīlitum lēctiō', es:'leva, reclutamiento', rad:'(cf. elegir, selección)'},
    nonne:{la:'nōnne?', def:'interrogātiō quae «itā» exspectat', es:'¿acaso no…?'},
    prudens:{la:'prūdēns, prūdentis', def:'quī prōvidet et sapienter agit', es:'prudente, sensato', rad:'prudente, jurisprudencia'},
    prudenter:{la:'prūdenter', def:'sapienter, cum cōnsiliō', es:'prudentemente', rad:'prudentemente'},
    caute:{la:'cautē', def:'cum cūrā, sine perīculō', es:'con cautela', rad:'cauto, cautela, precaución'},
    hospitium:{la:'hospitium, -iī n.', def:'domus ubi hospitēs manent', es:'alojamiento, hospedaje', rad:'hospicio, hospital, hospitalidad'},
    trado:{la:'trādō, trādere, trādidī, trāditum', def:'dat, narrat ad posterōs', es:'entregar; transmitir, contar', rad:'tradición, traición, traducir'},
    homerus:{la:'Homērus, -ī m.', def:'poēta Graecus, auctor Īliadis et Odysseae', es:'Homero', rad:'homérico'},
    caecus:{la:'caecus, -a, -um', def:'quī nōn videt', es:'ciego', rad:'ciego, ceguera, (intestino) ciego'},
    consulo:{la:'cōnsulō, cōnsulere, cōnsuluī, cōnsultum', def:'dēlīberat; (+ dat.) prōvidet', es:'consultar; velar por, proveer', rad:'consultar, cónsul, consulta'},
    ioculariter:{la:'ioculāriter', def:'per iocum', es:'en broma', rad:'jocoso, juglar'},
    retracto:{la:'retractō, retractāre, retractāvī, retractātum', def:'recūsat, iterum tractat', es:'rehusar, poner reparos', rad:'retractar'}
  };

  const LESSON = [
    {t:'story', step:0, note:['La asamblea de Tarraco','La Historia Augusta cuenta que Adriano reunió en Tarraco a todos los hispanos y les pidió una leva de soldados. Los «Itálicos» —probablemente los de Itálica, la tierra de su familia— se negaron en broma; los demás, con vehemencia; y él actuó «con prudencia y cautela».']},
    {t:'mc', step:1, lat:1, kick:'Intellege · responde en latín', q:'Quid imperātor quaerit?', o:['Novōs mīlitēs.','Novās lucernās.','Novum templum.'], a:0, ex:'«Audiō imperātōrem novōs mīlitēs quaerere.»', note:['AcI','imperātōrem quaerere: «que el emperador busca».']},
    {t:'mc', step:1, listen:1, lat:1, kick:'Intellege · escucha', q:'Quid lēgātī Italicēnsēs dīxērunt?', o:['Sē mīlitēs nōn datūrōs esse.','Sē imperātōrem nōn amāre.','Sē lucernās ēmisse.'], a:0, ex:'Datūrōs esse: infinitivo futuro, «que no darían».', note:['Sē en el AcI','Sē se refiere al sujeto de dīxērunt.']},
    {t:'mc', step:1, lat:1, kick:'Intellege', q:'Quōmodo Hadriānus respondit?', o:['Prūdenter et cautē.','Īrātus et vehementer.','Nihil respondit.'], a:0, ex:'Es la expresión de la Historia Augusta: prūdenter et cautē.', note:['Fuente histórica','La historia sigue de cerca el texto antiguo.']},
    {t:'mc', step:1, kick:'Intellege', q:'¿Qué critican algunos en Roma, según Nicias?', o:['Que Adriano pasa demasiado tiempo lejos de Roma.','Que Adriano gasta demasiado dinero en barbas y filósofos.','Que Adriano perdona demasiado pronto a los hispanos.'], a:0, ex:'«Rōmae multī dīcunt eum nimis diū ab urbe abesse.»', note:['Puntos de vista','No todos ven igual al emperador viajero.']},
    {t:'grammar', step:2, kick:'Invenī · accūsātīvus cum īnfīnītīvō', q:'¿Cómo dice el latín «oigo que el emperador busca»?', ex2:[['Audiō <b>imperātōrem</b> mīlitēs <b>quaerere</b>.','Oigo <b>que el emperador busca</b> soldados.'],['Sciō <b>Lūcium</b> senem <b>esse</b>.','Sé <b>que Lucio es</b> viejo.'],['Crēdō <b>Hadriānum</b> optimum <b>esse</b>.','Creo <b>que Adriano es</b> el mejor.']], o:['Sin «que»: el sujeto va en acusativo y el verbo en infinitivo.','Con «quod»: el sujeto va en nominativo y el verbo en indicativo.','Con «ut»: el sujeto va en nominativo y el verbo en subjuntivo.'], a:0, ex:'Tras verbos de decir, pensar, saber y percibir (dīcō, putō, crēdō, sciō, audiō, videō), el latín clásico usa acusativo + infinitivo. Se traduce con «que» + verbo conjugado.', note:['La construcción más latina','Aparece en casi cada página de los autores.']},
    {t:'grammar', step:2, kick:'Invenī · tempora īnfīnītīvī', q:'El tiempo del infinitivo es relativo. ¿Qué indica cada uno?', ex2:[['dīcit eum <b>venīre</b>','dice que viene (a la vez)'],['dīcit eum <b>vēnisse</b>','dice que vino (antes)'],['dīcit eum <b>ventūrum esse</b>','dice que vendrá (después)']], o:['Presente = simultáneo; perfecto = anterior; futuro = posterior.','Presente = futuro; perfecto = simultáneo; futuro = anterior.','Presente = posterior; perfecto = simultáneo; futuro = anterior.'], a:0, ex:'Si el verbo principal está en pasado, se traduce: dīxit eum venīre (que venía), vēnisse (que había venido), ventūrum esse (que vendría).', note:['Tiempo relativo','Como en los participios del Capítulo XVI.']},
    {t:'grammar', step:2, kick:'Invenī · sē', q:'«Lēgātī dīxērunt sē mīlitēs nōn datūrōs esse.» ¿A quién se refiere sē?', ex2:[['dīxērunt <b>sē</b> nōn datūrōs esse','dijeron que <b>ellos (mismos)</b> no darían'],['dīxērunt <b>eōs</b> nōn datūrōs esse','dijeron que <b>ellos (otros)</b> no darían']], o:['A los mismos que hablan (los delegados).','A los oyentes (los demás hispanos).','Al emperador, que los escucha.'], a:0, ex:'Sē es reflexivo: remite al sujeto del verbo principal. Eum, eōs remiten a otro. El español lo deja ambiguo; el latín no.', note:['Reflexivo indirecto','Más preciso que el español.']},
    {t:'rule', r:0, step:2, note:['Los seis infinitivos y el AcI','Tabla completa.']},
    {t:'cloze', step:3, kick:'Exercē · AcI', text:'Sciō Lūci___ senem esse.', o:['um','us','ī'], a:0, ex:'El sujeto del infinitivo va en acusativo: Lūcium.', note:['Sujeto en acusativo','La clave del AcI.']},
    {t:'cloze', step:3, kick:'Exercē · AcI', text:'Crēdō Hadriānum optimum ___.', o:['esse','est','sit'], a:0, ex:'Tras crēdō: infinitivo esse.', note:['Infinitivo','no verbo conjugado.']},
    {t:'cloze', step:3, kick:'Exercē · īnfīnītīvus perfectī', text:'Dīcit sē verba Hispānōrum audīv___.', o:['isse','ēre','īrī'], a:0, ex:'Acción anterior: infinitivo perfecto audīvisse.', note:['Perfecto: -isse','Anterioridad.']},
    {t:'cloze', step:3, kick:'Exercē · īnfīnītīvus futūrī', text:'Lēgātī dīxērunt sē mīlitēs nōn dat___ esse.', o:['ūrōs','ōs','ūrum'], a:0, ex:'Infinitivo futuro: participio en -tūrus concordado con sē (masculino plural): datūrōs esse.', note:['Futuro: -tūrum esse','Concuerda con el sujeto.']},
    {t:'cloze', step:3, kick:'Exercē · īnfīnītīvus passīvus', text:'Videō imperātōrem ā Hispānīs am___.', o:['ārī','āre','āvisse'], a:0, ex:'«Que es amado»: infinitivo pasivo amārī.', note:['Pasivo: -rī / -ī','amārī, vidērī, legī, audīrī.']},
    {t:'pairs', step:3, kick:'Exercē · īnfīnītīvī', q:'Une cada infinitivo de amō con su nombre.', pairs:[['amāre','presente activo'],['amārī','presente pasivo'],['amāvisse','perfecto activo'],['amātum esse','perfecto pasivo'],['amātūrum esse','futuro activo']], note:['Los infinitivos','Cinco de seis (el futuro pasivo es raro).']},
    {t:'build', step:3, kick:'Exercē · AcI', q:'Ordena: «Tito cree que el emperador es bueno.»', words:['Titus','putat','imperātōrem','bonum','esse','imperātor','est'], ans:['Titus','putat','imperātōrem','bonum','esse'], ex:'Titus putat imperātōrem bonum esse.', note:['AcI completo','sujeto en acusativo + infinitivo.']},
    {t:'mc', step:3, kick:'Exercē · rādīcēs', q:'¿Qué tienen en común «tradición» y «traición»?', o:['Ambas vienen de trādō, «entregar»: se entrega un saber o se entrega a una persona al enemigo, según el caso.','Ambas vienen de tractō, «manejar»: se maneja una costumbre o se maneja a una persona, según el caso.','Nada: tradición viene del latín y traición viene del griego, y el parecido es pura casualidad.'], a:0, ex:'trāditiō › tradición (por vía culta) y traición (por vía popular, «entrega»). De trādūcō, otro compuesto, viene traducir.', note:['Doblete etimológico','Una palabra latina, dos caminos al español.']},
    {t:'talk', w:'T', step:4, note:['Contar la asamblea','Tito le cuenta a su madre lo que oyó. Usa AcI.'], turns:[
      {c:'Quid imperātor dīxit?', es:'¿Qué dijo el emperador?', o:['Dīxit legiōnēs novīs mīlitibus egēre.','Dīxit legiōnēs novīs mīlitibus egent.'], a:0, ex:'AcI: legiōnēs egēre.'},
      {c:'Quid Italicēnsēs respondērunt?', es:'¿Qué respondieron los de Itálica?', o:['Sē mīlitēs nōn datūrōs esse.','Eōs mīlitēs nōn dant.'], a:0, ex:'Sē + infinitivo futuro.'},
      {c:'Putāsne Hadriānum īrātum fuisse?', es:'¿Crees que Adriano estaba enojado?', o:['Minimē: putō eum prūdentem fuisse.','Minimē: putō eum prūdēns fuit.'], a:0, ex:'AcI: eum prūdentem fuisse.'},
      {c:'Quid dē Hadriānō crēdis?', es:'¿Qué crees de Adriano?', o:['Crēdō eum optimum imperātōrem esse.','Crēdō eum optimus imperātor est.'], a:0, ex:'Todo en acusativo: eum optimum imperātōrem esse.'}
    ]},
    {t:'pics', step:5, kick:'Repete · tesserae', note:['Repaso intercalado','Palabras de capítulos anteriores.'], items:[['forum',['forum','circus','thermae']],['miles',['miles','nauta','auriga']],['navis',['navis','via','pons']]]},
    {t:'mc', step:6, kick:'Cōgitā · iūs', q:'«Trāditum est Homērum caecum fuisse»: «se cuenta que Homero era ciego». En un proceso penal colombiano, ¿cómo se llama la declaración de alguien que solo repite lo que oyó decir?', o:['Prueba de referencia: tiene un valor limitado y solo se admite en casos excepcionales (Ley 906 de 2004, arts. 437 y siguientes).','Confesión: basta por sí sola para condenar, aunque no haya otras pruebas (Ley 906 de 2004, arts. 283 y siguientes).','Prueba pericial: la rinde un experto que explica al juez un asunto técnico (Ley 906 de 2004, arts. 405 y siguientes).'], a:0, ex:'«Se cuenta» no es «consta». Cicerón mismo lo matiza: de Homero vemos la poesía, no la pintura de su vida. El derecho distingue lo que alguien percibió de lo que le contaron.', note:['Ruta del derecho','Testimonio directo y testimonio de oídas.']},
    {t:'sent', step:6, note:['Sententia antiqua','Homērum caecum fuisse es un AcI: sujeto en acusativo e infinitivo perfecto.']},
    {t:'cando', step:6, note:['Autoevaluación','Ya construyo y traduzco el acusativo con infinitivo y conozco los infinitivos de presente, perfecto y futuro.']}
  ];

  const RULES = [
    {title:'Infinitivos y acusativo con infinitivo', rows:[['infinitivo','activo','pasivo','relación de tiempo'],['presente','amāre · legere','amārī · legī','simultáneo'],['perfecto','amāvisse · lēgisse','amātum esse · lēctum esse','anterior'],['futuro','amātūrum esse · lēctūrum esse','(amātum īrī)','posterior'],['sum','esse · fuisse','—','futuro: futūrum esse = fore']],
      es:['AcI: tras verbos de decir, pensar, saber y percibir, el sujeto de la oración dependiente va en acusativo y el verbo en infinitivo. Se traduce con «que» + verbo conjugado.','Los participios de los infinitivos compuestos concuerdan con el sujeto en acusativo: dīxit eam ventūram esse.','Sē (reflexivo) remite al sujeto del verbo principal; eum, eam, eōs remiten a otra persona.','Con verbos impersonales como trāditum est, dīcitur o oportet también se usa infinitivo.']}
  ];
  const SENT = {la:'Trāditum est etiam Homērum caecum fuisse.', es:'También se cuenta que Homero era ciego.', src:'Cicerón, Disputaciones tusculanas V 114 (45 a. C.)', know:['trado','etiam','homerus','caecus','sum'], ask:'¿Qué cosas «se cuentan» y todos repiten sin haberlas comprobado? ¿Cómo distinguir una tradición de un hecho?'};
  const CANDO = ['Ya reconozco el acusativo con infinitivo y lo traduzco con «que».','Ya distingo infinitivo de presente, perfecto y futuro.','Ya uso sē para referirme al sujeto.','Ya distingo «se cuenta» de «consta».'];
  const MOSAIC = ['conventus','iuvenis','legio','egeo','legatus','italicensis','vehementer','dilectus','iniustus','prudens','prudenter','caute','hospitium','trado','homerus','caecus','consulo','ioculariter','retracto'];

  L.addChapter({key:'c20', order:20, gradus:3, n:'XX', title:'Conventus', desc:'Adriano reúne a los hispanos en Tarraco y pide soldados. El acusativo con infinitivo: «dicen que…».',
    story:STORY, vocab:VOCAB, forms:{fuisse:'sum', fore:'sum', futurum:'sum', laturum:'fero', redierunt:'redeo', abesse:'absum'}, lesson:LESSON, rules:RULES, sent:SENT, cando:CANDO, mosaic:MOSAIC,
    end:'La asamblea terminó en paz. En el Capítulo XXI, mientras Adriano pasea por un jardín de Tarraco, ocurre algo que nadie esperaba.'});
})(window.LUCERNA);
