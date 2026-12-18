/* Lucerna · Capitulum XXXVII «Cicerō». Gradus IV · Auctōrēs. Lectura: Primera Catilinaria 1-2 (Treebank).
   Retórica: exordio ex abrupto, anáfora, tricolon, pregunta retórica, ironía. Cōgitā: art. 29 y estados de excepción. */
LUCERNA.addChapter({
  key:'c37', n:37, grade:4, lectio:'cicero1',
  title:'Capitulum XXXVII · Cicerō', es:'¿Hasta cuándo, Catilina?', small:'Gradus IV · oratoria: Cicerón',
  desc:'Tito, ya ayudante del médico en Emerita, recibe de Nicias un regalo: un rollo con los discursos de Cicerón. «Ahora ya puedes leer a los autores», le dice. Empieza el último gradus: los textos originales, sin adaptar.',
  sents:{c37:{la:"Historia vērō testis temporum, lūx vēritātis, vīta memoriae, magistra vītae, nūntia vetustātis.", es:"La historia es testigo de los tiempos, luz de la verdad, vida de la memoria, maestra de la vida, mensajera de la antigüedad.", src:"Cicerón, Sobre el orador II 36 (55 a. C.)", ask:"¿Es la historia de verdad «maestra de la vida»? Da un ejemplo de Colombia en que recordar el pasado ayude, o no haya ayudado, a decidir mejor."}},
  people:{},
  end:['Ya lees a Cicerón', 'Has leído el comienzo de la Primera Catilinaria y reconoces sus recursos: pregunta retórica, anáfora, tricolon, exclamación e ironía.'],
  culture:['Cicerón, el orador', 'Marco Tulio Cicerón (106-43 a. C.) nació en Arpino, en una familia sin antepasados en el Senado (un homō novus), y llegó a cónsul por su talento como abogado y orador. Su latín fue el modelo de la prosa durante dos mil años: cuando hoy decimos «latín clásico», pensamos en él. Murió asesinado por orden de Marco Antonio, a quien había atacado en sus Filípicas; su cabeza y sus manos se expusieron en el Foro, en la tribuna desde la que había hablado.'],
  vocab:{
    catilina:{la:'Catilīna, -ae m.', def:'Lūcius Sergius Catilīna, coniūrātus', es:'Catilina', nolex:1},
    o:{la:'ō', def:'ō: vōx admīrātiōnis aut dolōris', es:'¡oh!', nogen:1},
    exclamo:{la:'exclāmō, -āre, -āvī, -ātum', def:'exclāmat: magnā vōce clāmat', es:'exclamar', rad:'exclamar'},
    abutor:{la:'abūtor, -ī, abūsus sum (+ abl.)', def:'abūtitur: male ūtitur', es:'abusar de', rad:'abuso, abusar'},
    patientia:{la:'patientia, -ae f.', def:'patientia: virtūs eius quī multa patitur', es:'paciencia', rad:'paciencia'},
    audacia:{la:'audācia, -ae f.', def:'audācia: nimia fortitūdō', es:'audacia, osadía', rad:'audacia'},
    coniuratio:{la:'coniūrātiō, -ōnis f.', def:'coniūrātiō: cōnsilium occultum contrā rem pūblicam', es:'conjuración', rad:'conjura, conjurado'},
    consul:{la:'cōnsul, -ulis m.', def:'cōnsul: ūnus ex duōbus summīs magistrātibus Rōmānīs', es:'cónsul', rad:'cónsul, consulado'},
    telum:{la:'tēlum, -ī n.', def:'tēlum: arma quae iaciuntur', es:'arma, dardo'},
    caedes:{la:'caedēs, -is f.', def:'caedēs: nex hominum', es:'matanza, asesinato', rad:'(homicida: -cīda de caedō)'}
  },
  pre:[
    {t:'mc', step:0, kick:'Ante lēctiōnem · contextus', q:'¿Por qué Cicerón empieza el discurso con preguntas y no con un saludo?', o:['Para sorprender y poner a Catilina en el banquillo desde la primera palabra.','Porque no conocía las reglas de la retórica.','Porque quería que Catilina le respondiera.'], a:0, ex:'Es un exordio ex abrupto: rompe la regla a propósito. Las preguntas retóricas no esperan respuesta; acusan.', note:['Retórica','Conocer la regla para entender por qué se rompe.']},
    {t:'pairs', step:0, kick:'Ante lēctiōnem · verba', note:['Vocabulario previo','Palabras clave del discurso.'], pairs:[['abūtor','abusar de'],['patientia','paciencia'],['audācia','audacia'],['coniūrātiō','conjuración'],['mōrēs','costumbres']]}
  ],
  extra:[
    {t:'mc', step:1, kick:'Intellege · argūmentum', q:'¿Qué escándalo denuncia Cicerón con «Hic tamen vīvit. Vīvit?»?', o:['Que, sabiéndolo todo el Senado y el cónsul, Catilina sigue vivo y hasta asiste al Senado.','Que Catilina ha muerto.','Que el Senado no sabe nada.'], a:0, ex:'Senātus haec intellegit, cōnsul videt; hic tamen vīvit. Vīvit? Immō vērō etiam in senātum venit.', note:['Gradación','De vivir a venir al Senado.']},
    {t:'mc', step:2, kick:'Invenī · figūrae', q:'«Nihil… nihil… nihil… nihil… nihil… nihil»: ¿qué figura es?', o:['Anáfora: repetición de una palabra al comienzo de miembros sucesivos.','Hipérbaton.','Metáfora.'], a:0, ex:'La anáfora martillea: seis cosas que deberían haber detenido a Catilina y no lo hicieron.', note:['Figuras','Anáfora.']},
    {t:'mc', step:2, kick:'Invenī · figūrae', q:'«Nōs autem fortēs virī satis facere reī pūblicae vidēmur…» es…', o:['Ironía: Cicerón llama «valientes» a quienes no hacen nada.','Un elogio sincero.','Una pregunta.'], a:0, ex:'La ironía dice lo contrario de lo que significa: critica la pasividad del Senado.', note:['Figuras','Ironía.']},
    {t:'cloze', step:3, kick:'Exercē · interrogātiō oblīqua', text:'quid proximā nocte ēg___, ubi fueris…', o:['eris','istī','ēbās'], a:0, ex:'Interrogativa indirecta: perfecto de subjuntivo ēgeris.', note:['Capítulo XXIX','Subjuntivo en la indirecta.']},
    {t:'mc', step:6, kick:'Cōgitā · iūs', q:'Cicerón ejecutó sin juicio a cinco conjurados. ¿Qué dice hoy la Constitución de Colombia en los estados de excepción?', o:['Que no pueden suspenderse los derechos humanos ni las libertades fundamentales, y se respeta el derecho internacional humanitario (art. 214).','Que el presidente puede ejecutar sin juicio.','Que se suspende toda la Constitución.'], a:0, ex:'Art. 214, numeral 2. Y el art. 29 garantiza el debido proceso a toda persona. Cicerón fue desterrado en el 58 a. C. precisamente por haber dado muerte a ciudadanos sin juicio.', note:['Debido proceso','Ni en la emergencia.']}
  ],
  mosaic:['abutor','patientia','audacia','coniuratio','senatus','consul','mos','telum','caedes']
});
