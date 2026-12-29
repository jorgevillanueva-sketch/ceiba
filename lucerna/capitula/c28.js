/* Lucerna · Capitulum XXVIII «Ovidius» · Gradus IV.
   Subjuntivo concesivo e imperativo futuro; el presente histórico en la narración poética.
   Fuente verificada (PerseusDL, phi0959.phi006): Ovidio, Metamorfosis VIII 183–187, 203–206, 223–228, 231–232. */
(function (L) {
  const STORY = [
    {w:'N', la:'Titus iam septendecim annōs nātus erat et Rōmam īre cupiēbat, ut iūs disceret.', es:'Tito tenía ya diecisiete años y deseaba ir a Roma para estudiar derecho.', pic:'urbs'},
    {w:'T', la:'Pater, licet longum sit iter, Rōmam īre volō.', es:'Papá, aunque el viaje sea largo, quiero ir a Roma.', pic:'puer', gl:['licet sit: etsī est (concessīvum)']},
    {w:'L', la:'Rōma longē abest, Tite. Quid sī tibi aliquid malī accidat?', es:'Roma está lejos, Tito. ¿Y si te pasara algo malo?', pic:'vir', gl:['aliquid malī: aliqua rēs mala']},
    {w:'N', la:'Lūcius diū tacuit; deinde fābulam Ovidiī nārrāvit.', es:'Lucio guardó silencio largo rato; luego contó una historia de Ovidio.', pic:'fabula'},
    {w:'L', la:'Daedalus, artifex Athēniēnsis, in Crētā clausus erat. Ālās ex pennīs et cērā fēcit, ut cum fīliō Īcarō volāret.', es:'Dédalo, un artesano ateniense, estaba encerrado en Creta. Hizo alas de plumas y cera para volar con su hijo Ícaro.', pic:'fabula', gl:['ālae: quibus avēs volant']},
    {w:'L', la:'Fīliō dīxit: «Nē nimis altē volēs, nē sōl cērās molliat; nec nimis dēmissē, nē unda pennās gravet.»', es:'Le dijo a su hijo: «No vueles demasiado alto, para que el sol no ablande la cera; ni demasiado bajo, para que el agua no empape las plumas.»', pic:'fabula', gl:['dēmissē: prope terram aut mare']},
    {w:'L', la:'Sed Īcarus, gaudiō volandī captus, altius volāvit; cērae tābuērunt, et puer in mare cecidit.', es:'Pero Ícaro, llevado por la alegría de volar, voló más alto; la cera se derritió y el muchacho cayó al mar.', pic:'fabula', gl:['tābuērunt: liquidae factae sunt']},
    {w:'T', la:'Pater, nōn sum Īcarus. Mediā viā ībō.', es:'Papá, no soy Ícaro. Iré por el camino del medio.', pic:'puer'},
    {w:'L', la:'Ītō igitur, fīlī. Sed epistulās saepe mittitō!', es:'Ve, entonces, hijo. ¡Pero manda cartas a menudo!', pic:'vir', gl:['ītō, mittitō: imperātīvus futūrus']},
    {w:'N', la:'Flāvia lacrimāvit, sed Titus rīsit et mātrem amplexus est.', es:'Flavia lloró, pero Tito sonrió y abrazó a su madre.', pic:'familia', gl:['amplexus est: dēpōnēns']}
  ];

  const VOCAB = {
    septendecim:{la:'septendecim', def:'XVII', es:'diecisiete', nog:1},
    taceo:{la:'taceō, tacēre, tacuī, tacitum', def:'nihil dīcit', es:'callar', rad:'tácito, taciturno'},
    ovidius:{la:'Ovidius, -ī m.', def:'Pūblius Ovidius Nāsō (43 a. Chr.–17 p. Chr.), poēta', es:'Ovidio'},
    daedalus:{la:'Daedalus, -ī m.', def:'artifex Athēniēnsis, quī Labyrinthum fēcit', es:'Dédalo', rad:'dédalo (laberinto)'},
    artifex:{la:'artifex, artificis m.', def:'quī artem exercet', es:'artesano, artista', rad:'artífice, artificial'},
    atheniensis:{la:'Athēniēnsis, -e', def:'ex Athēnīs', es:'ateniense'},
    creta:{la:'Crēta, -ae f. (Graecē Crētē, -ēs)', def:'īnsula magna in marī', es:'Creta', f:'creta creten cretae'},
    ala:{la:'āla, -ae f.', def:'quā avis volat', es:'ala', rad:'ala, alado'},
    penna:{la:'penna, -ae f.', def:'pars ālae', es:'pluma', rad:'pluma, pena (pluma de escribir)'},
    cera:{la:'cēra, -ae f.', def:'māteria quam apēs faciunt', es:'cera', rad:'cera, cirio'},
    icarus:{la:'Īcarus, -ī m.', def:'fīlius Daedalī', es:'Ícaro', f:'icarus icare icari icaro icarum'},
    volo_a:{la:'volō, volāre, volāvī, volātum', def:'per āera fertur ut avis', es:'volar', f:'volare volaret vola volavit voles volandi volat volant', rad:'volar, volátil'},
    nimis:{la:'nimis', def:'plūs quam oportet', es:'demasiado'},
    humilis:{la:'humilis, -e', def:'prope terram; nōn superbus', es:'bajo; humilde', rad:'humilde, humillar'},
    mollio:{la:'molliō, mollīre, mollīvī, mollītum', def:'mollem reddit', es:'ablandar', f:'mollio mollit molliat mollibat', rad:'mullido'},
    gravo:{la:'gravō, gravāre, gravāvī, gravātum', def:'gravem reddit', es:'hacer pesado, cargar', rad:'gravar, agravar'},
    tabesco:{la:'tābēscō, tābēscere, tābuī', def:'liquidum fit', es:'derretirse', f:'tabesco tabuit tabuerunt tabuerant'},
    lacrimo:{la:'lacrimō, lacrimāre, lacrimāvī', def:'lacrimās fundit', es:'llorar', rad:'lagrimear'},
    amplector:{la:'amplector, amplectī, amplexus sum', def:'bracchiīs complectitur', es:'abrazar', rad:'(cf. amplexo)'},
    perosus:{la:'perōsus, -a, -um', def:'quī valdē ōdit', es:'que detesta, harto de'},
    exsilium:{la:'exsilium, -ī n.', def:'vīta extrā patriam coācta', es:'destierro, exilio', rad:'exilio'},
    tango:{la:'tangō, tangere, tetigī, tāctum', def:'manū attingit; movet', es:'tocar; conmover', rad:'tangible, tacto, contacto'},
    natalis:{la:'nātālis, -e', def:'quod ad ortum pertinet', es:'natal', rad:'natal, Navidad (nātālis diēs)'},
    amor:{la:'amor, amōris m.', def:'quod amāns sentit', es:'amor', rad:'amor'},
    claudo:{la:'claudō, claudere, clausī, clausum', def:'nōn aperit; inclūdit', es:'cerrar; encerrar', rad:'clausura, excluir'},
    pelagus:{la:'pelagus, -ī n.', def:'mare apertum', es:'alta mar', rad:'piélago, archipiélago'},
    licet:{la:'licet', def:'permissum est; (+ coniūnct.) etsī', es:'está permitido; aunque', rad:'lícito, licencia'},
    obstruo:{la:'obstruō, obstruere, obstrūxī, obstrūctum', def:'claudit, impedit', es:'obstruir, cerrar el paso', rad:'obstruir'},
    certe:{la:'certē', def:'sine dubiō', es:'ciertamente'},
    pateo:{la:'pateō, patēre, patuī', def:'apertus est', es:'estar abierto', rad:'patente'},
    illac:{la:'illāc', def:'per illam viam', es:'por allí'},
    possideo:{la:'possideō, possidēre, possēdī, possessum', def:'habet ut dominus', es:'poseer', rad:'poseer, posesión'},
    aer:{la:'āēr, āeris m. (acc. Graecus āera)', def:'quod spīrāmus; caelum', es:'aire', f:'aer aera aeris', rad:'aéreo, aeropuerto'},
    minos:{la:'Mīnōs, Mīnōis m.', def:'rēx Crētae', es:'Minos', rad:'minoico'},
    instruo:{la:'īnstruō, īnstruere, īnstrūxī, īnstrūctum', def:'docet, parat', es:'instruir, preparar', rad:'instruir'},
    limes:{la:'līmes, līmitis m.', def:'via, fīnis', es:'sendero; límite', rad:'límite'},
    curro:{la:'currō, currere, cucurrī, cursum', def:'celeriter it', es:'correr', rad:'correr, curso'},
    moneo:{la:'moneō, monēre, monuī, monitum', def:'cōnsilium dat; admonet', es:'aconsejar, advertir', rad:'amonestar, monitor'},
    demissus:{la:'dēmissus, -a, -um', def:'humilis', es:'bajo'},
    celsus:{la:'celsus, -a, -um', def:'altus', es:'alto, elevado', rad:'excelso'},
    ignis:{la:'ignis, ignis m.', def:'flamma', es:'fuego', rad:'ígneo, ignición'},
    aduro:{la:'adūrō, adūrere, adussī, adustum', def:'ūrit', es:'quemar', rad:'adusto'},
    audax:{la:'audāx, audācis', def:'quī multum audet', es:'audaz', rad:'audaz'},
    volatus:{la:'volātus, -ūs m.', def:'āctiō volandī', es:'vuelo'},
    desero:{la:'dēserō, dēserere, dēseruī, dēsertum', def:'relinquit', es:'abandonar', rad:'desertor, desierto'},
    cupido:{la:'cupīdō, cupīdinis f.', def:'cupiditās', es:'deseo, ansia', rad:'codicia, Cupido'},
    rapidus:{la:'rapidus, -a, -um', def:'celer; ārdēns', es:'rápido; abrasador', rad:'rápido'},
    vicinia:{la:'vīcīnia, -ae f.', def:'locus prope', es:'cercanía', rad:'vecindad, vecino'},
    sol:{la:'sōl, sōlis m.', def:'☀️ sīdus quod diem facit', es:'sol', rad:'sol, solar'},
    odoratus:{la:'odōrātus, -a, -um', def:'quī bene olet', es:'perfumado, oloroso', rad:'odorífero'},
    vinculum:{la:'vinculum, -ī n.', def:'quō aliquid ligātur', es:'atadura, vínculo', rad:'vínculo'},
    nudus:{la:'nūdus, -a, -um', def:'sine veste, sine tegumentō', es:'desnudo', rad:'desnudo'},
    quatio:{la:'quatiō, quatere, quassum', def:'movet, agitat', es:'sacudir'},
    lacertus:{la:'lacertus, -ī m.', def:'bracchium', es:'brazo'},
    remigium:{la:'rēmigium, -ī n.', def:'rēmī; quod nāvem movet', es:'remos; (aquí) las alas', rad:'remo'},
    careo:{la:'careō, carēre, caruī (+ abl.)', def:'nōn habet', es:'carecer de', rad:'carecer, carencia'},
    percipio:{la:'percipiō, percipere, percēpī, perceptum', def:'capit, sentit', es:'captar, percibir', rad:'percibir'},
    aura:{la:'aura, -ae f.', def:'āēr quī movētur', es:'brisa, aire', rad:'aura'},
    infelix:{la:'īnfēlīx, īnfēlīcis', def:'nōn fēlīx', es:'desdichado', rad:'infeliz'},
    medius:{la:'medius, -a, -um', def:'quī in mediō est', es:'medio, del medio', rad:'medio, mediano'},
    natus_f:{la:'nātus, -ī m.', def:'fīlius (verbum poēticum)', es:'hijo'},
    at:{la:'at', def:'sed', es:'pero'},
    locus:{la:'locus, -ī m. (pl. loca)', def:'ubi aliquid est', es:'lugar', f:'loci loco locum loca locorum locis', rad:'local, localidad, lugar'},
    ullus:{la:'ūllus, -a, -um', def:'aliquis (in negātiōne)', es:'alguno, ningún', f:'ullius ulli ullum ullam ullas ullos', rad:'nulo (nē + ūllus)'},
    regio:{la:'regiō, regiōnis f.', def:'pars terrae', es:'región', rad:'región'}
  };

  const LESSON = [
    {t:'story', step:0, note:['Un padre y un hijo','Ovidio (43 a. C.–17 d. C.) reunió en las Metamorfosis más de doscientos mitos. El de Dédalo e Ícaro, padre e hijo que escapan volando de Creta, se ha leído durante siglos como una lección sobre la medida, la técnica y el orgullo.']},
    {t:'mc', step:1, lat:1, kick:'Intellege · responde en latín', q:'Cūr Titus Rōmam īre cupit?', o:['Ut iūs discat.','Ut imperātōrem videat.','Ut nāvem emat.'], a:0, ex:'«Rōmam īre cupiēbat, ut iūs disceret.»', note:['Finalidad','ut + subjuntivo.']},
    {t:'mc', step:1, listen:1, kick:'Intellege · escucha', q:'¿Qué le aconseja Dédalo a Ícaro?', o:['No volar ni demasiado alto ni demasiado bajo.','Volar siempre lo más alto posible, cerca del sol.','Volar muy bajo, tocando el agua con las alas.'], a:0, ex:'Muy alto, el sol derrite la cera; muy bajo, el agua empapa las plumas.', note:['El consejo','El término medio.']},
    {t:'mc', step:1, kick:'Intellege', q:'¿Por qué Lucio cuenta esa historia justo ahora?', o:['Porque teme que su hijo, como Ícaro, se arriesgue demasiado lejos de casa.','Porque quiere que Tito aprenda a trabajar las plumas y la cera como artesano.','Porque Tito le pidió una historia de pájaros para contársela a su hermana.'], a:0, ex:'El mito sirve de consejo indirecto. Tito lo entiende: «Nōn sum Īcarus. Mediā viā ībō.»', note:['El mito como consejo','Hablar sin sermonear.']},
    {t:'grammar', step:2, kick:'Invenī · concessīvum', q:'«Licet longum sit iter…» «Terrās licet et undās obstruat…» «Omnia possideat…» ¿Qué expresa ese subjuntivo?', ex2:[['licet longum <b>sit</b> iter','aunque el viaje sea largo'],['licet… obstru<b>at</b>','aunque me cierre (tierras y mares)'],['omnia possid<b>eat</b>','que lo posea todo (concedido)']], o:['Concesión: se admite algo para afirmar lo contrario («aunque…, sin embargo…»).','Finalidad: se dice para qué se hace algo («para que…, a fin de que…»).','Causa: se explica por qué ocurre algo («porque…, puesto que…»).'], a:0, ex:'Licet + subjuntivo = «aunque». También el subjuntivo solo puede conceder: possideat, «admitamos que lo posea». Otras conjunciones concesivas: quamquam (con indicativo), cum (con subjuntivo).', note:['Subjuntivo concesivo','«Aunque…».']},
    {t:'grammar', step:2, kick:'Invenī · imperātīvus futūrus', q:'«Ītō, fīlī! Epistulās mittitō!» ¿Qué forma es -tō?', ex2:[['ī! / ītō!','¡ve! / ¡irás! (para después)'],['mitte! / mittitō!','¡manda! / ¡mandarás!'],['estō!','¡sé! (para siempre)']], o:['El imperativo futuro: una orden que vale para más adelante o para siempre.','El participio de futuro: describe a quien está a punto de hacer algo.','El perfecto pasivo: cuenta lo que alguien ya recibió o mandó.'], a:0, ex:'Es la forma de las leyes antiguas (las Doce Tablas: «sī in iūs vocat, ītō»: si lo cita a juicio, que vaya). También aparece en Ovidio: «ut amēris, amābilis estō».', note:['Imperativo futuro','-tō, -tōte.']},
    {t:'grammar', step:2, kick:'Invenī · praesēns historicum', q:'En el poema: «nūdōs quatit ille lacertōs… nōn ūllās percipit aurās». El relato es pasado. ¿Por qué presente?', ex2:[['quatit','sacude (= sacudió)'],['percipit','capta (= captó)'],['mollit','ablanda (= ablandó)']], o:['Es el presente histórico: acerca la escena al lector y la hace más viva.','Es un futuro disfrazado: anuncia lo que va a pasar más adelante.','Es un descuido del poeta: mezcló los tiempos para completar el verso.'], a:0, ex:'También en español: «En 1492 Colón llega a América». Ovidio alterna pasado y presente para dar ritmo.', note:['Presente histórico','Narrar en presente.']},
    {t:'rule', r:0, step:2, note:['Concesivas e imperativo futuro','La tabla de este capítulo.']},
    {t:'cloze', step:3, kick:'Exercē · concessīvum', text:'Licet longum ___ iter, Rōmam ībō.', o:['sit','est','erit'], a:0, ex:'Licet + subjuntivo: sit.', note:['licet','subjuntivo.']},
    {t:'cloze', step:3, kick:'Exercē · imperātīvus futūrus', text:'Epistulās saepe mitti___!', o:['tō','te','s'], a:0, ex:'Imperativo futuro: mittitō.', note:['-tō','para después.']},
    {t:'cloze', step:3, kick:'Exercē · nē final', text:'Nē nimis altē volēs, ___ sōl cērās molliat.', o:['nē','ut','sī'], a:0, ex:'Finalidad negativa: nē, «para que no».', note:['nē','repaso del XVII.']},
    {t:'cloze', step:3, kick:'Exercē · comparātīvus', text:'Īcarus alti___ volāvit.', o:['us','or','ssimē'], a:0, ex:'Comparativo del adverbio: altius, «más alto».', note:['Comparativo','repaso del XV.']},
    {t:'pairs', step:3, kick:'Exercē · Metamorphōsēs', q:'Une cada palabra del poema con su significado.', pairs:[['penna','pluma'],['cēra','cera'],['āēr','aire'],['sōl','sol'],['lacertus','brazo']], note:['Vocabulario','del vuelo.']},
    {t:'mc', step:3, kick:'Exercē · rādīcēs', q:'¿Por qué el 25 de diciembre se llama «Navidad»?', o:['Porque viene de nātālis (diēs), «día del nacimiento».','Porque procede de nāvis, «barco», según algunos.','Porque procede de nix, «nieve», por el invierno europeo.'], a:0, ex:'Nātīvitās y nātālis vienen de nāscor. En el poema, Dédalo siente nostalgia del locus nātālis, su tierra natal.', note:['Nāscor','nacer.']},
    {t:'reading', step:4, title:'Daedalus et Īcarus', src:'Ovidio, Metamorfosis VIII 183–187, 203–206, 223–228 y 231–232 (8 d. C.) · texto latino auténtico (selección)', intro:'Cuatro momentos: la decisión de Dédalo, su consejo, la caída de Ícaro y el grito del padre. Busca el subjuntivo concesivo y el presente histórico.', lines:[
      {la:'Daedalus intereā Crētēn longumque perōsus', es:'Dédalo, entretanto, harto de Creta y de su largo'},
      {la:'exsilium tāctusque locī nātālis amōre', es:'destierro, y tocado por el amor a su tierra natal,'},
      {la:'clausus erat pelagō. «Terrās licet» inquit «et undās', es:'estaba encerrado por el mar. «Aunque me cierre», dijo, «las tierras y las olas,'},
      {la:'obstruat: at caelum certē patet; ībimus illāc.', es:'el cielo, sin duda, está abierto: iremos por allí.'},
      {la:'Omnia possideat, nōn possidet āera Mīnōs.»', es:'Que lo posea todo: el aire no lo posee Minos.»'},
      {la:'Īnstruit et nātum «mediōque ut līmite currās,', es:'E instruye a su hijo: «Te aconsejo, Ícaro, que vayas por el camino del medio,'},
      {la:'Īcare,» ait, «moneō, nē, sī dēmissior ībis,', es:'para que, si vas demasiado bajo,'},
      {la:'unda gravet pennās, sī celsior, ignis adūrat.', es:'el agua no empape tus plumas; y si vas demasiado alto, no las queme el fuego.'},
      {la:'Inter utrumque volā.»', es:'Vuela entre ambos.»'},
      {la:'cum puer audācī coepit gaudēre volātū', es:'cuando el muchacho empezó a disfrutar del vuelo audaz'},
      {la:'dēseruitque ducem caelīque cupīdine tractus', es:'y abandonó a su guía, y arrastrado por el deseo del cielo'},
      {la:'altius ēgit iter. Rapidī vīcīnia sōlis', es:'subió más alto. La cercanía del sol abrasador'},
      {la:'mollit odōrātās, pennārum vincula, cērās.', es:'ablanda la cera perfumada que ataba las plumas.'},
      {la:'Tābuerant cērae: nūdōs quatit ille lacertōs,', es:'La cera se había derretido: él sacude los brazos desnudos'},
      {la:'rēmigiōque carēns nōn ūllās percipit aurās.', es:'y, sin alas que lo sostengan, no atrapa ningún aire.'},
      {la:'At pater īnfēlīx, nec iam pater, «Īcare,» dīxit,', es:'Pero el padre desdichado, que ya no era padre, gritó: «¡Ícaro!»;'},
      {la:'«Īcare,» dīxit «ubi es? quā tē regiōne requīram?»', es:'«Ícaro», gritó, «¿dónde estás? ¿En qué región te buscaré?»'}
    ], an:'«Pater… nec iam pater»: una de las frases más tristes de la poesía latina, porque al perder al hijo deja de ser padre. Fíjate en «pennārum vincula»: aposición de cērās (la cera es la atadura de las plumas). Requīram es subjuntivo deliberativo: «¿dónde voy a buscarte?».'},
    {t:'pics', step:5, kick:'Repete · tesserae', note:['Repaso intercalado','Palabras de viajes.'], items:[['urbs',['urbs','villa','pons']],['fabula',['fabula','cena','forum']],['familia',['familia','miles','puer']]]},
    {t:'mc', step:6, kick:'Cōgitā · philosophia', q:'«Inter utrumque volā.» ¿Con qué idea de Aristóteles se relaciona?', o:['Con la virtud como término medio entre dos extremos (por ejemplo, la valentía entre la cobardía y la temeridad).','Con el motor inmóvil: todo lo que se mueve es movido por otro, hasta llegar a un primero que nadie mueve.','Con la catarsis: la tragedia purifica al espectador por medio de la compasión y el temor ante el héroe.'], a:0, ex:'En la Ética a Nicómaco (libro II), la virtud es un término medio relativo a nosotros, fijado por la razón. No es mediocridad: es acertar.', note:['El término medio','Aristóteles.']},
    {t:'mc', step:6, kick:'Cōgitā · iūs', q:'Dédalo inventó una técnica sin saber del todo sus riesgos. ¿Qué principio del derecho ambiental colombiano pide prudencia en esos casos?', o:['El principio de precaución (Ley 99 de 1993, artículo 1): la falta de certeza científica no justifica posponer medidas ante un peligro de daño grave.','El principio de quien contamina paga (Ley 99 de 1993): el que causa un daño ambiental debe asumir el costo de repararlo y las tasas del caso.','El principio de favorabilidad (artículo 29 de la Constitución): entre dos leyes penales se aplica la que resulte más benigna para el procesado.'], a:0, ex:'Ícaro es la imagen del riesgo técnico sin medida. ¿Qué tecnologías actuales te parecen «alas de cera»?', note:['Ruta del derecho','Técnica y prudencia.']},
    {t:'sent', step:6, note:['Sententia antiqua','Lo dice Dédalo: el ingenio humano encuentra una salida donde el poder parece cerrarlo todo.']},
    {t:'cando', step:6, note:['Autoevaluación','Ya reconozco el subjuntivo concesivo, el imperativo futuro y el presente histórico.']}
  ];

  const RULES = [
    {title:'Concesivas e imperativo futuro', rows:[['forma','modo','ejemplo','traducción'],['licet + subj.','subjuntivo','licet longum sit iter','aunque el viaje sea largo'],['quamquam + ind.','indicativo','quamquam longum est','aunque es largo'],['subj. concesivo','subjuntivo','omnia possideat','que lo posea todo'],['imperativo futuro sg.','-tō','ītō, mittitō, estō','irás, mandarás, serás'],['imperativo futuro pl.','-tōte','ītōte, estōte','iréis, seréis']],
      es:['Las concesivas admiten un hecho para negar su consecuencia: «aunque…, sin embargo…».','El imperativo futuro aparece en leyes, testamentos, recetas y consejos para siempre.','El presente histórico narra hechos pasados en presente para darles viveza.']}
  ];
  const SENT = {la:'Omnia possideat, nōn possidet āera Mīnōs.', es:'Que lo posea todo: el aire no lo posee Minos.', src:'Ovidio, Metamorfosis VIII 187 (8 d. C.)', know:['omnis','possideo','aer','minos'], ask:'¿Qué «aire» queda libre cuando todo parece cerrado? ¿Qué puede la inteligencia frente al poder?'};
  const CANDO = ['Ya entiendo el subjuntivo concesivo con licet.','Ya reconozco el imperativo futuro en -tō.','Ya leí a Ovidio en su latín original.'];
  const MOSAIC = ['daedalus','icarus','artifex','ala','penna','cera','volo_a','nimis','humilis','exsilium','claudo','licet','pateo','possideo','aer','moneo','ignis','audax','sol','vinculum','careo','infelix','regio'];

  L.addChapter({key:'c28', order:28, gradus:4, n:'XXVIII', title:'Ovidius', desc:'Tito quiere estudiar derecho en Roma, y su padre le cuenta la historia de Dédalo e Ícaro. Concesivas e imperativo futuro.',
    story:STORY, vocab:VOCAB, forms:{loci:'locus', ullas:'ullus', creten:'creta', perosus:'perosus', tactus:'tango', clausus:'claudo', ibimus:'eo', ibo:'eo', ibis:'eo', ito:'eo', aera:'aer', natum:'natus_f', medio:'medius', mediā:'medius', media:'medius', curras:'curro', ait:'aio', utrumque:'uterque', coepit:'coepi', egit:'ago', tractus:'traho', altius:'altus', mittito:'mitto', requiram:'requiro', amplexus:'amplector', mali:'malus', fili:'filius', captus:'capio', disceret:'disco', abest:'absum', accidat:'accido'}, lesson:LESSON, rules:RULES, sent:SENT, cando:CANDO, mosaic:MOSAIC,
    end:'En el Capítulo XXIX, en Roma, Tito deja los estudios para mañana… hasta que Horacio le enseña a aprovechar el día.'});
})(window.LUCERNA);
