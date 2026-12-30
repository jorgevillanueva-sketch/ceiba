/* Lucerna · Capitulum VII «Convīvium» · Gradus I · contenido original (método natural). */
(function (L) {
  const STORY = [
    {w:'N', la:'Hodiē vesperī Lūcius amīcōs ad cēnam vocat.', es:'Hoy al atardecer Lucio invita a unos amigos a cenar.', pic:'cena', gl:['vesperī: post merīdiem, ante noctem', 'cēna 🍽']},
    {w:'N', la:'Gāius, amīcus Lūciī, et Caecilia, uxor Gāiī, veniunt.', es:'Llegan Gayo, amigo de Lucio, y Cecilia, la esposa de Gayo.', pic:'familia', gl:['uxor ↔ marītus']},
    {w:'L', la:'Salvēte, amīcī! Intrāte!', es:'¡Bienvenidos, amigos! ¡Pasen!', pic:'vir', gl:['intrā! (ūnus) → intrāte! (plūrēs)']},
    {w:'N', la:'Syra hospitibus aquam dat.', es:'Sira les da agua a los invitados.', pic:'femina', gl:['hospes, hospitis: amīcus quī venit', 'dat ⇨ 🎁']},
    {w:'N', la:'In trīclīniō trēs lectī sunt. Hospitēs in lectīs accumbunt.', es:'En el comedor hay tres divanes. Los invitados se recuestan en los divanes.', pic:'cena', gl:['trīclīnium: ibi cēnant', 'lectus 🛋', 'accumbunt: iacent et cēnant']},
    {w:'N', la:'Syra cibum bonum apportat: ōva, olīvās, pānem, piscem et vīnum.', es:'Sira trae buena comida: huevos, aceitunas, pan, pescado y vino.', pic:'cena', gl:['ōvum 🥚 → ōva', 'piscis 🐟', 'vīnum 🍷']},
    {w:'F', la:'Caecilia, quid tibi dō? Vīnum an aquam?', es:'Cecilia, ¿qué te doy? ¿Vino o agua?', pic:'femina', gl:['tibi = ad tē', 'an = aut']},
    {w:'E', la:'Mihi aquam dā, Flāvia. Vīnum Gāiō dā: Gāius vīnum amat!', es:'Dame agua a mí, Flavia. El vino dáselo a Gayo: ¡a Gayo le encanta el vino!', pic:'femina', gl:['mihi = ad mē', 'Gāiō = ad Gāium']},
    {w:'N', la:'Omnēs rīdent. Lūcius amīcō vīnum dat.', es:'Todos se ríen. Lucio le da vino a su amigo.', pic:'cena', gl:['amīcō = ad amīcum']},
    {w:'G', la:'Vīnum tuum dulce est, Lūcī, et cēna optima!', es:'Tu vino es dulce, Lucio, ¡y la cena, excelente!', pic:'vir', gl:['dulcis ↔ amārus', 'optimus: bonus, melior, optimus']},
    {w:'N', la:'Līberī nōn accumbunt: Titus et Tullia in sellīs sedent.', es:'Los niños no se recuestan: Tito y Tulia se sientan en taburetes.', pic:'cena', gl:['sella ⑁']},
    {w:'T', la:'Pater, dā Ferōcī pānem! Ferōx quoque cibum dēsīderat.', es:'Padre, ¡dale pan a Ferox! Ferox también quiere comida.', pic:'canis', gl:['Ferōcī = ad Ferōcem', 'dēsīderat: cupit']},
    {w:'L', la:'Minimē! Sed Tullia Ferōcī clam piscem dat.', es:'¡De ninguna manera! Pero Tulia le da a Ferox un pescado a escondidas.', pic:'canis', gl:['clam: nēmō videt']},
    {w:'N', la:'Post cēnam Gāius dē Gādibus nārrat: Gādēs urbs antīqua et dīves est.', es:'Después de la cena Gayo habla de Gades: Gades es una ciudad antigua y rica.', pic:'navis', gl:['Gādēs ≈ Cádiz', 'dīves ↔ pauper', 'nārrat: fābulam dīcit']},
    {w:'E', la:'Nunc valēte! Grātiās vōbīs agimus prō cēnā.', es:'¡Ahora, adiós! Les damos las gracias por la cena.', pic:'femina', gl:['grātiās agere: «grātiās!»', 'vōbīs = ad vōs']}
  ];

  const VOCAB = {
    vesperi:{la:'vesperī', def:'post merīdiem, ante noctem', es:'al atardecer', rad:'víspera, vespertino'},
    amicus:{la:'amīcus, -ī m.', def:'amīcus ↔ inimīcus', es:'amigo', pic:'vir', rad:'amigo, amistad, amical'},
    cena:{la:'cēna, -ae f.', def:'🍽 vesperī', es:'cena', pic:'cena', rad:'cena, cenáculo'},
    gaius:{la:'Gāius, -iī m.', def:'amīcus Lūciī, mercātor', es:'Gayo', pic:'vir'},
    caecilia:{la:'Caecilia, -ae f.', def:'uxor Gāiī', es:'Cecilia', pic:'femina'},
    uxor:{la:'uxor, uxōris f.', def:'uxor ↔ marītus', es:'esposa', pic:'femina', rad:'uxoricidio'},
    maritus:{la:'marītus, -ī m.', def:'marītus ↔ uxor', es:'esposo, marido', pic:'vir', rad:'marido, marital'},
    hospes:{la:'hospes, hospitis m.', def:'amīcus quī venit et manet', es:'huésped, invitado; anfitrión', pic:'cena', rad:'huésped, hospital, hospitalidad, hostal'},
    do:{la:'dō, dare, dedī, datum', def:'⇨ 🎁', es:'dar', f:'da date', rad:'dar, dato, donar'},
    triclinium:{la:'trīclīnium, -iī n.', def:'ibi cēnant', es:'comedor (con tres divanes)', pic:'cena', rad:'triclinio'},
    lectus:{la:'lectus, -ī m.', def:'🛋 in lectō cēnant aut dormiunt', es:'diván, lecho', pic:'cena', rad:'lecho, litera'},
    accumbo:{la:'accumbō, accumbere, accubuī, accubitum', def:'in lectō iacet et cēnat', es:'recostarse a la mesa', pic:'cena'},
    cibus:{la:'cibus, -ī m.', def:'pānis, ōva, piscis', es:'comida, alimento', pic:'cena', rad:'cebo'},
    bonus:{la:'bonus, -a, -um', def:'bonus ↔ malus', es:'bueno', rad:'bueno, bondad, bono, bonificación'},
    malus:{la:'malus, -a, -um', def:'malus ↔ bonus', es:'malo', rad:'malo, maldad, malicia'},
    apporto:{la:'apportō, apportāre, apportāvī, apportātum', def:'ad nōs portat', es:'traer', rad:'aportar'},
    ovum:{la:'ōvum, -ī n.', def:'🥚', es:'huevo', pic:'cena', rad:'huevo, óvalo, óvulo'},
    oliva:{la:'olīva, -ae f.', def:'🫒', es:'aceituna, olivo', pic:'cena', rad:'oliva, olivo'},
    piscis:{la:'piscis, piscis m.', def:'🐟 in aquā', es:'pez, pescado', pic:'cena', rad:'pez, piscina, Piscis'},
    vinum:{la:'vīnum, -ī n.', def:'🍷', es:'vino', pic:'cena', rad:'vino, viña, vinagre'},
    mensa:{la:'mēnsa, -ae f.', def:'in mēnsā cibus est', es:'mesa', pic:'cena', rad:'mesa'},
    cui:{la:'cui?', def:'cui dat? — amīcō, Caeciliae', es:'¿a quién?'},
    bibo:{la:'bibō, bibere, bibī', def:'aquam aut vīnum ōre capit', es:'beber', rad:'beber, bebida, imbibir'},
    an:{la:'an', def:'aut (in quaestiōne)', es:'o (en preguntas)'},
    aut:{la:'aut', def:'hoc aut illud', es:'o'},
    dulcis:{la:'dulcis, -e', def:'dulcis ↔ amārus', es:'dulce', rad:'dulce, dulzura, edulcorar'},
    amarus:{la:'amārus, -a, -um', def:'amārus ↔ dulcis', es:'amargo', rad:'amargo'},
    optimus:{la:'optimus, -a, -um', def:'bonus, melior, optimus', es:'el mejor, excelente', rad:'óptimo, optimista'},
    sella:{la:'sella, -ae f.', def:'⑁ in sellā sedēmus', es:'silla, taburete', pic:'cena', rad:'silla, sillín'},
    desidero:{la:'dēsīderō, dēsīderāre, dēsīderāvī, dēsīderātum', def:'cupit, vult', es:'desear, echar de menos', rad:'desear, deseo, desiderata'},
    clam:{la:'clam', def:'nēmō videt', es:'a escondidas', rad:'clandestino'},
    gades:{la:'Gādēs, Gādium f. pl.', def:'urbs antīqua in Hispāniā', es:'Gades (hoy Cádiz)', f:'gades gadium gadibus', pic:'navis', rad:'Cádiz, gaditano'},
    antiquus:{la:'antīquus, -a, -um', def:'antīquus ↔ novus', es:'antiguo', rad:'antiguo, antigüedad, anticuario'},
    novus:{la:'novus, -a, -um', def:'novus ↔ antīquus', es:'nuevo', rad:'nuevo, novedad, renovar'},
    dives:{la:'dīves, dīvitis', def:'dīves ↔ pauper', es:'rico', rad:'(cf. divisas)'},
    pauper:{la:'pauper, pauperis', def:'pauper ↔ dīves', es:'pobre', rad:'pobre, pobreza, pauperismo'},
    narro:{la:'nārrō, nārrāre, nārrāvī, nārrātum', def:'fābulam dīcit', es:'contar, narrar', rad:'narrar, narración'},
    gratia:{la:'grātia, -ae f.', def:'grātiās agere: «grātiās!»', es:'gracia, favor; grātiās agere: dar las gracias', rad:'gracias, gratis, gratuito'},
    pro:{la:'prō (+ abl.)', def:'prō cēnā: ob cēnam', es:'por, a cambio de; delante de; en favor de', rad:'pro-, por'},
    lupus:{la:'lupus, -ī m.', def:'🐺 ferus canis', es:'lobo', pic:'canis', rad:'lobo, lupino'},
    qualis:{la:'quālis, -e', def:'quālis? — bonus, malus', es:'cuál, de qué clase', rad:'cual, cualidad, calidad'},
    nosco:{la:'nōscō, nōscere, nōvī, nōtum', def:'nōvit = scit', es:'conocer (nōvī: conozco)', rad:'conocer, noción, notorio'},
    quom:{la:'quom (= cum)', def:'quom = cum (forma antīqua)', es:'cuando (forma arcaica de cum)'},
    sacer:{la:'sacer, sacra, sacrum', def:'deōrum, sānctus', es:'sagrado', rad:'sagrado, sacerdote, sacramento'},
    res:{la:'rēs, reī f.', def:'quidquid est', es:'cosa, asunto', rad:'(cf. república: rēs pūblica)'}
  };

  const PEOPLE = {G:{name:'Gāius', color:'#2f5f8a'}, E:{name:'Caecilia', color:'#b06a2a'}};

  const LESSON = [
    {t:'story', step:0, note:['La cena romana','Los romanos acomodados cenaban recostados en tres divanes (trīclīnium). Los niños se sentaban. Ofrecer agua para las manos era el primer gesto de hospitalidad, que para los antiguos era casi sagrada.']},
    {t:'mc', step:1, kick:'Intellege · responde en latín', lat:1, q:'Quis est Caecilia?', o:['Caecilia uxor Gāiī est.','Caecilia soror Lūciī est.','Caecilia ancilla est.'], a:0, ex:'«Gāius, amīcus Lūciī, et Caecilia, uxor Gāiī, veniunt.»', note:['Genitivo en repaso','Uxor Gāiī: el genitivo del Capítulo II vuelve en contexto nuevo.']},
    {t:'mc', step:1, listen:1, kick:'Intellege · escucha', q:'Quid Caecilia bibit?', lat:1, o:['Aquam.','Vīnum.','Nihil.'], a:0, ex:'Caecilia pide agua; el vino es para Gayo.', note:['Inferencia','Bibit (bebe) es una palabra nueva, pero el contexto de la cena la aclara.']},
    {t:'mc', step:1, kick:'Intellege', lat:1, q:'Cui Tullia piscem dat?', o:['Ferōcī.','Gāiō.','Patrī.'], a:0, ex:'Tulia le da pescado a Ferox a escondidas, aunque su padre dijo minimē.', note:['La pregunta cui?','Cui? (¿a quién?) pide el dativo. Es la pregunta de este capítulo.']},
    {t:'grammar', step:2, kick:'Invenī · descubre la regla', q:'¿A quién se da algo? Mira la terminación de quien recibe.', ex2:[['Syra hospit<b>ibus</b> aquam dat.','(a los invitados)'],['Lūcius amīc<b>ō</b> vīnum dat.','(al amigo)'],['Tullia Ferōc<b>ī</b> piscem dat.','(a Ferox)'],['Quid tib<b>i</b> dō? — Mih<b>i</b> aquam dā!','(a ti / a mí)']], o:['El que recibe va en una forma nueva (-ō, -ī, -ibus): el dativo.','El que recibe va en la misma forma que lo que se da (-am, -um, -em): el acusativo.','El que recibe va en la forma del dueño (-ae, -ī, -is): el genitivo.'], a:0, ex:'Es el dativo, el caso del complemento indirecto: «a quién» o «para quién». Aquam, vīnum, piscem siguen en acusativo, porque son lo que se da.', note:['Objeto directo e indirecto','Dar tiene dos complementos: lo que se da (acusativo) y a quién se da (dativo).']},
    {t:'rule', r:0, step:2, note:['El dativo','El dativo y el ablativo plural son iguales: amīcīs, hospitibus. El contexto decide.']},
    {t:'grammar', step:2, kick:'Invenī · neutrum', q:'Mira estos sustantivos y adjetivos. ¿Qué tienen de especial?', ex2:[['ōv<b>um</b> (sg.)','ōv<b>a</b> (pl.)'],['vīn<b>um</b> dulc<b>e</b>','vīn<b>um</b> bon<b>um</b>'],['cib<b>us</b> bon<b>us</b>','cēn<b>a</b> bon<b>a</b>']], o:['Hay un tercer género, el neutro: termina en -um (o en -e en la 3.ª) y su plural en -a.','Son todos femeninos: por eso su plural termina en -a, como ancilla o lucerna.','Son plurales que no tienen singular, como en español «las gafas» o «las tijeras».'], a:0, ex:'El latín tiene tres géneros: masculino (cibus bonus), femenino (cēna bona) y neutro (vīnum bonum). El neutro plural termina siempre en -a: ōva, vīna, ātria.', note:['El neutro','El español perdió el neutro en los sustantivos, pero lo conserva en «lo» y «esto». Muchos neutros plurales en -a se volvieron femeninos singulares: folia › hoja, ligna › leña.']},
    {t:'rule', r:1, step:2, note:['El adjetivo concuerda','El adjetivo copia género, número y caso del sustantivo, aunque no siempre tenga la misma terminación: urbs antīqua, cēna optima, Gādēs dīvitēs.']},
    {t:'cloze', step:3, kick:'Exercē · datīvus', text:'Lūcius amīc___ vīnum dat.', o:['ō','um','ī'], a:0, ex:'A quién da: amīcō, dativo singular de la 2.ª.', note:['Dativo de la 2.ª','-ō, igual que el ablativo.']},
    {t:'cloze', step:3, kick:'Exercē · datīvus', text:'Flāvia Caecili___ aquam dat.', o:['ae','am','a'], a:0, ex:'A quién da: Caeciliae, dativo de la 1.ª.', note:['Dativo de la 1.ª','-ae, igual que el genitivo singular.']},
    {t:'cloze', step:3, kick:'Exercē · datīvus', text:'Syra hospit___ cibum apportat.', o:['ibus','ēs','em'], a:0, ex:'Para los invitados (plural): hospitibus.', note:['Dativo plural de la 3.ª','-ibus.']},
    {t:'cloze', step:3, kick:'Exercē · neutrum', text:'Ōv___ in mēnsā sunt.', o:['a','ae','ī'], a:0, ex:'Ōvum es neutro: plural ōva.', note:['Neutro plural','Siempre en -a.']},
    {t:'cloze', step:3, kick:'Exercē · adiectīvum', text:'Vīnum dulc___ est.', o:['e','is','a'], a:0, ex:'Dulcis es adjetivo de la 3.ª: masculino y femenino dulcis, neutro dulce.', note:['Adjetivos de la 3.ª','Dos terminaciones: -is (m. y f.), -e (n.).']},
    {t:'pairs', step:3, kick:'Exercē · contrāria', q:'Une cada adjetivo con su contrario.', pairs:[['dulcis','amārus'],['dīves','pauper'],['antīquus','novus'],['bonus','malus']], note:['Adjetivos en pares','Aprender por oposición, como en el Capítulo I.']},
    {t:'build', step:3, kick:'Exercē · respōnsa', q:'Quid Syra hospitibus dat?', words:['Syra','hospitibus','aquam','dat','aqua','hospitēs'], ans:['Syra','hospitibus','aquam','dat'], ex:'Syra hospitibus aquam dat: sujeto, dativo, acusativo y verbo.', note:['Oración con tres casos','Nominativo, dativo y acusativo en una sola frase.']},
    {t:'build', step:3, kick:'Exercē · respōnsa', q:'Quālis urbs est Gādēs?', words:['Gādēs','urbs','antīqua','est','antīquus','sunt'], ans:['Gādēs','urbs','antīqua','est'], ex:'Gādēs urbs antīqua est: urbs es femenino, por eso antīqua.', note:['Concordancia de género','Urbs es femenina aunque no termine en -a.']},
    {t:'talk', w:'G', step:4, note:['Conversación de sobremesa','Gayo pregunta por la cena. Se practica el dativo con mihi, tibi y nōbīs.'], turns:[
      {c:'Salvē! Quid tibi Syra dat?', es:'¡Hola! ¿Qué te da Sira?', o:['Syra mihi aquam dat.','Syra tibi aquam dat.'], a:0, ex:'Tibi (a ti) en la pregunta → mihi (a mí) en la respuesta.'},
      {c:'Estne vīnum dulce?', es:'¿Es dulce el vino?', o:['Itā, vīnum dulce est.','Itā, vīnum dulcis est.'], a:0, ex:'Vīnum es neutro: dulce.'},
      {c:'Cui Tullia piscem dat?', es:'¿A quién le da Tulia el pescado?', o:['Ferōcī piscem dat.','Ferōcem piscem dat.'], a:0, ex:'A quién: dativo Ferōcī.'},
      {c:'Grātiās tibi agō. Valē!', es:'Te doy las gracias. ¡Adiós!', o:['Valē, Gāī!'], a:0, ex:'Gāius → Gāī en vocativo, como Lūcius → Lūcī.'}
    ]},
    {t:'pics', step:5, kick:'Repete · tesserae', note:['Repaso intercalado','Vuelven palabras de los capítulos anteriores.'], items:[['cena',['cena','forum','ludus']],['vinum',['vinum','aqua','ovum']],['piscis',['piscis','canis','lupus']],['persona',['persona','sella','tabula']]]},
    {t:'mc', step:6, kick:'Cōgitā · rādīcēs', q:'Hospes significaba a la vez «anfitrión» y «huésped». ¿Qué palabras españolas vienen de su familia?', o:['huésped, hospital, hostal','hueso, hostia, óseo','espía, espejo, esperar'], a:0, ex:'hospitem › huésped (patrimonial). Hospitālis dio hospital (antes, casa para recibir peregrinos y pobres) y hostal; hotel llegó por el francés.', note:['Hospitalidad','En el mundo antiguo, recibir al extranjero era un deber sagrado. Buen tema para la dirección de grupo.']},
    {t:'mc', step:6, kick:'Cōgitā · rādīcēs', q:'Folia (neutro plural de folium) dio en español una palabra femenina singular. ¿Cuál?', o:['hoja','folio','follaje'], a:0, ex:'folia › hoja: el plural neutro en -a se sintió como femenino singular. Folio es el cultismo. Igual ligna › leña, pira › pera.', note:['Neutro plural › femenino','Un fenómeno clave para entender por qué el español no tiene neutro en los sustantivos.']},
    {t:'sent', step:6, note:['Sententia antiqua','Plauto escribió que «el hombre es un lobo para el hombre» cuando no lo conoce. Hobbes hizo famosa la frase en el siglo XVII. Séneca respondió con otra: homō, sacra rēs hominī, «el ser humano es algo sagrado para el ser humano». Las dos llevan dativo (hominī).']},
    {t:'cando', step:6, note:['Autoevaluación','Dativo, neutro y concordancia del adjetivo son la base para leer textos más largos en el Gradus II.']}
  ];

  const RULES = [
    {title:'El dativo: «a quién», «para quién»', rows:[['','nominativo','dativo sg.','dativo pl.'],['1.ª (-a)','Caecilia, amīca','Caeciliae, amīcae','amīcīs'],['2.ª (-us, -um)','amīcus, vīnum','amīcō, vīnō','amīcīs'],['3.ª','hospes, Ferōx, homō','hospitī, Ferōcī, hominī','hospitibus'],['pronombres','ego, tū / nōs, vōs','mihi, tibi','nōbīs, vōbīs']],
      es:['El dativo es el complemento indirecto: a quién se da, se dice o se muestra algo.','Va con verbos como dare, nārrāre, dēmōnstrāre y también placēre: mihi placet, «me gusta».','Quien recibe va en dativo; lo que se da, en acusativo: Lūcius amīcō vīnum dat.']},
    {title:'Los tres géneros y la concordancia', rows:[['','masculino','femenino','neutro'],['1.ª y 2.ª sg.','cibus bonus','cēna bona','vīnum bonum'],['1.ª y 2.ª pl.','cibī bonī','cēnae bonae','vīna bona'],['3.ª sg.','vir fortis','fēmina fortis','animal forte'],['3.ª pl.','virī fortēs','fēminae fortēs','animālia fortia']],
      es:['El neutro tiene nominativo y acusativo iguales, y en plural termina en -a.','El adjetivo concuerda en género, número y caso, aunque cambie de terminación (urbs antīqua).','Adjetivos de la 3.ª: fortis, forte; dulcis, dulce; dīves (igual en los tres géneros).']}
  ];
  const SENT = {la:'Lupus est homō hominī, nōn homō, quom quālis sit nōn nōvit.', es:'El hombre es un lobo para el hombre, no un hombre, cuando no sabe cómo es el otro.', src:'Plauto, Asinaria, verso 495 (hacia 200 a. C.); cf. Séneca, Cartas a Lucilio 95, 33: «homō, sacra rēs hominī»', know:['lupus','homo','non','qualis'], ask:'Plauto dice que somos lobos con quien no conocemos; Séneca, que el ser humano es sagrado para el ser humano. ¿Con cuál estás de acuerdo? ¿Qué cambia cuando conocemos al otro?'};
  const CANDO = ['Ya uso el dativo para decir a quién se da algo (amīcō vīnum dat).','Ya reconozco los neutros y su plural en -a.','Ya hago concordar el adjetivo con el sustantivo.','Ya sé cómo era una cena romana.'];
  const MOSAIC = ['vesperi','amicus','cena','uxor','hospes','do','triclinium','lectus','cibus','bonus','malus','ovum','oliva','piscis','vinum','dulcis','amarus','optimus','sella','antiquus','novus','dives','pauper','narro','gratia'];

  L.addChapter({key:'c7', order:7, gradus:1, n:'VII', title:'Convīvium', desc:'Invitados a cenar: Gayo, Cecilia y un pescado para Ferox. El dativo, el neutro y la concordancia del adjetivo.',
    story:STORY, vocab:VOCAB, people:PEOPLE, lesson:LESSON, rules:RULES, sent:SENT, cando:CANDO, mosaic:MOSAIC,
    end:'Ya sabes a quién se da cada cosa. En el Capítulo VIII, último del Gradus I, irás a las termas y aprenderás los pronombres y los números hasta cien.'});
})(window.LUCERNA);
