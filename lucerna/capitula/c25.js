/* Lucerna · Capitulum XXV «Cicerō» · Gradus IV (Auctōrēs).
   Preguntas (‑ne, nōnne, num), exclamación y figuras retóricas.
   Fuentes verificadas (PerseusDL): Cicerón, Catilinarias I 1–2; Lelio, sobre la amistad 20. */
(function (L) {
  const STORY = [
    {w:'N', la:'Annī trānsiērunt. Titus iam sēdecim annōs nātus erat et apud Orbilium rhētoricam discēbat.', es:'Pasaron los años. Tito tenía ya dieciséis años y estudiaba retórica con Orbilio.', pic:'schola', gl:['rhētorica: ars bene dīcendī']},
    {w:'O', la:'Hodiē ōrātor maximus vōbīs audiendus est: Mārcus Tullius Cicerō.', es:'Hoy tienen que escuchar al mayor de los oradores: Marco Tulio Cicerón.', pic:'schola', gl:['vōbīs audiendus est: vōs eum audīre dēbētis']},
    {w:'O', la:'Cicerō, cum cōnsul esset, Catilīnam in senātū accūsāvit, quī rem pūblicam dēlēre volēbat.', es:'Cicerón, siendo cónsul, acusó en el senado a Catilina, que quería destruir la república.', pic:'forum', gl:['rēs pūblica: cīvitās Rōmāna']},
    {w:'T', la:'Quōmodo incipit ōrātiō?', es:'¿Cómo empieza el discurso?', pic:'puer'},
    {w:'O', la:'Ā quaestiōne! «Quō ūsque tandem abūtēre, Catilīna, patientiā nostrā?»', es:'¡Con una pregunta! «¿Hasta cuándo, Catilina, abusarás de nuestra paciencia?»', pic:'schola', gl:['abūtēre = abūtēris (futūrum ā abūtor)']},
    {w:'Q', la:'Nōnne Cicerō sciēbat Catilīnam nōn respōnsūrum esse?', es:'¿No sabía Cicerón que Catilina no iba a responder?', pic:'puer', gl:['nōnne: respōnsum «itā» exspectat']},
    {w:'O', la:'Sciēbat. Quaestiō rhētorica respōnsum nōn exspectat, sed animōs movet.', es:'Lo sabía. La pregunta retórica no espera respuesta, sino que conmueve los ánimos.', pic:'schola'},
    {w:'T', la:'Num nōs quoque itā loquī possumus?', es:'¿Acaso nosotros también podemos hablar así?', pic:'puer', gl:['num: respōnsum «nōn» exspectat']},
    {w:'O', la:'Possumus. Tite, dēclāmā!', es:'Podemos. ¡Tito, declama!', pic:'schola'},
    {w:'T', la:'Ō tempora, ō mōrēs! Discipulī legunt, magister vigilat; Quīntus tamen dormit. Dormit? Immō vērō etiam stertit!', es:'¡Oh tiempos, oh costumbres! Los alumnos leen, el maestro vigila; Quinto, sin embargo, duerme. ¿Duerme? ¡Más aún, hasta ronca!', pic:'puer', gl:['stertit: dormiēns sonum facit']},
    {w:'N', la:'Omnēs rīsērunt, etiam Quīntus, quī statim ēvigilāvit.', es:'Todos se rieron, incluso Quinto, que se despertó de inmediato.', pic:'schola'}
  ];

  const VOCAB = {
    sedecim:{la:'sēdecim', def:'XVI', es:'dieciséis', nog:1},
    rhetorica:{la:'rhētorica, -ae f.', def:'ars bene dīcendī', es:'retórica', rad:'retórica'},
    orator:{la:'ōrātor, ōrātōris m.', def:'quī ōrātiōnēs habet', es:'orador', rad:'orador, oratoria'},
    cicero:{la:'Cicerō, Cicerōnis m.', def:'Mārcus Tullius Cicerō (106–43 a. Chr.), ōrātor et philosophus', es:'Cicerón', f:'cicero ciceronis ciceroni ciceronem cicerone', rad:'cicerone (guía que habla mucho)'},
    consul:{la:'cōnsul, cōnsulis m.', def:'summus magistrātus reī pūblicae', es:'cónsul', rad:'cónsul, consulado'},
    catilina:{la:'Catilīna, -ae m.', def:'Lūcius Sergius Catilīna, quī contrā rem pūblicam coniūrāvit (63 a. Chr.)', es:'Catilina', rad:'catilinaria (discurso duro contra alguien)'},
    senatus:{la:'senātus, -ūs m.', def:'concilium senum quī rem pūblicam regunt', es:'senado', rad:'senado, senador'},
    publicus:{la:'pūblicus, -a, -um', def:'quod ad populum pertinet', es:'público', rad:'público, república'},
    deleo:{la:'dēleō, dēlēre, dēlēvī, dēlētum', def:'penitus perdit', es:'destruir, borrar', rad:'deleble, indeleble'},
    oratio:{la:'ōrātiō, ōrātiōnis f.', def:'quod ōrātor dīcit', es:'discurso; oración', rad:'oración, orar'},
    quaestio:{la:'quaestiō, quaestiōnis f.', def:'quod quaeritur', es:'pregunta, cuestión', rad:'cuestión, cuestionario'},
    abutor:{la:'abūtor, abūtī, abūsus sum (+ abl.)', def:'male ūtitur', es:'abusar de', f:'abutor abutere abuteris abutitur', rad:'abusar, abuso'},
    patientia:{la:'patientia, -ae f.', def:'virtūs mala ferendī', es:'paciencia', rad:'paciencia'},
    furor:{la:'furor, furōris m.', def:'īra sine ratiōne', es:'furia, locura', rad:'furor, furioso'},
    iste:{la:'iste, ista, istud', def:'is quī apud tē est (saepe cum contemptū)', es:'ese (tuyo), ese despreciable'},
    eludo:{la:'ēlūdō, ēlūdere, ēlūsī, ēlūsum', def:'lūdibriō habet, fallit', es:'burlar', rad:'eludir'},
    effrenatus:{la:'effrēnātus, -a, -um', def:'sine frēnō', es:'desenfrenado', rad:'desenfrenado'},
    iacto:{la:'iactō, iactāre, iactāvī, iactātum', def:'saepe iacit; sē iactāre: superbē sē ostendere', es:'lanzar; jactarse', rad:'jactarse, jactancia'},
    audacia:{la:'audācia, -ae f.', def:'nimia fortitūdō', es:'audacia, osadía', rad:'audacia, audaz'},
    mos:{la:'mōs, mōris m.', def:'cōnsuētūdō; pl. mōrēs: vīta et ingenium', es:'costumbre; pl. costumbres, moral', rad:'moral, moroso'},
    immo:{la:'immō', def:'contrā, potius', es:'más aún; al contrario'},
    vigilo:{la:'vigilō, vigilāre, vigilāvī, vigilātum', def:'nōn dormit, cūstōdit', es:'vigilar, estar despierto', rad:'vigilar, vigilia'},
    sterto:{la:'stertō, stertere, stertuī', def:'dormiēns sonum facit', es:'roncar'},
    evigilo:{la:'ēvigilō, ēvigilāre, ēvigilāvī', def:'ā somnō surgit', es:'despertarse'},
    declamo:{la:'dēclāmō, dēclāmāre, dēclāmāvī, dēclāmātum', def:'ōrātiōnem exercendī causā dīcit', es:'declamar', rad:'declamar'},
    benevolentia:{la:'benevolentia, -ae f.', def:'bona voluntās ergā alium', es:'benevolencia', rad:'benevolencia'},
    consensio:{la:'cōnsēnsiō, cōnsēnsiōnis f.', def:'idem sentīre', es:'acuerdo, consenso', rad:'consenso'}
  };

  const LESSON = [
    {t:'story', step:0, note:['Gradus IV: los autores','En este último nivel Tito ya es un muchacho y lee con su maestro a los grandes autores latinos, en su lengua original. Cicerón (106–43 a. C.) fue abogado, cónsul, filósofo y el gran modelo de la prosa latina durante siglos.']},
    {t:'mc', step:1, lat:1, kick:'Intellege · responde en latín', q:'Quem Cicerō in senātū accūsāvit?', o:['Catilīnam.','Caesarem.','Hadriānum.'], a:0, ex:'«Catilīnam in senātū accūsāvit, quī rem pūblicam dēlēre volēbat.»', note:['Contexto','Año 63 a. C.']},
    {t:'mc', step:1, listen:1, kick:'Intellege · escucha', q:'¿Qué hace una pregunta retórica, según Orbilio?', o:['No espera respuesta: busca conmover los ánimos.','Pide un dato que el orador no sabe y necesita.','Repite la respuesta que ya dio el público.'], a:0, ex:'«Quaestiō rhētorica respōnsum nōn exspectat, sed animōs movet.»', note:['Retórica','Persuadir, no preguntar.']},
    {t:'mc', step:1, kick:'Intellege', q:'¿Por qué se ríen todos con la declamación de Tito?', o:['Porque imita el estilo de Cicerón para acusar a Quinto de dormir en clase.','Porque olvida el discurso y tiene que leerlo en la tablilla de Quinto.','Porque habla en griego y Orbilio no entiende lo que dice.'], a:0, ex:'Tito copia la estructura de Cat. I 2: «hic tamen vīvit. Vīvit? Immō vērō…» y la aplica a Quinto. Es una parodia.', note:['Parodia','Imitar para aprender.']},
    {t:'grammar', step:2, kick:'Invenī · quaestiōnēs', q:'Nōnne sciēbat? / Num possumus? / Dormitne? ¿Qué respuesta espera cada partícula?', ex2:[['<b>Nōnne</b> sciēbat?','¿No lo sabía? (espera «sí»)'],['<b>Num</b> possumus?','¿Acaso podemos? (según el tono, «no»)'],['Dormit<b>ne</b>?','¿Duerme? (pregunta neutra)']], o:['Nōnne espera «sí», num espera «no» y ‑ne es neutra.','Nōnne espera «no», num espera «sí» y ‑ne pide un número.','Las tres esperan «sí»; solo cambia la cortesía de quien habla.'], a:0, ex:'Así el orador guía la respuesta del oyente. En español lo hacemos con «¿no es cierto que…?» y «¿acaso…?».', note:['Partículas interrogativas','Preguntas que llevan la respuesta dentro.']},
    {t:'grammar', step:2, kick:'Invenī · figūrae', q:'Ō tempora, ō mōrēs! · nihil… nihil… nihil… · Vīvit? Immō vērō… ¿Qué figuras usa Cicerón?', ex2:[['Ō tempora, ō mōrēs!','exclamación (acusativo exclamativo)'],['nihil… nihil… nihil…','anáfora: repetir al comienzo'],['Catilīna!','apóstrofe: hablar directamente a alguien'],['Vīvit? Immō vērō…','corrección: subir el tono']], o:['Exclamación, anáfora, apóstrofe y corrección: figuras para mover al público.','Metáfora, rima, comparación y onomatopeya: figuras para adornar el verso.','Elipsis, hipérbaton, zeugma y pleonasmo: figuras para acortar el discurso.'], a:0, ex:'La retórica antigua enseñaba estas figuras con nombre propio. Las seguimos usando en discursos políticos, publicidad y canciones.', note:['Figuras retóricas','Herencia viva de Cicerón.']},
    {t:'rule', r:0, step:2, note:['Preguntas y figuras','La tabla de este capítulo.']},
    {t:'cloze', step:3, kick:'Exercē · nōnne (se espera «sí»)', text:'___ Cicerō sciēbat Catilīnam nōn respōnsūrum esse?', o:['Nōnne','Num','Cūr'], a:0, ex:'Para esperar «sí»: nōnne.', note:['nōnne','sí.']},
    {t:'cloze', step:3, kick:'Exercē · num (se espera «no»)', text:'___ Quīntus vigilat?', o:['Num','Nōnne','Quis'], a:0, ex:'Para esperar «no»: num.', note:['num','no.']},
    {t:'cloze', step:3, kick:'Exercē · ‑ne', text:'Dormit___ Quīntus?', o:['ne','que','ve'], a:0, ex:'Pregunta neutra: ‑ne unida a la primera palabra.', note:['‑ne','neutra.']},
    {t:'cloze', step:3, kick:'Exercē · exclāmātiō', text:'Ō tempora, ō mōr___!', o:['ēs','ibus','is'], a:0, ex:'Acusativo exclamativo plural: mōrēs.', note:['Exclamación','acusativo.']},
    {t:'pairs', step:3, kick:'Exercē · figūrae', q:'Une cada figura con su definición.', pairs:[['anáfora','repetir una palabra al comienzo'],['apóstrofe','dirigirse a alguien ausente o presente'],['pregunta retórica','preguntar sin esperar respuesta'],['exclamación','expresar emoción']], note:['Retórica','Nombres que vienen del griego.']},
    {t:'mc', step:3, kick:'Exercē · rādīcēs', q:'En Colombia se dice «le echó una catilinaria». ¿Qué significa?', o:['Un discurso duro de acusación contra alguien, como los de Cicerón contra Catilina.','Un regalo muy valioso para alguien, como los que Catilina daba a sus amigos.','Una promesa falsa a alguien, como las que hacía Catilina al Senado de Roma.'], a:0, ex:'Las cuatro Catilinarias de Cicerón dieron nombre al discurso de reproche. También «cicerone» (guía turístico elocuente) viene de Cicerón.', note:['Nombres propios','que se volvieron palabras.']},
    {t:'reading', step:4, title:'In Catilīnam et Dē amīcitiā', src:'Cicerón, Catilinarias I 1–2 (63 a. C.) y Lelio, sobre la amistad 20 (44 a. C.) · textos latinos auténticos', intro:'Primero el comienzo más famoso de la oratoria romana; después, una definición serena de la amistad. Busca la anáfora y la pregunta retórica.', lines:[
      {la:'Quō ūsque tandem abūtēre, Catilīna, patientiā nostrā?', es:'¿Hasta cuándo, Catilina, abusarás de nuestra paciencia?'},
      {la:'Quam diū etiam furor iste tuus nōs ēlūdet?', es:'¿Cuánto tiempo más se burlará de nosotros esa locura tuya?'},
      {la:'Quem ad fīnem sēsē effrēnāta iactābit audācia?', es:'¿Hasta dónde llegará esa audacia desenfrenada?'},
      {la:'Ō tempora, ō mōrēs! Senātus haec intellegit, cōnsul videt; hic tamen vīvit. Vīvit? Immō vērō etiam in senātum venit.', es:'¡Oh tiempos, oh costumbres! El senado lo entiende, el cónsul lo ve; y sin embargo este vive. ¿Vive? Más aún: ¡hasta viene al senado!'},
      {la:'Est enim amīcitia nihil aliud nisi omnium dīvīnārum hūmānārumque rērum cum benevolentiā et cāritāte cōnsēnsiō.', es:'Porque la amistad no es otra cosa que el acuerdo en todas las cosas divinas y humanas, con benevolencia y cariño.'}
    ], an:'Tres preguntas seguidas que crecen en intensidad (quō ūsque, quam diū, quem ad fīnem): eso es una gradación. La última frase recuerda la definición de jurisprudencia de Ulpiano (Capítulo XXIII): «dīvīnārum atque hūmānārum rērum nōtitia». Los romanos definían con fórmulas parecidas.'},
    {t:'pics', step:5, kick:'Repete · tesserae', note:['Repaso intercalado','Palabras de otros capítulos.'], items:[['forum',['forum','pons','via']],['schola',['schola','thermae','navis']],['ius',['ius','cena','circus']]]},
    {t:'mc', step:6, kick:'Cōgitā · iūs', q:'Cicerón hizo ejecutar a los cómplices de Catilina sin juicio, y años después fue desterrado por ello. ¿Qué derecho de la Constitución colombiana protege hoy contra eso?', o:['El debido proceso (artículo 29): nadie puede ser juzgado sino conforme a leyes preexistentes, ante juez competente y con defensa.','El derecho de asilo (artículo 36): toda persona perseguida puede pedir refugio en otro país, en los términos que fije la ley.','El hábeas data (artículo 15): toda persona puede conocer, actualizar y corregir lo que los archivos guardan sobre ella.'], a:0, ex:'Incluso ante una amenaza grave al Estado, el artículo 29 exige juicio, defensa y presunción de inocencia. ¿Puede una emergencia justificar saltarse las garantías?', note:['Ruta del derecho','Seguridad y garantías.']},
    {t:'sent', step:6, note:['Sententia antiqua','Hoy se usa para quejarse de los «tiempos que corren». ¿Qué te parecería escandaloso de nuestra época?']},
    {t:'cando', step:6, note:['Autoevaluación','Ya reconozco preguntas con nōnne, num y ‑ne, y las figuras de Cicerón.']}
  ];

  const RULES = [
    {title:'Preguntas y figuras retóricas', rows:[['forma','espera','ejemplo','traducción'],['‑ne','sí o no','Dormitne?','¿Duerme?'],['nōnne','«sí»','Nōnne sciēbat?','¿No lo sabía?'],['num','«no»','Num possumus?','¿Acaso podemos?'],['Ō + acusativo','(exclamación)','Ō tempora!','¡Oh tiempos!'],['anáfora','(repetición)','nihil… nihil…','nada… nada…']],
      es:['Las preguntas con pronombre (quis, quid, cūr, quōmodo, quam diū, quō ūsque) no llevan partícula.','‑ne se une a la palabra sobre la que se pregunta, casi siempre la primera.','La pregunta retórica, la anáfora, el apóstrofe y la gradación sirven para persuadir: son armas del orador.']}
  ];
  const SENT = {la:'Ō tempora, ō mōrēs!', es:'¡Oh tiempos, oh costumbres!', src:'Cicerón, Catilinarias I 2 (63 a. C.)', know:['tempus','mos'], ask:'¿Qué te parece escandaloso de nuestra época? ¿Es nuevo, o siempre se dijo lo mismo?'};
  const CANDO = ['Ya distingo preguntas con nōnne, num y ‑ne.','Ya reconozco anáfora, apóstrofe y pregunta retórica.','Ya leí a Cicerón en su latín original.'];
  const MOSAIC = ['orator','cicero','consul','catilina','senatus','publicus','deleo','quaestio','abutor','patientia','furor','audacia','mos','immo','vigilo','declamo','benevolentia','consensio'];

  L.addChapter({key:'c25', order:25, gradus:4, n:'XXV', title:'Cicerō', desc:'Tito, ya con dieciséis años, aprende retórica con las Catilinarias. Preguntas, exclamaciones y figuras.',
    story:STORY, vocab:VOCAB, forms:{tullius:'cicero', abutere:'abutor', sese:'se', tempora:'tempus', mores:'mos', transierunt:'transeo', res:'res', rem:'res', rerum:'res', responsurum:'respondeo'}, lesson:LESSON, rules:RULES, sent:SENT, cando:CANDO, mosaic:MOSAIC,
    end:'En el Capítulo XXVI, una pérdida en la familia lleva a Tito a los versos más tristes y más apasionados de Catulo.'});
})(window.LUCERNA);
