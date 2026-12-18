/* Lucerna · Capitulum XLV «Tacitus». Lectura: Historias I 1 (Treebank). Historiografía y libertad de expresión. */
LUCERNA.addChapter({
  key:'c45', n:45, grade:4, lectio:'tacitus1',
  title:'Capitulum XLV · Tacitus', es:'Sin amor y sin odio', small:'Gradus IV · historiografía: Tácito',
  desc:'Llega a Emerita la noticia de que ha muerto el viejo historiador Tácito. Tito, que vivió bajo Trajano y Adriano, lee el comienzo de sus Historias: un libro sobre la verdad y el poder.',
  sents:{c45:{la:"Ubi sōlitūdinem faciunt, pācem appellant.", es:"Donde crean un desierto, lo llaman paz.", src:"Tácito, Agrícola 30, 5 (discurso del caudillo britano Cálgaco)", ask:"Tácito pone esta crítica en boca de un enemigo de Roma. ¿Por qué un historiador romano daría voz a los vencidos? ¿Qué es una paz verdadera?"}},
  people:{},
  end:['Ya lees a Tácito', 'Has leído el prólogo de las Historias: la verdad quebrantada por la adulación y el odio, y la «rara felicidad» de poder decir lo que se piensa.'],
  culture:['Tácito y la verdad', 'Tácito vivió la tiranía de Domiciano (81-96), cuando, como escribió en el Agrícola, se quemaban los libros y se expulsaba a los filósofos. Bajo Nerva y Trajano pudo escribir sus Historias y sus Anales, una historia del poder imperial que ha influido en el pensamiento político moderno: el «tacitismo» de los siglos XVI-XVII leyó en él cómo funcionan los gobiernos. Su estilo es breve, irónico y lleno de sentencias.'],
  vocab:{
    solitudo:{la:'sōlitūdō, -inis f.', def:'sōlitūdō: locus sine hominibus', es:'soledad; desierto', rad:'soledad, solitud'},
    rarus:{la:'rārus, -a, -um', def:'rārus ↔ frequēns', es:'raro, escaso', rad:'raro, rareza'},
    saeculum:{la:'saeculum, -ī n.', def:'saeculum: centum annī; aetās', es:'siglo; época', rad:'siglo, secular'},
    eloquentia:{la:'ēloquentia, -ae f.', def:'ēloquentia: ars bene dīcendī', es:'elocuencia', rad:'elocuencia'},
    adulatio:{la:'adūlātiō, -ōnis f.', def:'adūlātiō: laus falsa ut placeās', es:'adulación', rad:'adular, adulación'},
    odium:{la:'odium, -iī n.', def:'odium ↔ amor', es:'odio', rad:'odio'},
    posteritas:{la:'posteritās, -ātis f.', def:'posteritās: hominēs quī post nōs venient', es:'posteridad', rad:'posteridad'},
    scriptor:{la:'scrīptor, -ōris m.', def:'scrīptor: quī librōs scrībit', es:'escritor', rad:'escritor'},
    crimen:{la:'crīmen, -inis n.', def:'crīmen: accūsātiō; facinus', es:'acusación; crimen', rad:'crimen, criminal'},
    species:{la:'speciēs, -ēī f.', def:'speciēs: quod vidētur; fōrma', es:'apariencia, aspecto', rad:'especie, especial'},
    felicitas:{la:'fēlīcitās, -ātis f.', def:'fēlīcitās: condiciō fēlīcis', es:'felicidad', rad:'felicidad'}
  },
  pre:[
    {t:'mc', step:0, kick:'Ante lēctiōnem · contextus', q:'Tácito escribe sobre emperadores a los que sirvió. ¿Qué problema tiene?', o:['Puede parecer adulador o rencoroso: debe demostrar que escribe con imparcialidad.','Ninguno: es un testigo perfecto.','No sabe latín.'], a:0, ex:'Por eso promete hablar de cada uno neque amōre… et sine odiō.', note:['Anticipar','El problema del historiador.']},
    {t:'pairs', step:0, kick:'Ante lēctiōnem · verba', note:['Vocabulario previo','Vicios y virtudes del historiador.'], pairs:[['vēritās','verdad'],['adūlātiō','adulación'],['odium','odio'],['posteritās','posteridad'],['ēloquentia','elocuencia']]}
  ],
  extra:[
    {t:'mc', step:1, kick:'Intellege · argūmentum', q:'¿Por qué desaparecieron los «grandes talentos» después de Accio?', o:['Porque todo el poder se concentró en uno solo y la verdad se quebrantó por ignorancia, adulación u odio.','Porque murieron en la batalla.','Porque se fueron de Roma.'], a:0, ex:'Postquam… omnem potentiam ad ūnum cōnferrī pācis interfuit, magna illa ingenia cessēre.', note:['Comprensión','Poder y verdad.']},
    {t:'mc', step:2, kick:'Invenī · figūrae', q:'«ubi sentīre quae velīs et quae sentiās dīcere licet»: sentīre… velīs / sentiās… dīcere es…', o:['un quiasmo (A B / B A).','una anáfora.','una elisión.'], a:0, ex:'sentīre – velīs / sentiās – dīcere: el orden cruzado subraya la equivalencia entre pensar y decir.', note:['Figuras','Quiasmo.']},
    {t:'mc', step:2, kick:'Invenī · stilus', q:'«simul vēritās plūribus modīs īnfrācta»: ¿qué falta?', o:['El verbo auxiliar (est): elipsis típica de Tácito.','El sujeto.','Nada.'], a:0, ex:'Tácito suprime lo que el lector puede suplir: brevitās.', note:['Estilo','Elipsis.']},
    {t:'cloze', step:3, kick:'Exercē · coniūnctīvus', text:'ubi sentīre quae vel___ licet', o:['īs','is','ītis'], a:0, ex:'Subjuntivo de volō: velīs (2.ª persona genérica).', note:['Capítulo XXXIV','velim, velīs, velit.']},
    {t:'mc', step:6, kick:'Cōgitā · iūs', q:'¿Qué garantiza el artículo 20 de la Constitución de Colombia?', o:['La libertad de expresar y difundir el pensamiento, y la de informar y recibir información veraz e imparcial; no habrá censura.','Que el Gobierno aprueba las noticias.','Solo la libertad de prensa de los periódicos.'], a:0, ex:'Art. 20. Tácito llamaría a esto rāra temporum fēlīcitās.', note:['Libertad de expresión','De Tácito a la Constitución.']}
  ],
  mosaic:['veritas','eloquentia','adulatio','odium','posteritas','scriptor','crimen','species','felicitas']
});
