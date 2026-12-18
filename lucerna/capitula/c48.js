/* Lucerna · Capitulum XLVIII «Iūstitia». Lectura final: Instituciones de Justiniano I 1 (análisis propio).
   Cierre del curso. Cōgitā: arts. 13 y 86; sentencia C-038 de 2020 (responsabilidad personal en las fotomultas). */
LUCERNA.addChapter({
  key:'c48', n:48, grade:4, lectio:'iustinianus1',
  title:'Capitulum XLVIII · Iūstitia', es:'Dar a cada uno lo suyo', small:'Gradus IV · derecho: Justiniano',
  desc:'Último capítulo. La lámpara de la familia de Tito llega, siglos después, a una facultad de derecho. Una estudiante la enciende para leer la primera página del Corpus iuris civilis, la que han leído todos los juristas de tradición romana, también en Colombia.',
  sents:{c48:{la:"Imperātōriam maiestātem nōn sōlum armīs decōrātam, sed etiam lēgibus oportet esse armātam.", es:"Conviene que la majestad imperial no solo esté adornada con las armas, sino también armada con las leyes.", src:"Justiniano, Instituciones, proemio (533 d. C.)", ask:"¿Qué significa hoy que el poder esté «armado con las leyes»? Relaciónalo con el Estado social de derecho (Constitución de 1991, art. 1)."}},
  people:{},
  end:['Lucerna completa: has terminado el curso', 'Has leído en latín original a Fedro, César, la Vulgata, Cicerón, Catulo, Ovidio, Virgilio, Horacio, Séneca, Salustio, Augusto, Tácito, Agustín y Justiniano. Supera las probātiōnēs para alcanzar el rango de cēnsor. Grātiās tibi, et valē!'],
  culture:['Del Corpus iuris a Andrés Bello', 'El Corpus iuris civilis de Justiniano (Instituciones, Digesto, Código y Novelas) se redescubrió en Bolonia hacia 1100 y fue la base de la enseñanza del derecho en las universidades europeas. De esa tradición nació el Código Civil francés de 1804 y, en América, el Código Civil chileno de Andrés Bello (1855), que Colombia adoptó en 1873 y que sigue vigente con reformas. Por eso un abogado colombiano usa todavía palabras y figuras romanas: usufructo, servidumbre, comodato, mutuo, culpa, dolo, buena fe.'],
  vocab:{
    imperatorius:{la:'imperātōrius, -a, -um', def:'imperātōrius: imperātōris', es:'imperial', rad:'imperatorio'},
    maiestas:{la:'maiestās, -ātis f.', def:'maiestās: magnitūdō, dignitās', es:'majestad', rad:'majestad, majestuoso'},
    arma:{la:'arma, -ōrum n. pl.', def:'arma: gladiī, scūta, hastae', es:'armas', nogen:1, f:[['arma','nominativo o acusativo plural'],['armōrum','genitivo plural'],['armīs','dativo o ablativo plural']], rad:'arma, armadura, armería'},
    decoro:{la:'decorō, -āre, -āvī, -ātum', def:'decorat: ōrnat', es:'adornar, decorar', rad:'decorar, decoro'},
    armo:{la:'armō, -āre, -āvī, -ātum', def:'armat: arma dat', es:'armar', rad:'armar, armado, ejército'},
    ius:{la:'iūs, iūris n.', def:'iūs: quod iūstum est; lēgēs', es:'derecho', rad:'jurídico, jurista, jurisprudencia'},
    memento:{la:'mementō', def:'mementō: imperātīvus verbī meminī (recordā!)', es:'¡recuerda!', nogen:1, f:[['mementō','imperativo de meminī'],['meminī','recuerdo (perfecto con valor de presente)']]},
    constans:{la:'cōnstāns, -antis', def:'cōnstāns: firmus, sēmper īdem', es:'constante, firme', rad:'constante, constancia'},
    voluntas:{la:'voluntās, -ātis f.', def:'voluntās: quod aliquis vult', es:'voluntad', rad:'voluntad, voluntario'},
    tribuo:{la:'tribuō, -ere, tribuī, tribūtum', def:'tribuit: dat, assignat', es:'dar, atribuir', rad:'atribuir, tributo, distribuir'},
    prudentia:{la:'prūdentia, -ae f.', def:'prūdentia: scientia quid faciendum sit', es:'prudencia; (iūris prūdentia) jurisprudencia', rad:'prudencia, jurisprudencia'},
    notitia:{la:'nōtitia, -ae f.', def:'nōtitia: cognitiō', es:'conocimiento, noticia', rad:'noticia, notorio'},
    praeceptum:{la:'praeceptum, -ī n.', def:'praeceptum: rēgula quae iubet', es:'precepto, regla', rad:'precepto, preceptor'},
    honeste:{la:'honestē', def:'honestē: cum honestāte, rēctē', es:'honestamente', nogen:1, rad:'honesto, honestidad'},
    laedo:{la:'laedō, -ere, laesī, laesum', def:'laedit: nocet, vulnerat', es:'dañar, herir', rad:'lesión, ileso, lesa humanidad'}
  },
  pre:[
    {t:'mc', step:0, kick:'Ante lēctiōnem · contextus', q:'¿Para quién escribió Justiniano las Instituciones?', o:['Para los estudiantes de derecho que empezaban (cupidae lēgum iuventūtī, dice el prólogo).','Para los jueces más ancianos.','Para los soldados.'], a:0, ex:'Las Instituciones eran un manual para principiantes. Su primera frase es una definición: así empieza el estudio del derecho.', note:['Contexto','Un libro de texto de hace 1500 años.']},
    {t:'pairs', step:0, kick:'Ante lēctiōnem · verba', note:['Vocabulario previo','El vocabulario del derecho.'], pairs:[['iūstitia','justicia'],['iūs','derecho'],['iūris prūdentia','jurisprudencia'],['praeceptum','precepto'],['laedō','dañar']]}
  ],
  extra:[
    {t:'mc', step:1, kick:'Intellege · argūmentum', q:'¿Cuáles son los tres preceptos del derecho?', o:['Vivir honestamente, no dañar a otro, dar a cada uno lo suyo.','Obedecer al emperador, pagar impuestos, servir en el ejército.','Rezar, trabajar, descansar.'], a:0, ex:'Iūris praecepta sunt haec: honestē vīvere, alterum nōn laedere, suum cuique tribuere.', note:['Comprensión','Los tria praecepta.']},
    {t:'mc', step:2, kick:'Invenī · fōrmae', q:'En «suum cuique tribuere», cuique es…', o:['el dativo de quisque: «a cada uno».','el nominativo de quis.','un adverbio.'], a:0, ex:'quisque, cuiusque, cuique: dativo de destinatario (capítulo XXXIV).', note:['Indefinidos','quisque.']},
    {t:'mc', step:2, kick:'Invenī · fōrmae', q:'«honestē vīvere, alterum nōn laedere, suum cuique tribuere» son…', o:['tres infinitivos usados como sustantivos (tricolon).','tres imperativos.','tres participios.'], a:0, ex:'El infinitivo funciona como sustantivo neutro: «el vivir honestamente…».', note:['Infinitivo','Sustantivo verbal.']},
    {t:'cloze', step:3, kick:'Exercē · participium', text:'Iūstitia est cōnstāns et perpetua voluntās iūs suum cuique tribu___.', o:['ēns','endī','ere'], a:0, ex:'Instituciones: tribuēns (participio de presente). El Digesto 1,1,10 (Ulpiano) dice tribuendī (gerundio). Las dos versiones existen.', note:['Variantes','Instituciones y Digesto.']},
    {t:'mc', step:6, kick:'Cōgitā · iūs', q:'La Corte Constitucional (C-038 de 2020) declaró inexequible la solidaridad automática del propietario en las fotomultas. ¿Qué principio defendió?', o:['Que la responsabilidad sancionatoria es personal: hay que identificar al conductor y garantizar su defensa (alterum nōn laedere y suum cuique: a cada uno lo suyo, también la culpa).','Que las cámaras están prohibidas.','Que las multas no se pagan.'], a:0, ex:'La Corte declaró inexequible el parágrafo 3 del art. 8 de la Ley 1843 de 2017, que hacía responsable solidario al propietario sin probar que conducía. Las cámaras siguen siendo legales, pero la sanción exige imputar la falta a quien la cometió, con debido proceso (art. 29).', note:['Del Corpus iuris a tu ciudad','La culpa es personal.']}
  ],
  mosaic:['iustitia','constans','voluntas','tribuo','prudentia','notitia','praeceptum','honeste','laedo']
});
