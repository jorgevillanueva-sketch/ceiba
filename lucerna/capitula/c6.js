/* Lucerna · Capitulum VI «Theātrum» · Gradus I · contenido original (método natural). */
(function (L) {
  const STORY = [
    {w:'N', la:'Hodiē fēriae sunt. Tōta familia ad theātrum ambulat.', es:'Hoy es día de fiesta. Toda la familia camina hacia el teatro.', pic:'theatrum', gl:['fēriae: diēs fēstī, sine labōre', 'tōtus ↔ pars']},
    {w:'N', la:'Theātrum Ēmeritae magnum et pulchrum est: multī hominēs in theātrō sedent.', es:'El teatro de Emerita es grande y hermoso: muchas personas están sentadas en el teatro.', pic:'theatrum', gl:['sedent ⑁⑁⑁']},
    {w:'F', la:'Tullia, quid vidēs?', es:'Tulia, ¿qué ves?', pic:'femina', gl:['vidēs = tū vidēs']},
    {w:'U', la:'Videō scaenam et columnās! Quis in scaenā stat?', es:'¡Veo el escenario y las columnas! ¿Quién está de pie en el escenario?', pic:'theatrum', gl:['scaena: ibi āctōrēs', 'columna ▮', 'stat ↔ sedet']},
    {w:'C', la:'Āctōrēs in scaenā stant. Āctōrēs persōnās gerunt.', es:'Los actores están en el escenario. Los actores llevan máscaras.', pic:'fabula', gl:['āctor: fābulam agit', 'persōna 🎭', 'gerunt: in capite habent']},
    {w:'T', la:'Cūr āctōrēs persōnās gerunt?', es:'¿Por qué los actores llevan máscaras?', pic:'puer', gl:['cūr? — quia…']},
    {w:'C', la:'Quia persōna dēmōnstrat quis est: persōna servī rīdet, persōna senis trīstis est.', es:'Porque la máscara muestra quién es: la máscara del esclavo se ríe, la del anciano está triste.', pic:'fabula', gl:['senex, senis: vir antīquus', 'trīstis ↔ laetus']},
    {w:'N', la:'Fābula incipit. Servus callidus pecūniam dominī capit et per scaenam currit.', es:'Empieza la obra. Un esclavo astuto toma el dinero de su amo y corre por el escenario.', pic:'fabula', gl:['incipit: initium est', 'callidus ≈ astūtus', 'pecūnia 🪙']},
    {w:'N', la:'Spectātōrēs rīdent et clāmant.', es:'Los espectadores se ríen y gritan.', pic:'theatrum', gl:['spectātor: spectat 👁']},
    {w:'A', la:'Ego nōn audiō! Quid dīcit servus?', es:'¡Yo no oigo! ¿Qué dice el esclavo?', pic:'avia', gl:['audiō = ego audiō', 'dīcit 🗣']},
    {w:'U', la:'Avia, servus dīcit: «Ego dominum meum nōn timeō!»', es:'Abuela, el esclavo dice: «¡Yo no le tengo miedo a mi amo!»', pic:'puella', gl:['timeō 😨']},
    {w:'N', la:'Tum dominus venit et servum capit. Spectātōrēs plaudunt.', es:'Entonces llega el amo y atrapa al esclavo. Los espectadores aplauden.', pic:'fabula', gl:['tum = deinde', 'plaudunt 👏']},
    {w:'N', la:'In fīne fābulae āctor clāmat: «Valēte et plaudite!»', es:'Al final de la obra el actor grita: «¡Adiós y aplaudan!»', pic:'fabula', gl:['fīnis ↔ initium']},
    {w:'L', la:'Amātisne fābulam, līberī?', es:'¿Les gustó la obra, niños?', pic:'vir', gl:['amātis = vōs amātis']},
    {w:'T', la:'Amāmus! Crās quoque venīmus!', es:'¡Nos encantó! ¡Mañana venimos también!', pic:'puer', gl:['crās: post hodiē', 'venīmus = nōs venīmus']}
  ];

  const VOCAB = {
    feriae:{la:'fēriae, -ārum f. pl.', def:'diēs fēstī, sine labōre', es:'días de fiesta, vacaciones', rad:'feria, feriado'},
    totus:{la:'tōtus, -a, -um', def:'tōtus ↔ pars', es:'todo, entero', f:'totius toti', rad:'todo, total'},
    theatrum:{la:'theātrum, -ī n.', def:'ibi fābulae aguntur', es:'teatro', pic:'theatrum', rad:'teatro, teatral'},
    scaena:{la:'scaena, -ae f.', def:'ibi āctōrēs stant', es:'escenario', pic:'theatrum', rad:'escena, escenario'},
    columna:{la:'columna, -ae f.', def:'▮', es:'columna', pic:'theatrum', rad:'columna'},
    sto:{la:'stō, stāre, stetī, statum', def:'stat ↔ sedet', es:'estar de pie', rad:'estar, estatua, estable'},
    actor:{la:'āctor, āctōris m.', def:'fābulam agit', es:'actor', pic:'fabula', rad:'actor, acción'},
    persona:{la:'persōna, -ae f.', def:'🎭 āctor in capite gerit', es:'máscara (de teatro); papel; persona', pic:'fabula', rad:'persona, personaje, personal'},
    gero:{la:'gerō, gerere, gessī, gestum', def:'in capite aut in corpore habet; agit', es:'llevar (puesto); hacer, dirigir', rad:'gestión, gesto, gerente'},
    demonstro:{la:'dēmōnstrō, dēmōnstrāre, dēmōnstrāvī, dēmōnstrātum', def:'☞ ostendit', es:'mostrar, demostrar', rad:'demostrar, demostración'},
    senex:{la:'senex, senis m.', def:'vir antīquus', es:'anciano', pic:'vir', rad:'senil, senado, señor'},
    tristis:{la:'trīstis, -e', def:'trīstis ↔ laetus', es:'triste', rad:'triste, tristeza'},
    laetus:{la:'laetus, -a, -um', def:'laetus ↔ trīstis', es:'alegre', rad:'Leticia (laetitia)'},
    fabula:{la:'fābula, -ae f.', def:'āctōrēs fābulam agunt; nārrātiō', es:'obra de teatro; cuento, fábula', pic:'fabula', rad:'fábula, habla, hablar, fabuloso'},
    incipio:{la:'incipiō, incipere, coepī, inceptum', def:'initium est', es:'empezar', rad:'incipiente'},
    callidus:{la:'callidus, -a, -um', def:'astūtus', es:'astuto, hábil', rad:'callido (culto)'},
    pecunia:{la:'pecūnia, -ae f.', def:'🪙', es:'dinero', rad:'pecuniario, peculio'},
    capio:{la:'capiō, capere, cēpī, captum', def:'manū tenet', es:'tomar, atrapar', rad:'capturar, capaz, cautivo'},
    spectator:{la:'spectātor, spectātōris m.', def:'spectat 👁', es:'espectador', pic:'theatrum', rad:'espectador, espectáculo'},
    dico:{la:'dīcō, dīcere, dīxī, dictum', def:'🗣', es:'decir', f:'dic', rad:'decir, dicción, diccionario, dictar'},
    timeo:{la:'timeō, timēre, timuī', def:'😨', es:'temer', rad:'temer, tímido, timorato'},
    tum:{la:'tum', def:'deinde', es:'entonces, luego'},
    plaudo:{la:'plaudō, plaudere, plausī, plausum', def:'👏', es:'aplaudir', rad:'aplauso, plausible'},
    finis:{la:'fīnis, fīnis m.', def:'fīnis ↔ initium', es:'final, límite', rad:'fin, final, confín, finito'},
    initium:{la:'initium, -iī n.', def:'initium ↔ fīnis', es:'comienzo', rad:'inicio, iniciar'},
    cras:{la:'crās', def:'post hodiē', es:'mañana', rad:'procrastinar'},
    caput:{la:'caput, capitis n.', def:'☺ in summō corpore', es:'cabeza', rad:'capital, capítulo, cabeza (de *capitia)'},
    quomodo:{la:'quōmodo', def:'quā ratiōne', es:'cómo, así como', rad:'como'},
    sic:{la:'sīc', def:'ita, hōc modō', es:'así', rad:'sí'},
    diu:{la:'diū', def:'longō tempore', es:'mucho tiempo', rad:'diuturno'},
    quam:{la:'quam', def:'quam diū? quam bene?', es:'cuán, qué tan; que (comparación)'},
    ago:{la:'agō, agere, ēgī, āctum', def:'facit, gerit; āctor fābulam agit', es:'hacer, actuar, llevar', rad:'actuar, acto, agente, agenda'},
    refert:{la:'rēfert, rēferre, rētulit', def:'magnī momentī est', es:'importa', rad:'(cf. referir, de referre)'}
  };

  const LESSON = [
    {t:'story', step:0, note:['El teatro de Emerita','El teatro romano de Mérida se construyó hacia el 16-15 a. C. bajo Agripa, yerno de Augusto, y todavía se usa cada verano para el Festival de Teatro Clásico. Las comedias de Plauto y Terencio terminaban pidiendo el aplauso: plaudite!']},
    {t:'mc', step:1, kick:'Intellege · responde en latín', q:'Cūr āctōrēs persōnās gerunt?', o:['Quia persōna dēmōnstrat quis est.','Quia āctōrēs trīstēs sunt.','Quia in scaenā dormiunt.'], a:0, ex:'La máscara mostraba el tipo de personaje: el esclavo listo, el anciano, el joven enamorado. Los espectadores lo reconocían de inmediato.', note:['La máscara y la persona','En latín persōna era la máscara del actor; luego, el papel; después, el ser humano con dignidad propia. Es un concepto central en Filosofía y en Derecho.']},
    {t:'mc', step:1, listen:1, kick:'Intellege · escucha', q:'Quid servus dīcit?', o:['«Ego dominum meum nōn timeō!»','«Ego pecūniam nōn habeō!»','«Valēte et plaudite!»'], a:0, ex:'El esclavo presume de no temer a su amo; un poco después el amo lo atrapa.', note:['Comedia romana','El esclavo astuto que engaña a su amo era el personaje favorito del público de Plauto.']},
    {t:'mc', step:1, kick:'Intellege', q:'Quid spectātōrēs in fīne faciunt?', o:['Plaudunt.','Dormiunt.','Fugiunt.'], a:0, ex:'«Spectātōrēs plaudunt.» El actor pide: «Valēte et plaudite!», como al final del Eunuco de Terencio.', note:['Fórmula final','Las comedias de Terencio terminan con «plaudite»: el teatro romano pedía la participación del público.']},
    {t:'grammar', step:2, kick:'Invenī · quattuor coniugātiōnēs', q:'Estos verbos aparecen en el relato. Mira el infinitivo (la forma en -re). ¿Cuántos grupos ves?', ex2:[['am<b>āre</b>, clām<b>āre</b>','am<b>ā</b>mus, clām<b>a</b>nt'],['vid<b>ēre</b>, tim<b>ēre</b>','vid<b>ē</b>s, tim<b>e</b>ō'],['dīc<b>ere</b>, ger<b>ere</b>','dīc<b>i</b>t, ger<b>u</b>nt'],['aud<b>īre</b>, ven<b>īre</b>','aud<b>i</b>ō, ven<b>ī</b>mus']], o:['Cuatro grupos, según la vocal antes de -re: ā, ē, e breve e ī.','Dos grupos, según la persona: verbos en -ō y verbos en -s.','Tres grupos, como en español: verbos en -ar, en -er y en -ir.'], a:0, ex:'Son las cuatro conjugaciones. El español conserva tres: -ar (amar), -er (ver, decir) e -ir (oír, venir). La 2.ª y la 3.ª latinas se juntaron en -er.', note:['Clasificar para predecir','Saber la conjugación permite conjugar cualquier verbo nuevo. Por eso el diccionario da el infinitivo.']},
    {t:'rule', r:0, step:2, note:['Presente de las cuatro conjugaciones','Hay un grupo mixto, como capiō, capere, que se conjuga como la 3.ª pero conserva la i en algunas formas (capiō, capiunt).']},
    {t:'cloze', step:3, kick:'Exercē · coniugātiō', text:'Nōs fābulam amā___.', o:['mus','tis','nt'], a:0, ex:'Nōs → amāmus.', note:['1.ª conjugación','Vocal ā en casi todas las formas.']},
    {t:'cloze', step:3, kick:'Exercē · coniugātiō', text:'Tū scaenam vidē___.', o:['s','t','ō'], a:0, ex:'Tū → vidēs.', note:['2.ª conjugación','Vocal ē larga.']},
    {t:'cloze', step:3, kick:'Exercē · coniugātiō', text:'Āctōrēs persōnās ger___.', o:['unt','ant','ent'], a:0, ex:'Gerere es de la 3.ª: gerunt. En la 3.ª, la tercera persona plural va en -unt.', note:['3.ª conjugación','La más irregular: dīcit, dīcimus, dīcunt.']},
    {t:'cloze', step:3, kick:'Exercē · coniugātiō', text:'Avia nōn aud___.', o:['it','at','et'], a:0, ex:'Audīre es de la 4.ª: audit.', note:['4.ª conjugación','Vocal ī: audiō, audīs, audit, audīmus, audītis, audiunt.']},
    {t:'mc', step:3, kick:'Exercē · coniugātiō', q:'¿De qué conjugación es «timēre»?', o:['2.ª conjugación, como vidēre','1.ª conjugación, como amāre','4.ª conjugación, como audīre'], a:0, ex:'Timēre tiene ē larga antes de -re: 2.ª conjugación, como vidēre.', note:['Identificar por el infinitivo','El infinitivo y su vocal son la clave.']},
    {t:'pairs', step:3, kick:'Exercē · coniugātiōnēs', q:'Une cada verbo con su conjugación.', pairs:[['clāmāre','1.ª'],['timēre','2.ª'],['dīcere','3.ª'],['venīre','4.ª']], note:['Clasificación','Agrupar verbos ayuda a ver el sistema.']},
    {t:'build', step:3, kick:'Exercē · respōnsa', q:'Quid āctōrēs gerunt?', words:['Āctōrēs','persōnās','gerunt','gerit','persōna'], ans:['Āctōrēs','persōnās','gerunt'], ex:'Āctōrēs persōnās gerunt.', note:['Sujeto plural','Āctōrēs pide gerunt.']},
    {t:'build', step:3, kick:'Exercē · respōnsa', q:'Quid vōs crās facitis, līberī?', words:['Crās','quoque','venīmus','veniunt','venītis'], ans:['Crās','quoque','venīmus'], ex:'Crās quoque venīmus.', note:['De vōs a nōs','Te preguntan «ustedes» y respondes «nosotros».']},
    {t:'talk', w:'C', step:4, note:['Charla a la salida del teatro','Nicias pregunta qué te pareció la obra. Se practican las cuatro conjugaciones en primera persona.'], turns:[
      {c:'Salvē! Amāsne fābulam?', es:'¡Hola! ¿Te gustó la obra?', o:['Itā, fābulam amō!','Fābulam amant.'], a:0, ex:'Amās (tú) → amō (yo).'},
      {c:'Quid in scaenā vidēs?', es:'¿Qué ves en el escenario?', o:['Āctōrēs et columnās videō.','Āctōrēs vident.'], a:0, ex:'Vidēs → videō.'},
      {c:'Audīsne spectātōrēs?', es:'¿Oyes a los espectadores?', o:['Itā, spectātōrēs audiō: plaudunt!','Spectātōrēs audit.'], a:0, ex:'Audīs → audiō.'},
      {c:'Valē et plaude!', es:'¡Adiós y aplaude!', o:['Plaudō! Valē, Nīciā!'], a:0, ex:'Nīciās tiene vocativo Nīciā.'}
    ]},
    {t:'pics', step:5, kick:'Repete · tesserae', note:['Repaso intercalado','Vuelven palabras de los capítulos anteriores.'], items:[['theatrum',['theatrum','templum','domus']],['persona',['persona','tabula','statua']],['senex',['senex','puer','servus']],['tabula',['tabula','sporta','lucerna']]]},
    {t:'mc', step:6, kick:'Cōgitā · rādīcēs', q:'Persōna era la máscara del actor. ¿Qué explicación del origen de la palabra es la más prudente?', o:['Quizá viene del etrusco φersu, «máscara»; los antiguos la relacionaban con per-sonāre, «resonar a través».','Viene de per-sonāre, «resonar a través»: la lingüística moderna ya lo demostró sin dudas.','Viene del griego prósōpon, «rostro», que los romanos copiaron letra por letra en el teatro.'], a:0, ex:'Aulo Gelio (Noches áticas V, 7) cuenta que la máscara hacía resonar la voz (per-sonāre). Los lingüistas creen hoy más probable un préstamo del etrusco φersu, que aparece junto a una figura enmascarada en una tumba de Tarquinia. Cuando no hay certeza, se dice.', note:['Rigor etimológico','Distinguir etimología popular de etimología científica es parte del método.']},
    {t:'mc', step:6, kick:'Cōgitā · rādīcēs', q:'¿Qué palabra española viene de fābula a través del latín hablado?', o:['habla','fábula','afable'], a:0, ex:'fābula › fabla › habla: f- inicial pasó a h-, como fēmina › hembra. El verbo fābulārī dio «hablar». Fábula es el cultismo.', note:['Doblete','Fábula (culta) y habla (patrimonial) son dobletes: dos palabras de una sola raíz latina.']},
    {t:'sent', step:6, note:['Sententia antiqua','Séneca compara la vida con una obra de teatro: no importa cuánto dura, sino qué tan bien se representa. Buen tema para la clase de Filosofía.']},
    {t:'cando', step:6, note:['Autoevaluación','Si las conjugaciones se confunden, volver a la tabla y clasificar los verbos del relato.']}
  ];

  const RULES = [
    {title:'El presente de las cuatro conjugaciones', rows:[['','1.ª amāre','2.ª vidēre','3.ª dīcere','3.ª mixta capere','4.ª audīre'],['ego','amō','videō','dīcō','capiō','audiō'],['tū','amās','vidēs','dīcis','capis','audīs'],['is, ea','amat','videt','dīcit','capit','audit'],['nōs','amāmus','vidēmus','dīcimus','capimus','audīmus'],['vōs','amātis','vidētis','dīcitis','capitis','audītis'],['eī, eae','amant','vident','dīcunt','capiunt','audiunt']],
      es:['La conjugación se reconoce por el infinitivo: -āre, -ēre, -ere, -īre.','El diccionario da cuatro formas: amō, amāre, amāvī, amātum. Por ahora basta con las dos primeras.','La 3.ª conjugación cambia la vocal: dīc-i-s, dīc-i-mus, dīc-u-nt.','Imperativos: amā, vidē, dīc (irregular), cape, audī.']}
  ];
  const SENT = {la:'Quōmodo fābula, sīc vīta: nōn quam diū, sed quam bene ācta sit, rēfert.', es:'Como en una obra de teatro, así en la vida: no importa cuánto dura, sino qué tan bien se ha representado.', src:'Séneca, Cartas a Lucilio 77, 20 (hacia el 64 d. C.)', know:['fabula','vita','bene','sed','non'], ask:'Séneca compara la vida con una obra de teatro. ¿Qué significa vivir «bien», si no importa cuánto?'};
  const CANDO = ['Ya reconozco las cuatro conjugaciones por el infinitivo.','Ya conjugo el presente de verbos nuevos.','Ya sé qué era una persōna en el teatro romano.','Ya distingo una etimología segura de una dudosa.'];
  const MOSAIC = ['feriae','totus','theatrum','scaena','columna','sto','actor','persona','gero','senex','tristis','laetus','fabula','incipio','callidus','pecunia','capio','spectator','dico','timeo','plaudo','finis','initium','cras'];

  L.addChapter({key:'c6', order:6, gradus:1, n:'VI', title:'Theātrum', desc:'Una comedia en el teatro de Emerita: máscaras, esclavos astutos y aplausos. El presente de las cuatro conjugaciones.',
    story:STORY, vocab:VOCAB, lesson:LESSON, rules:RULES, sent:SENT, cando:CANDO, mosaic:MOSAIC,
    end:'Ya conjugas cualquier verbo en presente. En el Capítulo VII hay invitados a cenar y aprenderás el dativo: Flāvia hospitibus cibum dat.'});
})(window.LUCERNA);
