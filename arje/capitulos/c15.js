/* Arjé · Κεφάλαιον ΙΕ´ «Λυδία». Βαθμὸς Β´: el participio (presente y aoristo; atributivo, sustantivado, circunstancial).
   Base histórica: tras el motín de Éfeso, Pablo pasa a Macedonia (Hch 20,1). En Filipos vive Lidia, vendedora de púrpura de Tiatira,
   la primera bautizada en Europa según Hechos (16,13-15). Texto auténtico: Hechos 16,14 (SBLGNT). Lectura de cierre: Marcos 4,3-9. */
ARJE.addChapter({
  key:'c15', n:15, grade:2,
  title:'Κεφάλαιον ΙΕ´ · Λυδία', es:'Capítulo XV · Lidia',
  small:'Βαθμὸς Β´ · el participio',
  desc:'El grupo llega a Filipos, colonia romana de Macedonia, y se hospeda en casa de Lidia, comerciante de púrpura. El participio, «la palabra que participa» del verbo y del adjetivo, es el gran motor del relato griego.',
  end:['Ya lees participios', 'Reconoces el participio presente (-ων, -ουσα, -ον) y aoristo (-σας), lo usas como adjetivo, como sustantivo («el que siembra») y para contar circunstancias. Se abre la parábola del sembrador.'],
  people:{B:{name:'Λυδία', es:'Lidia', color:'#7a1f5c'}},
  story:[
    {w:'N', gr:'Ἐξελθόντες ἐξ Ἐφέσου, ἤλθομεν εἰς Μακεδονίαν, εἰς Φιλίππους.', es:'Habiendo salido de Éfeso, llegamos a Macedonia, a Filipos.', pic:'hodos', gl:['ἐξελθόντες: ὅτε ἐξήλθομεν','Φίλιπποι: πόλις, κολωνία Ῥωμαίων']},
    {w:'N', gr:'Πρὸ τῆς πύλης ῥέει ποταμός. Ἐκεῖ αἱ γυναῖκες προσεύχονται καθήμεναι.', es:'Ante la puerta corre un río. Allí las mujeres oran sentadas.', pic:'gyne', gl:['ῥέει: 🌊 τρέχει τὸ ὕδωρ','καθήμεναι: ἐν τῷ καθῆσθαι']},
    {w:'B', gr:'Χαίρετε, ξένοι! Ἐγώ εἰμι Λυδία, ἡ πωλοῦσα τὴν πορφύραν.', es:'¡Bienvenidos, forasteros! Soy Lidia, la que vende la púrpura.', pic:'gyne', gl:['ἡ πωλοῦσα: ἡ πωλεῖ','πορφύρα: 🟣 βαφὴ βασιλική']},
    {w:'D', gr:'Ἡ πωλοῦσα; Τί σημαίνει τοῦτο;', es:'«¿La que vende»? ¿Qué significa eso?', pic:'huios', gl:['σημαίνει: λέγει']},
    {w:'T', gr:'Μετοχή ἐστιν· ῥῆμα ἅμα καὶ ἐπίθετον. «Ἡ πωλοῦσα» = «ἡ γυνὴ ἣ πωλεῖ».', es:'Es un participio: verbo y adjetivo a la vez. «Ἡ πωλοῦσα» = «la mujer que vende».', pic:'aner', gl:['μετοχή: μετέχει ῥήματος καὶ ὀνόματος']},
    {w:'B', gr:'Πρὸ ἐτῶν ἤκουσα τοῦ Παύλου λαλοῦντος παρὰ τὸν ποταμόν, καὶ ἐβαπτίσθην.', es:'Hace años escuché a Pablo hablando junto al río, y fui bautizada.', pic:'gyne', gl:['λαλοῦντος: ὅτε ἐλάλει']},
    {w:'B', gr:'Εἰσελθόντες εἰς τὸν οἶκόν μου μένετε!', es:'¡Entren en mi casa y quédense!', pic:'oikos', gl:['εἰσελθόντες: εἰσέλθετε καί…'], src:'Hechos 16,15 (SBLGNT), en parte'},
    {w:'N', gr:'Δειπνούντων δὲ ἡμῶν, ἡ Λυδία διηγεῖται περὶ τῆς φυλακῆς καὶ τοῦ σεισμοῦ.', es:'Mientras cenábamos, Lidia cuenta lo de la cárcel y el terremoto.', pic:'oikos', gl:['δειπνούντων ἡμῶν: ὅτε ἐδειπνοῦμεν','σεισμός: 🌍💥']},
    {w:'T', gr:'«Δειπνούντων ἡμῶν»· γενικὴ ἀπόλυτος. Ἄλλο ὑποκείμενον, ἄλλη πρᾶξις.', es:'«Mientras cenábamos»: genitivo absoluto. Otro sujeto, otra acción.', pic:'aner', gl:['ἀπόλυτος: λελυμένη, μόνη']},
    {w:'D', gr:'Ὁ σπείρων σπείρει, ὁ ἀκούων ἀκούει, καὶ ὁ γράφων γράφει!', es:'¡El que siembra siembra, el que oye oye, y el que escribe escribe!', pic:'grammateus', gl:['ὁ σπείρων: ὃς σπείρει 🌾']},
    {w:'B', gr:'Καλῶς λέγεις, νεανίσκε· ὁ μανθάνων χαίρει.', es:'Bien dicho, muchacho: el que aprende se alegra.', pic:'gyne', gl:['νεανίσκος: νέος ἀνήρ']}
  ],
  lesson:[
    {t:'story', step:0, note:['Púrpura','El tinte púrpura se sacaba de un caracol marino (Murex); hacían falta miles para teñir una toga. Tiatira, la ciudad de Lidia, tenía gremios de tintoreros documentados por inscripciones.']},
    {t:'mc', step:1, kick:'Σύνες', q:'Τί πωλεῖ ἡ Λυδία;', o:['Τὴν πορφύραν.','Τοὺς ἰχθύας.','Τὰ βιβλία.'], a:0, ex:'πορφυρόπωλις: «vendedora de púrpura» (Hch 16,14).', note:['Compuesto','πορφύρα + πωλέω → πορφυρόπωλις. Monopolio = μόνος + πωλέω.']},
    {t:'mc', step:1, listen:1, kick:'Σύνες · escucha', q:'Ποῦ προσεύχονται αἱ γυναῖκες;', o:['Παρὰ τὸν ποταμόν.','Ἐν τῷ ναῷ.','Ἐν τῷ πλοίῳ.'], a:0, ex:'Fuera de la puerta, junto al río (Hch 16,13). Quizá no había sinagoga en Filipos.', note:['Filipos','Colonia romana fundada para veteranos tras la batalla de Filipos (42 a. C.).']},
    {t:'mc', step:1, kick:'Σύνες', q:'Τί σημαίνει «ἡ πωλοῦσα»;', o:['La que vende.','Vendió.','Venderá.'], a:0, ex:'Participio con artículo = «el/la que…».', note:['Sustantivado','ὁ σπείρων = el sembrador.']},
    {t:'grammar', step:2, kick:'Εὑρέ · el participio', q:'¿Qué hace el participio en cada frase?', ex2:[['<b>ἡ πωλοῦσα</b> τὴν πορφύραν','la que vende (sustantivo)'],['γυναῖκες <b>καθήμεναι</b>','mujeres sentadas (adjetivo)'],['<b>ἐξελθόντες</b> ἤλθομεν','habiendo salido, llegamos (circunstancia)']], o:['Puede ser sustantivo, adjetivo o circunstancia (tiempo, causa, modo).','Siempre es un verbo principal.','Solo es adjetivo.'], a:0, ex:'El participio concuerda en género, número y caso con su sustantivo.', note:['Participar','μετοχή, lat. participium: «participa» del verbo (tiempo, voz) y del nombre (caso, género).']},
    {t:'grammar', step:2, kick:'Εὑρέ · genitivo absoluto', q:'¿Por qué «δειπνούντων ἡμῶν» va en genitivo?', ex2:[['<b>δειπνούντων ἡμῶν</b>, ἡ Λυδία διηγεῖται','mientras cenábamos, Lidia cuenta'],['<b>λαλοῦντος τοῦ Παύλου</b>, ἤκουσεν','mientras Pablo hablaba, ella escuchó']], o:['Porque su sujeto no es el del verbo principal: va «suelto» en genitivo.','Porque es posesivo.','Por error.'], a:0, ex:'Equivale al ablativo absoluto latino (Caesare veniente).', note:['Absoluto','ἀπόλυτος = «desatado» de la oración principal.']},
    {t:'rule', step:2, rule:'c15', note:['Tiempo relativo','Participio presente: simultáneo («mientras»). Participio aoristo: anterior («después de», «habiendo»).']},
    {t:'cloze', step:3, kick:'Γύμναζε · sustantivado', text:'Ἰδοὺ ἐξῆλθεν ὁ ___ σπεῖραι.', o:['σπείρων','σπείρει','ἔσπειρεν'], a:0, ex:'Marcos 4,3: «salió el sembrador a sembrar».', note:['ὁ + participio','El que hace la acción.']},
    {t:'cloze', step:3, kick:'Γύμναζε · concordancia', text:'Αἱ γυναῖκες προσεύχονται ___.', o:['καθήμεναι','καθήμενος','καθημένων'], a:0, ex:'Femenino plural nominativo: καθήμεναι.', note:['Concordancia','Como un adjetivo.']},
    {t:'cloze', step:3, kick:'Γύμναζε · aoristo', text:'___ εἰς τὸν οἶκον, ἐδειπνήσαμεν.', o:['Εἰσελθόντες','Εἰσερχόμεθα','Εἰσελεύσονται'], a:0, ex:'Habiendo entrado, cenamos: participio aoristo, acción anterior.', note:['-όντες','Aoristo 2.º: εἰσελθ-όντες.']},
    {t:'cloze', step:3, kick:'Γύμναζε · genitivo absoluto', text:'Δειπνούντων ___, ἡ Λυδία διηγεῖται.', o:['ἡμῶν','ἡμεῖς','ἡμᾶς'], a:0, ex:'Genitivo absoluto: participio y sujeto en genitivo.', note:['Genitivo','δειπνούντων ἡμῶν.']},
    {t:'pairs', step:3, kick:'Γύμναζε · ζεύγη', q:'Une participio y traducción.', pairs:[['ὁ σπείρων','el que siembra'],['ἡ πωλοῦσα','la que vende'],['ἐξελθόντες','habiendo salido'],['καθήμεναι','sentadas'],['ὁ μανθάνων','el que aprende']], done:'Ὁ μανθάνων χαίρει!', note:['Repaso','Participios presentes y aoristos.']},
    {t:'build', step:3, kick:'Γύμναζε · Marcos', q:'«Salió el sembrador a sembrar» (Marcos 4,3).', words:['ἐξῆλθεν','ὁ','σπείρων','σπεῖραι','ἔσπειρεν'], ans:['ἐξῆλθεν','ὁ','σπείρων','σπεῖραι'], ex:'Participio sustantivado + infinitivo de finalidad.', note:['Infinitivo final','σπεῖραι: para sembrar.']},
    {t:'talk', step:4, note:['Λάλει con Lidia','Te recibe en su casa.'], turns:[
      {w:'B', c:'Τίνες ἐστὲ ὑμεῖς, οἱ ἐρχόμενοι;', es:'¿Quiénes son ustedes, los que llegan?', o:['Ἐσμὲν οἱ μετὰ τοῦ Παύλου πορευόμενοι.','Ἐσμὲν πωλοῦντες.'], a:0, ex:'«Somos los que viajan con Pablo».'},
      {w:'B', c:'Εἰσελθόντες καθίσατε.', es:'Entren y siéntense.', o:['Εὐχαριστοῦμεν, Λυδία.','Οὐ θέλομεν.'], a:0, ex:'Cortesía.'},
      {w:'B', c:'Δειπνούντων ὑμῶν, διηγήσομαι περὶ τοῦ σεισμοῦ.', es:'Mientras cenan, les contaré lo del terremoto.', o:['Ἀκούομεν.'], a:0, ex:'Genitivo absoluto.'}
    ]},
    {t:'mc', step:5, kick:'Μνημόνευε', q:'¿Qué indica el participio aoristo ἐξελθόντες?', o:['Una acción anterior a la principal.','Una acción futura.','Una orden.'], a:0, ex:'«Habiendo salido»: primero salieron, luego llegaron.', note:['Repaso','Aspecto y tiempo relativo.']},
    {t:'mc', step:6, kick:'Φρόνει · historia', q:'Lidia es comerciante, jefa de hogar y anfitriona de la comunidad. ¿Qué nos dice del papel de las mujeres en las primeras comunidades?', o:['Que algunas mujeres tenían recursos propios y liderazgo; hay que leer las fuentes con atención a sus voces.','Que las mujeres no participaban.','Nada, es un detalle sin importancia.'], a:0, ex:'Lidia, Priscila, Febe (Rom 16,1) o Ninfa (Col 4,15) dirigían o protegían comunidades en sus casas.', note:['Historia social','Las inscripciones muestran mujeres patronas de asociaciones en el mundo griego.']},
    {t:'sent', step:6, sent:'c15', note:['Ῥῆσις ἀρχαία','Un versículo lleno de participios.']},
    {t:'cando', step:6, cando:['Ya reconozco los participios presentes y aoristos.','Ya entiendo «ὁ + participio» como «el que…».','Ya identifico el genitivo absoluto.','Ya estoy listo para leer la parábola del sembrador.']}
  ],
  rules:{c15:{
    title:'El participio',
    rows:[['','masculino','femenino','neutro'],['presente activa','λύων, -οντος','λύουσα, -ούσης','λῦον, -οντος'],['aoristo activa','λύσας, -αντος','λύσασα, -άσης','λῦσαν, -αντος'],['aoristo 2.º','ἐλθών, -όντος','ἐλθοῦσα','ἐλθόν'],['presente media','λυόμενος','λυομένη','λυόμενον'],['de εἰμί','ὤν, ὄντος','οὖσα','ὄν']],
    es:['Masculino y neutro: 3.ª declinación (-οντος); femenino: 1.ª (-ουσα, -ούσης).','Con artículo: «el que…» (ὁ πιστεύων = el creyente).','Sin artículo: circunstancia (cuando, porque, aunque, mientras).','Genitivo absoluto: participio + sujeto en genitivo, cuando el sujeto es distinto del principal.']
  }},
  sents:{c15:{gr:'καί τις γυνὴ ὀνόματι Λυδία, πορφυρόπωλις πόλεως Θυατείρων σεβομένη τὸν θεόν, ἤκουεν, ἧς ὁ κύριος διήνοιξεν τὴν καρδίαν προσέχειν τοῖς λαλουμένοις ὑπὸ τοῦ Παύλου.', es:'Y una mujer llamada Lidia, vendedora de púrpura de la ciudad de Tiatira, que adoraba a Dios, escuchaba; el Señor le abrió el corazón para que atendiera a lo que Pablo decía.', src:'Hechos 16,14 (SBLGNT, CC BY 4.0)', ask:'«Le abrió el corazón para atender». ¿Escuchar es solo oír? ¿Qué hace falta para escuchar de verdad a alguien?'}},
  mosaic:[],
  vocab:{
    lydia:{gr:'Λυδία, -ας ἡ', def:'ὄνομα γυναικὸς ἐκ Θυατείρων', es:'Lidia', lem:'Λυδία'},
    philippoi:{gr:'Φίλιπποι, -ων οἱ', def:'πόλις τῆς Μακεδονίας', es:'Filipos', lem:'Φίλιπποι'},
    pyle:{gr:'πύλη, -ης ἡ', def:'ἡ θύρα τῆς πόλεως', es:'puerta (de la ciudad)', lem:'πύλη', rad:'píloro'},
    potamos:{gr:'ποταμός, -οῦ ὁ', def:'🌊 ὕδωρ ῥέον', es:'río', lem:'ποταμός', rad:'Mesopotamia, hipopótamo'},
    porphyra:{gr:'πορφύρα, -ας ἡ', def:'🟣 βαφὴ βασιλική', es:'púrpura', lem:'πορφύρα', rad:'púrpura, pórfido'},
    poleo:{gr:'πωλέω', def:'δίδωμι ἀντὶ ἀργυρίου', es:'vender', lem:'πωλέω', rad:'monopolio'},
    seismos:{gr:'σεισμός, -οῦ ὁ', def:'🌍💥 ἡ γῆ σείεται', es:'terremoto', lem:'σεισμός', rad:'sismo, sismógrafo'},
    metoche:{gr:'μετοχή, -ῆς ἡ', def:'ῥῆμα ἅμα καὶ ἐπίθετον', es:'participio', rad:'(lat. participium)'},
    speiro:{gr:'σπείρω', def:'🌾 βάλλω σπέρμα εἰς τὴν γῆν', es:'sembrar', lem:'σπείρω', rad:'espora, diáspora'},
    neaniskos:{gr:'νεανίσκος, -ου ὁ', def:'νέος ἀνήρ', es:'muchacho, joven', lem:'νεανίσκος'}
  },
  forms:{λυδια:'lydia', φιλιππους:'philippoi', πυλης:'pyle', ποταμος:'potamos', ποταμον:'potamos', πορφυραν:'porphyra', πωλουσα:'poleo', πωλει:'poleo', σεισμου:'seismos', μετοχη:'metoche', σπειρων:'speiro', σπειρει:'speiro', σπειραι:'speiro', νεανισκε:'neaniskos'},
  lx:{'γενικὴ':['γενικός', 'adjetivo: (γενικὴ πτῶσις) genitivo'], 'ἐξελθόντες':['ἐξέρχομαι','verbo: participio aoristo, activa, nominativo, plural, masculino'], 'Μακεδονίαν':['Μακεδονία','nombre propio: acusativo, singular, femenino'], 'ῥέει':['ῥέω','verbo: presente, activa, indicativo, 3.ª singular'], 'ῥέον':['ῥέω','verbo: participio presente, activa, nominativo, singular, neutro'], 'καθήμεναι':['κάθημαι','verbo: participio presente, media, nominativo, plural, femenino'], 'καθῆσθαι':['κάθημαι','verbo: presente, media, infinitivo'], 'λαλοῦντος':['λαλέω','verbo: participio presente, activa, genitivo, singular, masculino'], 'ἐλάλει':['λαλέω','verbo: imperfecto, activa, indicativo, 3.ª singular'], 'Εἰσελθόντες':['εἰσέρχομαι','verbo: participio aoristo, activa, nominativo, plural, masculino'], 'Δειπνούντων':['δειπνέω','verbo: participio presente, activa, genitivo, plural, masculino'], 'ἐδειπνοῦμεν':['δειπνέω','verbo: imperfecto, activa, indicativo, 1.ª plural'], 'διηγεῖται':['διηγέομαι','verbo: presente, media, indicativo, 3.ª singular'], 'φυλακῆς':['φυλακή','sustantivo: genitivo, singular, femenino'], 'ἀπόλυτος':['ἀπόλυτος','(ἀπόλυτος: suelto, absoluto)'], 'ὑποκείμενον':['ὑποκείμενον','(ὑποκείμενον: sujeto gramatical)'], 'μετέχει':['μετέχω','verbo: presente, activa, indicativo, 3.ª singular'], 'ἐπίθετον':['ἐπίθετον','(ἐπίθετον: adjetivo)'], 'μανθάνων':['μανθάνω','verbo: participio presente, activa, nominativo, singular, masculino'], 'ἐρχόμενοι':['ἔρχομαι','verbo: participio presente, media, nominativo, plural, masculino'], 'πορευόμενοι':['πορεύομαι','verbo: participio presente, media, nominativo, plural, masculino'], 'πωλοῦντες':['πωλέω','verbo: participio presente, activa, nominativo, plural, masculino'], 'διηγήσομαι':['διηγέομαι','verbo: futuro, media, indicativo, 1.ª singular'], 'Εἰσερχόμεθα':['εἰσέρχομαι','verbo: presente, media, indicativo, 1.ª plural'], 'Εἰσελεύσονται':['εἰσέρχομαι','verbo: futuro, media, indicativo, 3.ª plural'], 'ἐδειπνήσαμεν':['δειπνέω','verbo: aoristo, activa, indicativo, 1.ª plural'], 'σπέρμα':['σπέρμα','sustantivo: semilla'], 'βαφή':['βαφή','(βαφή: tinte)'], 'βαφὴ':['βαφή','(βαφή: tinte)'], 'Θυατείρων':['Θυάτειρα','nombre propio: genitivo, plural, neutro'], 'κολωνία':['κολωνία','sustantivo: colonia']},
  pics:{}
});
