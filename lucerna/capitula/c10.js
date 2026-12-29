/* Lucerna · Capitulum X «Iter» · Gradus II · contenido original (método natural).
   Ruta histórica: la calzada de Emerita a Asturica Augusta (hoy «Vía de la Plata»):
   Castra Caecilia (Cáceres), Salmantica (Salamanca), Asturica Augusta (Astorga). */
(function (L) {
  const STORY = [
    {w:'T', la:'Patrue, quōmodo ā castrīs ad Ēmeritam vēnistī?', es:'Tío, ¿cómo viniste del campamento a Emerita?', pic:'puer', gl:['vēnistī: tū venīs → (heri) vēnistī']},
    {w:'M', la:'Per viam Rōmānam ambulābam. Via longa erat, sed bona.', es:'Caminaba por la calzada romana. El camino era largo, pero bueno.', pic:'iter', gl:['ambulō → ambulābam (tum, saepe)', 'est → erat']},
    {w:'M', la:'Cotīdiē vīgintī mīlia passuum ambulābam. In viā multa mīliāria erant.', es:'Cada día caminaba veinte millas. En el camino había muchos miliarios.', pic:'iter', gl:['mīlle passūs ≈ 1,5 km', 'mīliārium: lapis in viā']},
    {w:'U', la:'Ubi dormiēbās, patrue?', es:'¿Dónde dormías, tío?', pic:'puella', gl:['dormiō → dormiēbam, dormiēbās']},
    {w:'M', la:'In mānsiōnibus dormiēbam. Mānsiō est domus viātōrum.', es:'Dormía en las posadas. La posada es la casa de los viajeros.', pic:'iter', gl:['mānsiō, mānsiōnis › mesón', 'viātor: quī iter facit']},
    {w:'M', la:'In itinere multās urbēs vidēbam: Asturicam, Salmanticam, Castra Caecilia. Tandem Ēmeritam vīdī!', es:'En el viaje veía muchas ciudades: Astúrica, Salmántica, Castra Cecilia. ¡Por fin vi Emerita!', pic:'map', gl:['urbs → urbēs', 'vidēbam (saepe) ↔ vīdī (semel)']},
    {w:'T', la:'Ego quoque iter faciam! Ego quoque mīles erō!', es:'¡Yo también viajaré! ¡Yo también seré soldado!', pic:'puer', gl:['faciō → faciam (crās)', 'sum → erō']},
    {w:'L', la:'Fortasse, Tite. Sed prīmum in lūdō bene discēs.', es:'Quizá, Tito. Pero primero aprenderás bien en la escuela.', pic:'vir', gl:['discō → discēs (crās)']},
    {w:'M', la:'Crās in castra redībō. Iter decem diēs erit.', es:'Mañana volveré al campamento. El viaje durará diez días.', pic:'miles', gl:['redeō → redībō', 'est → erit']},
    {w:'U', la:'Nōs tē valdē dēsīderābimus, patrue!', es:'¡Te echaremos mucho de menos, tío!', pic:'puella', gl:['dēsīderō → dēsīderābimus']},
    {w:'M', la:'Et ego vōs. Sed epistulās scrībam, et vōs mihi respondēbitis.', es:'Y yo a ustedes. Pero escribiré cartas, y ustedes me responderán.', pic:'miles', gl:['scrībō → scrībam', 'respondeō → respondēbitis']},
    {w:'N', la:'Ferōx lātrat. Ferōx quoque Mārcum dēsīderābit.', es:'Ferox ladra. Ferox también echará de menos a Marco.', pic:'canis', gl:['lātrat: canis «bau»']}
  ];

  const VOCAB = {
    iter:{la:'iter, itineris n.', def:'via quam facimus', es:'camino, viaje', pic:'iter', rad:'itinerario, itinerante'},
    quomodo:{la:'quōmodo', def:'quā ratiōne?', es:'¿cómo?; como', rad:'cómo (de quōmodo)'},
    longus:{la:'longus, -a, -um', def:'longus ↔ brevis', es:'largo', rad:'longitud, luengo, longevo («largo» viene de otra palabra, largus)'},
    brevis:{la:'brevis, -e', def:'brevis ↔ longus', es:'breve, corto', rad:'breve, abreviar'},
    cotidie:{la:'cotīdiē', def:'omnī diē', es:'cada día', rad:'cotidiano'},
    mille:{la:'mīlle, pl. mīlia, mīlium n.', def:'M', es:'mil', f:'milia milium milibus', rad:'mil, milla (de mīlia passuum), milenio'},
    passus:{la:'passus, -ūs m.', def:'duo gradūs', es:'paso (doble, ≈ 1,48 m)', rad:'paso, pasear'},
    miliarium:{la:'mīliārium, -iī n.', def:'lapis in viā: «M passūs»', es:'miliario, piedra que marca las millas', pic:'iter', rad:'miliario'},
    dormio:{la:'dormiō, dormīre, dormīvī, dormītum', def:'nocte in lectō 💤', es:'dormir', rad:'dormir, dormitorio'},
    mansio:{la:'mānsiō, mānsiōnis f.', def:'domus viātōrum', es:'posada, parada', pic:'iter', rad:'mesón, mansión'},
    viator:{la:'viātor, viātōris m.', def:'quī iter facit', es:'viajero, caminante', rad:'viático'},
    primum:{la:'prīmum', def:'I.', es:'primero', rad:'primero'},
    deinde:{la:'deinde', def:'II., post prīmum', es:'después'},
    tum:{la:'tum', def:'tunc, deinde', es:'entonces, luego'},
    tandem:{la:'tandem', def:'post longum tempus', es:'por fin', rad:'tándem: la bicicleta se llama así por una broma inglesa con tandem, «a lo largo»'},
    asturica:{la:'Asturica Augusta, -ae f.', def:'urbs prope castra legiōnis VII', es:'Astúrica Augusta (Astorga)', pic:'map', f:'asturicam asturicae'},
    salmantica:{la:'Salmantica, -ae f.', def:'urbs in viā', es:'Salmántica (Salamanca)', pic:'map'},
    caecilia:{la:'Castra Caecilia, -ōrum n. pl.', def:'castra in viā', es:'Castra Cecilia (junto a Cáceres)', pic:'map', f:'caecilia'},
    quoque:{la:'quoque', def:'etiam', es:'también'},
    fortasse:{la:'fortasse', def:'nōn certē', es:'quizá'},
    cras:{la:'crās', def:'crās ↔ heri', es:'mañana', rad:'procrastinar (de pro + crās)'},
    heri:{la:'herī', def:'herī ↔ crās', es:'ayer', f:'heri', rad:'ayer (de ad herī)'},
    hodie:{la:'hodiē', def:'hōc diē', es:'hoy', rad:'hoy'},
    desidero:{la:'dēsīderō, dēsīderāre, dēsīderāvī, dēsīderātum', def:'tristis est quia aliquis abest', es:'echar de menos, desear', rad:'deseo, desiderativo'},
    epistula:{la:'epistula, -ae f.', def:'litterae ad amīcum', es:'carta', pic:'liber', rad:'epístola'},
    scribo:{la:'scrībō, scrībere, scrīpsī, scrīptum', def:'stilō litterās facit', es:'escribir', rad:'escribir, escritura, escriba'},
    respondeo:{la:'respondeō, respondēre, respondī, respōnsum', def:'ad quaestiōnem dīcit', es:'responder', rad:'responder, respuesta'},
    valde:{la:'valdē', def:'multum', es:'mucho, muy'},
    animus:{la:'animus, -ī m.', def:'mēns, cor', es:'ánimo, espíritu, mente', rad:'ánimo, animoso, unánime'},
    debeo:{la:'dēbeō, dēbēre, dēbuī, dēbitum', def:'oportet ut faciat', es:'deber', rad:'deber, débito, deuda'},
    muto:{la:'mūtō, mūtāre, mūtāvī, mūtātum', def:'aliud facit', es:'cambiar', rad:'mutar, mutación, mudar'},
    caelum:{la:'caelum, -ī n.', def:'☁ suprā terram', es:'cielo; clima', pic:'caelum', rad:'cielo, celeste'},
    vitium:{la:'vitium, -iī n.', def:'vitium ↔ virtūs', es:'vicio, defecto', rad:'vicio, vicioso'}
  };

  const LESSON = [
    {t:'story', step:0, note:['La calzada de la Plata','Los romanos unieron Emerita con Asturica Augusta (Astorga) por una calzada de más de 450 km con miliarios cada milla. Su nombre moderno, «Vía de la Plata», viene probablemente del árabe al-balāṭ, «camino empedrado», no del metal.']},
    {t:'mc', step:1, kick:'Intellege · responde en latín', q:'Ubi Mārcus in itinere dormiēbat?', o:['In mānsiōnibus.','In castrīs.','In thermīs.'], a:0, ex:'«In mānsiōnibus dormiēbam.» Las mansiones eran postas oficiales a lo largo de las calzadas.', note:['Leer con atención','La pregunta usa el mismo verbo que el texto: dormiēbat / dormiēbam.']},
    {t:'mc', step:1, listen:1, lat:1, kick:'Intellege · escucha', q:'Quid Titus faciet?', o:['Iter faciet et mīles erit.','In castra redībit.','Epistulam scrībet.'], a:0, ex:'«Ego quoque iter faciam! Ego quoque mīles erō!»', note:['Futuro','Faciet, erit: hablan de mañana.']},
    {t:'mc', step:1, kick:'Intellege', q:'Quot diēs erit iter Mārcī?', o:['Decem.','Vīgintī.','Mīlle.'], a:0, ex:'«Iter decem diēs erit.»', note:['Números','decem = X.'], lat:1},
    {t:'grammar', step:2, kick:'Invenī · tempus praeteritum imperfectum', q:'Compara. ¿Qué letra añade el latín para hablar de una acción repetida o en curso en el pasado?', ex2:[['ambulat (hodiē)','ambulā<b>ba</b>t (tum, saepe)'],['dormit','dormiē<b>ba</b>t'],['videt','vidē<b>ba</b>t'],['est','<b>erat</b>']], o:['-ba-, como el «-aba» del español «caminaba».','-bi-, como el «-ab-» del español «hablad».','-s-, como la «-j-» del español «dijo».'], a:0, ex:'El pretérito imperfecto latino se forma con -ba- + las terminaciones -m, -s, -t, -mus, -tis, -nt. El español lo heredó casi igual: cantābam › cantaba, amābam › amaba.', note:['Un tiempo que no cambió','Amābam y amaba: dos mil años y casi idénticos.']},
    {t:'grammar', step:2, kick:'Invenī · tempus futūrum', q:'Ahora mira el futuro. ¿Qué pasa con los verbos de la 1.ª y la 2.ª frente a los de la 3.ª y la 4.ª?', ex2:[['ambulō (1.ª)','ambulā<b>bō</b>, ambulā<b>bit</b>'],['respondeō (2.ª)','respondē<b>bō</b>, respondē<b>bit</b>'],['scrībō (3.ª)','scrīb<b>am</b>, scrīb<b>et</b>'],['dormiō (4.ª)','dormi<b>am</b>, dormi<b>et</b>']], o:['La 1.ª y la 2.ª usan -bō, -bis, -bit; la 3.ª y la 4.ª usan -am, -ēs, -et.','Todas usan -bō, -bis, -bit; solo cambia la vocal que va antes.','La 1.ª y la 2.ª usan -am, -ēs, -et; la 3.ª y la 4.ª usan -bō, -bis, -bit.'], a:0, ex:'Hay dos futuros. Ojo: scrībet (futuro) se parece a scrībit (presente); la diferencia es una vocal: -et frente a -it.', note:['El futuro español es nuevo','El español no heredó este futuro: «escribiré» viene de scrībere habeō, «he de escribir».']},
    {t:'rule', r:0, step:2, note:['Imperfecto y futuro','Una tabla para tenerlo todo junto.']},
    {t:'cloze', step:3, kick:'Exercē · imperfectum', text:'Herī Mārcus per viam ambulā___.', o:['bat','bit','t'], a:0, ex:'Herī + acción en curso en el pasado: ambulābat.', note:['Imperfecto','-ba- + -t.']},
    {t:'cloze', step:3, kick:'Exercē · futūrum', text:'Crās Mārcus in castra redī___.', o:['bit','bat','t'], a:0, ex:'Crās pide futuro: redībit (eō es como la 1.ª/2.ª en el futuro: ībō, ībit).', note:['Futuro de eō','ībō, ībis, ībit…']},
    {t:'cloze', step:3, kick:'Exercē · futūrum', text:'Crās epistulam scrīb___.', o:['am','ēbam','ō'], a:0, ex:'Scrībō es de la 3.ª: futuro scrībam.', note:['Futuro de la 3.ª','-am, -ēs, -et…']},
    {t:'cloze', step:3, kick:'Exercē · sum', text:'Tum via longa ___; crās iter breve ___.', o:['erat … erit','est … erat','erit … erat'], a:0, ex:'Tum (entonces) → erat; crās (mañana) → erit.', note:['Sum en tres tiempos','est · erat · erit.']},
    {t:'pairs', step:3, kick:'Exercē · tempora', q:'Une el adverbio con el tiempo que le corresponde.', pairs:[['hodiē','ambulat'],['herī','ambulābat'],['crās','ambulābit'],['tandem','vīdit']], note:['Pistas de tiempo','Los adverbios avisan del tiempo del verbo.']},
    {t:'mc', step:3, kick:'Exercē · rādīcēs', q:'¿De dónde viene «milla»?', o:['Del plural mīlia passuum, «miles de pasos», según la medida romana.','Del inglés «mile», que entró al español con los ferrocarriles.','De mīles, «soldado»: lo que un soldado caminaba en una hora.'], a:0, ex:'Mīlle passūs, plural mīlia passuum. El inglés mile viene también del latín.', note:['Medidas romanas','La milla romana medía unos 1480 m: mil pasos dobles.']},
    {t:'mc', step:3, kick:'Exercē · rādīcēs', q:'«Procrastinar» viene de pro + crās. ¿Qué significa entonces?', o:['Dejar algo para mañana.','Hacer algo enseguida.','Hablar mucho.'], a:0, ex:'Crās es «mañana»: procrastināre es «dejar para mañana».', note:['Etimología útil','Una palabra latina dentro de una costumbre muy moderna.']},
    {t:'build', step:3, kick:'Exercē · respōnsa', q:'Quid Mārcus crās faciet?', words:['Crās','in','castra','redībit','redībat','castrīs'], ans:['Crās','in','castra','redībit'], ex:'Crās in castra redībit. In + acusativo: hacia el campamento.', note:['Futuro y preposición','in + acusativo indica movimiento hacia.']},
    {t:'talk', w:'M', step:4, note:['Conversar sobre el viaje','Responde con imperfecto (pasado) o futuro (mañana) según la pregunta.'], turns:[
      {c:'Quid herī faciēbās?', es:'¿Qué hacías ayer?', o:['Herī in lūdō discēbam.','Herī in lūdō discam.'], a:0, ex:'Herī → imperfecto: discēbam.'},
      {c:'Et quid crās faciēs?', es:'¿Y qué harás mañana?', o:['Crās in thermās ībō.','Crās in thermās ībam.'], a:0, ex:'Crās → futuro: ībō.'},
      {c:'Scrībēsne mihi epistulam?', es:'¿Me escribirás una carta?', o:['Itā, epistulam tibi scrībam.','Itā, epistulam tibi scrībēbam.'], a:0, ex:'Futuro de scrībō: scrībam.'},
      {c:'Optimē! Valē!', es:'¡Muy bien! ¡Adiós!', o:['Valē, patrue! Tē dēsīderābimus.'], a:0, ex:'Futuro de dēsīderō: dēsīderābimus.'}
    ]},
    {t:'pics', step:5, kick:'Repete · tesserae', note:['Repaso intercalado','Palabras de capítulos anteriores.'], items:[['iter',['iter','theatrum','cena']],['epistula',['epistula','gladius','canis']],['miliarium',['miliarium','mensa','lucerna']],['legio',['legio','familia','thermae']]]},
    {t:'mc', step:6, kick:'Cōgitā · philosophia', q:'Séneca escribe: «Animum dēbēs mūtāre, nōn caelum.» ¿A quién se lo dice?', o:['A un amigo que viaja para olvidar su tristeza y no lo consigue.','A un soldado que no quiere viajar porque teme a los enemigos.','A un astrónomo que estudia el cielo y no sale de su casa.'], a:0, ex:'En la Carta 28, Lucilio se queja de que un largo viaje no le quitó la tristeza. Séneca responde: «Tus vicios te seguirán adondequiera que llegues» (sequentur tē, quōcumque pervēneris, vitia).', note:['Estoicismo','Para los estoicos el problema está dentro: cambiar de lugar no cambia el alma. Buen tema para un ensayo de 11.º.']},
    {t:'sent', step:6, note:['Sententia antiqua','Caelum aquí no es «cielo» sino «clima, lugar»: el que viaja cambia de cielo.']},
    {t:'cando', step:6, note:['Autoevaluación','Ya hablo del pasado habitual y del futuro.']}
  ];

  const RULES = [
    {title:'Imperfecto y futuro (voz activa)', rows:[['','1.ª ambulāre','2.ª vidēre','3.ª scrībere','4.ª dormīre','sum'],['imperf. ego','ambulābam','vidēbam','scrībēbam','dormiēbam','eram'],['imperf. is','ambulābat','vidēbat','scrībēbat','dormiēbat','erat'],['imperf. eī','ambulābant','vidēbant','scrībēbant','dormiēbant','erant'],['fut. ego','ambulābō','vidēbō','scrībam','dormiam','erō'],['fut. is','ambulābit','vidēbit','scrībet','dormiet','erit'],['fut. eī','ambulābunt','vidēbunt','scrībent','dormient','erunt']],
      es:['Imperfecto: -ba- + -m, -s, -t, -mus, -tis, -nt. Para acciones repetidas, en curso o descripciones del pasado.','Futuro 1.ª y 2.ª: -bō, -bis, -bit, -bimus, -bitis, -bunt.','Futuro 3.ª y 4.ª: -am, -ēs, -et, -ēmus, -ētis, -ent. ¡No confundas scrībet (futuro) con scrībit (presente)!','Eō (ir): ībam, ībō. Sum: eram, erō.']}
  ];
  const SENT = {la:'Animum dēbēs mūtāre, nōn caelum.', es:'Debes cambiar de ánimo, no de cielo.', src:'Séneca, Cartas a Lucilio 28, 1 (c. 64 d. C.)', know:['animus','debeo','muto','caelum'], ask:'¿Te ha pasado que cambias de lugar (de colegio, de ciudad) y el problema sigue? ¿Tiene razón Séneca o a veces el cambio de lugar sí ayuda?'};
  const CANDO = ['Ya cuento lo que hacía en el pasado (ambulābam, erat).','Ya digo lo que haré (ambulābō, scrībam, erō).','Ya distingo scrībit (presente) de scrībet (futuro).','Ya explico de dónde vienen «milla», «mesón» y «procrastinar».'];
  const MOSAIC = ['iter','quomodo','longus','brevis','cotidie','mille','passus','miliarium','dormio','mansio','viator','primum','valde','tandem','quoque','fortasse','cras','heri','hodie','desidero','epistula','scribo','respondeo','animus','muto'];

  L.addChapter({key:'c10', order:10, gradus:2, n:'X', title:'Iter', desc:'Marco cuenta su viaje por la calzada de Astúrica a Emerita. El imperfecto y el futuro.',
    story:STORY, vocab:VOCAB, lesson:LESSON, rules:RULES, sent:SENT, cando:CANDO, mosaic:MOSAIC,
    end:'Ya hablas del pasado habitual y del futuro. En el Capítulo XI Ferox desaparece y la familia contará lo que pasó con el perfecto: «Ferōx fūgit!»'});
})(window.LUCERNA);
