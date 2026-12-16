/* Ceiba · A2 · Unidad 4 «Match day». Contenido original escrito para Ceiba. Personajes ficticios. */
CEIBA.addUnit({
  id: 'a2-4', level: 'A2', n: 4, title: 'Match day', topic: 'Must, mustn\'t, have to, don\'t have to y should: reglas y consejos',
  ep: 'Leo\'s first Junior match', place: 'Episodio 4 · Estadio Metropolitano, Barranquilla', hero: 'Daniela le explica a Leo las reglas del estadio',
  mins: 12, skills: ['E', 'L', 'W', 'C'],
  people: { L: { name: 'Leo', g: 'm', color: '#11a3a0' }, D: { name: 'Daniela', g: 'f', color: '#ec5a42' } },
  items: { must: 'must (obligación)', mustnt: 'mustn\'t (prohibido)', have: 'have to / has to', dont: 'don\'t have to (no es necesario)', should: 'should / shouldn\'t (consejo)', rules: 'vocabulario de fútbol' },
  vocab: ['ticket', 'ID card', 'gate', 'seat', 'fans', 'referee', 'goalkeeper', 'penalty', 'foul', 'red card', 'score a goal', 'half-time'],
  story: [
    ['L', 'I\'m so excited! It\'s my first Junior match. What do I have to do?', '¡Estoy emocionadísimo! Es mi primer partido de Junior. ¿Qué tengo que hacer?'],
    ['D', 'First, you have to show your ticket and your ID at the gate.', 'Primero tienes que mostrar la boleta y tu documento en la puerta.'],
    ['L', 'Can I take my water bottle?', '¿Puedo entrar mi botella de agua?'],
    ['D', 'No, you can\'t. You mustn\'t bring bottles or umbrellas into the stadium. You can buy water inside.', 'No. No se pueden entrar botellas ni sombrillas al estadio. Puedes comprar agua adentro.'],
    ['L', 'OK. Do I have to wear the red and white shirt?', 'Bueno. ¿Tengo que ponerme la camiseta rojiblanca?'],
    ['D', 'You don\'t have to, but you should! Everybody wears it. And you should drink a lot of water. It\'s really hot.', 'No es obligatorio, ¡pero deberías! Todo el mundo la usa. Y deberías tomar mucha agua. Hace mucho calor.'],
    ['L', 'What about the fans of the other team?', '¿Y los hinchas del otro equipo?'],
    ['D', 'We must respect them. They sit in a different section. And we shouldn\'t throw anything onto the field.', 'Tenemos que respetarlos. Se sientan en otra tribuna. Y no deberíamos tirar nada a la cancha.'],
    ['L', 'Got it. Let\'s go, Junior!', 'Entendido. ¡Vamos, Junior!']
  ],
  check: [
    { t: 'mc', item: 'have', kick: 'Comprensión auditiva', listen: 1, q: 'What does Leo have to show at the gate?', o: ['His ticket and his ID', 'His shirt', 'His water bottle'], a: 0, m: 'He has to show his ticket and his ID.', ex: '"You have to show your ticket and your ID at the gate."' },
    { t: 'mc', item: 'dont', kick: 'Comprensión auditiva', listen: 5, q: 'Is it necessary to wear the red and white shirt?', o: ['No, but it\'s a good idea.', 'Yes, it\'s a rule.', 'No, it\'s prohibited.'], a: 0, m: 'He doesn\'t have to, but he should.', ex: '"You don\'t have to, but you should!" No es obligatorio, pero se recomienda.' }
  ],
  grammar: {
    q: '¿Cómo digo lo que es obligatorio, lo prohibido y lo recomendable?',
    cards: [
      { h: 'Obligación', tl: [['must', 'Una regla fuerte o algo que el hablante siente necesario: You <b>must</b> respect the other fans.'], ['have to / has to', 'Una obligación externa (reglas, leyes): You <b>have to</b> show your ID. She <b>has to</b> wear a uniform.']], p2: '<b>Must</b> no cambia (<s>musts</s>) y va con verbo base sin <i>to</i>: <s>must to go</s>.' },
      { h: '¡Cuidado! mustn\'t ≠ don\'t have to', tl: [['mustn\'t = prohibido', 'You <b>mustn\'t</b> bring bottles. (No puedes.)'], ['don\'t have to = no es necesario', 'You <b>don\'t have to</b> wear the shirt. (Puedes, pero no es obligatorio.)']] },
      { h: 'Consejo: should', p: '<b>should / shouldn\'t</b> + verbo = deberías / no deberías. <i>You <b>should</b> drink water. We <b>shouldn\'t</b> throw things.</i> Para pedir consejo: <i>What <b>should</b> I wear?</i>', tip: true }
    ]
  },
  practice: [
    { t: 'mc', item: 'mustnt', q: 'You ___ use your phone during the exam. It\'s prohibited.', o: ['mustn\'t', 'don\'t have to', 'should'], a: 0, m: 'You mustn\'t use your phone during the exam.', ex: 'Prohibido → mustn\'t.' },
    { t: 'mc', item: 'dont', q: 'Tomorrow is a holiday, so we ___ get up early.', o: ['don\'t have to', 'mustn\'t', 'have to'], a: 0, m: 'We don\'t have to get up early.', ex: 'No es necesario → don\'t have to. Mustn\'t significaría que está prohibido.' },
    { t: 'cloze', item: 'have', text: 'My brother is a goalkeeper. He ___ train every afternoon.', o: ['has to', 'have to', 'must to'], a: 0, m: 'He has to train every afternoon.', ex: 'He → has to.' },
    { t: 'cloze', item: 'should', text: 'You look tired. You ___ go to bed early tonight.', o: ['should', 'mustn\'t', 'don\'t have to'], a: 0, m: 'You should go to bed early tonight.', ex: 'Un consejo → should.' },
    { t: 'type', item: 'must', text: 'Players ___ (deben) respect the referee.', acc: ['must', 'have to'], m: 'Players must respect the referee.', ex: 'Regla obligatoria: must (o have to).' },
    { t: 'type', item: 'should', text: 'What ___ I wear to the match? — A cap and the team shirt.', acc: ['should'], m: 'What should I wear to the match?', ex: 'Pedir consejo: What should I...?' },
    { t: 'order', item: 'dont', es: 'No tienes que pagar. La entrada es gratis.', words: ['You', 'don\'t', 'have', 'to', 'pay.', 'It\'s', 'free.'], m: 'You don\'t have to pay. It\'s free.', ex: 'No es necesario → don\'t have to.' },
    { t: 'dict', item: 'mustnt', say: 'You mustn\'t throw anything onto the field.', acc: ['You mustn\'t throw anything onto the field', 'You must not throw anything onto the field'], m: 'You mustn\'t throw anything onto the field.', ex: 'Mustn\'t se pronuncia /ˈmʌsənt/: la primera t no suena.' },
    { t: 'read', title: 'Football: the basic rules', task: 'Lee las reglas básicas y responde.', text: ['A football match has two halves of 45 minutes. Each team has eleven players on the field, and one of them is the goalkeeper. Only the goalkeeper can touch the ball with the hands, and only inside the penalty area.', 'Players mustn\'t push, kick or hold other players. If a player does this, the referee can give a free kick or a penalty. With a yellow card the player can continue, but with a red card he or she has to leave the field. Fans don\'t have to be quiet, but they must respect everybody.'], src: 'Texto original escrito para Ceiba a partir de las Reglas de Juego de la IFAB.' },
    { t: 'mc', item: 'rules', ref: true, q: 'What happens with a red card?', o: ['The player has to leave the field.', 'The player can continue.', 'The team gets a goal.'], a: 0, m: 'The player has to leave the field.', ex: '"With a red card he or she has to leave the field."' },
    { t: 'mc', item: 'have', ref: true, q: 'Who can touch the ball with the hands?', o: ['Only the goalkeeper, inside the penalty area', 'All the players', 'The referee'], a: 0, m: 'Only the goalkeeper, inside the penalty area.', ex: '"Only the goalkeeper can touch the ball with the hands, and only inside the penalty area."' }
  ],
  write: {
    kind: 'reglamento', task: 'Las reglas del torneo del colegio', prompt: 'Escribe las reglas del torneo intercursos de tu colegio (fútbol, microfútbol o voleibol): qué tienen que hacer los equipos, qué está prohibido, qué no es obligatorio y dos consejos.',
    min: 40, max: 90, check: ['Usé must o have to para obligaciones.', 'Usé mustn\'t para algo prohibido.', 'Usé don\'t have to para algo no obligatorio.', 'Di consejos con should.'],
    model: 'Rules of the inter-class tournament. Each team has to have seven players and must arrive ten minutes before the match. Players mustn\'t insult the referee or other players. Teams don\'t have to buy a uniform, but all players must wear the same colour. You should bring water and you should warm up before the match. Fair play is the most important rule!'
  },
  chat: {
    who: 'L', item: 'should', goal: 'dale a Leo consejos y explícale reglas para su primer partido o para el colegio.',
    persona: 'You are Leo, a 16-year-old exchange student from Jamaica. You are new and you ask a Colombian classmate for rules and advice.', focus: 'must, mustn\'t, have to, don\'t have to and should',
    re: '\\b(must|must not|mustn\'t|have to|has to|do not have to|don\'t have to|should|should not|shouldn\'t)\\b', tip: 'Usa you have to..., you mustn\'t... o you should...',
    turns: [
      { s: 'What do I have to bring to the stadium?', g: 'OK, thanks for the tip!', o: [['You have to bring your ticket and your ID.', 2, 'My ticket and my ID. OK, thanks!'], ['You must to bring your ticket.', 1, 'I must bring my ticket. Got it!'], ['You has to bring the ticket.', 1, 'I have to bring my ticket. OK!']] },
      { s: 'Is there anything I mustn\'t do?', g: 'Good to know!', o: [['You mustn\'t throw things onto the field.', 2, 'I mustn\'t throw things onto the field. Of course!'], ['You don\'t have to throw things.', 1, 'Ah, I mustn\'t throw things. That\'s prohibited. Got it!'], ['No throw things.', 1, 'Right, I mustn\'t throw things. OK!']] },
      { s: 'Any advice for my first time?', g: 'Thanks! You\'re a great friend.', o: [['You should arrive early and drink a lot of water.', 2, 'I should arrive early and drink water. Great advice!'], ['You should to arrive early.', 1, 'I should arrive early. Good advice!'], ['You must wear the shirt.', 1, 'I should wear the shirt? It\'s a good idea, but not a rule!']] }
    ]
  },
  cando: ['I can explain rules with must, have to and mustn\'t.', 'I can say that something is not necessary with don\'t have to.', 'I can give and ask for advice with should.', 'I can understand the basic rules of a sport in English.'],
  now: 'Explicar reglas con <b>must / have to</b>, prohibiciones con <b>mustn\'t</b>, lo no obligatorio con <b>don\'t have to</b> y dar consejos con <b>should</b>.',
  exam: [
    { t: 'mc', item: 'mustnt', q: 'In the library you ___ talk loudly.', o: ['mustn\'t', 'don\'t have to', 'have to'], a: 0, m: 'In the library you mustn\'t talk loudly.', ex: 'Prohibido → mustn\'t.' },
    { t: 'cloze', item: 'dont', text: 'The museum is free on Sundays. You ___ pay.', o: ['don\'t have to', 'mustn\'t', 'should'], a: 0, m: 'You don\'t have to pay.', ex: 'No es necesario → don\'t have to.' },
    { t: 'type', item: 'have', text: 'My mother ___ (tiene que) work on Saturdays.', acc: ['has to', 'must'], m: 'My mother has to work on Saturdays.', ex: 'She → has to.' },
    { t: 'order', item: 'should', es: 'No deberías jugar videojuegos hasta medianoche.', words: ['You', 'shouldn\'t', 'play', 'video', 'games', 'until', 'midnight.'], m: 'You shouldn\'t play video games until midnight.', ex: 'Consejo negativo: shouldn\'t + verbo.' }
  ]
});
