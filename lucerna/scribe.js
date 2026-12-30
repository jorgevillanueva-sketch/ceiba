/* Scrībe: un encargo breve de escritura por capítulo, con palabras de apoyo y un modelo.
   No hay corrección automática: el estudiante compara su texto con el modelo. */
(function (L) {
L.SCRIBE = {
c1:{q:'Preséntate en latín: quién eres y dónde está tu ciudad.', w:['sum','est','in Colombiā','magnus / parvus'], m:'Ego Titus sum. Ēmerita in Hispāniā est. Ēmerita magna est.', es:'Yo soy Tito. Emerita está en Hispania. Emerita es grande.'},
c2:{q:'Presenta a dos personas de una familia y di de quién son.', w:['fīlius','fīlia','māter','frāter'], m:'Tullia fīlia Lūciī est. Titus frāter Tulliae est.', es:'Tulia es hija de Lucio. Tito es hermano de Tulia.'},
c3:{q:'¿Quién ve, busca o llama a quién en tu casa? Escribe dos oraciones.', w:['videt','quaerit','vocat','-am / -um'], m:'Flāvia Titum quaerit. Puer canem videt.', es:'Flavia busca a Tito. El niño ve al perro.'},
c4:{q:'Cuenta adónde va alguien y con quién.', w:['ad forum','in templum','cum','ambulat'], m:'Titus cum patre ad forum ambulat. Canis in templum currit.', es:'Tito camina con su padre al foro. El perro corre al templo.'},
c5:{q:'Escribe dos órdenes de un maestro y la respuesta de un alumno.', w:['audī','surge','scrībe','nōn dormiō'], m:'Surge, Quīnte! Audī et scrībe! Ego nōn dormiō, magister.', es:'¡Levántate, Quinto! ¡Escucha y escribe! Yo no duermo, maestro.'},
c6:{q:'Di qué hacen «nosotros» y «ellos» en el teatro.', w:['sedēmus','vidēmus','rīdent','clāmant'], m:'Nōs in theātrō sedēmus et fābulam vidēmus. Spectātōrēs rīdent.', es:'Nosotros estamos sentados en el teatro y vemos la obra. Los espectadores ríen.'},
c7:{q:'Tienes invitados: ¿a quién le das qué?', w:['dat','dō','amīcō','vīnum','aquam'], m:'Ego amīcō pānem dō. Flāvia Caeciliae aquam dat.', es:'Yo le doy pan al amigo. Flavia le da agua a Cecilia.'},
c8:{q:'Describe a un amigo con hic, ille o is, y di de quién es algo.', w:['hic','ille','suus','eius'], m:'Hic puer amīcus meus est. Vestīmenta eius pulchra sunt.', es:'Este niño es mi amigo. Su ropa es bonita.'},
c9:{q:'Describe a un soldado: qué lleva y cómo es.', w:['mīles','gladium','scūtum','fortis'], m:'Mīles fortis est. Gladium et scūtum habet.', es:'El soldado es valiente. Tiene espada y escudo.'},
c10:{q:'¿Qué hacías ayer? ¿Qué harás mañana?', w:['herī','-bam','crās','-bō'], m:'Herī domī labōrābam. Crās cum amīcīs ambulābō.', es:'Ayer trabajaba en casa. Mañana pasearé con mis amigos.'},
c11:{q:'Cuenta en tres verbos algo que te pasó, al estilo de César.', w:['vēnī','vīdī','-ī','-istī'], m:'Ferōcem quaesīvī. Per urbem ambulāvī. Canem meum vīdī!', es:'Busqué a Ferox. Caminé por la ciudad. ¡Vi a mi perro!'},
c12:{q:'Describe algo del mercado con quī, quae o quod.', w:['quī','quae','quod','vēndit'], m:'Vir quī piscem vēndit magnā vōce clāmat.', es:'El hombre que vende pescado grita en voz alta.'},
c13:{q:'¿Qué habías hecho antes de llegar? Usa el pluscuamperfecto.', w:['iam','-erat','-eram','vēnit'], m:'Cum Titus vēnit, pater iam labōrāverat.', es:'Cuando llegó Tito, su padre ya había trabajado.'},
c14:{q:'Explica qué se hace en un taller. Usa la pasiva.', w:['fit / fīunt','-tur','-ntur','ā Lūciō'], m:'In officīnā lucernae fīunt. Lucernae ā Lūciō portantur.', es:'En el taller se hacen lámparas. Las lámparas son llevadas por Lucio.'},
c15:{q:'Compara a dos personas, equipos o animales.', w:['-ior','quam','-issimus'], m:'Equus celerior est quam canis. Hic equus celerrimus est.', es:'El caballo es más rápido que el perro. Este caballo es el más rápido.'},
c16:{q:'Escribe el comienzo de una fábula con dos animales.', w:['lupus','agnus','ōlim','inquit'], m:'Ōlim lupus agnum vīdit. «Quid facis?» inquit lupus.', es:'Un día un lobo vio a un cordero. «¿Qué haces?», dijo el lobo.'},
c17:{q:'Escribe una carta de tres líneas con saludo y despedida.', w:['salūtem dīcit','sī valēs','valē'], m:'Titus Quīntō salūtem dīcit. Sī valēs, bene est; ego valeō. Valē!', es:'Tito saluda a Quinto. Si estás bien, me alegro; yo estoy bien. ¡Adiós!'},
c18:{q:'¿Qué pides y para qué? Usa ut o nē.', w:['ut','nē','ōrō','timeō'], m:'Ōrō tē ut mē audiās. Labōrō ut discam.', es:'Te ruego que me escuches. Trabajo para aprender.'},
c19:{q:'Cuenta qué pasó cuando llegó alguien importante. Usa cum.', w:['cum','venīret','tacēbant'], m:'Cum imperātor venīret, omnēs tacēbant.', es:'Cuando llegaba el emperador, todos callaban.'},
c20:{q:'¿Qué dices, crees u oyes sobre otra persona?', w:['dīcō','putō','audiō','esse'], m:'Dīcō Titum bonum discipulum esse.', es:'Digo que Tito es un buen estudiante.'},
c21:{q:'Empieza una frase con un ablativo absoluto.', w:['hīs verbīs dictīs','labōre factō','imperātōre veniente'], m:'Hīs verbīs dictīs, Titus abiit.', es:'Dichas estas palabras, Tito se fue.'},
c22:{q:'Escribe una promesa. Usa un verbo deponente.', w:['loquor','sequor','polliceor','numquam'], m:'Numquam amīcum meum relinquam. Amīcum semper sequor.', es:'Nunca abandonaré a mi amigo. Siempre sigo a mi amigo.'},
c23:{q:'¿Qué hay que hacer para que haya justicia?', w:['-ndum est','lēgēs','servandae sunt'], m:'Lēgēs servandae sunt. Vēritās dīcenda est.', es:'Hay que guardar las leyes. Hay que decir la verdad.'},
c24:{q:'¿Qué harías si fueras emperador o emperatriz?', w:['sī','essem','-rem'], m:'Sī imperātor essem, multās scholās aedificārem.', es:'Si fuera emperador, construiría muchas escuelas.'},
c25:{q:'Haz una pregunta retórica a alguien que abusa del poder.', w:['quō ūsque','cūr','nōnne'], m:'Quō ūsque patientiā nostrā ūtēris? Cūr lēgēs nōn servās?', es:'¿Hasta cuándo usarás nuestra paciencia? ¿Por qué no respetas las leyes?'},
c26:{q:'Escribe dos sentimientos opuestos sobre algo que quieres.', w:['amō','ōdī','et','sed'], m:'Urbem meam amō, sed clāmōrem ōdī.', es:'Amo mi ciudad, pero odio el ruido.'},
c27:{q:'Anuncia en una línea la historia que vas a cantar.', w:['canō','virum','fēminam','quae'], m:'Fēminam canō quae prīma maria vīdit.', es:'Canto a la mujer que vio primero los mares.'},
c28:{q:'Da un consejo de moderación, como el de Dédalo.', w:['mediā viā','nōlī','nec nimis'], m:'Mediā viā ī, mī fīlī. Nōlī nimis altē volāre.', es:'Ve por el camino del medio, hijo mío. No vueles demasiado alto.'},
c29:{q:'Escribe tu propio «carpe diem».', w:['hodiē','incipe','nē','crās'], m:'Hodiē incipe! Nōlī dīcere: «crās faciam».', es:'¡Empieza hoy! No digas: «lo haré mañana».'},
c30:{q:'Defiende la dignidad de alguien despreciado, como Séneca.', w:['homō est','servus','amīcus','immō'], m:'«Servus est.» Immō homō est. Immō amīcus est.', es:'«Es un esclavo.» No: es un ser humano. No: es un amigo.'},
c31:{q:'¿Qué busca tu corazón? Escríbelo.', w:['cor','quaerit','inquiētum','dōnec'], m:'Cor meum inquiētum est. Vēritātem quaerō.', es:'Mi corazón está inquieto. Busco la verdad.'},
c32:{q:'Escribe un argumento de dos pasos con ergō.', w:['omne','quod','ergō'], m:'Omnis homō quaerit. Ego homō sum. Ergō ego quaerō.', es:'Todo ser humano busca. Yo soy un ser humano. Luego, yo busco.'}
};
})(window.LUCERNA = window.LUCERNA || {});
