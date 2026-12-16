/* Ceiba · A2 · Unidad 3 «Saturday plans». Contenido original escrito para Ceiba. Personajes ficticios. */
CEIBA.addUnit({
  id: 'a2-3', level: 'A2', n: 3, title: 'Saturday plans', topic: 'Be going to, invitaciones y sugerencias',
  ep: 'Clean-up day', place: 'Episodio 3 · Grupo de chat del curso', hero: 'Daniela invita a Leo a limpiar la orilla del río',
  mins: 12, skills: ['E', 'L', 'W', 'C'],
  people: { D: { name: 'Daniela', g: 'f', color: '#ec5a42' }, L: { name: 'Leo', g: 'm', color: '#11a3a0' } },
  items: { going: 'be going to (planes)', goingq: 'Are you going to...?', inv: 'Would you like to...?', ans: 'I\'d love to / Sorry, I can\'t', sug: 'Let\'s... / How about...?', fut: 'tomorrow, next week, this weekend' },
  vocab: ['plan', 'volunteer', 'riverbank', 'rubbish', 'bag', 'gloves', 'sunscreen', 'invite', 'join', 'meet', 'bring', 'next Saturday'],
  story: [
    ['D', 'Hi, Leo! What are you going to do on Saturday?', '¡Hola, Leo! ¿Qué vas a hacer el sábado?'],
    ['L', 'Nothing special. I\'m going to sleep late! Why?', 'Nada especial. ¡Voy a dormir hasta tarde! ¿Por qué?'],
    ['D', 'Some students are going to clean the riverbank near the town. Would you like to come?', 'Unos estudiantes van a limpiar la orilla del río cerca del pueblo. ¿Te gustaría venir?'],
    ['L', 'I\'d love to! What time are you going to meet?', '¡Me encantaría! ¿A qué hora se van a encontrar?'],
    ['D', 'At seven, in the main square. It\'s going to be very hot later, so we\'re going to start early.', 'A las siete, en la plaza principal. Más tarde va a hacer mucho calor, así que vamos a empezar temprano.'],
    ['L', 'OK. What do I need to bring?', 'Bueno. ¿Qué tengo que llevar?'],
    ['D', 'Bring a hat, water and gloves. The teachers are going to give us the bags.', 'Lleva gorra, agua y guantes. Los profesores nos van a dar las bolsas.'],
    ['L', 'How about inviting my sister? She loves the river.', '¿Y si invitamos a mi hermana? A ella le encanta el río.'],
    ['D', 'Great idea! Let\'s ask her. And after the clean-up, let\'s eat a raspao in the square!', '¡Buena idea! Preguntémosle. ¡Y después de la limpieza, comamos un raspao en la plaza!']
  ],
  check: [
    { t: 'mc', item: 'going', kick: 'Comprensión auditiva', listen: 2, q: 'What are the students going to do?', o: ['Clean the riverbank', 'Go fishing', 'Play football'], a: 0, m: 'They are going to clean the riverbank.', ex: '"Some students are going to clean the riverbank."' },
    { t: 'mc', item: 'fut', kick: 'Comprensión auditiva', listen: 4, q: 'Why are they going to start early?', o: ['Because it\'s going to be very hot later.', 'Because the teachers are busy.', 'Because the square closes at seven.'], a: 0, m: 'Because it\'s going to be very hot later.', ex: '"It\'s going to be very hot later, so we\'re going to start early."' }
  ],
  grammar: {
    q: '¿Cómo hablo de planes e invito a alguien?',
    cards: [
      { h: 'Be going to: planes y predicciones con evidencia', p: '<b>am / is / are + going to + verbo base</b>. Úsalo para planes que ya decidiste: <i>We<b>\'re going to clean</b> the riverbank.</i> También para lo que ves venir: <i>Look at the clouds. It<b>\'s going to rain</b>.</i>', tl: [['Pregunta', 'What <b>are</b> you <b>going to do</b> on Saturday?'], ['Negativo', 'I\'m <b>not going to</b> stay at home.']] },
      { h: 'Invitar y responder', tl: [['Invitar', '<b>Would you like to</b> come? · Do you want to come?'], ['Responder', 'Sí: <b>I\'d love to!</b> · Sure! · No: <b>Sorry, I can\'t.</b> I\'m going to visit my aunt.']], p2: 'Ojo: <i>Would you like <b>to</b> come?</i>, con <b>to</b>. Y <i>I\'d love to</i> termina en <b>to</b>, sin repetir el verbo.' },
      { h: 'Sugerir', p: '<b>Let\'s</b> + verbo: <i>Let\'s ask her.</i> · <b>How about</b> + verbo-ing: <i>How about inviting your sister?</i> · <b>Why don\'t we</b> + verbo: <i>Why don\'t we meet at seven?</i>', tip: true }
    ]
  },
  practice: [
    { t: 'mc', item: 'going', q: 'My cousins ___ visit us next weekend.', o: ['are going to', 'is going to', 'going to'], a: 0, m: 'My cousins are going to visit us next weekend.', ex: 'My cousins = they → are going to.' },
    { t: 'mc', item: 'going', q: 'Look at those black clouds! It ___ rain.', o: ['\'s going to', '\'s going', 'goes to'], a: 0, m: 'It\'s going to rain.', ex: 'Predicción con evidencia (las nubes) → is going to.' },
    { t: 'cloze', item: 'inv', text: 'Would you like ___ to my party on Friday?', o: ['to come', 'come', 'coming'], a: 0, m: 'Would you like to come to my party on Friday?', ex: 'Would you like + to + verbo.' },
    { t: 'cloze', item: 'sug', text: 'I\'m bored. How about ___ to the park?', o: ['going', 'go', 'to go'], a: 0, m: 'How about going to the park?', ex: 'How about + verbo-ing.' },
    { t: 'type', item: 'ans', text: 'A: Would you like to come to the beach? B: Yes, I\'d love ___!', acc: ['to'], m: 'Yes, I\'d love to!', ex: 'I\'d love to (sin repetir come).' },
    { t: 'type', item: 'goingq', text: '___ you going to study tonight?', acc: ['Are', 'are'], m: 'Are you going to study tonight?', ex: 'Pregunta: Are + you + going to + verbo.' },
    { t: 'order', item: 'going', es: 'No vamos a usar bolsas plásticas.', words: ['We', 'aren\'t', 'going', 'to', 'use', 'plastic', 'bags.'], m: 'We aren\'t going to use plastic bags.', ex: 'Negativo: aren\'t going to + verbo.' },
    { t: 'dict', item: 'sug', say: 'Let\'s meet in the main square at seven.', acc: ['Let\'s meet in the main square at seven', 'Let us meet in the main square at seven'], m: 'Let\'s meet in the main square at seven.', ex: 'Let\'s + verbo base = hagamos algo.' },
    { t: 'read', title: 'Volunteers wanted!', task: 'Lee el anuncio y responde.', text: ['RIVER CLEAN-UP DAY. Saturday, 7:00 to 10:00 a.m. Meeting point: main square. We are going to collect plastic and rubbish from the riverbank. Volunteers over 14 are welcome. Students under 14 need to come with an adult.', 'What to bring: a hat, sunscreen, a bottle of water and gloves. We are going to give you bags and a snack. Please don\'t bring plastic bottles. At 10:00 we are going to plant twenty trees near the river.'], src: 'Texto original escrito para Ceiba.' },
    { t: 'mc', item: 'fut', ref: true, q: 'What are the volunteers going to do at ten o\'clock?', o: ['Plant trees', 'Go home', 'Swim in the river'], a: 0, m: 'They are going to plant twenty trees.', ex: '"At 10:00 we are going to plant twenty trees near the river."' },
    { t: 'mc', item: 'going', ref: true, q: 'Who needs to come with an adult?', o: ['Students under 14', 'Students over 14', 'Teachers'], a: 0, m: 'Students under 14 need to come with an adult.', ex: '"Students under 14 need to come with an adult."' }
  ],
  write: {
    kind: 'invitación', task: 'Invita a tu curso', prompt: 'Escribe un mensaje para invitar a tus compañeros a una actividad (un partido, un cumpleaños, una jornada ecológica): qué van a hacer, cuándo, dónde, qué llevar. Termina con una sugerencia.',
    min: 40, max: 90, check: ['Usé be going to para explicar el plan.', 'Invité con Would you like to...?', 'Di día, hora y lugar.', 'Hice una sugerencia con Let\'s o How about...?'],
    model: 'Hi, everyone! Next Friday is Leo\'s birthday and we\'re going to have a surprise party for him. We\'re going to meet at Daniela\'s house at four o\'clock. Her mum is going to make a cake. Would you like to come? Please bring a small snack or a drink. Let\'s keep it secret! How about making a card for him too?'
  },
  chat: {
    who: 'D', item: 'inv', goal: 'responde a la invitación de Daniela, cuéntale tus planes y propón algo.',
    persona: 'You are Daniela, a 16-year-old student from Santo Tomás, Atlántico, organising weekend plans with a classmate.', focus: 'be going to, invitations and suggestions',
    re: '\\b(going to|would love to|i\'d love to|i would love|let\'s|let us|how about|why don\'t we|why do not we|can\'t|can not|cannot)\\b', tip: 'Usa I\'m going to... para tus planes, o Let\'s... para proponer.',
    turns: [
      { s: 'Would you like to come to the clean-up on Saturday?', g: 'Great! See you there.', o: [['Yes, I\'d love to! What time are we going to meet?', 2, 'Great! We\'re going to meet at seven.'], ['Yes, I\'d love.', 1, 'You\'d love to? Great! See you at seven.'], ['Yes, I like come.', 1, 'You\'d like to come? Great!']] },
      { s: 'What are you going to do on Sunday?', g: 'Sounds good!', o: [['I\'m going to visit my grandparents in Baranoa.', 2, 'You\'re going to visit your grandparents. Lovely!'], ['I go to visit my grandparents.', 1, 'Oh, you\'re going to visit your grandparents. Nice!'], ['I going visit my grandparents.', 1, 'So you\'re going to visit your grandparents. Lovely!']] },
      { s: 'What can we do after the clean-up?', g: 'Perfect plan!', o: [['Let\'s go to the square and eat a raspao.', 2, 'Yes, let\'s eat a raspao in the square!'], ['How about go to the square?', 1, 'How about going to the square? Good idea!'], ['Let\'s to go to the square.', 1, 'Let\'s go to the square. Great idea!']] }
    ]
  },
  cando: ['I can talk about my plans with be going to.', 'I can invite someone and accept or refuse politely.', 'I can make suggestions with Let\'s and How about.', 'I can understand a short notice about an event.'],
  now: 'Contar planes con <b>be going to</b>, invitar con <b>Would you like to...?</b>, aceptar o rechazar con cortesía y proponer con <b>Let\'s / How about...?</b>',
  exam: [
    { t: 'mc', item: 'going', q: 'I ___ going to play football this afternoon. I\'m too tired.', o: ['\'m not', 'don\'t', 'isn\'t'], a: 0, m: 'I\'m not going to play football this afternoon.', ex: 'Negativo con I: I\'m not going to.' },
    { t: 'cloze', item: 'ans', text: 'A: Would you like to have dinner with us? B: Sorry, I ___. I have an exam tomorrow.', o: ['can\'t', 'don\'t like', 'wouldn\'t'], a: 0, m: 'Sorry, I can\'t.', ex: 'Para rechazar con cortesía: Sorry, I can\'t + razón.' },
    { t: 'type', item: 'sug', text: 'Why ___ we watch a film tonight?', acc: ['don\'t', 'do not'], m: 'Why don\'t we watch a film tonight?', ex: 'Why don\'t we + verbo? = ¿Por qué no...?' },
    { t: 'order', item: 'goingq', es: '¿Dónde vas a pasar las vacaciones?', words: ['Where', 'are', 'you', 'going', 'to', 'spend', 'your', 'holidays?'], m: 'Where are you going to spend your holidays?', ex: 'Where + are + you + going to + verbo.' }
  ]
});
