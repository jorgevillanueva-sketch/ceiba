/* Lucerna · Capitulum XXXVI «Vulgāta». Lectura auténtica: Apocalipsis 21,1-5 y 21,23 en la Vulgata de Jerónimo
   (Latin Dependency Treebank 2.1). Cierre del Gradus III. Marco: salto de dos siglos en Emerita (santa Eulalia, †304;
   Prudencio, Peristephanon III); lucernas tardorromanas con el crismón. Cōgitā: Constitución, arts. 1, 13 y 19. */
LUCERNA.addChapter({
  key:'c36', n:36, grade:3, lectio:'vulgata1',
  title:'Capitulum XXXVI · Vulgāta', es:'Un cielo nuevo', small:'Gradus III · lectura auténtica: la Vulgata',
  desc:'Damos un salto de casi trescientos años. En Emerita, ya cristiana, una lámpara del taller de la familia de Tito sigue encendida: alumbra a alguien que lee la nueva Biblia latina, la que revisó y tradujo Jerónimo.',
  sents:{c36:{la:"Ego sum Alpha et Ōmega, prīncipium et fīnis.", es:"Yo soy el Alfa y la Omega, el principio y el fin.", src:"Apocalipsis 21, 6 (Vulgata)", ask:"¿Por qué el texto usa la primera y la última letra del alfabeto griego para hablar de Dios? ¿Qué otras culturas expresan la totalidad con imágenes parecidas?"}},
  people:{},
  end:['Gradus III terminado', 'Has leído a César y la Vulgata en su latín original. Ya dominas el subjuntivo, el estilo indirecto, los participios, el gerundivo y las condicionales: tienes las herramientas para leer a los grandes autores del Gradus IV.'],
  culture:['Emerita cristiana', 'A comienzos del siglo IV, Emerita Augusta era la capital de la diócesis de las Hispanias. Allí murió mártir la joven Eulalia (año 304), a quien el poeta hispano Prudencio dedicó un himno (Peristephanon III). Las lámparas de aceite de la época llevan a veces el crismón, el monograma de Cristo (☧): el mismo objeto de la familia de Tito pasaba a expresar una fe nueva. Hacia el año 382, el papa Dámaso encargó a Jerónimo revisar las traducciones latinas de la Biblia: revisó los Evangelios y tradujo del hebreo el Antiguo Testamento (el resto del Nuevo lo revisaron otros). Esa Biblia, llamada luego Vulgata («divulgada»), fue el texto oficial de la Iglesia latina hasta el siglo XX y el gran libro escolar de la Edad Media.'],
  vocab:{
    alpha:{la:'Alpha', def:'Alpha: prīma littera Graeca', es:'alfa (primera letra griega)', nogen:1, nolex:1},
    omega:{la:'Ōmega', def:'Ōmega: ultima littera Graeca', es:'omega (última letra griega)', nogen:1, nolex:1},
    civitas:{la:'cīvitās, -ātis f.', def:'cīvitās: urbs; cīvēs; iūs cīvis', es:'ciudad; ciudadanía', rad:'ciudad, ciudadano, civil'},
    sanctus:{la:'sānctus, -a, -um', def:'sānctus: deō sacer, pūrus', es:'santo', rad:'santo, santidad, santuario'},
    sponsa:{la:'spōnsa, -ae f.', def:'spōnsa: puella quae nūptūra est', es:'novia, prometida', rad:'esposa'},
    thronus:{la:'thronus, -ī m.', def:'thronus: sella rēgis', es:'trono', rad:'trono, destronar'},
    tabernaculum:{la:'tabernāculum, -ī n.', def:'tabernāculum: tentōrium, domus parva', es:'tienda, morada', rad:'tabernáculo (taberna)'},
    lacrima:{la:'lacrima, -ae f.', def:'lacrima: aqua ex oculīs fluēns', es:'lágrima', rad:'lágrima, lacrimal'},
    luctus:{la:'luctus, -ūs m.', def:'luctus: dolor propter mortem', es:'luto, duelo', rad:'luto, luctuoso'},
    dolor:{la:'dolor, -ōris m.', def:'dolor: quod aegrī sentiunt', es:'dolor', rad:'dolor, doloroso'},
    fidelis:{la:'fidēlis, -e', def:'fidēlis: cui crēdī potest', es:'fiel', rad:'fiel, fidelidad'},
    claritas:{la:'clāritās, -ātis f.', def:'clāritās: lūx, splendor', es:'claridad, resplandor', rad:'claridad'},
    doleo:{la:'doleō, -ēre, doluī, dolitum', def:'dolet: dolōrem sentit; trīstis est', es:'doler; sentir dolor, lamentar', rad:'doler, duelo'},
    ultra:{la:'ultrā', def:'ultrā: magis, longius; nōn ultrā: nōn iam', es:'más allá; (nōn ultrā) ya no', nogen:1, rad:'ultra-, ultramar'},
  },
  pre:[
    {t:'mc', step:0, kick:'Ante lēctiōnem · praevidē', q:'El texto empieza: «Et vīdī caelum novum et terram novam». ¿Qué tipo de texto es?', o:['Una visión profética: alguien cuenta lo que vio.','Una ley.','Un informe militar.'], a:0, ex:'vīdī (1.ª persona, perfecto): el narrador cuenta una visión. El Apocalipsis («revelación») es un libro de visiones.', note:['Género','El Apocalipsis no es «el fin del mundo», sino una «revelación».']},
    {t:'pairs', step:0, kick:'Ante lēctiōnem · verba', note:['Vocabulario previo','Palabras que vas a encontrar.'], pairs:[['cīvitās','ciudad'],['thronus','trono'],['lacrima','lágrima'],['luctus','luto, duelo'],['spōnsa','novia']]},
    {t:'mc', step:0, kick:'Ante lēctiōnem · pronūntiātiō', q:'¿Cómo se lee caelum en la pronunciación eclesiástica?', o:['[chélum]','[káilum]','[célum] como en español'], a:0, ex:'En la pronunciación restituida (clásica) es [káilum]; en la eclesiástica, la de Italia y de la Iglesia, [chélum]. Las dos son legítimas para la Vulgata.', note:['Pronunciación','Cámbiala en Ajustes.']}
  ],
  extra:[
    {t:'mc', step:1, kick:'Intellege · argūmentum', q:'¿Qué desaparecerá, según la voz del trono?', o:['La muerte, el duelo, el clamor y el dolor.','El sol y la luna para siempre.','Los reyes de la tierra.'], a:0, ex:'Mors ultrā nōn erit, neque luctus neque clāmor neque dolor.', note:['Comprensión','La promesa.']},
    {t:'mc', step:1, kick:'Intellege · argūmentum', q:'¿Por qué la ciudad no necesita sol ni luna?', o:['Porque la gloria de Dios la ilumina y su lámpara es el Cordero.','Porque es de día siempre por casualidad.','Porque tiene muchas lámparas de aceite.'], a:0, ex:'Clāritās Deī inlūmināvit eam, et lucerna eius est Agnus.', note:['Imagen','La lucerna, símbolo de esta app.']},
    {t:'cloze', step:3, kick:'Exercē · participium', text:'Vīdī cīvitātem sānctam dēscend___ dē caelō.', o:['entem','ēns','entis'], a:0, ex:'Participio de presente concertado con cīvitātem (acus. sg.).', note:['Participio','Concordancia.']},
    {t:'cloze', step:3, kick:'Exercē · futūrum', text:'Mors ultrā nōn er___.', o:['it','at','ēbat'], a:0, ex:'Futuro de sum: erit.', note:['Futuro','sum: erō, eris, erit.']},
    {t:'mc', step:3, kick:'Exercē · fōrmae', q:'«Ecce nova faciō omnia.» ¿Qué concuerda con omnia?', o:['nova: «todas las cosas nuevas» (neutro plural).','faciō.','ecce.'], a:0, ex:'nova omnia: acusativo neutro plural. El orden separa el adjetivo para darle relieve: «nuevas hago todas las cosas».', note:['Hipérbaton','El orden al servicio del sentido.']},
    {t:'mc', step:6, kick:'Cōgitā · rādīcēs', q:'¿Por qué se llama «Vulgata»?', o:['Porque era la versión «divulgada», de uso común (vulgātus: difundido).','Porque es vulgar o grosera.','Por el nombre de su traductor.'], a:0, ex:'vulgus = el pueblo; vulgāre = difundir, hacer común. De la misma raíz: divulgar, vulgar (en su sentido original: «del pueblo»).', note:['Etimología','Una palabra que cambió de valor.']},
    {t:'mc', step:6, kick:'Cōgitā · iūs', q:'¿Qué garantiza la Constitución de Colombia sobre la religión?', o:['La libertad de cultos: toda persona puede profesar libremente su religión, y todas las confesiones son igualmente libres ante la ley (art. 19).','Que el catolicismo es la religión oficial.','Que la religión es obligatoria en los colegios.'], a:0, ex:'La Constitución de 1991 (art. 19) consagra la libertad de cultos; la Corte Constitucional ha declarado que Colombia es un Estado laico. Leer la Vulgata en clase de latín es leer un texto fundamental de la cultura occidental, con respeto a todas las creencias.', note:['Libertad religiosa','Un texto clásico en un Estado laico.']}
  ],
  mosaic:['civitas','sanctus','sponsa','thronus','tabernaculum','lacrima','luctus','dolor','fidelis','claritas','ultra','egeo']
});
