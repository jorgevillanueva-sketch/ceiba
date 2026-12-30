/* Lucerna · Probātiō IV «Nōn omnis moriar» · cierre del Gradus IV y del curso.
   Relato original de repaso + texto auténtico: Horacio, Odas III 30, 1–9 (PerseusDL, phi0893.phi001). */
(function (L) {
  const PEOPLE = {D: {name: 'Custōs', color: '#4f6b3a'}};
  const STORY = [
    {w:'N', la:'Hodiē Ēmerita Augusta Mērida vocātur, et in eā est mūsēum magnum artis Rōmānae.', es:'Hoy Emerita Augusta se llama Mérida, y en ella hay un gran museo de arte romano.', pic:'urbs', gl:['mūsēum: locus ubi rēs antīquae servantur']},
    {w:'N', la:'Discipulus Columbiānus mūsēum vīsitat. Tū es ille discipulus!', es:'Un estudiante colombiano visita el museo. ¡Tú eres ese estudiante!', pic:'schola'},
    {w:'Y', la:'Ecce lucerna antīqua! Nōnne in eā scrīptum est LVCIVS FECIT?', es:'¡Mira, una lámpara antigua! ¿No está escrito en ella LUCIO LA HIZO?', pic:'lucerna', gl:['nōnne: «¿no es verdad que…?»']},
    {w:'D', la:'Itā est. Hanc lucernam figulus Ēmeritēnsis fēcit abhinc plūs quam mīlle octingentōs annōs.', es:'Así es. Esta lámpara la hizo un alfarero de Emerita hace más de mil ochocientos años.', pic:'lucerna', gl:['abhinc: ante hoc tempus']},
    {w:'Y', la:'Licet antīqua sit, adhūc lūcēre potest!', es:'Aunque sea antigua, ¡todavía puede alumbrar!', pic:'lucerna', gl:['licet sit: etsī est']},
    {w:'D', la:'Fortasse. Sed nē eam tetigeris: vīsitātōribus nōn licet.', es:'Quizá. Pero no la toques: a los visitantes no les está permitido.', pic:'vir', gl:['nē tetigeris: nōlī tangere']},
    {w:'Y', la:'Quis scit quot hominēs ad lūmen eius lēgerint?', es:'¿Quién sabe cuántas personas habrán leído a su luz?', pic:'liber', gl:['lēgerint: coniūnctīvus (interrogātiō oblīqua)']},
    {w:'D', la:'Nēmō scit. Sed dīcunt quod lūx, quam figulus fēcit, numquam omnīnō exstincta est.', es:'Nadie lo sabe. Pero dicen que la luz que hizo el alfarero nunca se apagó del todo.', pic:'lucerna', gl:['dīcunt quod: dīcunt lūcem… exstinctam esse']},
    {w:'N', la:'Tū lucernam diū spectāvistī, dōnec custōs dīxit mūsēum claudī.', es:'Miraste la lámpara largo rato, hasta que el guardián dijo que el museo iba a cerrar.', pic:'lucerna'},
    {w:'Y', la:'Valē, Lūcī! Nōn omnis mortuus es.', es:'¡Adiós, Lucio! No has muerto del todo.', pic:'lucerna', gl:['nōn omnis: nōn tōtus']},
    {w:'N', la:'Nam quī lūmen aliīs dat, nōn omnis moritur.', es:'Porque quien da luz a otros no muere del todo.', pic:'lucerna'}
  ];

  const VOCAB = {
    museum:{la:'mūsēum, -ī n.', def:'locus ubi rēs antīquae servantur et spectantur', es:'museo', f:'museum musei museo', rad:'museo'},
    merida:{la:'Mērida', def:'nōmen hodiernum Ēmeritae Augustae', es:'Mérida', nog:1},
    columbianus:{la:'Columbiānus, -a, -um', def:'ex Columbiā', es:'colombiano', f:'columbianus columbiana'},
    visito:{la:'vīsitō, vīsitāre, vīsitāvī', def:'saepe aut libenter videt; adit', es:'visitar', f:'visito visitat visitant', rad:'visitar, visita'},
    visitator:{la:'vīsitātor, vīsitātōris m.', def:'quī vīsitat', es:'visitante', f:'visitator visitatoribus visitatores'},
    emeritensis:{la:'Ēmeritēnsis, -e', def:'ex Ēmeritā', es:'emeritense, de Mérida', f:'emeritensis'},
    abhinc:{la:'abhinc (+ acc.)', def:'ante hoc tempus', es:'hace (tanto tiempo)'},
    octingenti:{la:'octingentī, -ae, -a', def:'DCCC', es:'ochocientos', f:'octingenti octingentos', nog:1},
    adhuc:{la:'adhūc', def:'usque ad hoc tempus', es:'todavía, hasta ahora'},
    exstinguo:{la:'exstinguō, exstinguere, exstīnxī, exstinctum', def:'ignem aut lūcem dēlet', es:'apagar, extinguir', f:'exstinguo exstincta exstinctus', rad:'extinguir, extintor'},
    omnino:{la:'omnīnō', def:'tōtum, prōrsus', es:'del todo, completamente'},
    monumentum:{la:'monumentum, -ī n.', def:'quod memoriam servat', es:'monumento', rad:'monumento (de moneō, «recordar»)'},
    perennis:{la:'perennis, -e', def:'quī per annōs manet', es:'perenne, duradero', f:'perennis perennius', rad:'perenne'},
    regalis:{la:'rēgālis, -e', def:'rēgis, rēgius', es:'regio, real', f:'regalis regali regalique', rad:'regalo, real'},
    situs:{la:'situs, -ūs m.', def:'positiō; mōlēs; vetustās', es:'posición; mole; desgaste del tiempo', f:'situs situ'},
    pyramis:{la:'pȳramis, pȳramidis f.', def:'sepulcrum magnum rēgum Aegyptiōrum', es:'pirámide', f:'pyramis pyramidum', rad:'pirámide'},
    imber:{la:'imber, imbris m.', def:'pluvia', es:'lluvia', f:'imber imbris'},
    edax:{la:'edāx, edācis', def:'quī multum ēdit, cōnsūmit', es:'voraz', f:'edax edacis'},
    aquilo:{la:'Aquilō, Aquilōnis m.', def:'ventus ā septentriōnibus', es:'Aquilón, viento del norte', f:'aquilo aquilonis'},
    impotens:{la:'impotēns, impotentis', def:'quī sē regere nōn potest', es:'desenfrenado, sin control', f:'impotens impotentis'},
    diruo:{la:'dīruō, dīruere, dīruī, dīrutum', def:'dēstruit', es:'derribar', f:'diruo diruere'},
    innumerabilis:{la:'innumerābilis, -e', def:'quī numerārī nōn potest', es:'innumerable', rad:'innumerable'},
    series:{la:'seriēs, -ēī f.', def:'ōrdō continuus', es:'serie, sucesión', f:'series seriei', rad:'serie'},
    fuga:{la:'fuga, -ae f.', def:'āctiō fugiendī', es:'huida, fuga', f:'fuga fugae fugam', rad:'fuga, fugaz'},
    libitina:{la:'Libitīna, -ae f.', def:'dea fūnerum; mors', es:'Libitina, diosa de los funerales', f:'libitina libitinam'},
    cresco:{la:'crēscō, crēscere, crēvī', def:'maior fit', es:'crecer', f:'cresco crescam crescit', rad:'crecer, creciente'},
    recens:{la:'recēns, recentis', def:'novus', es:'reciente, fresco', f:'recens recentis', rad:'reciente'},
    capitolium:{la:'Capitōlium, -ī n.', def:'collis Rōmae cum templō Iovis', es:'el Capitolio', f:'capitolium capitolio', rad:'capitolio'},
    scando:{la:'scandō, scandere, scandī', def:'ascendit', es:'subir', f:'scando scandet scandit', rad:'escalar, ascender'},
    tacitus:{la:'tacitus, -a, -um', def:'quī tacet', es:'callado, silencioso', f:'tacitus tacita tacitā', rad:'tácito'},
    virgo:{la:'virgō, virginis f.', def:'puella; (hīc) virgō Vestālis', es:'doncella; (aquí) la vestal', f:'virgo virgine virginis', rad:'virgen'},
    exigo:{la:'exigō, exigere, exēgī, exāctum', def:'perficit, ad fīnem dūcit', es:'terminar, llevar a cabo; exigir', f:'exigo exegi exigit', rad:'exigir, exacto'},
    vito:{la:'vītō, vītāre, vītāvī, vītātum', def:'fugit, dēclīnat', es:'evitar', f:'vito vitabit vitat', rad:'evitar, inevitable'},
    pontifex:{la:'pontifex, pontificis m.', def:'sacerdōs Rōmānus', es:'pontífice', f:'pontifex pontificis', rad:'pontífice'}
  };

  const LESSON = [
    {t:'story', step:0, note:['Probātiō final','Más de mil ochocientos años después, la lámpara de Lucio está en un museo. Este relato repasa todo el Gradus IV: preguntas con nōnne, licet, la prohibición con nē, los impersonales, dōnec y el quod medieval. Después leerás el poema con que Horacio cerró sus Odas.']},
    {t:'mc', step:1, lat:1, kick:'Probātiō · intellege', q:'Ubi nunc est lucerna Lūciī?', o:['In mūsēō Ēmeritae Augustae.','In cellā Thomae.','In forō Karthāginis.'], a:0, ex:'Hoy Emerita Augusta se llama Mérida, y la lámpara está en su museo.', note:['Comprensión literal','Dónde termina la historia.']},
    {t:'mc', step:1, lat:1, kick:'Probātiō · intellege', q:'Cūr discipulus lucernam tangere nōn potest?', o:['Quia vīsitātōribus nōn licet.','Quia lucerna adhūc ardet.','Quia custōs lucernam āmīsit.'], a:0, ex:'«Nē eam tetigeris: vīsitātōribus nōn licet.» Licet + dativo (c. XXX).', note:['Impersonal','licet + dativo.']},
    {t:'mc', step:1, kick:'Probātiō · intellege', q:'«Quī lūmen aliīs dat, nōn omnis moritur.» ¿Qué quiere decir la última frase?', o:['Que quien ayuda a otros a ver y a aprender sigue vivo en lo que deja.','Que las lámparas de barro bien hechas no se rompen ni se apagan nunca.','Que Lucio, de algún modo, sigue vivo y trabaja escondido en el museo.'], a:0, ex:'Es un eco del poema de Horacio que vas a leer: «nōn omnis moriar». Vale para Lucio, para los autores… y para un buen maestro.', note:['El sentido del relato','Lo que permanece.']},
    {t:'reading', step:1, title:'Exēgī monumentum', src:'Horacio, Odas III 30, 1–9 (23 a. C.) · texto latino auténtico', intro:'Con este poema Horacio cerró los tres primeros libros de sus Odas. Habla de su obra como de un monumento que el tiempo no podrá destruir.', lines:[
      {la:'Exēgī monumentum aere perennius', es:'He levantado un monumento más duradero que el bronce'},
      {la:'rēgālīque sitū pȳramidum altius,', es:'y más alto que la mole regia de las pirámides,'},
      {la:'quod nōn imber edāx, nōn Aquilō impotēns', es:'que ni la lluvia voraz ni el Aquilón desenfrenado'},
      {la:'possit dīruere aut innumerābilis', es:'podrán derribar, ni la innumerable'},
      {la:'annōrum seriēs et fuga temporum.', es:'serie de los años y la huida del tiempo.'},
      {la:'Nōn omnis moriar, multaque pars meī', es:'No moriré del todo, y gran parte de mí'},
      {la:'vītābit Libitīnam; usque ego posterā', es:'escapará de Libitina; yo creceré siempre'},
      {la:'crēscam laude recēns, dum Capitōlium', es:'renovado por la alabanza futura, mientras al Capitolio'},
      {la:'scandet cum tacitā virgine pontifex.', es:'suba el pontífice con la vestal silenciosa.'}
    ], an:'Aere y sitū son ablativos de comparación (c. XV): «más duradero que el bronce», «más alto que la mole». Quod… possit es un relativo con subjuntivo de carácter: «tal que no puedan derribarlo». Horacio pensó que Roma sería eterna y que su fama duraría mientras durara el culto del Capitolio. Roma cayó; los versos siguen aquí, y tú los acabas de leer.'},
    {t:'mc', step:1, kick:'Probātiō · Horātius', q:'¿Qué es el «monumento» del que habla Horacio?', o:['Su obra poética, que durará más que el bronce y las pirámides.','Una estatua suya de bronce, que Augusto mandó poner en el foro.','Su tumba en el Capitolio, más alta que las pirámides de Egipto.'], a:0, ex:'Es una metáfora: lo escrito resiste la lluvia, el viento y los siglos mejor que la piedra.', note:['Metáfora','La obra como monumento.']},
    {t:'cloze', step:3, kick:'Probātiō · formae', text:'___ in eā scrīptum est LVCIVS FECIT?', o:['Nōnne','Num','Utrum'], a:0, ex:'Nōnne espera un «sí» (c. XXV).', note:['nōnne','Capítulo XXV.']},
    {t:'cloze', step:3, kick:'Probātiō · formae', text:'Licet antīqua ___, adhūc lūcēre potest.', o:['sit','est','erit'], a:0, ex:'Licet concesivo + subjuntivo (c. XXVIII).', note:['licet','Capítulo XXVIII.']},
    {t:'cloze', step:3, kick:'Probātiō · formae', text:'Nē eam tetig___!', o:['eris','is','ēs'], a:0, ex:'Prohibición: nē + perfecto de subjuntivo (c. XXIX).', note:['Prohibición','Capítulo XXIX.']},
    {t:'cloze', step:3, kick:'Probātiō · formae', text:'Vīsitātōr___ nōn licet.', o:['ibus','ēs','um'], a:0, ex:'Licet + dativo: vīsitātōribus (c. XXX).', note:['Impersonales','Capítulo XXX.']},
    {t:'cloze', step:3, kick:'Probātiō · formae', text:'Quis scit quot hominēs ad lūmen eius lēg___?', o:['erint','unt','ent'], a:0, ex:'Pregunta indirecta: perfecto de subjuntivo, lēgerint (c. XIX y XXIX).', note:['Perfecto de subjuntivo','Capítulo XXIX.']},
    {t:'cloze', step:3, kick:'Probātiō · formae', text:'Inquiētum est cor nostrum, ___ requiēscat in tē.', o:['dōnec','quod','licet'], a:0, ex:'Dōnec «hasta que» + subjuntivo (c. XXXI).', note:['dōnec','Capítulo XXXI.']},
    {t:'cloze', step:3, kick:'Probātiō · formae', text:'Dīcunt ___ lūx numquam exstincta est.', o:['quod','ut','nē'], a:0, ex:'Quod + indicativo en lugar del acusativo con infinitivo, como en el latín medieval (c. XXXII).', note:['quod','Capítulo XXXII.']},
    {t:'cloze', step:3, kick:'Probātiō · formae', text:'Exēgī monumentum aer___ perennius.', o:['e','is','em'], a:0, ex:'Ablativo de comparación: aere, «que el bronce» (c. XV).', note:['Comparación','Capítulo XV.']},
    {t:'pairs', step:3, kick:'Probātiō · auctōrēs', q:'Une cada frase con su autor.', pairs:[['Ō tempora, ō mōrēs!','Cicerón'],['Ōdī et amō.','Catulo'],['Carpe diem.','Horacio'],['Servī sunt. Immō hominēs.','Séneca'],['Inquiētum est cor nostrum.','Agustín']], note:['Repaso','Los autores del Gradus IV.']},
        {t:'mc', step:3, kick:'Probātiō · metrum', q:'¿Qué dos versos forman el dístico elegíaco de Catulo (c. XXVI)?', o:['Un hexámetro, como el de Virgilio, y un pentámetro.','Dos endecasílabos, como los de un soneto español.','Un hexámetro, como el de Horacio, y un verso libre.'], a:0, ex:'Dístico elegíaco = hexámetro + pentámetro, como en el Catulo 101 que se leyó junto a la tumba de la abuela. El hexámetro solo es el verso de la épica (c. XXVII).', note:['Métrica','Capítulos XXVI y XXVII.']},
    {t:'mc', step:6, kick:'Probātiō · rādīcēs', q:'«Monumento» viene de moneō, «recordar, advertir» (c. XXVIII). ¿Qué es, entonces, un monumento?', o:['Algo hecho para que se recuerde.','Algo tan grande que se ve de lejos.','Algo de piedra que nadie puede mover.'], a:0, ex:'Monumentum es «lo que hace recordar». De la misma familia: amonestar, admonición y monitor. Los romanos relacionaban también con moneō la palabra mōnstrum, «prodigio que advierte», de donde viene mostrar (mōnstrāre).', note:['Moneō','recordar.']},
    {t:'mc', step:6, kick:'Cōgitā · tū', q:'Ya leíste a ocho grandes autores en su latín original. ¿Cuál de estas ideas te parece la más actual?', o:['Todas pueden serlo: el término medio de Ovidio, el «atrévete a saber» de Horacio, la dignidad común de Séneca, la inquietud de Agustín… La respuesta es tuya.','Ninguna, porque el latín es una lengua muerta.','Solo las de los autores cristianos.'], a:0, ex:'Una lengua que todavía nos hace pensar no está muerta del todo. Nōn omnis moritur.', note:['Reflexión final','El latín sigue hablando.']}
  ];

  L.addChapter({key:'p4', kind:'probatio', order:32.5, gradus:4, n:'P', title:'Nōn omnis moriar', desc:'La lámpara de Lucio, hoy, en un museo de Mérida… y tú frente a ella. Demuestra todo lo del Gradus IV.',
    story:STORY, vocab:VOCAB, people:PEOPLE, forms:{augustae:'augusta', vocatur:'voco', romanae:'romanus', lvcivs:'lucius', fecit:'facio', annos:'annus', sit:'sum', tetigeris:'tango', visitatoribus:'visitator', quot:'quot', legerint:'lego', dicunt:'dico', exstincta:'exstinguo', spectavisti:'specto', dixit:'dico', claudi:'claudo', mortuus:'morior', moritur:'morior', aliis:'alius', exegi:'exigo', aere:'aes', perennius:'perennis', situ:'situs', pyramidum:'pyramis', altius:'altus', possit:'possum', diruere:'diruo', annorum:'annus', temporum:'tempus', moriar:'morior', mei:'ego', vitabit:'vito', postera:'posterus', crescam:'cresco', laude:'laus', scandet:'scando', tacita:'tacitus', virgine:'virgo', merida:'merida', ciceron:'cicero'}, lesson:LESSON,
    end:'¡Felicidades! Terminaste Lucerna: los cuatro gradus, del aedīlis al cēnsor. Como la lámpara de Lucio, lo que aprendiste puede alumbrar a otros. Valē!'});
})(window.LUCERNA);
