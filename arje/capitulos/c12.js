/* Arjé · Κεφάλαιον ΙΒ´ «Ἡμέρα μία». Βαθμὸς Β´: los ordinales, las expresiones de tiempo y el estilo de la Septuaginta.
   Base histórica: Hechos 19,9-10 (Pablo enseña a diario en la escuela de Tirano durante dos años). El Códice de Beza (D 05)
   añade que lo hacía «desde la hora quinta hasta la décima», es decir, en las horas de la siesta, cuando el aula estaba libre.
   Textos auténticos: Hechos 19,10 (SBLGNT) y Salmo 18,2 LXX (Swete, dominio público). Lectura de cierre: Génesis 1,1-5 (LXX). */
ARJE.addChapter({
  key:'c12', n:12, grade:2,
  title:'Κεφάλαιον ΙΒ´ · Ἡμέρα μία', es:'Capítulo XII · Un día',
  small:'Βαθμὸς Β´ · los números ordinales y el tiempo',
  desc:'Pablo enseña cada día en la escuela de Tirano y Dión cuenta los días, las horas y los años. Filólogo le escribe sobre la Septuaginta: ¿por qué el Génesis griego dice «un día» y no «el primer día»?',
  end:['Ya cuentas el tiempo en griego', 'Usas los ordinales y los tres casos del tiempo (genitivo, dativo y acusativo), y reconoces el estilo hebreo de la Septuaginta. Se abre Génesis 1 en griego.'],
  story:[
    {w:'N', gr:'Ὁ Παῦλος καθ’ ἡμέραν διαλέγεται ἐν τῇ σχολῇ Τυράννου.', es:'Pablo discute cada día en la escuela de Tirano.', pic:'didaskalos', gl:['καθ’ ἡμέραν: πᾶσαν ἡμέραν','σχολή: τόπος τοῦ μανθάνειν'], src:'Hechos 19,9 (SBLGNT), adaptado'},
    {w:'T', gr:'Ἀπὸ ὥρας πέμπτης ἕως δεκάτης, ὅτε οἱ ἄλλοι καθεύδουσιν.', es:'Desde la hora quinta hasta la décima, cuando los demás duermen.', pic:'aner', gl:['πέμπτος: 5.º','δέκατος: 10.º','ὥρα: 1/12 τῆς ἡμέρας']},
    {w:'D', gr:'Ἐν τῷ καύματι; Ἡ ὥρα πέμπτη ἐστὶν ἡ μεσημβρία!', es:'¿Con el calor? ¡La hora quinta es el mediodía!', pic:'huios', gl:['καῦμα: 🔥☀','μεσημβρία: μέση ἡμέρα']},
    {w:'N', gr:'Τοῦτο ἐγένετο ἐπὶ ἔτη δύο. Ἤκουσαν τὸν λόγον Ἰουδαῖοί τε καὶ Ἕλληνες.', es:'Esto duró dos años. Oyeron la palabra judíos y griegos.', pic:'polis', gl:['ἐπὶ ἔτη δύο: δύο ἔτη ὅλα'], src:'Hechos 19,10 (SBLGNT), adaptado'},
    {w:'N', gr:'Μιᾷ τῶν ἡμερῶν ἦλθεν ἐπιστολὴ ἐκ Κορίνθου, παρὰ τοῦ Φιλολόγου.', es:'Uno de esos días llegó una carta de Corinto, de parte de Filólogo.', pic:'epistole', gl:['μιᾷ τῶν ἡμερῶν: ἔν τινι ἡμέρᾳ','παρά + γεν.: ἀπό']},
    {w:'P', gr:'«Φιλόλογος Δίωνι χαίρειν. Ἀνάγνωθι τὴν Γένεσιν ἐν τῇ Ἑλληνικῇ γλώσσῃ, ἣν ἐποίησαν οἱ ἑβδομήκοντα ἐν Ἀλεξανδρείᾳ.»', es:'«Filólogo saluda a Dión. Lee el Génesis en lengua griega, la que hicieron los Setenta en Alejandría».', pic:'lxx', gl:['ἑβδομήκοντα: 70','Ἑλληνικὴ γλῶσσα: ἡ φωνὴ τῶν Ἑλλήνων']},
    {w:'P', gr:'«Ἐκεῖ γέγραπται· καὶ ἐγένετο ἑσπέρα καὶ ἐγένετο πρωί, ἡμέρα μία.»', es:'«Allí está escrito: y hubo tarde y hubo mañana: día uno».', pic:'genesis', gl:['ἑσπέρα: 🌇','πρωί: 🌅'], src:'Génesis 1,5 (LXX, Swete)'},
    {w:'D', gr:'Ἡμέρα μία; Διὰ τί οὐ «πρώτη»;', es:'¿«Día uno»? ¿Por qué no «primero»?', pic:'huios', gl:['πρώτη: 1.ª']},
    {w:'P', gr:'«Ἐν τῇ Ἑβραΐδι διαλέκτῳ οὕτως γράφεται. Οἱ μεταφρασταὶ ἠκολούθησαν τῷ Ἑβραϊκῷ λόγῳ κατὰ λέξιν.»', es:'«En la lengua hebrea así está escrito. Los traductores siguieron el texto hebreo palabra por palabra».', pic:'lxx', gl:['μεταφραστής: ὁ μεταφράζων','κατὰ λέξιν: λέξιν πρὸς λέξιν']},
    {w:'P', gr:'«Ἡ δὲ δευτέρα ἡμέρα καὶ ἡ τρίτη ὡς παρ’ ἡμῖν γράφονται. Καὶ τοῦ Σαββάτου, μιᾷ τῶν σαββάτων ἠγέρθη ὁ Κύριος.»', es:'«En cambio, el segundo y el tercer día se escriben como entre nosotros. Y el primer día de la semana resucitó el Señor».', pic:'lxx', gl:['μία τῶν σαββάτων: ἡ πρώτη ἡμέρα τῆς ἑβδομάδος']},
    {w:'D', gr:'Νυκτὸς ἀναγινώσκω, τῇ δὲ ἡμέρᾳ ἀκούω τὸν Παῦλον. Δύο ἔτη μενῶ ἐνθάδε!', es:'De noche leo, y de día escucho a Pablo. ¡Dos años me quedaré aquí!', pic:'lychnos', gl:['νυκτός: ἐν τῇ νυκτί (γεν.)','δύο ἔτη: ὅλον τὸν χρόνον (αἰτ.)']}
  ],
  lesson:[
    {t:'story', step:0, note:['La escuela de Tirano','σχολή significaba «ocio, tiempo libre» y luego el lugar donde se usaba ese tiempo para aprender: de ahí «escuela». El Códice de Beza (siglo V) añade a Hechos 19,9 que Pablo enseñaba «desde la hora quinta hasta la décima», de once de la mañana a cuatro de la tarde.']},
    {t:'mc', step:1, kick:'Σύνες', q:'Ποῦ διαλέγεται ὁ Παῦλος;', o:['Ἐν τῇ σχολῇ Τυράννου.','Ἐν τῇ συναγωγῇ μόνον.','Ἐν τῷ πλοίῳ.'], a:0, ex:'Tras dejar la sinagoga, Pablo enseñó en la escuela de Tirano (Hechos 19,9).', note:['Comprensión','σχολή → escuela, escolar.']},
    {t:'mc', step:1, listen:1, kick:'Σύνες · escucha', q:'Πόσα ἔτη ἐδίδασκεν ἐκεῖ;', o:['Δύο ἔτη.','Δέκα ἔτη.','Μίαν ἡμέραν.'], a:0, ex:'ἐπὶ ἔτη δύο: durante dos años (Hechos 19,10).', note:['πόσος','πόσος = ¿cuánto?']},
    {t:'mc', step:1, kick:'Σύνες', q:'Τίνες ἐποίησαν τὴν Ἑλληνικὴν Γένεσιν;', o:['Οἱ ἑβδομήκοντα ἐν Ἀλεξανδρείᾳ.','Ὁ Παῦλος ἐν Ἐφέσῳ.','Ὁ Πλάτων.'], a:0, ex:'Septuaginta = «setenta»; la Carta de Aristeas habla de 72 traductores (seis por tribu) en tiempos de Ptolomeo II (siglo III a. C.). Los estudiosos piensan que la Torá se tradujo primero y el resto a lo largo de dos siglos.', note:['LXX','La sigla LXX es el número 70 en romano.']},
    {t:'grammar', step:2, kick:'Εὑρέ · el tiempo y los casos', q:'Observa el caso de cada expresión de tiempo. ¿Qué expresa cada uno?', ex2:[['<b>νυκτός</b> ἀναγινώσκω (gen.)','de noche, dentro de ese tiempo'],['<b>τῇ τρίτῃ ἡμέρᾳ</b> (dat.)','en el tercer día: el momento exacto'],['<b>δύο ἔτη</b> μενῶ (acus.)','durante dos años: toda la extensión']], o:['Genitivo = tipo de tiempo; dativo = momento; acusativo = duración.','Siempre se usa el dativo.','El caso no importa.'], a:0, ex:'Tres casos, tres preguntas: ¿de día o de noche? ¿cuándo? ¿cuánto tiempo?', note:['Inducción','Lo mismo ocurre en latín: noctu, tertio die, duos annos.']},
    {t:'grammar', step:2, kick:'Εὑρέ · cardinal por ordinal', q:'¿Por qué Génesis 1,5 dice ἡμέρα μία y Marcos 16,2 τῇ μιᾷ τῶν σαββάτων?', ex2:[['ἡμέρα <b>μία</b>','«día uno» (Gn 1,5)'],['ἡμέρα <b>δευτέρα</b>','«segundo día» (Gn 1,8)'],['τῇ <b>μιᾷ</b> τῶν σαββάτων','«el primer día de la semana»']], o:['Es un hebraísmo: el hebreo usa «uno» (eḥad) para «primero» en fechas.','Es un error.','Es ático puro.'], a:0, ex:'La Septuaginta y los evangelios calcan el hebreo y el arameo en este uso. El ático diría πρώτη.', note:['Semitismo','Un griego «con acento hebreo»: ese es el sabor de la LXX y de buena parte del NT.']},
    {t:'rule', step:2, rule:'c12', note:['Horas antiguas','El día tenía 12 horas desde la salida hasta la puesta del sol; la hora sexta era el mediodía. Por eso en Juan 4,6 Jesús descansa junto al pozo «hacia la hora sexta».']},
    {t:'cloze', step:3, kick:'Γύμναζε · ordinales', text:'Τῇ ___ ἡμέρᾳ ἦλθον εἰς Ἔφεσον.', o:['τρίτῃ','τρεῖς','τρίτη'], a:0, ex:'Dativo de momento: τῇ τρίτῃ ἡμέρᾳ.', note:['Concordancia','El ordinal concuerda como un adjetivo.']},
    {t:'cloze', step:3, kick:'Γύμναζε · duración', text:'Ὁ Παῦλος ἐδίδασκεν ___ δύο.', o:['ἔτη','ἐτῶν','ἔτεσιν'], a:0, ex:'Duración: acusativo, ἔτη δύο.', note:['Acusativo de extensión','¿Cuánto tiempo? → acusativo.']},
    {t:'cloze', step:3, kick:'Γύμναζε · genitivo de tiempo', text:'Ὁ Νικόδημος ἦλθεν ___.', o:['νυκτός','νύκτα','νυκτί'], a:0, ex:'«Vino de noche» (Juan 3,2): νυκτός.', note:['Genitivo de tiempo','Dentro de qué tipo de tiempo ocurre algo.']},
    {t:'pairs', step:3, kick:'Γύμναζε · ἀριθμοί', q:'Une cada cardinal con su ordinal.', pairs:[['εἷς','πρῶτος'],['δύο','δεύτερος'],['τρεῖς','τρίτος'],['πέντε','πέμπτος'],['δέκα','δέκατος']], done:'Ἀρίστη ἀρίθμησις!', note:['Ordinales','Se declinan como ἀγαθός: πρῶτος, -η, -ον.']},
    {t:'build', step:3, kick:'Γύμναζε · Génesis', q:'«Y hubo tarde y hubo mañana: día uno» (Gn 1,5).', words:['καὶ','ἐγένετο','ἑσπέρα','καὶ','ἐγένετο','πρωί','ἡμέρα','μία'], ans:['καὶ','ἐγένετο','ἑσπέρα','καὶ','ἐγένετο','πρωί','ἡμέρα','μία'], ex:'Para el calendario hebreo, el día empieza al atardecer: primero la tarde, luego la mañana.', note:['Parataxis','καί… καί…: el estilo hebreo coordina en vez de subordinar.']},
    {t:'talk', step:4, note:['Λάλει con Timoteo','Organizan el horario.'], turns:[
      {w:'T', c:'Πότε ἀναγινώσκεις;', es:'¿Cuándo lees?', o:['Νυκτὸς ἀναγινώσκω.','Νύκτα ἀναγινώσκεις.'], a:0, ex:'Genitivo de tiempo: νυκτός.'},
      {w:'T', c:'Πόσας ὥρας;', es:'¿Cuántas horas?', o:['Δύο ὥρας.','Δυσὶν ὥραις.'], a:0, ex:'Duración: acusativo.'},
      {w:'T', c:'Αὔριον τῇ πέμπτῃ ὥρᾳ ἐλθὲ εἰς τὴν σχολήν.', es:'Mañana, a la hora quinta, ven a la escuela.', o:['Ἐλεύσομαι.'], a:0, ex:'ἐλεύσομαι: futuro de ἔρχομαι.'}
    ]},
    {t:'mc', step:5, kick:'Μνημόνευε', q:'¿Qué significa «τῇ μιᾷ τῶν σαββάτων»?', o:['El primer día de la semana (domingo).','Un sábado cualquiera.','El día sexto.'], a:0, ex:'σάββατα = semana; μία = primero (semitismo). De ahí «día del Señor» (κυριακὴ ἡμέρα, Ap 1,10) → domingo.', note:['Repaso','La resurrección se fecha así en los cuatro evangelios.']},
    {t:'mc', step:6, kick:'Φρόνει · φιλοσοφία', q:'σχολή significa «ocio». ¿Qué idea de la educación expresa la palabra?', o:['Aprender es lo que hace el ser humano libre cuando no está obligado a trabajar: el ocio como espacio de pensamiento.','Que estudiar es perder el tiempo.','Que la escuela es solo para niños.'], a:0, ex:'Aristóteles (Política VIII) distingue el trabajo (ἀσχολία, «no-ocio») del ocio dedicado a lo valioso en sí mismo. El latín tradujo σχολή por «ludus».', note:['Ῥίζαι','σχολή → escuela, escolástica, school, Schule.']},
    {t:'sent', step:6, sent:'c12', note:['Ῥῆσις ἀρχαία','Un salmo de la Septuaginta: paralelismo hebreo en griego.']},
    {t:'cando', step:6, cando:['Ya cuento con ordinales (πρῶτος… δέκατος).','Ya expreso el tiempo con genitivo, dativo y acusativo.','Ya reconozco hebraísmos de la Septuaginta (ἡμέρα μία, καὶ ἐγένετο).','Ya estoy listo para leer Génesis 1 en griego.']}
  ],
  rules:{c12:{
    title:'Números y tiempo',
    rows:[['número','cardinal','ordinal'],['1','εἷς, μία, ἕν','πρῶτος, -η, -ον'],['2','δύο','δεύτερος'],['3','τρεῖς, τρία','τρίτος'],['4','τέσσαρες','τέταρτος'],['5','πέντε','πέμπτος'],['6','ἕξ','ἕκτος'],['7','ἑπτά','ἕβδομος'],['10','δέκα','δέκατος'],['12','δώδεκα','δωδέκατος'],['70','ἑβδομήκοντα','—']],
    es:['¿De qué tipo de tiempo? → genitivo: νυκτός (de noche), χειμῶνος (en invierno).','¿Cuándo exactamente? → dativo: τῇ τρίτῃ ἡμέρᾳ, ἐκείνῃ τῇ ὥρᾳ.','¿Cuánto tiempo? → acusativo: δύο ἔτη, τρεῖς ἡμέρας, ὅλην τὴν νύκτα.','Hebraísmos: μία por πρώτη en fechas; καὶ ἐγένετο («y sucedió que») al empezar un episodio.']
  }},
  sents:{c12:{gr:'Οἱ οὐρανοὶ διηγοῦνται δόξαν θεοῦ, ποίησιν δὲ χειρῶν αὐτοῦ ἀναγγέλλει τὸ στερέωμα.', es:'Los cielos cuentan la gloria de Dios, y el firmamento anuncia la obra de sus manos.', src:'Salmo 18,2 LXX (19,2 en la numeración hebrea), ed. Swete, dominio público', ask:'Kant escribió que dos cosas llenan su ánimo de admiración: «el cielo estrellado sobre mí y la ley moral en mí». ¿En qué se parece y en qué se diferencia del salmo? ¿Puede la naturaleza «hablar»?'}},
  mosaic:[],
  vocab:{
    schole:{gr:'σχολή, -ῆς ἡ', def:'τόπος τοῦ μανθάνειν · ἡ ἀργία', es:'escuela; ocio', lem:'σχολή', rad:'escuela, escolar, escolástica'},
    tyrannos:{gr:'Τύραννος, -ου ὁ', def:'ὄνομα ἀνδρός · ὁ τῆς σχολῆς', es:'Tirano (dueño o maestro del aula)', lem:'Τύραννος', rad:'tirano (en griego, «señor» sin título legítimo)'},
    kauma:{gr:'καῦμα, -ατος τό', def:'🔥☀ θερμότης', es:'calor ardiente', lem:'καῦμα', rad:'cauterizar, cáustico'},
    mesembria:{gr:'μεσημβρία, -ας ἡ', def:'μέση ἡμέρα · ὥρα ἕκτη', es:'mediodía; el sur', lem:'μεσημβρία'},
    hellenike:{gr:'Ἑλληνικός, -ή, -όν', def:'τῶν Ἑλλήνων', es:'griego', lem:'Ἑλληνικός'},
    metaphrastes:{gr:'μεταφραστής, -οῦ ὁ', def:'ὁ ἐκ γλώσσης εἰς γλῶσσαν γράφων', es:'traductor', rad:'metáfrasis'},
    lexis:{gr:'λέξις, -εως ἡ', def:'μία λέξις · κατὰ λέξιν', es:'palabra; κατὰ λέξιν = palabra por palabra', rad:'léxico, dislexia'},
    dialektos:{gr:'διάλεκτος, -ου ἡ', def:'γλῶσσα', es:'lengua, dialecto', lem:'διάλεκτος', rad:'dialecto'},
    hebrais:{gr:'Ἑβραΐς, -ΐδος ἡ', def:'ἡ γλῶσσα τῶν Ἑβραίων', es:'(lengua) hebrea', lem:'Ἑβραΐς'},
    hebdomekonta:{gr:'ἑβδομήκοντα', def:'70 · οἱ Ο´', es:'setenta', lem:'ἑβδομήκοντα'}
  },
  forms:{σχολη:'schole', σχολην:'schole', τυραννου:'tyrannos', καυματι:'kauma', μεσημβρια:'mesembria', ελληνικη:'hellenike', ελληνικην:'hellenike', μεταφρασται:'metaphrastes', λεξιν:'lexis', διαλεκτω:'dialektos', εβραιδι:'hebrais', εβδομηκοντα:'hebdomekonta'},
  lx:{'δεκάτης':['δέκατος','adjetivo ordinal: genitivo, singular, femenino'], 'ποίησιν':['ποίησις','sustantivo: acusativo, singular, femenino'], 'Ἀνάγνωθι':['ἀναγινώσκω','verbo: aoristo, activa, imperativo, 2.ª singular'], 'Γένεσιν':['γένεσις','sustantivo: acusativo, singular, femenino'], 'Νικόδημος':['Νικόδημος','nombre propio: nominativo, singular, masculino'], 'διηγοῦνται':['διηγέομαι','verbo: presente, media, indicativo, 3.ª plural'], 'στερέωμα':['στερέωμα','sustantivo: nominativo, singular, neutro'], 'Ἑβραϊκῷ':['Ἑβραϊκός','adjetivo: dativo, singular, masculino'], 'ἠκολούθησαν':['ἀκολουθέω','verbo: aoristo, activa, indicativo, 3.ª plural'], 'ἀρίθμησις':['ἀριθμός','(ἀρίθμησις: cuenta, recuento)']},
  pics:{}
});
