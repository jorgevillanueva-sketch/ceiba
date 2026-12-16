/* Ceiba · A2 · Unidad 1 «A weekend in Cartagena». Contenido original escrito para Ceiba. Personajes ficticios. */
CEIBA.addUnit({
  id: 'a2-1', level: 'A2', n: 1, title: 'A weekend in Cartagena', topic: 'Past simple: verbos regulares e irregulares, was / were y did',
  ep: 'Monday morning news', place: 'Episodio 1 · Lunes en el colegio', hero: 'Daniela le cuenta a Leo su fin de semana en Cartagena',
  mins: 12, skills: ['E', 'L', 'W', 'C'],
  people: { L: { name: 'Leo', g: 'm', color: '#11a3a0' }, D: { name: 'Daniela', g: 'f', color: '#ec5a42' } },
  items: { reg: 'regulares (-ed)', irr: 'irregulares (went, saw)', was: 'was / were', did: 'Did you...? / didn\'t', ago: 'ago, last, yesterday', ed: 'pronunciación -ed' },
  vocab: ['walled city', 'fortress', 'clock tower', 'beach', 'boat', 'took photos', 'bought', 'ate', 'saw', 'stayed', 'last weekend', 'two days ago'],
  story: [
    ['L', 'Hi, Daniela! How was your weekend?', '¡Hola, Daniela! ¿Qué tal tu fin de semana?'],
    ['D', 'It was great! I went to Cartagena with my family.', '¡Genial! Fui a Cartagena con mi familia.'],
    ['L', 'Cool! What did you do there?', '¡Chévere! ¿Qué hicieron allá?'],
    ['D', 'On Saturday we walked around the walled city and visited the Castle of San Felipe. It was really hot!', 'El sábado caminamos por la ciudad amurallada y visitamos el Castillo de San Felipe. ¡Hacía muchísimo calor!'],
    ['L', 'Did you go to the beach?', '¿Fueron a la playa?'],
    ['D', 'Yes, we did. On Sunday we took a boat to the islands. I saw some colourful fish.', 'Sí. El domingo tomamos una lancha a las islas. Vi unos peces de colores.'],
    ['L', 'Did you eat anything special?', '¿Comieron algo especial?'],
    ['D', 'We bought fruit from a palenquera and we ate fried fish with coconut rice. But my brothers didn\'t like the fish!', 'Le compramos fruta a una palenquera y comimos pescado frito con arroz de coco. ¡Pero a mis hermanos no les gustó el pescado!'],
    ['L', 'Ha! And what time did you get home?', '¡Ja! ¿Y a qué hora llegaron a la casa?'],
    ['D', 'We arrived at midnight. I was so tired!', 'Llegamos a medianoche. ¡Estaba cansadísima!']
  ],
  check: [
    { t: 'mc', item: 'irr', kick: 'Comprensión auditiva', listen: 5, q: 'What did Daniela do on Sunday?', o: ['She took a boat to the islands.', 'She visited the castle.', 'She stayed at the hotel.'], a: 0, m: 'She took a boat to the islands.', ex: '"On Sunday we took a boat to the islands." El castillo fue el sábado.' },
    { t: 'mc', item: 'did', kick: 'Comprensión auditiva', listen: 7, q: 'Who didn\'t like the fish?', o: ['Her brothers', 'Her parents', 'Daniela'], a: 0, m: 'Her brothers didn\'t like the fish.', ex: '"But my brothers didn\'t like the fish!"' }
  ],
  grammar: {
    q: '¿Cómo cuento lo que pasó?',
    cards: [
      { h: 'Verbos regulares e irregulares', p: 'El past simple es igual para todas las personas. Los regulares terminan en <b>-ed</b>: walk<b>ed</b>, visit<b>ed</b>, arriv<b>ed</b>, stud<b>ied</b>. Los irregulares hay que aprenderlos: go → <b>went</b>, see → <b>saw</b>, eat → <b>ate</b>, take → <b>took</b>, buy → <b>bought</b>.', tl: [['La -ed suena de 3 formas', '/t/ walked · /d/ arrived · /ɪd/ visited (solo después de t o d)'], ['Pistas de tiempo', 'yesterday · last weekend · two days <b>ago</b> · in 2023']] },
      { h: 'Was / were', tl: [['I / he / she / it', 'It <b>was</b> great. I <b>was</b> tired.'], ['you / we / they', 'We <b>were</b> in Cartagena. · <b>Were</b> you at home? — No, I <b>wasn\'t</b>.']] },
      { h: 'Negativo y pregunta con did', p: 'Con <b>did</b> y <b>didn\'t</b>, el verbo vuelve a la forma base: <i>Did you <b>go</b>?</i> (no <s>did you went</s>) · <i>They didn\'t <b>like</b> it.</i> Respuesta corta: Yes, I <b>did</b>. / No, I <b>didn\'t</b>.', tip: true }
    ]
  },
  practice: [
    { t: 'mc', item: 'irr', q: 'Last summer we ___ to San Andrés.', o: ['went', 'go', 'goed'], a: 0, m: 'Last summer we went to San Andrés.', ex: 'Go es irregular: went.' },
    { t: 'mc', item: 'was', q: 'The museum ___ closed on Monday.', o: ['was', 'were', 'did'], a: 0, m: 'The museum was closed on Monday.', ex: 'The museum = it → was.' },
    { t: 'cloze', item: 'did', text: 'A: ___ you visit the clock tower? B: Yes, we did.', o: ['Did', 'Were', 'Do'], a: 0, m: 'Did you visit the clock tower?', ex: 'Pregunta en pasado con verbo normal: Did + sujeto + verbo base.' },
    { t: 'cloze', item: 'did', text: 'I took a lot of photos, but I ___ any souvenirs.', o: ['didn\'t buy', 'didn\'t bought', 'not bought'], a: 0, m: 'I didn\'t buy any souvenirs.', ex: 'Con didn\'t, el verbo en base: didn\'t buy.' },
    { t: 'type', item: 'reg', text: 'Yesterday I ___ (study) for three hours.', acc: ['studied'], m: 'Yesterday I studied for three hours.', ex: 'Consonante + y → -ied: studied.' },
    { t: 'type', item: 'ago', text: 'We arrived in Cartagena three days ___.', acc: ['ago'], m: 'We arrived three days ago.', ex: 'Hace tres días = three days ago (ago va después).' },
    { t: 'order', item: 'did', es: '¿Qué comiste en la playa?', words: ['What', 'did', 'you', 'eat', 'on', 'the', 'beach?'], m: 'What did you eat on the beach?', ex: 'Palabra de pregunta + did + sujeto + verbo base.' },
    { t: 'dict', item: 'ed', say: 'We visited the old city and walked on the walls.', acc: ['We visited the old city and walked on the walls'], m: 'We visited the old city and walked on the walls.', ex: 'Visited suena /ɪd/ y walked suena /t/.' },
    { t: 'read', title: 'Cartagena de Indias', task: 'Lee y responde.', text: ['Cartagena de Indias is on the Caribbean coast of Colombia. The Spanish founded the city in 1533. For many years, pirates attacked it, so the Spanish built thick walls and fortresses around the old city.', 'The Castle of San Felipe de Barajas is the biggest fortress. In 1984 UNESCO named the port, the fortresses and the monuments of Cartagena a World Heritage Site. Today, millions of tourists visit the city every year.'], src: 'Texto original escrito para Ceiba con información pública de la UNESCO.' },
    { t: 'mc', item: 'irr', ref: true, q: 'Why did the Spanish build walls?', o: ['Because pirates attacked the city.', 'Because it was very hot.', 'Because tourists came.'], a: 0, m: 'Because pirates attacked the city.', ex: '"Pirates attacked it, so the Spanish built thick walls."' },
    { t: 'mc', item: 'was', ref: true, q: 'What happened in 1984?', o: ['UNESCO named it a World Heritage Site.', 'The Spanish founded the city.', 'Pirates attacked the castle.'], a: 0, m: 'UNESCO named it a World Heritage Site.', ex: 'La ciudad se fundó en 1533; en 1984 la UNESCO la declaró Patrimonio de la Humanidad.' }
  ],
  write: {
    kind: 'correo informal', task: 'Tu último fin de semana', prompt: 'Escribe un correo a Leo sobre un fin de semana o un paseo reciente: adónde fuiste, con quién, qué hiciste, qué comiste y cómo estuvo.',
    min: 50, max: 100, check: ['Usé el past simple con verbos regulares e irregulares.', 'Usé was o were para describir.', 'Escribí una frase negativa con didn\'t.', 'Usé pistas de tiempo: last, ago, on Saturday...'],
    model: 'Hi Leo,\nLast weekend I went to Puerto Colombia with my cousins. We took the bus on Saturday morning and arrived at ten. We walked on the old pier and swam in the sea. For lunch we ate fried fish and patacones. It was delicious! In the afternoon it rained, so we didn\'t stay long. It was a fun day.\nSee you soon,\nMateo'
  },
  chat: {
    who: 'L', item: 'irr', goal: 'cuéntale a Leo qué hiciste el fin de semana pasado: adónde fuiste, qué hiciste y cómo estuvo.',
    persona: 'You are Leo, a 16-year-old exchange student from Jamaica, chatting with a classmate on Monday morning.', focus: 'the past simple (regular and irregular verbs, was/were)',
    re: '\\b(went|was|were|did|saw|ate|had|took|bought|made|got|came|played|visited|watched|stayed|walked|helped|cooked|danced|listened|studied|slept|met|swam)\\b', tip: 'Usa el pasado: I went..., I visited..., It was...',
    turns: [
      { s: 'Hey! What did you do last weekend?', g: 'Nice! That sounds fun.', o: [['I went to my grandmother\'s house in Sabanalarga.', 2, 'You went to your grandmother\'s house. Nice!'], ['I go to my grandmother\'s house.', 1, 'Oh, you went to your grandmother\'s house. Nice!'], ['I goed to Sabanalarga.', 1, 'You went to Sabanalarga! Cool.']] },
      { s: 'What did you do there?', g: 'That sounds like a good day.', o: [['We cooked sancocho and played dominoes.', 2, 'You cooked sancocho and played dominoes. I love it!'], ['We cook sancocho.', 1, 'Mmm, you cooked sancocho. Delicious!'], ['We did cook sancocho.', 1, 'You cooked sancocho! Lovely.']] },
      { s: 'How was it?', g: 'I\'m happy you had a good time.', o: [['It was great, but I was very tired on Sunday.', 2, 'It was great! I understand, I was tired too.'], ['It were great.', 1, 'It was great? Fantastic!'], ['Is great.', 1, 'It was great. Good to hear!']] }
    ]
  },
  cando: ['I can talk about past events with regular and irregular verbs.', 'I can ask questions about someone\'s weekend with did.', 'I can describe a place and a feeling in the past with was and were.', 'I can understand a short historical text.'],
  now: 'Contar experiencias pasadas con el <b>past simple</b> (regulares e irregulares), describir con <b>was/were</b> y preguntar y negar con <b>did / didn\'t</b>.',
  exam: [
    { t: 'mc', item: 'irr', q: 'I ___ my phone at school yesterday.', o: ['left', 'leaved', 'leave'], a: 0, m: 'I left my phone at school yesterday.', ex: 'Leave es irregular: left.' },
    { t: 'cloze', item: 'was', text: 'A: Where ___ you last night? B: I was at the cinema.', o: ['were', 'was', 'did'], a: 0, m: 'Where were you last night?', ex: 'You → were.' },
    { t: 'type', item: 'did', text: '___ she call you yesterday? — No, she didn\'t.', acc: ['Did', 'did'], m: 'Did she call you yesterday?', ex: 'Pregunta en pasado: Did + sujeto + verbo base.' },
    { t: 'order', item: 'ago', es: 'Mis abuelos se mudaron a Barranquilla hace veinte años.', words: ['My', 'grandparents', 'moved', 'to', 'Barranquilla', 'twenty', 'years', 'ago.'], m: 'My grandparents moved to Barranquilla twenty years ago.', ex: 'Hace + tiempo = tiempo + ago, al final.' }
  ]
});
