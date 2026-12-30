/* Arjé · Κεφάλαιον ΙΖ´ «Ἐν Ἀθήναις». Βαθμὸς Γ´: el infinitivo (complemento, finalidad, sujeto en acusativo, estilo indirecto).
   Base histórica: Hechos 17,16-34 (Pablo en el ágora y el Areópago; epicúreos y estoicos; conversión de Dionisio Areopagita y Dámaris).
   Marco narrativo: mientras Pablo sube a Jerusalén, Filólogo envía a Dión a estudiar en Atenas; allí Dionisio le cuenta el discurso de Pablo.
   Texto auténtico: 1 Timoteo 2,4 (SBLGNT). Lectura de cierre: Hechos 17,22-31. */
ARJE.addChapter({
  key:'c17', n:17, grade:3,
  title:'Κεφάλαιον ΙΖ´ · Ἐν Ἀθήναις', es:'Capítulo XVII · En Atenas',
  small:'Βαθμὸς Γ´ · el infinitivo',
  desc:'Comienza el Grado Γ´. Dión llega a Atenas para estudiar filosofía y conoce a Dionisio, juez del Areópago, que escuchó a Pablo años atrás. Querer saber, deber decir, poder entender: el infinitivo.',
  end:['Ya usas el infinitivo', 'Usas el infinitivo como complemento (θέλω μαθεῖν), de finalidad, con sujeto en acusativo y en estilo indirecto. Se abre el discurso de Pablo en el Areópago.'],
  people:{I:{name:'Διονύσιος', es:'Dionisio', color:'#3d5a80'}},
  story:[
    {w:'N', gr:'Ὁ Φιλόλογος ἔπεμψεν τὸν Δίωνα εἰς Ἀθήνας φιλοσοφίαν μαθεῖν.', es:'Filólogo envió a Dión a Atenas a aprender filosofía.', pic:'hellas', gl:['μαθεῖν: ἵνα μάθῃ']},
    {w:'D', gr:'Ἰδού, ἡ ἀκρόπολις καὶ ὁ Παρθενών! Θέλω πάντα ἰδεῖν.', es:'¡Mira, la Acrópolis y el Partenón! Quiero verlo todo.', pic:'naos', gl:['ἀκρόπολις: ἡ ἄνω πόλις','ἰδεῖν: ὁρᾶν (ἀόρ.)']},
    {w:'N', gr:'Ἐν τῇ ἀγορᾷ ἀνήρ τις πρεσβύτης προσέρχεται αὐτῷ.', es:'En el ágora un anciano se le acerca.', pic:'agora', gl:['πρεσβύτης: γέρων']},
    {w:'I', gr:'Διονύσιός εἰμι, ἐκ τῆς βουλῆς τοῦ Ἀρείου Πάγου. Δοκεῖς ξένος εἶναι.', es:'Soy Dionisio, del consejo del Areópago. Pareces ser forastero.', pic:'aner', gl:['Ἄρειος Πάγος: ὁ λόφος τοῦ Ἄρεως, δικαστήριον','δοκεῖς εἶναι: φαίνῃ']},
    {w:'I', gr:'Ἀθηναῖοι οὐδὲν ἄλλο ποιοῦσιν ἢ λέγειν τι ἢ ἀκούειν τι καινότερον.', es:'Los atenienses no hacen otra cosa que decir u oír algo más nuevo.', pic:'agora', gl:['καινότερον: νεώτερον'], src:'Hechos 17,21 (SBLGNT), adaptado'},
    {w:'I', gr:'Πρὸ ἐτῶν ἤκουσα Παῦλόν τινα λέγοντα ἐν τῷ Ἀρείῳ Πάγῳ. Ἔφη τὸν θεὸν οὐκ ἐν χειροποιήτοις ναοῖς κατοικεῖν.', es:'Hace años oí a un tal Pablo hablar en el Areópago. Dijo que Dios no habita en templos hechos por manos humanas.', pic:'paulos', gl:['ἔφη: εἶπεν','χειροποίητος: ὑπὸ χειρῶν ποιηθείς','τὸν θεὸν… κατοικεῖν: ὅτι ὁ θεὸς κατοικεῖ']},
    {w:'D', gr:'Τὸν Παῦλον γινώσκω! Ἐν Κορίνθῳ καὶ Ἐφέσῳ αὐτὸν ἤκουσα.', es:'¡Conozco a Pablo! Lo escuché en Corinto y en Éfeso.', pic:'huios', gl:[]},
    {w:'I', gr:'Οἱ Ἐπικούρειοι καὶ οἱ Στωϊκοὶ ἔλεγον αὐτὸν σπερμολόγον εἶναι.', es:'Los epicúreos y los estoicos decían que era un charlatán.', pic:'sokrates', gl:['σπερμολόγος: ὁ τὰ σπέρματα συλλέγων ὄρνις → φλύαρος']},
    {w:'I', gr:'Ἀκούσαντες δὲ ἀνάστασιν νεκρῶν οἱ μὲν ἐχλεύαζον, οἱ δὲ εἶπαν· «Ἀκουσόμεθά σου καὶ πάλιν.»', es:'Pero al oír de resurrección de muertos, unos se burlaban y otros dijeron: «Te oiremos otra vez».', pic:'agora', gl:['ἐχλεύαζον: ἐγέλων'], src:'Hechos 17,32 (SBLGNT), abreviado'},
    {w:'D', gr:'Καὶ σύ; Τί ἐποίησας;', es:'¿Y tú? ¿Qué hiciste?', pic:'huios', gl:[]},
    {w:'I', gr:'Ἐγὼ ἐπίστευσα, καὶ γυνή τις ὀνόματι Δάμαρις. Δεῖ σε τὸν λόγον αὐτοῦ ἀναγνῶναι.', es:'Yo creí, y también una mujer llamada Dámaris. Tienes que leer su discurso.', pic:'aner', gl:['δεῖ σε ἀναγνῶναι: ἀνάγκη ἐστίν'], src:'Hechos 17,34 (SBLGNT), adaptado'}
  ],
  lesson:[
    {t:'story', step:0, note:['El Areópago','La «colina de Ares» daba nombre al antiguo tribunal de Atenas. En época romana seguía siendo un consejo con autoridad en religión y educación. Hoy, en la roca, una placa de bronce reproduce el discurso de Hechos 17.']},
    {t:'mc', step:1, kick:'Σύνες', q:'Διὰ τί ἦλθεν ὁ Δίων εἰς Ἀθήνας;', o:['Φιλοσοφίαν μαθεῖν.','Πορφύραν πωλεῖν.','Τὸν Παῦλον κρῖναι.'], a:0, ex:'Infinitivo de finalidad: «a aprender».', note:['Finalidad','Tras verbos de movimiento, el infinitivo indica para qué.']},
    {t:'mc', step:1, listen:1, kick:'Σύνες · escucha', q:'Τίς ἐστιν ὁ Διονύσιος;', o:['Ἐκ τῆς βουλῆς τοῦ Ἀρείου Πάγου.','Στωϊκὸς φιλόσοφος.','Ναύτης.'], a:0, ex:'Ἀρεοπαγίτης: miembro del Areópago (Hch 17,34). Siglos después se le atribuyeron obras místicas: el «Pseudo-Dionisio» (siglo V-VI).', note:['Pseudoepigrafía','Esas obras influyeron en Tomás de Aquino.']},
    {t:'mc', step:1, kick:'Σύνες', q:'Τί ἔλεγον οἱ φιλόσοφοι περὶ τοῦ Παύλου;', o:['Σπερμολόγον αὐτὸν εἶναι.','Σοφὸν αὐτὸν εἶναι.','Ῥωμαῖον αὐτὸν εἶναι.'], a:0, ex:'σπερμολόγος: «picoteador de semillas», pájaro y, por burla, quien repite retazos de ideas.', note:['Insulto','Un «loro de ideas ajenas».']},
    {t:'grammar', step:2, kick:'Εὑρέ · el infinitivo', q:'¿Qué función tiene el infinitivo en cada frase?', ex2:[['θέλω πάντα <b>ἰδεῖν</b>','quiero ver todo (complemento)'],['ἔπεμψεν φιλοσοφίαν <b>μαθεῖν</b>','lo envió a aprender (finalidad)'],['<b>δεῖ</b> σε <b>ἀναγνῶναι</b>','tienes que leer (con δεῖ)']], o:['Completa un verbo, expresa finalidad o depende de verbos impersonales (δεῖ, ἔξεστιν).','Siempre es sujeto.','Es un participio.'], a:0, ex:'El infinitivo es un sustantivo verbal: tiene tiempo y voz, pero no persona.', note:['Aspecto','ἰδεῖν (aoristo, ver de una vez) / ὁρᾶν (presente, estar mirando).']},
    {t:'grammar', step:2, kick:'Εὑρέ · acusativo + infinitivo', q:'¿Cómo dice el griego «dijo que Dios no habita…»?', ex2:[['ἔφη <b>τὸν θεὸν</b> οὐ <b>κατοικεῖν</b>','dijo que Dios no habita'],['ἔλεγον <b>αὐτὸν</b> σπερμολόγον <b>εἶναι</b>','decían que él era un charlatán'],['δοκεῖς ξένος <b>εἶναι</b>','pareces ser forastero (mismo sujeto: nominativo)']], o:['El sujeto del infinitivo va en acusativo; si coincide con el del verbo principal, no se repite.','Con ὅτι siempre.','En dativo.'], a:0, ex:'Es la construcción clásica de estilo indirecto, igual que en latín (dixit Deum non habitare).', note:['Paralelo latino','Accusativus cum infinitivo.']},
    {t:'rule', step:2, rule:'c17', note:['Negación','El infinitivo se niega con μή, salvo en estilo indirecto tras verbos de decir, donde puede ir οὐ.']},
    {t:'cloze', step:3, kick:'Γύμναζε · complemento', text:'Θέλω τὸν Παρθενῶνα ___.', o:['ἰδεῖν','εἶδον','ὄψομαι'], a:0, ex:'θέλω + infinitivo.', note:['Aoristo 2.º','ἰδεῖν, μαθεῖν, ἐλθεῖν: -εῖν acentuado.']},
    {t:'cloze', step:3, kick:'Γύμναζε · δεῖ', text:'Δεῖ σε τὸν λόγον ___.', o:['ἀναγνῶναι','ἀνέγνως','ἀναγινώσκεις'], a:0, ex:'δεῖ + acusativo + infinitivo: «es necesario que tú leas».', note:['δεῖ','Impersonal: «hace falta».']},
    {t:'cloze', step:3, kick:'Γύμναζε · estilo indirecto', text:'Ἔλεγον ___ σπερμολόγον εἶναι.', o:['αὐτὸν','αὐτός','αὐτοῦ'], a:0, ex:'Sujeto del infinitivo: acusativo.', note:['Acusativo','αὐτὸν… εἶναι.']},
    {t:'cloze', step:3, kick:'Γύμναζε · finalidad', text:'Ἦλθεν εἰς Ἀθήνας ___.', pista:'Vino a Atenas a aprender.', o:['μαθεῖν','μανθάνων','ἔμαθεν'], a:0, ex:'Infinitivo de finalidad.', note:['Para','También: ἵνα μάθῃ.']},
    {t:'pairs', step:3, kick:'Γύμναζε · ζεύγη', q:'Une verbo e infinitivo aoristo.', pairs:[['ὁράω','ἰδεῖν'],['μανθάνω','μαθεῖν'],['ἔρχομαι','ἐλθεῖν'],['λέγω','εἰπεῖν'],['ἀναγινώσκω','ἀναγνῶναι']], done:'Θέλω μαθεῖν!', note:['Infinitivos','Aoristos 2.º y radicales.']},
    {t:'build', step:3, kick:'Γύμναζε · 1 Timoteo', q:'«Quiere que todos los hombres se salven» (1 Tim 2,4).', words:['πάντας','ἀνθρώπους','θέλει','σωθῆναι','σῴζει'], ans:['πάντας','ἀνθρώπους','θέλει','σωθῆναι'], ex:'Sujeto en acusativo (πάντας ἀνθρώπους) + infinitivo aoristo pasivo (σωθῆναι).', note:['-θῆναι','Infinitivo aoristo pasivo.']},
    {t:'talk', step:4, note:['Λάλει con Dionisio','En el ágora.'], turns:[
      {w:'I', c:'Τί θέλεις μαθεῖν ἐν Ἀθήναις;', es:'¿Qué quieres aprender en Atenas?', o:['Θέλω φιλοσοφίαν μαθεῖν.','Θέλω ἔμαθον.'], a:0, ex:'θέλω + infinitivo.'},
      {w:'I', c:'Τί ἔλεγεν ὁ Παῦλος περὶ τοῦ θεοῦ;', es:'¿Qué decía Pablo acerca de Dios?', o:['Ἔλεγεν τὸν θεὸν οὐ κατοικεῖν ἐν χειροποιήτοις.','Ἔλεγεν ὁ θεὸς κατοικεῖ.'], a:0, ex:'Acusativo + infinitivo.'},
      {w:'I', c:'Δεῖ σε τὸν λόγον ἀναγνῶναι.', es:'Tienes que leer el discurso.', o:['Ἀναγνώσομαι.'], a:0, ex:'Futuro: «lo leeré».'}
    ]},
    {t:'mc', step:5, kick:'Μνημόνευε', q:'¿Qué es σωθῆναι?', o:['Infinitivo aoristo pasivo de σῴζω.','Participio.','Imperativo.'], a:0, ex:'-θῆναι: infinitivo aoristo pasivo (capítulo XVI: -θη-).', note:['Repaso','Pasiva + infinitivo.']},
    {t:'mc', step:6, kick:'Φρόνει · filosofía', q:'Pablo cita a un poeta griego en el Areópago (Hch 17,28). ¿Qué estrategia es esa?', o:['Partir de lo que el auditorio ya conoce y valora para dialogar con él.','Copiar sin pensar.','Burlarse de los griegos.'], a:0, ex:'«Pues somos también linaje suyo» viene de Arato (Phaenomena 5). Justino y Clemente de Alejandría seguirán ese camino: buscar «semillas del Logos» en la filosofía.', note:['Diálogo','Epicúreos: dioses lejanos, placer sereno. Estoicos: Logos que todo lo penetra.']},
    {t:'sent', step:6, sent:'c17', note:['Ῥῆσις ἀρχαία','Dos infinitivos que dependen de θέλει.']},
    {t:'cando', step:6, cando:['Ya uso el infinitivo como complemento y de finalidad.','Ya entiendo acusativo + infinitivo en estilo indirecto.','Ya uso δεῖ + infinitivo.','Ya estoy listo para leer el discurso del Areópago.']}
  ],
  rules:{c17:{
    title:'El infinitivo',
    rows:[['','activa','media','pasiva'],['presente','λύειν','λύεσθαι','λύεσθαι'],['aoristo 1.º','λῦσαι','λύσασθαι','λυθῆναι'],['aoristo 2.º','λαβεῖν','λαβέσθαι','—'],['futuro','λύσειν','λύσεσθαι','λυθήσεσθαι'],['perfecto','λελυκέναι','λελύσθαι','λελύσθαι'],['εἰμί','εἶναι','',''] ],
    es:['Complemento: θέλω, δύναμαι, μέλλω, ἄρχομαι + infinitivo.','Finalidad: ἦλθεν σῶσαι («vino a salvar»).','Impersonales: δεῖ, ἔξεστιν, δοκεῖ + (acusativo) + infinitivo.','Estilo indirecto: verbo de decir/pensar + sujeto en acusativo + infinitivo. Si el sujeto es el mismo, se omite y los predicados van en nominativo.']
  }},
  sents:{c17:{gr:'ὃς πάντας ἀνθρώπους θέλει σωθῆναι καὶ εἰς ἐπίγνωσιν ἀληθείας ἐλθεῖν.', es:'el cual quiere que todos los hombres se salven y lleguen al conocimiento de la verdad.', src:'1 Timoteo 2,4 (SBLGNT, CC BY 4.0)', ask:'«Salvarse» y «conocer la verdad» van juntos en este texto. ¿Tiene la verdad algo que ver con la salvación, o con una vida plena? Compara con Sócrates: «una vida sin examen no merece vivirse».'}},
  mosaic:[],
  vocab:{
    athenai:{gr:'Ἀθῆναι, -ῶν αἱ', def:'ἡ πόλις τῆς Ἀθηνᾶς', es:'Atenas', lem:'Ἀθῆναι'},
    akropolis:{gr:'ἀκρόπολις, -εως ἡ', def:'ἡ ἄνω πόλις', es:'acrópolis', rad:'acrópolis, acróbata'},
    presbytes:{gr:'πρεσβύτης, -ου ὁ', def:'γέρων ἀνήρ', es:'anciano', lem:'πρεσβύτης', rad:'presbicia, presbítero'},
    areopagos:{gr:'Ἄρειος Πάγος ὁ', def:'λόφος καὶ δικαστήριον ἐν Ἀθήναις', es:'Areópago', lem:'Ἄρειος Πάγος'},
    dokeo:{gr:'δοκέω', def:'φαίνομαι · νομίζω', es:'parecer; creer', lem:'δοκέω', rad:'dogma, ortodoxo, paradoja'},
    phemi:{gr:'φημί, ἔφη', def:'λέγω', es:'decir', lem:'φημί', rad:'blasfemia, profeta'},
    cheiropoietos:{gr:'χειροποίητος, -ον', def:'ὑπὸ χειρῶν ποιηθείς', es:'hecho a mano', lem:'χειροποίητος'},
    spermologos:{gr:'σπερμολόγος, -ου ὁ', def:'φλύαρος, ὁ λέγων ἀλλότρια', es:'charlatán («picoteador»)', lem:'σπερμολόγος'},
    chleuazo:{gr:'χλευάζω', def:'γελῶ ἐπί τινι', es:'burlarse', lem:'χλευάζω'},
    dei:{gr:'δεῖ', def:'ἀνάγκη ἐστίν', es:'es necesario, hay que', lem:'δεῖ'},
    epignosis:{gr:'ἐπίγνωσις, -εως ἡ', def:'γνῶσις βαθεῖα', es:'conocimiento pleno', lem:'ἐπίγνωσις'}
  },
  forms:{αθηνας:'athenai', αθηναις:'athenai', ακροπολις:'akropolis', πρεσβυτης:'presbytes', δοκεις:'dokeo', εφη:'phemi', χειροποιητοις:'cheiropoietos', σπερμολογον:'spermologos', εχλευαζον:'chleuazo', δει:'dei', επιγνωσιν:'epignosis'},
  lx:{'φιλοσοφίαν':['φιλοσοφία', 'sustantivo: acusativo, singular, femenino'], 'ἀκρόπολις':['ἀκρόπολις', 'sustantivo: nominativo, singular, femenino'], 'φιλόσοφος':['φιλόσοφος', 'sustantivo: nominativo, singular, masculino'], 'φιλόσοφοι':['φιλόσοφος', 'sustantivo: nominativo, plural, masculino'], 'Ναύτης':['ναύτης', 'sustantivo: nominativo, singular, masculino'], 'Παρθενών':['Παρθενών','nombre propio: el Partenón'], 'Παρθενῶνα':['Παρθενών','nombre propio: acusativo, singular, masculino'], 'βουλῆς':['βουλή','sustantivo: genitivo, singular, femenino'], 'Ἀρείου':['Ἄρειος','adjetivo: de Ares'], 'Ἀρείῳ':['Ἄρειος','adjetivo: de Ares'], 'Πάγου':['πάγος','sustantivo: colina'], 'Πάγῳ':['πάγος','sustantivo: colina'], 'Ἄρεως':['Ἄρης','nombre propio: Ares'], 'λόφος':['λόφος','sustantivo: colina'], 'δικαστήριον':['δικαστήριον','sustantivo: tribunal'], 'καινότερον':['καινός','adjetivo comparativo: más nuevo'], 'νεώτερον':['νέος','adjetivo comparativo: más nuevo'], 'Ἐπικούρειοι':['Ἐπικούρειος','sustantivo: epicúreo'], 'Στωϊκοὶ':['Στωϊκός','sustantivo: estoico'], 'Στωϊκὸς':['Στωϊκός','sustantivo: estoico'], 'συλλέγων':['συλλέγω','verbo: participio presente, activa'], 'ὄρνις':['ὄρνις','sustantivo: pájaro'], 'φλύαρος':['φλύαρος','adjetivo: charlatán'], 'Δάμαρις':['Δάμαρις','nombre propio: Dámaris'], 'ἀναγνῶναι':['ἀναγινώσκω','verbo: aoristo, activa, infinitivo'], 'Ἀναγνώσομαι':['ἀναγινώσκω','verbo: futuro, media, indicativo, 1.ª singular'], 'ἀνέγνως':['ἀναγινώσκω','verbo: aoristo, activa, indicativo, 2.ª singular'], 'ἐγέλων':['γελάω','verbo: imperfecto, activa, indicativo, 3.ª plural'], 'Ἀθηνᾶς':['Ἀθηνᾶ','nombre propio: Atenea'], 'ποιηθείς':['ποιέω','verbo: participio aoristo, pasiva'], 'ἀλλότρια':['ἀλλότριος','adjetivo: ajeno'], 'ἀκούσαντες':['ἀκούω','verbo: participio aoristo, activa, nominativo, plural, masculino'], 'Ἀκούσαντες':['ἀκούω','verbo: participio aoristo, activa, nominativo, plural, masculino'], 'φαίνῃ':['φαίνω','verbo: presente, media, indicativo, 2.ª singular'], 'ἔπεμψεν':['πέμπω','verbo: aoristo, activa, indicativo, 3.ª singular']},
  pics:{}
});
