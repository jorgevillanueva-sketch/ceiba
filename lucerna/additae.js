/* Lucerna · Lēctiōnēs additae: lecturas auténticas opcionales, fuera de los 48 capítulos.
   Se abren al terminar el capítulo «after» y siguen el mismo ciclo que las lecturas de los capítulos
   (texto analizado en lectiones.js, ejercicios generados, Loquere, Repete y Cōgitā). No cuentan para el cargo. */
LUCERNA.ADDITAE = [
  {key:'a1', n:24.5, after:24, grade:2, lectio:'phaedrus2',
   title:'Lēctiō addita I · Duae vulpēs', es:'Dos fábulas más de Fedro', small:'Gradus II · lectura añadida (opcional)',
   desc:'La zorra y la máscara de teatro; la zorra y el cuervo. Dos fábulas de Fedro en su latín original para seguir leyendo después del lobo y el cordero.',
   end:['Lēctiō addita perfecta', 'Has leído tres fábulas de Fedro en latín. La zorra y el cuervo es la misma que La Fontaine y Samaniego rehicieron siglos después.'],
   sents:{a1:{la:'Vulpēs pilum mūtat, nōn mōrēs.', es:'La zorra cambia el pelo, no las costumbres.', src:'Proverbio latino recogido por Suetonio (Vespasiano 16, 3)', ask:'¿Puede una persona cambiar de verdad, o solo cambia por fuera? Busca un ejemplo de la historia o de tu vida.'}},
   vocab:{
     vulpes:{la:'vulpēs, -is f.', def:'vulpēs: bēstia callida, rūfa, caudā longā', es:'zorra'},
     corvus:{la:'corvus, -ī m.', def:'corvus: avis nigra', es:'cuervo', rad:'cuervo, córvido'},
     caseus:{la:'cāseus, -ī m.', def:'cāseus: cibus ex lacte factus', es:'queso', rad:'queso, quesería'},
     penna:{la:'penna, -ae f.', def:'penna: avēs pennās habent', es:'pluma, ala', rad:'pena (pluma), pino'},
     stultus:{la:'stultus, -a, -um', def:'stultus ↔ sapiēns', es:'tonto, necio', rad:'estulto, estulticia'},
     pilus:{la:'pilus, -ī m.', def:'pilus: capillus brevis bēstiae', es:'pelo', rad:'pelo, piloso, depilar'},
     persona:{la:'persōna, -ae f.', def:'persōna: faciēs falsa quam āctor gerit', es:'máscara; personaje, persona', rad:'persona, personaje, personal'}
   }},
  {key:'a2', n:36.5, after:36, grade:3, lectio:'nepos1',
   title:'Lēctiō addita II · Iūs iūrandum Hannibalis', es:'Nepote: el juramento de Aníbal', small:'Gradus III · lectura añadida (opcional)',
   desc:'Aníbal, ya anciano, cuenta cómo su padre le hizo jurar a los nueve años, antes de partir hacia Hispania, que nunca sería amigo de Roma. Cornelio Nepote en su latín original.',
   end:['Lēctiō addita perfecta', 'Has leído a Cornelio Nepote, el autor con que empezaban el latín los escolares de Europa y América durante siglos.'],
   sents:{a2:{la:'Hannibal ad portās!', es:'¡Aníbal a las puertas!', src:'Grito proverbial del miedo romano (Cicerón, Filípicas I 11 y Del supremo bien y del supremo mal IV 22)', ask:'Un miedo colectivo puede unir a un pueblo o hacerle tomar malas decisiones. ¿Qué «Aníbal a las puertas» conoces hoy?'}},
   vocab:{
     hannibal:{la:'Hannibal, -alis m.', def:'dux Poenus, fīlius Hamilcaris', es:'Aníbal', nolex:1},
     hostia:{la:'hostia, -ae f.', def:'hostia: bēstia quae deīs immolātur', es:'víctima (de un sacrificio)', rad:'hostia'},
     immolo:{la:'immolō, -āre, -āvī, -ātum', def:'immolat: hostiam deīs dat', es:'inmolar, sacrificar', rad:'inmolar'},
     iuro:{la:'iūrō, -āre, -āvī, -ātum', def:'iūrat: deōs testēs vocat', es:'jurar', rad:'jurar, jurado'},
     iusiurandum:{la:'iūs iūrandum, iūris iūrandī n.', def:'prōmissum quod deīs testibus fit', es:'juramento', nogen:1, f:[]},
     conservo:{la:'cōnservō, -āre, -āvī, -ātum', def:'cōnservat: servat, nōn perdit', es:'conservar, guardar', rad:'conservar, conservador'},
     postulo:{la:'postulō, -āre, -āvī, -ātum', def:'postulat: rogat, petit', es:'pedir, exigir', rad:'postular, postulado'}
   }}
];
LUCERNA.addWords({vocab:Object.assign({}, ...LUCERNA.ADDITAE.map(a => a.vocab))});
