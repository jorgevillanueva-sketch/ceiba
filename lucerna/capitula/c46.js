/* Lucerna · Capitulum XLVI «Augustīnus». Lectura: Confesiones I 1,1 (análisis propio). Latín cristiano, pronunciación eclesiástica. */
LUCERNA.addChapter({
  key:'c46', n:46, grade:4, lectio:'augustinus1',
  title:'Capitulum XLVI · Augustīnus', es:'Un corazón inquieto', small:'Gradus IV · latín cristiano: Agustín',
  desc:'Otro salto en el tiempo: año 400. En la biblioteca de la iglesia de Santa Eulalia, en Emerita, un joven copista descendiente de la familia de Tito copia un libro recién llegado de África: las Confesiones.',
  sents:{c46:{la:"Tolle, lege; tolle, lege.", es:"Toma y lee; toma y lee.", src:"Agustín, Confesiones VIII 12, 29", ask:"Una frase oída por casualidad cambió la vida de Agustín. ¿Qué lectura o conversación ha cambiado tu manera de ver algo?"}},
  people:{},
  end:['Ya lees a Agustín', 'Has leído el comienzo de las Confesiones y reconoces cómo el latín cristiano une la Biblia y la retórica clásica.'],
  culture:['Agustín, entre dos mundos', 'Agustín (354-430) se formó en la retórica de Cicerón: leer el Hortensio de Cicerón, cuenta, le despertó el amor por la filosofía (Confesiones III 4). Tras años de búsqueda (maniqueísmo, escepticismo, neoplatonismo) se convirtió al cristianismo en Milán en el 386. Su pensamiento une la filosofía griega y la fe cristiana, y marcó la teología, la filosofía y la idea de interioridad en Occidente: «no salgas fuera; vuelve a ti mismo: en el hombre interior habita la verdad» (De la verdadera religión 39,72).'],
  vocab:{
    augustinus:{la:'Augustīnus, -ī m.', def:'Aurēlius Augustīnus, episcopus Hippōnēnsis', es:'Agustín', nolex:1},
    bibliotheca:{la:'bibliothēca, -ae f.', def:'bibliothēca: locus ubi librī servantur', es:'biblioteca', rad:'biblioteca'},
    laudabilis:{la:'laudābilis, -e', def:'laudābilis: dignus quī laudētur', es:'digno de alabanza', rad:'loable'},
    sapientia:{la:'sapientia, -ae f.', def:'sapientia: virtūs sapientis', es:'sabiduría', rad:'sapiencia'},
    creatura:{la:'creātūra, -ae f.', def:'creātūra: quod creātum est', es:'criatura, creación', rad:'criatura'},
    mortalitas:{la:'mortālitās, -ātis f.', def:'mortālitās: condiciō mortālis', es:'mortalidad', rad:'mortalidad'},
    peccatum:{la:'peccātum, -ī n.', def:'peccātum: culpa, malum factum', es:'pecado, falta', rad:'pecado'},
    superbus:{la:'superbus, -a, -um', def:'superbus: quī sē meliōrem aliīs putat', es:'soberbio', rad:'soberbio, soberbia'},
    inquietus:{la:'inquiētus, -a, -um', def:'inquiētus: sine quiēte', es:'inquieto', rad:'inquieto, inquietud'},
    cor:{la:'cor, cordis n.', def:'cor: pars corporis quae sanguinem movet; animus', es:'corazón', rad:'cordial, cordura, acordar, recordar'},
    requiesco:{la:'requiēscō, -ere, requiēvī, requiētum', def:'requiēscit: quiēscit, dormit', es:'descansar', rad:'réquiem'}
  },
  pre:[
    {t:'mc', step:0, kick:'Ante lēctiōnem · genus', q:'Las Confesiones están escritas como…', o:['una larga conversación con Dios, en segunda persona («tú»).','una carta a un amigo.','un tratado sin destinatario.'], a:0, ex:'Magnus es, Domine: Agustín habla a Dios de tú desde la primera línea.', note:['Género','La autobiografía como oración.']},
    {t:'pairs', step:0, kick:'Ante lēctiōnem · verba', note:['Vocabulario previo','Palabras del texto.'], pairs:[['laudābilis','digno de alabanza'],['creātūra','criatura'],['peccātum','pecado'],['cor','corazón'],['requiēscō','descansar']]},
    {t:'mc', step:0, kick:'Ante lēctiōnem · pronūntiātiō', q:'¿Cómo se pronuncia requiēscat en latín eclesiástico?', o:['[rekuiéskat]: sc ante a se pronuncia [sk].','[rekuiéshat]','[rekiéchat]'], a:0, ex:'En la pronunciación eclesiástica sc ante e, i suena [sh]; ante a, o, u suena [sk]. Prueba a cambiar la pronunciación en Ajustes.', note:['Pronunciación','Restituta y eclesiástica.']}
  ],
  extra:[
    {t:'mc', step:1, kick:'Intellege · argūmentum', q:'¿Por qué está inquieto el corazón humano, según Agustín?', o:['Porque fue hecho «hacia» Dios y no descansa hasta llegar a él.','Porque tiene miedo de la muerte.','Porque no tiene dinero.'], a:0, ex:'Fēcistī nōs ad tē et inquiētum est cor nostrum dōnec requiēscat in tē.', note:['Comprensión','La tesis de la obra.']},
    {t:'mc', step:2, kick:'Invenī · figūrae', q:'«laudāre tē vult homō, aliqua portiō creātūrae tuae» aparece dos veces. ¿Por qué?', o:['Es una repetición retórica (epanalepsis) que encierra entre las dos frases la miseria humana.','Es un error del copista.','Para llenar espacio.'], a:0, ex:'Entre las dos repeticiones, Agustín pone la mortalidad y el pecado: aun así, el hombre quiere alabar.', note:['Figuras','Epanalepsis.']},
    {t:'cloze', step:3, kick:'Exercē · coniūnctīvus', text:'dōnec requiēsc___ in tē', o:['at','it','ēbat'], a:0, ex:'dōnec con matiz de espera: subjuntivo requiēscat.', note:['Subjuntivo','dōnec + subjuntivo.']},
    {t:'mc', step:6, kick:'Cōgitā · philosophia', q:'¿Qué libro de Cicerón despertó en Agustín el amor por la filosofía?', o:['El Hortensio, una exhortación a la filosofía hoy perdida.','La Primera Catilinaria.','De la república.'], a:0, ex:'Confesiones III 4,7. El Hortensio se perdió; lo conocemos por citas como las de Agustín. Un libro puede cambiar una vida.', note:['Filosofía','Cicerón y Agustín.']}
  ],
  mosaic:['laudabilis','sapientia','creatura','mortalitas','peccatum','superbus','inquietus','cor','requiesco']
});
