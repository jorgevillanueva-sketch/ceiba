/* Ceiba · B2 · Unidad 5 «Where will you be in ten years?». Contenido original escrito para Ceiba. Personajes ficticios. */
CEIBA.addUnit({
  id: 'b2-5', level: 'B2', n: 5, title: 'Where will you be in ten years?', topic: 'Future continuous y future perfect; la entrevista de trabajo',
  ep: 'The internship interview', place: 'Episodio 5 · Videollamada con una empresa de energía solar', hero: 'Andrés presenta su primera entrevista para una pasantía',
  mins: 14, skills: ['E', 'L', 'W', 'M', 'C'],
  people: { R: { name: 'Ms. Ruiz', g: 'f', color: '#e0890b' }, A: { name: 'Andrés', g: 'm', color: '#2f7fd1' } },
  right: 'A',
  items: { fc: 'future continuous (will be doing)', fp: 'future perfect (will have done)', by: 'by + tiempo', polite: 'Will you be...? (cortés)', work: 'vocabulario laboral', strength: 'hablar de fortalezas' },
  vocab: ['internship', 'interview', 'skills', 'strength', 'weakness', 'teamwork', 'deadline', 'renewable energy', 'solar panel', 'graduate', 'apply for', 'be in charge of'],
  story: [
    ['R', 'Good morning, Andrés. Thanks for joining us. Tell me, why are you interested in this internship?', 'Buenos días, Andrés. Gracias por acompañarnos. Cuénteme, ¿por qué le interesa esta pasantía?'],
    ['A', 'Good morning. I\'m studying electrical engineering, and I believe solar energy will be transforming the Caribbean in the next few years.', 'Buenos días. Estudio ingeniería eléctrica y creo que la energía solar va a estar transformando el Caribe en los próximos años.'],
    ['R', 'That\'s true. What would you say is your main strength?', 'Es cierto. ¿Cuál diría que es su principal fortaleza?'],
    ['A', 'I\'m good at solving problems in a team. Last semester I led a project that installed solar lights in a rural school.', 'Soy bueno resolviendo problemas en equipo. El semestre pasado lideré un proyecto que instaló luces solares en una escuela rural.'],
    ['R', 'Impressive. If you join us, you\'ll be working with our installation team in La Guajira. Will you be available to travel?', 'Impresionante. Si entra, estará trabajando con nuestro equipo de instalación en La Guajira. ¿Tendrá disponibilidad para viajar?'],
    ['A', 'Absolutely. By the time the internship starts, I\'ll have finished all my classes, so I\'ll be completely free.', 'Por supuesto. Para cuando empiece la pasantía, ya habré terminado todas mis clases, así que tendré disponibilidad total.'],
    ['R', 'Good. Final question: where do you see yourself in ten years?', 'Bien. Última pregunta: ¿dónde se ve en diez años?'],
    ['A', 'In ten years, I\'ll have gained experience in the field, and I hope I\'ll be leading projects that bring clean energy to communities.', 'En diez años habré ganado experiencia en el campo y espero estar liderando proyectos que lleven energía limpia a las comunidades.'],
    ['R', 'Thank you, Andrés. We\'ll be contacting all candidates by Friday.', 'Gracias, Andrés. Estaremos contactando a todos los candidatos a más tardar el viernes.']
  ],
  check: [
    { t: 'mc', item: 'fp', kick: 'Comprensión auditiva', listen: 5, q: 'Why will Andrés be free to travel?', o: ['He will have finished all his classes.', 'He will have left the university.', 'He will be on holiday.'], a: 0, m: 'He\'ll have finished all his classes.', ex: '"By the time the internship starts, I\'ll have finished all my classes."' },
    { t: 'mc', item: 'fc', kick: 'Comprensión auditiva', listen: 4, q: 'Where will the intern be working?', o: ['With the installation team in La Guajira', 'In the office in Barranquilla', 'In a rural school in Atlántico'], a: 0, m: 'He\'ll be working with the installation team in La Guajira.', ex: '"You\'ll be working with our installation team in La Guajira."' }
  ],
  grammar: {
    q: '¿Cómo hablo de lo que estaré haciendo y de lo que habré logrado?',
    cards: [
      { h: 'Future continuous: en ese momento estaré...', p: '<b>will be + verbo-ing</b>: una acción en progreso en un momento del futuro. <i>This time next year I<b>\'ll be working</b> in La Guajira.</i> También suena cortés para preguntar planes: <i><b>Will you be using</b> the room later?</i>' },
      { h: 'Future perfect: para entonces ya habré...', p: '<b>will have + participio</b>: algo terminado antes de un momento futuro. Casi siempre con <b>by</b>: <i><b>By</b> June I<b>\'ll have finished</b> my classes.</i> <i><b>By the time</b> you arrive, we<b>\'ll have left</b>.</i>', tl: [['Compara', 'At 8 p.m. I\'ll <b>be studying</b>. (en progreso)'], ['', 'By 8 p.m. I\'ll <b>have studied</b> three units. (terminado)']] },
      { h: 'En la entrevista', p: 'Responde con estructura: <b>afirmación + ejemplo + resultado</b>. <i>I\'m good at teamwork. Last semester I led... As a result, ...</i> Y recuerda: <i>by the time</i> + <b>presente</b> (<s>by the time it will start</s>).', tip: true }
    ]
  },
  practice: [
    { t: 'mc', item: 'fc', q: 'Don\'t call me at nine. I ___ my driving test.', o: ['\'ll be taking', '\'ll have taken', 'take'], a: 0, m: 'I\'ll be taking my driving test.', ex: 'En progreso a las nueve → future continuous.' },
    { t: 'mc', item: 'fp', q: 'By 2030, the city ___ the new metro line.', o: ['will have built', 'will be build', 'builds'], a: 0, m: 'By 2030, the city will have built the new metro line.', ex: 'By + fecha → future perfect.' },
    { t: 'cloze', item: 'by', text: '___ the time you get home, I\'ll have cooked dinner.', o: ['By', 'Until', 'When'], a: 0, m: 'By the time you get home, I\'ll have cooked dinner.', ex: 'By the time = para cuando.' },
    { t: 'cloze', item: 'polite', text: '___ you be using the projector this afternoon? I need it for my presentation.', o: ['Will', 'Are', 'Have'], a: 0, m: 'Will you be using the projector this afternoon?', ex: 'Pregunta cortés sobre planes → Will you be + -ing?' },
    { t: 'type', item: 'fp', text: 'In two years I\'ll ___ (graduate) from university. (forma con have)', acc: ['have graduated'], m: 'In two years I\'ll have graduated from university.', ex: 'Will have + participio.' },
    { t: 'type', item: 'fc', text: 'This time tomorrow we ___ (fly) to Bogotá.', acc: ['will be flying', '\'ll be flying'], m: 'This time tomorrow we\'ll be flying to Bogotá.', ex: 'This time tomorrow → future continuous.' },
    { t: 'order', item: 'fp', es: 'Para el viernes habré terminado el informe.', words: ['By', 'Friday', 'I\'ll', 'have', 'finished', 'the', 'report.'], m: 'By Friday I\'ll have finished the report.', ex: 'By + momento + future perfect.' },
    { t: 'dict', item: 'strength', say: 'I\'m good at solving problems in a team.', acc: ['I\'m good at solving problems in a team', 'I am good at solving problems in a team'], m: 'I\'m good at solving problems in a team.', ex: 'Good at + -ing.' },
    { t: 'read', title: 'The jobs of tomorrow', task: 'Lee el artículo y responde.', text: ['Many of the jobs that today\'s secondary school students will be doing in 2040 may not exist yet. International reports on the future of work, such as those published by the World Economic Forum, suggest that by the end of this decade technology will have changed a large share of the tasks people do at work.', 'However, the same reports point out that some human skills will be in high demand: analytical thinking, creativity, resilience and the ability to keep learning. In the Colombian Caribbean, sectors such as renewable energy, tourism and logistics are growing. Experts recommend that young people combine technical knowledge with communication skills, including English, because tomorrow\'s workers will be collaborating with people and machines from all over the world.'], src: 'Texto original escrito para Ceiba a partir de informes públicos sobre el futuro del trabajo (WEF, Future of Jobs).' },
    { t: 'mc', item: 'fp', ref: true, q: 'What will have happened by the end of this decade, according to the reports?', o: ['Technology will have changed many work tasks.', 'All jobs will have disappeared.', 'Machines will have replaced teachers.'], a: 0, m: 'Technology will have changed a large share of work tasks.', ex: 'El texto habla de "a large share of the tasks", no de todos los trabajos.' },
    { t: 'mc', item: 'work', ref: true, q: 'Which skills will be in high demand?', o: ['Analytical thinking, creativity, resilience and learning', 'Only programming', 'Memorising information'], a: 0, m: 'Analytical thinking, creativity, resilience and the ability to keep learning.', ex: 'El segundo párrafo enumera esas habilidades.' }
  ],
  write: {
    kind: 'carta de presentación', task: 'Aplica a una pasantía o voluntariado', prompt: 'Escribe una carta de presentación (cover letter) para una pasantía, un voluntariado o un programa juvenil. Presenta tu fortaleza con un ejemplo, explica qué estarás haciendo y qué habrás logrado al terminar.',
    min: 130, max: 190, check: ['Usé un registro formal (Dear..., I am writing to...).', 'Di una fortaleza con un ejemplo concreto.', 'Usé el future continuous y el future perfect.', 'Cerré con una fórmula formal (I look forward to hearing from you).'],
    model: 'Dear Ms. Ruiz,\nI am writing to apply for the volunteer programme in renewable energy that I saw on your website. I am a student in the eleventh grade at a public school in Atlántico, and I am very interested in clean technologies.\nI am good at working in teams. Last year I organised a group of ten classmates to collect plastic bottles and build a greenhouse for our school garden. As a result, our school now grows its own vegetables.\nDuring the programme I will be supporting your installation team, and I will be learning from experienced engineers. By the end of the summer, I will have gained practical skills that I hope to use in my future studies of engineering.\nThank you for considering my application. I look forward to hearing from you.\nYours sincerely,\nSofía Pérez'
  },
  chat: {
    who: 'R', item: 'fc', goal: 'responde a la entrevista de la señora Ruiz: tu fortaleza, tus planes y dónde te ves en diez años.',
    persona: 'You are Ms. Ruiz, a friendly but professional manager at a solar energy company in Barranquilla, interviewing a young candidate in English.', focus: 'future continuous, future perfect and job-interview language',
    re: '\\b(will be [a-z]+ing|will have [a-z]+(ed|en|t|wn|ne|ght|ld|id)|good at|be [a-z]+ing)\\b|[a-z]+\'ll be [a-z]+ing|[a-z]+\'ll have', tip: 'Usa I\'ll be working... o I\'ll have finished...',
    turns: [
      { s: 'What would you say is your main strength?', g: 'That\'s a valuable skill.', o: [['I\'m good at organising people. Last year I led our school\'s recycling project.', 2, 'You led the recycling project. That\'s a valuable skill!'], ['I\'m good in organise people.', 1, 'You\'re good at organising people. Valuable skill!'], ['My strength is I organise good.', 1, 'You\'re good at organising. That\'s valuable!']] },
      { s: 'What will you be doing this time next year?', g: 'Sounds like a solid plan.', o: [['This time next year I\'ll be studying engineering at university.', 2, 'You\'ll be studying engineering. Solid plan!'], ['Next year I will study engineering now.', 1, 'So this time next year you\'ll be studying engineering. Great!'], ['I am going be studying.', 1, 'You\'ll be studying engineering. Very good!']] },
      { s: 'And what will you have achieved in ten years?', g: 'I like your ambition.', o: [['By then I\'ll have graduated and I\'ll have worked on several energy projects.', 2, 'You\'ll have graduated and worked on energy projects. I like your ambition!'], ['By then I will graduate and work.', 1, 'By then you\'ll have graduated. I like your ambition!'], ['In ten years I have graduated.', 1, 'In ten years you\'ll have graduated. Ambitious!']] }
    ]
  },
  cando: ['I can describe actions in progress at a future time with the future continuous.', 'I can talk about achievements by a future time with the future perfect.', 'I can answer typical job-interview questions with examples.', 'I can write a short formal cover letter.'],
  now: 'Proyectarte con el <b>future continuous</b> (lo que estarás haciendo) y el <b>future perfect</b> (lo que habrás logrado), y responder una entrevista con <b>fortaleza + ejemplo + resultado</b>.',
  exam: [
    { t: 'mc', item: 'fp', q: 'By the end of the year, I ___ twenty books.', o: ['will have read', 'will be reading', 'have read'], a: 0, m: 'By the end of the year, I will have read twenty books.', ex: 'By + momento futuro → future perfect.' },
    { t: 'cloze', item: 'fc', text: 'At midnight on December 31st, we ___ the fireworks from the beach.', o: ['will be watching', 'will have watched', 'watch'], a: 0, m: 'We will be watching the fireworks from the beach.', ex: 'En progreso a medianoche → future continuous.' },
    { t: 'type', item: 'by', text: 'The film will have started ___ the time we get there.', acc: ['by'], m: 'The film will have started by the time we get there.', ex: 'By the time = para cuando.' },
    { t: 'order', item: 'polite', es: '¿Vas a estar usando el carro esta noche?', words: ['Will', 'you', 'be', 'using', 'the', 'car', 'tonight?'], m: 'Will you be using the car tonight?', ex: 'Pregunta cortés: Will you be + -ing?' }
  ]
});
