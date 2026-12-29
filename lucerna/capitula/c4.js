/* Lucerna · Capitulum IV «In forō» · Gradus I · contenido original (método natural). */
(function (L) {
  const STORY = [
    {w:'N', la:'Hodiē Lūcius et Titus ad forum ambulant.', es:'Hoy Lucio y Tito caminan hacia el foro.', pic:'forum', gl:['hodiē = hōc diē', 'ad forum: ⇨ forum']},
    {w:'N', la:'Lūcius lucernās in sportā portat. Ferōx cum Titō ambulat.', es:'Lucio lleva las lámparas en una cesta. Ferox camina con Tito.', pic:'via', gl:['sporta 🧺', 'cum Titō: Titus et Ferōx']},
    {w:'N', la:'Per viam ambulant, prope pontem, inter tabernās.', es:'Caminan por la calle, cerca del puente, entre las tiendas.', pic:'via', gl:['per viam ⇢', 'prope ↔ procul', 'inter: ▯ ● ▯']},
    {w:'N', la:'Ecce forum! In forō sunt templum, basilica et cūria.', es:'¡Mira el foro! En el foro hay un templo, una basílica y la curia.', pic:'forum', gl:['ad forum (quō?) ↔ in forō (ubi?)']},
    {w:'N', la:'Ante templum est statua Augustī.', es:'Delante del templo hay una estatua de Augusto.', pic:'forum', gl:['ante ↔ post']},
    {w:'T', la:'Pater, quis est vir in statuā?', es:'Padre, ¿quién es el hombre de la estatua?', pic:'puer', gl:['in statuā (ubi?)']},
    {w:'L', la:'Augustus est, prīmus imperātor Rōmānōrum. Ēmerita urbs Augustī est.', es:'Es Augusto, el primer emperador de los romanos. Emerita es la ciudad de Augusto.', pic:'imperator', gl:['prīmus: I', 'imperātor: Augustus, Hadriānus']},
    {w:'N', la:'Lūcius sportam ante basilicam pōnit et lucernās vēndit.', es:'Lucio pone la cesta delante de la basílica y vende las lámparas.', pic:'mercatus', gl:['pōnit ⇩', 'vēndit ↔ emit']},
    {w:'N', la:'Multī hominēs ad Lūcium veniunt et lucernās emunt.', es:'Muchas personas vienen hacia Lucio y compran lámparas.', pic:'mercatus', gl:['veniunt ⇨ Lūcium', 'emunt ↔ vēndunt']},
    {w:'N', la:'Subitō Ferōx ā Titō fugit! Ferōx sine Titō per forum currit.', es:'¡De repente Ferox se escapa de Tito! Ferox corre por el foro sin Tito.', pic:'canis', gl:['ā Titō ⇦', 'sine ↔ cum']},
    {w:'U', la:'Ecce! Ferōx in templum currit!', es:'¡Mira! ¡Ferox corre dentro del templo!', pic:'forum', gl:['in templum (quō?) ⇨ ▯', 'in templō (ubi?) ▣']},
    {w:'N', la:'Titus post Ferōcem currit et canem ē templō trahit.', es:'Tito corre detrás de Ferox y saca al perro del templo.', pic:'puer', gl:['post: ● ⇦ ●', 'ē templō ⇦ ▯']},
    {w:'L', la:'Canēs in templō nōn sunt! Sed Ferōx deōs quoque amat.', es:'¡Los perros no van en el templo! Pero Ferox también ama a los dioses.', pic:'vir', gl:['deus, deī: Iuppiter, Diāna']},
    {w:'N', la:'Post merīdiem Lūcius, Titus et Ferōx ē forō domum ambulant.', es:'Por la tarde Lucio, Tito y Ferox vuelven a casa caminando desde el foro.', pic:'via', gl:['merīdiēs: hōra XII', 'domum (quō?) = ad domum']},
    {w:'N', la:'Sporta vacua est: nūlla lucerna in sportā est.', es:'La cesta está vacía: no queda ninguna lámpara en la cesta.', pic:'mercatus', gl:['vacuus ↔ plēnus', 'nūlla ↔ multae']}
  ];

  const VOCAB = {
    hodie:{la:'hodiē', def:'hōc diē, nunc', es:'hoy', rad:'hoy'},
    ad:{la:'ad (+ acc.)', def:'ad forum: ⇨', es:'hacia, a', rad:'a, adjunto'},
    forum:{la:'forum, -ī n.', def:'in forō sunt templum, basilica, cūria', es:'foro, plaza pública', pic:'forum', rad:'foro, forense, fuero'},
    ambulo:{la:'ambulō, ambulāre, ambulāvī, ambulātum', def:'pedibus it 🚶', es:'caminar, pasear', rad:'ambulante, ambulancia, deambular'},
    sporta:{la:'sporta, -ae f.', def:'🧺', es:'cesta', pic:'mercatus', rad:'espuerta'},
    porto:{la:'portō, portāre, portāvī, portātum', def:'Lūcius sportam portat', es:'llevar, cargar', rad:'portar, transporte, aportar'},
    per:{la:'per (+ acc.)', def:'per viam ⇢', es:'por, a través de', rad:'por'},
    prope:{la:'prope (+ acc.)', def:'prope ↔ procul', es:'cerca de', rad:'propincuo, próximo (de proximus)'},
    procul:{la:'procul', def:'procul ↔ prope', es:'lejos'},
    inter:{la:'inter (+ acc.)', def:'inter tabernās: ▯ ● ▯', es:'entre', rad:'entre, intermedio, internacional'},
    templum:{la:'templum, -ī n.', def:'domus deōrum', es:'templo', pic:'forum', rad:'templo, contemplar'},
    basilica:{la:'basilica, -ae f.', def:'aedificium in forō: ibi iūdicēs iūs dīcunt', es:'basílica (edificio de juicios y negocios)', pic:'forum', rad:'basílica'},
    curia:{la:'cūria, -ae f.', def:'ubi senātōrēs conveniunt', es:'curia (sede del consejo de la ciudad)', pic:'forum', rad:'curia, curial'},
    ante:{la:'ante (+ acc.)', def:'ante ↔ post', es:'delante de, antes de', rad:'ante, anterior, antes'},
    post:{la:'post (+ acc.)', def:'post ↔ ante', es:'detrás de, después de', rad:'posterior, póstumo, postergar'},
    statua:{la:'statua, -ae f.', def:'Augustus in statuā', es:'estatua', pic:'imperator', rad:'estatua, estatuto'},
    augustus:{la:'Augustus, -ī m.', def:'prīmus imperātor', es:'Augusto (63 a. C. – 14 d. C.)', pic:'imperator', rad:'agosto, augusto'},
    primus:{la:'prīmus, -a, -um', def:'I: prīmus, II: secundus', es:'primero', rad:'primero, primario, primicia'},
    imperator:{la:'imperātor, imperātōris m.', def:'Augustus, Hadriānus', es:'emperador; general victorioso', pic:'imperator', rad:'emperador, imperio, imperativo'},
    pono:{la:'pōnō, pōnere, posuī, positum', def:'⇩', es:'poner', rad:'poner, posición, componer'},
    vendo:{la:'vēndō, vēndere, vēndidī, vēnditum', def:'vēndit ↔ emit', es:'vender', rad:'vender, venta'},
    venio:{la:'veniō, venīre, vēnī, ventum', def:'⇨ ●', es:'venir', rad:'venir, convenio, aventura'},
    emo:{la:'emō, emere, ēmī, ēmptum', def:'emit ↔ vēndit', es:'comprar', rad:'redimir, exento'},
    subito:{la:'subitō', def:'⚡', es:'de repente', rad:'súbito'},
    ex:{la:'ē, ex (+ abl.)', def:'ē templō ⇦', es:'de, desde (desde dentro)', f:'e ex', rad:'ex-, exterior'},
    sine:{la:'sine (+ abl.)', def:'sine ↔ cum', es:'sin', rad:'sin, sinecura'},
    curro:{la:'currō, currere, cucurrī, cursum', def:'🏃', es:'correr', rad:'correr, curso, corriente'},
    traho:{la:'trahō, trahere, trāxī, tractum', def:'⇦ 🐕', es:'arrastrar, tirar de', rad:'traer, tracción, tractor'},
    deus:{la:'deus, -ī m.', def:'Iuppiter, Mārs, Diāna: deī', es:'dios', f:'dei di dii deorum deum deis dis diis deos', rad:'dios, deidad, divino'},
    meridies:{la:'merīdiēs, -ēī m.', def:'hōra XII', es:'mediodía', rad:'meridiano, meridional'},
    vacuus:{la:'vacuus, -a, -um', def:'vacuus ↔ plēnus', es:'vacío', pic:'mercatus', rad:'vacuo, vacuna, vacante'},
    plenus:{la:'plēnus, -a, -um', def:'plēnus ↔ vacuus', es:'lleno', rad:'lleno, pleno, plenitud'},
    nullus:{la:'nūllus, -a, -um', def:'nūllus ↔ multī', es:'ninguno', f:'nullius nulli', rad:'nulo, anular'},
    quo:{la:'quō?', def:'quō? — ad forum, in templum', es:'¿adónde?'},
    unde:{la:'unde?', def:'unde? — ē forō, ā Titō', es:'¿de dónde?'},
    ira:{la:'īra, -ae f.', def:'😠', es:'ira, enojo', rad:'ira, irascible'},
    studium:{la:'studium, -iī n.', def:'amor, cūra', es:'afán, pasión, preferencia; estudio', rad:'estudio, estudiante, estudioso'},
    de:{la:'dē (+ abl.)', def:'dē templō: ⇩ ⇦; dē Augustō: dē rē', es:'de, desde arriba; acerca de', rad:'de'}
  };

  const LESSON = [
    {t:'story', step:0, note:['El foro de Emerita','El foro era el corazón de la ciudad: templos, basílica (tribunal y mercado cubierto) y curia (consejo municipal). En Mérida se conservan el templo llamado «de Diana» y parte del foro provincial.']},
    {t:'mc', step:1, kick:'Intellege · responde en latín', q:'Quō Lūcius et Titus ambulant?', o:['Ad forum ambulant.','In culīnam ambulant.','Ad pontem ambulant.'], a:0, ex:'«Hodiē Lūcius et Titus ad forum ambulant.» Pasan cerca del puente, pero van al foro.', note:['Preguntas de lugar','Quō? (¿adónde?) pide un movimiento; ubi? (¿dónde?), un lugar fijo.']},
    {t:'mc', step:1, listen:1, kick:'Intellege · escucha', q:'Quis est vir in statuā?', o:['Augustus, prīmus imperātor Rōmānōrum.','Lūcius, pater Titī et Tulliae.','Mārcus, mīles Rōmānus et patruus.'], a:0, ex:'Augusto fundó Emerita Augusta hacia el 25 a. C. para los soldados licenciados (ēmeritī) de sus guerras en Hispania.', note:['Historia de la ciudad','Ēmerita viene de ēmeritus, «soldado que terminó su servicio». De ahí también «profesor emérito».']},
    {t:'mc', step:1, kick:'Intellege', q:'Quid Lūcius in forō facit?', o:['Lucernās vēndit.','Lucernās emit.','In templō dormit.'], a:0, ex:'Lucio vende (vēndit) y la gente compra (emunt).', note:['Antónimos','Vēndere y emere son contrarios; el contexto los aclara.']},
    {t:'mc', step:1, kick:'Intellege', q:'Estne sporta plēna post merīdiem?', o:['Minimē! Sporta vacua est.','Itā, sporta plēna est.'], a:0, ex:'Lucio vendió todas las lámparas: la cesta está vacía.', note:['Inferencia','Hay que deducir que la venta fue buena: el texto no lo dice con esas palabras.']},
    {t:'grammar', step:2, kick:'Invenī · descubre la regla', q:'Mira las preposiciones y las terminaciones. ¿Qué diferencia hay entre las dos columnas?', ex2:[['ad for<b>um</b> ambulant','in for<b>ō</b> sunt'],['in templ<b>um</b> currit','ē templ<b>ō</b> trahit'],['per vi<b>am</b> ambulant','cum Tit<b>ō</b> ambulat'],['ante basilic<b>am</b>','sine Tit<b>ō</b>']], o:['Unas preposiciones piden acusativo (-am, -um) y otras piden una forma nueva en -ā, -ō: el ablativo.','Todas las preposiciones piden acusativo (-am, -um); la otra forma es solo el plural de cada palabra.','La terminación depende del género: los masculinos van en acusativo y los femeninos, en ablativo.'], a:0, ex:'Ad, per, ante, post, prope e inter van con acusativo; cum, sine, ē/ex, ā/ab y dē, con ablativo. In va con los dos: in forum, «hacia dentro del foro»; in forō, «en el foro».', note:['Régimen preposicional','Cada preposición pide su caso. El español perdió los casos y solo conserva la preposición.']},
    {t:'rule', r:0, step:2, note:['El ablativo','En la 1.ª declinación el ablativo se distingue del nominativo por la a larga: Tullia (nom.) / Tulliā (abl.). Por eso los macrones importan.']},
    {t:'rule', r:1, step:2, note:['In con dos casos','La diferencia entre in + acusativo (movimiento hacia) e in + ablativo (lugar) es el error más común. Las preguntas quō? y ubi? ayudan a decidir.']},
    {t:'cloze', step:3, kick:'Exercē · terminaciones', text:'Lūcius ad for___ ambulat.', o:['um','ō','ī'], a:0, ex:'Ad pide acusativo: ad forum.', note:['Ad + acusativo','Movimiento hacia un lugar.']},
    {t:'cloze', step:3, kick:'Exercē · terminaciones', text:'Statua in for___ est.', o:['ō','um','a'], a:0, ex:'Ubi? Un lugar fijo: in + ablativo, in forō.', note:['In + ablativo','Lugar donde se está.']},
    {t:'cloze', step:3, kick:'Exercē · terminaciones', text:'Ferōx cum Tit___ ambulat.', o:['ō','um','us'], a:0, ex:'Cum pide ablativo: cum Titō.', note:['Compañía','Cum + ablativo = «con».']},
    {t:'cloze', step:3, kick:'Exercē · terminaciones', text:'Lucernae in sport___ sunt.', o:['ā','am','ae'], a:0, ex:'Ubi? in sportā, ablativo con a larga.', note:['La a larga','Sportā (abl.) y sporta (nom.) solo se distinguen por la cantidad de la vocal.']},
    {t:'cloze', step:3, kick:'Exercē · terminaciones', text:'Ferōx in templ___ currit.', o:['um','ō'], a:0, ex:'Quō? Ferox entra: in templum, con acusativo. Una vez dentro, está in templō.', note:['Movimiento hacia dentro','In + acusativo = «hacia dentro de».']},
    {t:'pairs', step:3, kick:'Exercē · contrāria', q:'Une cada preposición con su contraria.', pairs:[['ante','post'],['cum','sine'],['ad forum','ē forō'],['prope','procul']], note:['Pares de opuestos','Aprender las preposiciones por parejas reduce la confusión.']},
    {t:'mc', step:3, kick:'Exercē · quaestiōnēs', lat:1, q:'Unde Titus canem trahit?', o:['Ē templō.','In templum.','Ad templum.'], a:0, ex:'Unde? (¿de dónde?) pide el punto de partida: ē templō.', note:['Ubi, quō, unde','Tres preguntas, tres relaciones con el espacio: estar, ir, venir.']},
    {t:'build', step:3, kick:'Exercē · respōnsa', q:'Ubi est statua Augustī?', words:['Statua','ante','templum','est','templō','sunt'], ans:['Statua','ante','templum','est'], ex:'Statua ante templum est. Ante pide acusativo, aunque no haya movimiento.', note:['Ante + acusativo','Ante, post, prope e inter piden acusativo también para lugares fijos.']},
    {t:'build', step:3, kick:'Exercē · respōnsa', q:'Cum quō Ferōx ambulat?', words:['Ferōx','cum','Titō','ambulat','Titum','ad'], ans:['Ferōx','cum','Titō','ambulat'], ex:'Ferōx cum Titō ambulat.', note:['Cum quō?','La pregunta ya indica el caso: cum + ablativo.']},
    {t:'talk', w:'T', step:4, note:['Guía del foro','Tito hace de guía por el foro. Responder con preposiciones exige pensar en el caso.'], turns:[
      {c:'Salvē! Ego Titus sum. Ubi sumus?', es:'¡Hola! Soy Tito. ¿Dónde estamos?', o:['In forō Ēmeritae sumus.','Ad forum sumus.'], a:0, ex:'Ubi? in + ablativo: in forō. («Sumus» es «estamos»: lo verás en el Capítulo V.)'},
      {c:'Quid est ante templum?', es:'¿Qué hay delante del templo?', o:['Statua Augustī est.','Sporta vacua est.'], a:0, ex:'La estatua de Augusto.'},
      {c:'Quō Ferōx currit?', es:'¿Adónde corre Ferox?', o:['In templum currit.','In templō currit.'], a:0, ex:'Quō? movimiento: in templum.'},
      {c:'Optimē! Valē!', es:'¡Muy bien! ¡Adiós!', o:['Valē, Tite!'], a:0, ex:'Tite es el vocativo de Titus: lo verás en el Capítulo V.'}
    ]},
    {t:'pics', step:5, kick:'Repete · tesserae', note:['Repaso intercalado','Palabras de los cuatro capítulos.'], items:[['forum',['forum','domus','hortus']],['imperator',['imperator','miles','puer']],['sporta',['sporta','lucerna','statua']],['atrium',['atrium','templum','culina']]]},
    {t:'mc', step:6, kick:'Cōgitā · rādīcēs', q:'De forum vienen «foro» y «forense». ¿Qué palabra jurídica española, patrimonial, salió también de forum?', o:['fuero','fuerza','fuente'], a:0, ex:'forum › fuero: la o breve tónica diptonga en ue, como pontem › puente. Los fueros medievales eran derechos de una ciudad; el «fuero» de un juez es su competencia.', note:['Ruta del derecho','Conecta con el derecho colombiano: «fuero» aparece en la Constitución (fuero militar, fuero de los congresistas).']},
    {t:'mc', step:6, kick:'Cōgitā · rādīcēs', q:'Ēmerita viene de ēmeritus. ¿Quién era un ēmeritus?', o:['Un soldado que terminó su servicio con honor.','Un esclavo que compró su libertad con ahorros.','Un comerciante que llegó a gobernar la ciudad.'], a:0, ex:'Ē-meritus, «el que ya lo ganó todo»: el veterano licenciado. Hoy un profesor emérito conserva su título después de retirarse.', note:['Historia viva','La ciudad se fundó para veteranos de las legiones V Alaudae y X Gemina.']},
    {t:'sent', step:6, note:['Sententia antiqua','Tácito promete escribir sobre Augusto «sin ira y sin parcialidad»: un ideal del historiador y del juez. Sine pide ablativo.']},
    {t:'cando', step:6, note:['Autoevaluación','Distinguir ubi? y quō? es el objetivo central del capítulo.']}
  ];

  const RULES = [
    {title:'El ablativo', rows:[['','nominativo','ablativo sg.','ablativo pl.'],['1.ª (-a)','via, sporta','viā, sportā','viīs, sportīs'],['2.ª (-us, -um)','Titus, forum','Titō, forō','Titīs, forīs'],['3.ª','pōns, Ferōx','ponte, Ferōce','pontibus']],
      es:['El ablativo indica lugar donde, compañía, separación, instrumento y más.','Con preposición casi siempre: in forō, cum Titō, ē templō, sine Titō.','En la 1.ª declinación solo la vocal larga distingue viā (abl.) de via (nom.).']},
    {title:'Preposiciones y su caso', rows:[['con acusativo','con ablativo'],['ad: hacia','ā, ab: desde (lado de)'],['per: por, a través','ē, ex: desde (dentro de)'],['ante: delante de','cum: con'],['post: detrás de','sine: sin'],['prope: cerca de','dē: desde arriba; acerca de'],['inter: entre','in: en (ubi?)'],['in: hacia dentro (quō?)','']],
      es:['Ubi? (¿dónde?) → in + ablativo: in forō.','Quō? (¿adónde?) → ad o in + acusativo: ad forum, in templum.','Unde? (¿de dónde?) → ā, ē, dē + ablativo: ē templō.','Domum (sin preposición) = «a casa».']}
  ];
  const SENT = {la:'Sine īrā et studiō.', es:'Sin ira y sin parcialidad.', src:'Tácito, Anales I, 1 (hacia 116 d. C.)', know:['sine','ira','studium'], ask:'Tácito promete contar la historia de Augusto sin enojo ni favoritismo. ¿Es posible ser imparcial? ¿Quién más debería trabajar «sine īrā et studiō»?'};
  const CANDO = ['Ya distingo ubi?, quō? y unde?','Ya uso preposiciones con acusativo (ad forum) y con ablativo (in forō, cum Titō).','Ya reconozco el ablativo por la vocal larga (-ā, -ō).','Ya nombro los edificios del foro romano.'];
  const MOSAIC = ['hodie','ad','forum','ambulo','sporta','porto','per','prope','inter','templum','basilica','curia','ante','post','statua','imperator','vendo','venio','emo','ex','sine','curro','vacuus','plenus'];

  L.addChapter({key:'c4', order:4, gradus:1, n:'IV', title:'In forō', desc:'Lucio vende lámparas en el foro y Ferox se mete en el templo. Preposiciones con acusativo y ablativo.',
    story:STORY, vocab:VOCAB, lesson:LESSON, rules:RULES, sent:SENT, cando:CANDO, mosaic:MOSAIC,
    end:'Ya sabes moverte por la ciudad en latín. En el Capítulo V Tito va a la escuela y aprenderás a hablarle a alguien: Salvē, magister! Venī, Tite!'});
})(window.LUCERNA);
