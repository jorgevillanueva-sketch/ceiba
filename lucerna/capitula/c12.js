/* Lucerna · Capitulum XII «Mercātus» · Gradus II · contenido original (método natural).
   Sententia verificada: Cicerón, Pro Milone 53 («res loquitur ipsa, iudices, quae semper valet plurimum»). */
(function (L) {
  const STORY = [
    {w:'N', la:'Hodiē nūndinae sunt. Nūndinae sunt diēs quō rūsticī in urbem veniunt et rēs suās vēndunt.', es:'Hoy es día de mercado. El día de mercado es el día en que los campesinos vienen a la ciudad y venden sus cosas.', pic:'mercatus', gl:['nūndinae: octāvō quōque diē', 'diēs quō = diēs in quō']},
    {w:'N', la:'Syra, quae cēnam parat, cum Tulliā in mercātum it.', es:'Sira, que prepara la cena, va al mercado con Tulia.', pic:'mercatus', gl:['quae → Syra']},
    {w:'N', la:'In mercātū multī mercātōrēs sunt. Mercātor quī oleum vēndit clāmat: «Oleum optimum!»', es:'En el mercado hay muchos comerciantes. El comerciante que vende aceite grita: «¡Aceite excelente!»', pic:'mercatus', gl:['quī → mercātor', 'oleum: ex olīvīs']},
    {w:'U', la:'Quid est hoc, quod in amphorā est?', es:'¿Qué es esto que está en el ánfora?', pic:'puella', gl:['quod → hoc', 'amphora ⚱']},
    {w:'E', la:'Garum est, quod ex piscibus fit. Ego et marītus meus garum ex Gādibus portāmus.', es:'Es garum, que se hace con pescado. Mi marido y yo traemos garum de Gades.', pic:'femina', gl:['fit: factum est', 'Gādēs, Gādium: urbs ad mare']},
    {w:'S', la:'Salvē, Caecilia! Quantī cōnstat haec amphora?', es:'¡Hola, Cecilia! ¿Cuánto cuesta esta ánfora?', pic:'paed', gl:['quantī cōnstat? = quod pretium est?']},
    {w:'E', la:'Decem dēnāriīs. Garum quod vēndō cārum est, sed optimum.', es:'Diez denarios. El garum que vendo es caro, pero excelente.', pic:'femina', gl:['dēnārius: nummus argenteus', 'cārus ↔ vīlis']},
    {w:'S', la:'Nimis cārum est! Quīnque dēnāriōs dabō.', es:'¡Es demasiado caro! Daré cinco denarios.', pic:'paed', gl:['nimis = plūs quam satis']},
    {w:'E', la:'Septem, et rēs cōnfecta est! Spēs mea est fidēs tua: iterum emēs.', es:'Siete, ¡y trato hecho! Mi esperanza es tu confianza: volverás a comprar.', pic:'femina', gl:['rēs cōnfecta = rēs facta', 'spēs, speī · fidēs, fideī']},
    {w:'N', la:'Syra pecūniam in manū Caeciliae pōnit. Tullia amphoram portat, quae gravis est.', es:'Sira pone el dinero en la mano de Cecilia. Tulia lleva el ánfora, que es pesada.', pic:'mercatus', gl:['manus, manūs', 'gravis ↔ levis']},
    {w:'U', la:'Syra, cūr dē pretiō disputāvistī?', es:'Sira, ¿por qué discutiste el precio?', pic:'puella', gl:['disputāre: verbīs certāre']},
    {w:'S', la:'Quia in mercātū omnēs itā faciunt. Rēs ipsa docet!', es:'Porque en el mercado todos lo hacen así. ¡La cosa misma lo enseña!', pic:'paed', gl:['ipsa: nōn alia']}
  ];

  const VOCAB = {
    qui:{la:'quī, quae, quod', def:'pronōmen relātīvum', es:'que, el cual, quien', f:'qui quae quod cuius cui quem quam quo qua quorum quarum quibus quos quas', rad:'que, quien (de quem), cuyo (de cuius)'},
    nundinae:{la:'nūndinae, -ārum f. pl.', def:'diēs mercātūs, octāvō quōque diē', es:'día de mercado (cada ocho días)', pic:'mercatus'},
    rusticus:{la:'rūsticus, -ī m.', def:'quī in agrīs habitat', es:'campesino', pic:'vir', rad:'rústico'},
    mercatus:{la:'mercātus, -ūs m.', def:'locus ubi emunt et vēndunt', es:'mercado', pic:'mercatus', rad:'mercado, mercantil'},
    mercator:{la:'mercātor, mercātōris m.', def:'quī rēs vēndit', es:'comerciante', pic:'mercatus', rad:'mercader, mercadería'},
    oleum:{la:'oleum, -ī n.', def:'ex olīvīs', es:'aceite (de oliva)', rad:'óleo, oleoso (y «aceite» viene del árabe)'},
    oliva:{la:'olīva, -ae f.', def:'frūctus arboris 🫒', es:'aceituna, olivo', rad:'oliva, olivo'},
    amphora:{la:'amphora, -ae f.', def:'⚱ vās magnum', es:'ánfora', pic:'mercatus', rad:'ánfora'},
    garum:{la:'garum, -ī n.', def:'liquāmen ex piscibus', es:'garum (salsa de pescado)'},
    fio:{la:'fīō, fierī, factus sum', def:'factum est; fit = efficitur', es:'hacerse, llegar a ser', f:'fio fis fit fiunt fiebat fiet fieri'},
    maritus:{la:'marītus, -ī m.', def:'vir uxōris', es:'marido', pic:'vir', rad:'marido, marital'},
    quanti:{la:'quantī?', def:'quod pretium?', es:'¿cuánto (cuesta)?', rad:'cuanto'},
    consto:{la:'cōnstō, cōnstāre, cōnstitī', def:'pretium habet', es:'costar; constar', rad:'costar (de cōnstāre), constar, constante'},
    denarius:{la:'dēnārius, -iī m.', def:'nummus argenteus (= XVI assēs)', es:'denario (moneda de plata)', rad:'dinero (de dēnārius)'},
    carus:{la:'cārus, -a, -um', def:'magnī pretiī; amātus', es:'caro; querido', rad:'caro, carestía, caricia'},
    vilis:{la:'vīlis, -e', def:'parvī pretiī', es:'barato; vil', rad:'vil, envilecer'},
    paro:{la:'parō, parāre, parāvī, parātum', def:'prōmptum facit', es:'preparar', rad:'preparar, parar, aparato'},
    volo:{la:'volō, velle, voluī', def:'cupit', es:'querer', f:'volo vis vult volumus vultis volunt volebam volebat volam volet volui voluit velle velim velit vellem', rad:'voluntad, volición, benévolo'},
    nimis:{la:'nimis', def:'plūs quam satis', es:'demasiado'},
    conficio:{la:'cōnficiō, cōnficere, cōnfēcī, cōnfectum', def:'perficit, fīnit', es:'terminar, hacer', rad:'confección, confeccionar'},
    spes:{la:'spēs, speī f.', def:'quod futūrum bonum exspectāmus', es:'esperanza', rad:'esperanza (de spērāre), desesperado'},
    fides:{la:'fidēs, fideī f.', def:'quod crēdimus, fīdūcia', es:'confianza, fe, palabra dada', rad:'fe, fiel, fidelidad, confianza'},
    iterum:{la:'iterum', def:'rūrsus, alterā vice', es:'otra vez', rad:'iterar, reiterar'},
    manus:{la:'manus, -ūs f.', def:'✋', es:'mano', rad:'mano, manual, manuscrito, manejar'},
    gravis:{la:'gravis, -e', def:'gravis ↔ levis', es:'pesado, grave', rad:'grave, gravedad'},
    levis:{la:'levis, -e', def:'levis ↔ gravis', es:'ligero, leve', rad:'leve, levedad, aliviar'},
    disputo:{la:'disputō, disputāre, disputāvī, disputātum', def:'verbīs certat', es:'discutir, debatir', rad:'disputa, disputar'},
    ipse:{la:'ipse, ipsa, ipsum', def:'nōn alius', es:'él mismo, en persona', f:'ipsius ipsi ipsum ipsam ipso ipsa ipsos ipsas ipsorum ipsis', rad:'«ipso facto», «ipsis verbis»'},
    doceo:{la:'doceō, docēre, docuī, doctum', def:'magister docet, discipulus discit', es:'enseñar', rad:'docente, doctor, dócil, doctrina'},
    loquor:{la:'loquor, loquī, locūtus sum', def:'verba facit', es:'hablar', rad:'locuaz, locución, elocuente'},
    iudex:{la:'iūdex, iūdicis m.', def:'quī in iūdiciō dēcernit', es:'juez', pic:'ius', rad:'juez, judicial, juicio'},
    valeo:{la:'valeō, valēre, valuī', def:'fortis est, potest', es:'valer, tener fuerza', rad:'valer, valor, válido'},
    plurimum:{la:'plūrimum', def:'maximē', es:'muchísimo, lo más', rad:'plural, pluralidad'},
    fructus:{la:'frūctus, -ūs m.', def:'quod arbor dat 🍎', es:'fruto', rad:'fruto, fruta, usufructo'},
    portus:{la:'portus, -ūs m.', def:'locus ubi nāvēs manent', es:'puerto', pic:'navis', rad:'puerto, portuario, oportuno'},
    exercitus:{la:'exercitus, -ūs m.', def:'multae legiōnēs', es:'ejército', pic:'miles', rad:'ejército'}
  };

  const LESSON = [
    {t:'story', step:0, note:['Las nūndinae','Cada ocho días (en el cómputo romano, «noveno» contando ambos extremos: nōnus diēs) los campesinos bajaban a la ciudad a vender. El garum de la Bética y de Gades se exportaba en ánforas a todo el Imperio.']},
    {t:'mc', step:1, kick:'Intellege · responde en latín', q:'Quid Caecilia vēndit?', o:['Garum.','Oleum.','Panem.'], a:0, ex:'«Garum est, quod ex piscibus fit.»', note:['Comprensión','El aceite lo vende otro comerciante.']},
    {t:'mc', step:1, listen:1, kick:'Intellege · escucha', q:'Quantī Syra amphoram tandem ēmit?', o:['Septem dēnāriīs.','Decem dēnāriīs.','Quīnque dēnāriīs.'], a:0, ex:'Cecilia pide diez, Sira ofrece cinco y cierran en siete.', note:['Regateo','Ablativo de precio: septem dēnāriīs.']},
    {t:'mc', step:1, kick:'Intellege', q:'Cūr Syra dē pretiō disputāvit?', o:['Quia in mercātū omnēs itā faciunt.','Quia pecūniam nōn habēbat.','Quia garum malum erat.'], a:0, ex:'«Quia in mercātū omnēs ita faciunt.»', note:['Costumbres','El regateo era normal en los mercados romanos.']},
    {t:'grammar', step:2, kick:'Invenī · pronōmen relātīvum', q:'Mira las palabras en negrita. ¿A qué se refieren y por qué cambian?', ex2:[['Mercātor <b>quī</b> oleum vēndit…','quī → mercātor (masculino, sujeto)'],['Syra, <b>quae</b> cēnam parat…','quae → Syra (femenino, sujeto)'],['Garum <b>quod</b> vēndō…','quod → garum (neutro, objeto)'],['Diēs <b>quō</b> rūsticī veniunt','quō → diēs (ablativo: «en el que»)']], o:['Toman el género y número de la palabra a la que se refieren, y el caso de su función dentro de su propia frase.','Toman el género, el número y el caso de la palabra a la que se refieren, sin mirar su función.','Son siempre nominativos: cambian solo para sonar mejor junto a la palabra que sigue.'], a:0, ex:'El relativo une dos frases: Mercātor clāmat + Mercātor oleum vēndit → Mercātor quī oleum vēndit clāmat. Género y número: del antecedente. Caso: de su función en la oración de relativo.', note:['Una regla de oro','Género y número del antecedente; caso según su función.']},
    {t:'grammar', step:2, kick:'Invenī · quarta et quīnta dēclīnātiō', q:'Estas palabras no son de ninguna declinación que conozcas. ¿Qué vocal tienen?', ex2:[['manus, man<b>ū</b>s','in man<b>ū</b>, man<b>uum</b>'],['mercātus, mercāt<b>ū</b>s','in mercāt<b>ū</b>'],['rēs, r<b>eī</b>','r<b>em</b>, r<b>ē</b>, r<b>ērum</b>'],['spēs, sp<b>eī</b> · diēs, di<b>ēī</b>','sp<b>em</b>, di<b>ē</b>']], o:['La 4.ª tiene -u- (genitivo -ūs); la 5.ª tiene -e- (genitivo -eī).','La 4.ª tiene -e- (genitivo -eī); la 5.ª tiene -u- (genitivo -ūs).','Las dos tienen -i- (genitivo -is), como la 3.ª declinación.'], a:0, ex:'Son las dos últimas declinaciones, con pocas palabras pero muy usadas: manus, domus, exercitus; rēs, diēs, spēs, fidēs. Ojo: manus es femenino aunque termine en -us.', note:['Cinco declinaciones','Con estas dos ya conoces las cinco.']},
    {t:'rule', r:0, step:2, note:['El relativo','La tabla completa de quī, quae, quod.']},
    {t:'rule', r:1, step:2, note:['4.ª y 5.ª declinación','Dos modelos: manus y rēs.']},
    {t:'cloze', step:3, kick:'Exercē · relātīvum', text:'Mercātor ___ oleum vēndit clāmat.', o:['quī','quae','quod'], a:0, ex:'Mercātor es masculino singular y quī es sujeto de vēndit.', note:['Relativo masculino sujeto','quī.']},
    {t:'cloze', step:3, kick:'Exercē · relātīvum', text:'Amphora ___ Tullia portat gravis est.', o:['quam','quae','quem'], a:0, ex:'Amphora es femenino singular, pero dentro de su frase es objeto de portat: acusativo quam.', note:['El caso lo da la función','Femenino (amphora) + acusativo (objeto) = quam.']},
    {t:'cloze', step:3, kick:'Exercē · relātīvum', text:'Garum ___ ex piscibus fit cārum est.', o:['quod','quī','quam'], a:0, ex:'Garum es neutro; quod es sujeto de fit.', note:['Relativo neutro','quod.']},
    {t:'cloze', step:3, kick:'Exercē · quarta dēclīnātiō', text:'Syra pecūniam in man___ Caeciliae pōnit.', o:['ū','ō','ā'], a:0, ex:'In + ablativo: in manū.', note:['Ablativo de la 4.ª','-ū.']},
    {t:'cloze', step:3, kick:'Exercē · quīnta dēclīnātiō', text:'Rūsticī r___ suās vēndunt.', o:['ēs','ōs','ās'], a:0, ex:'Acusativo plural de rēs: rēs (igual al nominativo).', note:['Plural de la 5.ª','rēs, rērum, rēbus.']},
    {t:'pairs', step:3, kick:'Exercē · rādīcēs', q:'Une la palabra latina con su descendiente español.', pairs:[['dēnārius','dinero'],['cōnstāre','costar'],['mercātor','mercader'],['cuius','cuyo']], note:['Palabras del comercio','El español del dinero es casi todo latino.']},
    {t:'mc', step:3, kick:'Exercē · rādīcēs', q:'«Dinero» viene de dēnārius. ¿Qué era un dēnārius?', o:['Una moneda romana de plata que valía diez ases (luego dieciséis).','Una moneda de oro que valía cien ases (luego doscientos).','Un banco del foro donde se cambiaba moneda extranjera.'], a:0, ex:'Dēnārius = «de a diez» (dēnī, «de diez en diez»): al principio valía diez ases. La palabra sobrevive también en el «dinar» de varios países árabes.', note:['Historia de la moneda','En el antiguo sistema británico el penique se abreviaba «d», de dēnārius.']},
    {t:'build', step:3, kick:'Exercē · relātīvum', q:'«Syra cēnam parat. Syra in mercātum it.» ¿Cómo quedan unidas con un relativo?', words:['Syra','quae','cēnam','parat','in','mercātum','it','quī','quod'], ans:['Syra','quae','cēnam','parat','in','mercātum','it'], ex:'Syra, quae cēnam parat, in mercātum it.', note:['Unir frases','El relativo evita repetir «Syra».']},
    {t:'talk', w:'E', step:4, note:['Regatear en el mercado','Caecilia vende; compra tú.'], turns:[
      {c:'Salvē! Quid emere vīs?', es:'¡Hola! ¿Qué quieres comprar?', o:['Garum emere volō.','Garum vēndere volō.'], a:0, ex:'El cliente compra (emere).'},
      {c:'Haec amphora decem dēnāriīs cōnstat.', es:'Esta ánfora cuesta diez denarios.', o:['Nimis cārum est! Sex dabō.','Vīle est! Vīgintī dabō.'], a:0, ex:'Para regatear, el precio siempre es «demasiado caro».'},
      {c:'Octō, et rēs cōnfecta est.', es:'Ocho, y trato hecho.', o:['Bene! Ecce octō dēnāriī.','Minimē! Decem dabō.'], a:0, ex:'Trato cerrado.'},
      {c:'Grātiās! Iterum venī!', es:'¡Gracias! ¡Vuelve otra vez!', o:['Valē, Caecilia!'], a:0, ex:'Despedida.'}
    ]},
    {t:'pics', step:5, kick:'Repete · tesserae', note:['Repaso intercalado','Palabras de capítulos anteriores.'], items:[['mercatus',['mercatus','castra','thermae']],['amphora',['amphora','gladius','ianua']],['macellum',['macellum','theatrum','cena']],['portus',['portus','forum','iter']]]},
    {t:'mc', step:6, kick:'Cōgitā · iūs', q:'Cicerón dice en un juicio: «Rēs loquitur ipsa.» Hoy el derecho usa «rēs ipsa loquitur». ¿Qué significa?', o:['Que los hechos hablan por sí solos: a veces el daño mismo prueba la culpa.','Que el juez debe hablar siempre primero: su palabra inicia el proceso.','Que las cosas robadas gritan por su dueño: hay que devolverlas.'], a:0, ex:'Cicerón defendía a Milón diciendo que el lugar de la emboscada demostraba por sí mismo quién la preparó. En el derecho anglosajón (caso Byrne contra Boadle, 1863: un barril cae de un almacén y hiere a un peatón) la expresión pasó a significar que ciertos hechos hacen presumir la negligencia.', note:['Ruta del derecho','En Colombia se discute algo parecido en la responsabilidad por actividades peligrosas (art. 2356 del Código Civil): la culpa se presume.']},
    {t:'sent', step:6, note:['Sententia antiqua','Fíjate en quae: se refiere a rēs (femenino singular) y es sujeto de valet.']},
    {t:'cando', step:6, note:['Autoevaluación','Ya uno frases con el relativo y conozco las cinco declinaciones.']}
  ];

  const RULES = [
    {title:'Pronombre relativo quī, quae, quod', rows:[['caso','masc. sg.','fem. sg.','neutro sg.','masc. pl.','fem. pl.','neutro pl.'],['nominativo','quī','quae','quod','quī','quae','quae'],['acusativo','quem','quam','quod','quōs','quās','quae'],['genitivo','cuius','cuius','cuius','quōrum','quārum','quōrum'],['dativo','cui','cui','cui','quibus','quibus','quibus'],['ablativo','quō','quā','quō','quibus','quibus','quibus']],
      es:['Género y número: los del antecedente (la palabra a la que se refiere).','Caso: el de su función dentro de la oración de relativo.','Cuius › cuyo; quem › quien.']},
    {title:'Cuarta y quinta declinación', rows:[['caso','4.ª sg. (manus)','4.ª pl.','5.ª sg. (rēs)','5.ª pl.'],['nominativo','manus','manūs','rēs','rēs'],['acusativo','manum','manūs','rem','rēs'],['genitivo','manūs','manuum','reī','rērum'],['dativo','manuī','manibus','reī','rēbus'],['ablativo','manū','manibus','rē','rēbus']],
      es:['4.ª: casi todas masculinas (mercātus, exercitus, portus); manus y domus son femeninas.','5.ª: casi todas femeninas (rēs, spēs, fidēs); diēs es masculino (y femenino para una fecha fija).']}
  ];
  const SENT = {la:'Rēs loquitur ipsa, iūdicēs, quae semper valet plūrimum.', es:'El hecho mismo habla, jueces, y eso es lo que siempre tiene más fuerza.', src:'Cicerón, En defensa de Milón 53 (52 a. C.)', know:['res','loquor','ipse','iudex','qui','semper','valeo','plurimum'], ask:'¿Basta con que «los hechos hablen por sí solos» para condenar a alguien? ¿Qué papel tienen las pruebas y la presunción de inocencia (art. 29 de la Constitución)?'};
  const CANDO = ['Ya uno dos frases con quī, quae, quod.','Ya elijo el caso del relativo según su función.','Ya declino palabras de la 4.ª (manus) y la 5.ª (rēs).','Ya regateo en un mercado romano.'];
  const MOSAIC = ['qui','nundinae','rusticus','mercatus','mercator','oleum','amphora','garum','maritus','consto','denarius','carus','vilis','nimis','spes','fides','iterum','manus','gravis','levis','ipse','doceo','fructus','portus','exercitus'];

  L.addChapter({key:'c12', order:12, gradus:2, n:'XII', title:'Mercātus', desc:'Día de mercado: Sira regatea el garum de Cecilia. El relativo y las declinaciones 4.ª y 5.ª.',
    story:STORY, vocab:VOCAB, lesson:LESSON, rules:RULES, sent:SENT, cando:CANDO, mosaic:MOSAIC,
    end:'Ya conoces las cinco declinaciones y unes frases con el relativo. En el Capítulo XIII visitarán el acueducto de Los Milagros y hablarás del antes del antes: «aqua iam vēnerat».'});
})(window.LUCERNA);
