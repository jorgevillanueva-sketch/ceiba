/* Ceiba · B1 · Unidad 4 «If I were you...». Contenido original escrito para Ceiba. Personajes ficticios. */
CEIBA.addUnit({
  id: 'b1-4', level: 'B1', n: 4, title: 'If I were you...', topic: 'Condicionales: zero, first y second; dar consejos',
  ep: 'Big decisions', place: 'Episodio 4 · Café en Pereira, antes del Saber 11', hero: 'Valentina duda qué estudiar y Sam le da consejos',
  mins: 13, skills: ['E', 'L', 'W', 'C'],
  people: { V: { name: 'Valentina', g: 'f', color: '#ec5a42' }, S: { name: 'Sam', g: 'm', color: '#11a3a0' } },
  items: { zero: 'zero conditional (hechos)', first: 'first conditional (posible)', second: 'second conditional (imaginario)', were: 'If I were you...', unless: 'unless' },
  vocab: ['career', 'degree', 'university', 'scholarship', 'score', 'test', 'apply', 'pass', 'fail', 'engineering', 'medicine', 'tourism', 'abroad'],
  story: [
    ['S', 'You look worried, Vale. What\'s up?', 'Te ves preocupada, Vale. ¿Qué pasa?'],
    ['V', 'The Saber 11 test is next month. If I get a good score, I\'ll apply to the public university.', 'El Saber 11 es el próximo mes. Si saco un buen puntaje, me presento a la universidad pública.'],
    ['S', 'That\'s a great plan. What do you want to study?', 'Es un plan excelente. ¿Qué quieres estudiar?'],
    ['V', 'That\'s the problem. My parents want me to study medicine, but I love languages and tourism.', 'Ese es el problema. Mis papás quieren que estudie medicina, pero a mí me encantan los idiomas y el turismo.'],
    ['S', 'Well, if I were you, I\'d talk to them honestly. If you study something you don\'t like, you won\'t be happy.', 'Pues yo en tu lugar hablaría con ellos con sinceridad. Si estudias algo que no te gusta, no vas a ser feliz.'],
    ['V', 'I know. If I had more information about tourism jobs, I could show them.', 'Lo sé. Si tuviera más información sobre trabajos en turismo, se la podría mostrar.'],
    ['S', 'You should visit some universities. Unless you ask questions, you won\'t know the options.', 'Deberías visitar algunas universidades. Si no preguntas, no vas a conocer las opciones.'],
    ['V', 'You\'re right. And if I could choose anything, I\'d work as a guide in the Coffee Region.', 'Tienes razón. Y si pudiera elegir cualquier cosa, trabajaría como guía en el Eje Cafetero.'],
    ['S', 'Then you already know your answer!', '¡Entonces ya sabes tu respuesta!']
  ],
  check: [
    { t: 'mc', item: 'first', kick: 'Comprensión auditiva', listen: 1, q: 'What will Valentina do if she gets a good score?', o: ['Apply to the public university', 'Travel to Canada', 'Study medicine abroad'], a: 0, m: 'She\'ll apply to the public university.', ex: '"If I get a good score, I\'ll apply to the public university."' },
    { t: 'mc', item: 'second', kick: 'Comprensión auditiva', listen: 7, q: 'What would Valentina do if she could choose anything?', o: ['Work as a guide in the Coffee Region', 'Become a doctor', 'Open a café'], a: 0, m: 'She\'d work as a guide in the Coffee Region.', ex: '"If I could choose anything, I\'d work as a guide in the Coffee Region."' }
  ],
  grammar: {
    q: '¿Cómo hablo de lo posible y de lo imaginario?',
    cards: [
      { h: 'Zero y first conditional', tl: [['Zero: verdades generales', 'If you <b>heat</b> water to 100 °C, it <b>boils</b>. (if + presente, presente)'], ['First: una posibilidad real', 'If I <b>get</b> a good score, I<b>\'ll apply</b>. (if + presente, will)']], p2: 'Igual que con when: después de <b>if</b> no va will. <s>If I will get</s>.' },
      { h: 'Second conditional: lo imaginario o poco probable', p: '<b>if + past simple, would + verbo</b>. <i>If I <b>had</b> more information, I <b>could</b> show them.</i> <i>If I <b>could</b> choose, I<b>\'d work</b> as a guide.</i> El pasado aquí no habla del pasado: marca distancia de la realidad.', tl: [['If I were you', 'Para aconsejar: <b>If I were you, I\'d</b> talk to them. (were con todas las personas en registro cuidado)'], ['Unless = if ... not', '<b>Unless</b> you ask, you won\'t know. = If you don\'t ask, you won\'t know.']] },
      { h: 'Compara', p: '<i>If I <b>win</b> the school prize, I<b>\'ll</b> buy a laptop</i> (es posible; estoy concursando). <i>If I <b>won</b> the lottery, I<b>\'d</b> buy a house</i> (es un sueño). Error típico: <s>If I would have money</s>. Would va solo en la otra parte.', tip: true }
    ]
  },
  practice: [
    { t: 'mc', item: 'first', q: 'If it ___ tomorrow, we\'ll stay at home.', o: ['rains', 'will rain', 'rained'], a: 0, m: 'If it rains tomorrow, we\'ll stay at home.', ex: 'First conditional: if + presente.' },
    { t: 'mc', item: 'second', q: 'If I ___ a superpower, I would fly.', o: ['had', 'have', 'would have'], a: 0, m: 'If I had a superpower, I would fly.', ex: 'Situación imaginaria → if + past simple.' },
    { t: 'cloze', item: 'zero', text: 'If you mix blue and yellow, you ___ green.', o: ['get', 'will got', 'would get'], a: 0, m: 'If you mix blue and yellow, you get green.', ex: 'Hecho general → zero conditional: presente + presente.' },
    { t: 'cloze', item: 'were', text: 'If I ___ you, I\'d start studying for the test now.', o: ['were', 'am', 'will be'], a: 0, m: 'If I were you, I\'d start studying now.', ex: 'Fórmula de consejo: If I were you, I\'d...' },
    { t: 'type', item: 'unless', text: 'You won\'t pass ___ you practise every day. (= if you don\'t)', acc: ['unless'], m: 'You won\'t pass unless you practise every day.', ex: 'Unless = if ... not.' },
    { t: 'type', item: 'second', text: 'What ___ you do if you saw a famous singer in the street?', acc: ['would'], m: 'What would you do if you saw a famous singer in the street?', ex: 'Pregunta en second conditional: What would you do if...?' },
    { t: 'order', item: 'first', es: 'Si estudias inglés, tendrás más oportunidades.', words: ['If', 'you', 'study', 'English,', 'you\'ll', 'have', 'more', 'opportunities.'], m: 'If you study English, you\'ll have more opportunities.', ex: 'If + presente, will + verbo.' },
    { t: 'dict', item: 'were', say: 'If I were you, I would talk to them honestly.', acc: ['If I were you, I would talk to them honestly', 'If I were you I would talk to them honestly', 'If I were you, I\'d talk to them honestly'], m: 'If I were you, I\'d talk to them honestly.', ex: 'Consejo con second conditional.' },
    { t: 'read', title: 'What is the Saber 11 test?', task: 'Lee y responde.', text: ['Saber 11 is the national exam that students take at the end of secondary school in Colombia. The ICFES designs and applies it. It has five tests: critical reading, mathematics, social and civic studies, natural sciences, and English. The global score goes from 0 to 500.', 'The English test describes each student\'s level with categories based on the Common European Framework, from A- to B+. If a student gets a high score, he or she will have more options: many universities use the results for admission, and some offer scholarships. Teachers usually recommend practising with real past questions, because if you know the format, you feel less nervous.'], src: 'Texto original escrito para Ceiba con información pública del ICFES.' },
    { t: 'mc', item: 'first', ref: true, q: 'Why do teachers recommend practising with past questions?', o: ['Because if you know the format, you feel less nervous.', 'Because the questions are always the same.', 'Because it is obligatory.'], a: 0, m: 'Because if you know the format, you feel less nervous.', ex: '"If you know the format, you feel less nervous." Es un zero conditional.' },
    { t: 'mc', item: 'zero', ref: true, q: 'How many tests are there in Saber 11?', o: ['Five', 'Three', 'Eleven'], a: 0, m: 'There are five tests.', ex: 'Lectura crítica, matemáticas, sociales y ciudadanas, ciencias naturales e inglés.' }
  ],
  write: {
    kind: 'carta de consejo', task: 'Responde a un compañero indeciso', prompt: 'Un estudiante de 11.° te escribe: «No sé si estudiar una carrera, un técnico en el SENA o trabajar un año primero». Respóndele con consejos usando first y second conditional.',
    min: 80, max: 130, check: ['Usé el first conditional para consecuencias posibles.', 'Usé el second conditional, por ejemplo If I were you...', 'Usé unless al menos una vez.', 'Organicé el texto: saludo, consejos y cierre.'],
    model: 'Dear Andrés,\nThanks for your message. I understand that this decision is difficult. If I were you, I\'d think about what you enjoy most. If you choose a technical programme at the SENA, you\'ll start working sooner and you\'ll get experience. On the other hand, if you study at university, you\'ll have more options later. I wouldn\'t work for a year unless you have a clear plan, because it\'s easy to lose motivation. If I had your talent for computers, I\'d study software development. Good luck!\nBest wishes,\nLaura'
  },
  chat: {
    who: 'S', item: 'second', goal: 'cuéntale a Sam qué harás si te va bien en el colegio y qué harías en situaciones imaginarias.',
    persona: 'You are Sam, a friendly Canadian traveller talking with a Colombian student about the future.', focus: 'first and second conditionals',
    re: '\\b(if)\\b.*\\b(will|would|could|might|can)\\b|\\b(will|would|could)\\b.*\\bif\\b|[a-z]+\'ll\\b.*\\bif\\b|\\bif\\b.*[a-z]+\'ll\\b|\\bunless\\b', tip: 'Usa If + presente, will... o If + pasado, would...',
    turns: [
      { s: 'What will you do if you finish school with good grades?', g: 'That sounds like a great plan!', o: [['If I finish with good grades, I\'ll study engineering.', 2, 'You\'ll study engineering. Great plan!'], ['If I will finish, I will study engineering.', 1, 'If you finish with good grades, you\'ll study engineering. Great!'], ['I study engineering if good grades.', 1, 'You\'ll study engineering if you get good grades. Nice!']] },
      { s: 'If you could live in any country, where would you live?', g: 'Interesting choice!', o: [['If I could live anywhere, I\'d live in Japan.', 2, 'You\'d live in Japan! Interesting choice.'], ['If I can live anywhere, I will live in Japan.', 1, 'You\'d live in Japan if you could. Interesting!'], ['I would live in Japan if I would can.', 1, 'If you could, you\'d live in Japan. Cool!']] },
      { s: 'My friend wants to leave school. What would you do if you were him?', g: 'That\'s good advice.', o: [['If I were him, I\'d finish school first.', 2, 'You\'d finish school first. Very wise!'], ['If I am him, I finish school.', 1, 'If you were him, you\'d finish school first. Wise!'], ['I would to finish school.', 1, 'You\'d finish school first. Good advice!']] }
    ]
  },
  cando: ['I can talk about real possibilities with the first conditional.', 'I can imagine situations with the second conditional.', 'I can give advice with If I were you...', 'I can understand a text about the Saber 11 exam.'],
  now: 'Hablar de consecuencias reales (<b>first conditional</b>), imaginar (<b>second conditional</b>), aconsejar con <b>If I were you, I\'d...</b> y usar <b>unless</b>.',
  exam: [
    { t: 'mc', item: 'second', q: 'If my grandfather ___ younger, he would travel around the world.', o: ['were', 'is', 'will be'], a: 0, m: 'If my grandfather were younger, he would travel around the world.', ex: 'Situación irreal → if + were.' },
    { t: 'cloze', item: 'first', text: 'If you don\'t hurry, you ___ the bus.', o: ['will miss', 'would miss', 'missed'], a: 0, m: 'If you don\'t hurry, you will miss the bus.', ex: 'Consecuencia probable → will.' },
    { t: 'type', item: 'unless', text: 'I won\'t go to the party ___ you come with me.', acc: ['unless'], m: 'I won\'t go to the party unless you come with me.', ex: 'Unless = a menos que, si no.' },
    { t: 'order', item: 'were', es: 'Yo en tu lugar no gastaría todo ese dinero.', words: ['If', 'I', 'were', 'you,', 'I', 'wouldn\'t', 'spend', 'all', 'that', 'money.'], m: 'If I were you, I wouldn\'t spend all that money.', ex: 'If I were you, I wouldn\'t + verbo.' }
  ]
});
