/* Ceiba · A2 · Unidad 5 «The big rain». Contenido original escrito para Ceiba. Personajes ficticios. */
CEIBA.addUnit({
  id: 'a2-5', level: 'A2', n: 5, title: 'The big rain', topic: 'Past continuous con when y while: contar lo que estaba pasando',
  ep: 'Caught in the storm', place: 'Episodio 5 · Barranquilla, una tarde de octubre', hero: 'Leo cuenta cómo lo sorprendió un aguacero y un arroyo',
  mins: 12, skills: ['E', 'L', 'W', 'M', 'C'],
  people: { L: { name: 'Leo', g: 'm', color: '#11a3a0' }, D: { name: 'Daniela', g: 'f', color: '#ec5a42' } },
  items: { pc: 'past continuous (was raining)', when: 'when + past simple', while: 'while + past continuous', pcq: 'What were you doing?', ps: 'past simple vs. continuous', safe: 'consejos de seguridad' },
  vocab: ['storm', 'heavy rain', 'thunder', 'lightning', 'flood', 'stream', 'street', 'shelter', 'wet', 'dangerous', 'suddenly', 'safe'],
  story: [
    ['D', 'Leo! Were you OK yesterday? It rained so much!', '¡Leo! ¿Estuviste bien ayer? ¡Llovió muchísimo!'],
    ['L', 'Yes, but it was scary. I was walking home from the shop when the storm started.', 'Sí, pero me asusté. Iba caminando a casa desde la tienda cuando empezó la tormenta.'],
    ['D', 'Oh no! What did you do?', '¡Ay, no! ¿Qué hiciste?'],
    ['L', 'I ran into a bakery. While I was waiting there, the street turned into a river!', 'Me metí corriendo a una panadería. Mientras esperaba allí, ¡la calle se convirtió en un río!'],
    ['D', 'That\'s an arroyo. They\'re very dangerous. Was anybody trying to cross it?', 'Eso es un arroyo. Son muy peligrosos. ¿Alguien estaba tratando de cruzarlo?'],
    ['L', 'Yes. A man was trying to cross with his motorbike, but some people shouted and he stopped.', 'Sí. Un señor estaba tratando de cruzar con su moto, pero unas personas le gritaron y se detuvo.'],
    ['D', 'Good. You must never cross an arroyo. The water is stronger than it looks.', 'Menos mal. Nunca hay que cruzar un arroyo. El agua es más fuerte de lo que parece.'],
    ['L', 'I know that now. The owner of the bakery was very kind. We were drinking coffee when the rain stopped, an hour later.', 'Ya lo sé. La dueña de la panadería fue muy amable. Estábamos tomando café cuando paró la lluvia, una hora después.']
  ],
  check: [
    { t: 'mc', item: 'pc', kick: 'Comprensión auditiva', listen: 1, q: 'What was Leo doing when the storm started?', o: ['He was walking home from the shop.', 'He was sleeping.', 'He was riding a motorbike.'], a: 0, m: 'He was walking home from the shop.', ex: '"I was walking home from the shop when the storm started."' },
    { t: 'mc', item: 'when', kick: 'Comprensión auditiva', listen: 7, q: 'What were Leo and the owner doing when the rain stopped?', o: ['Drinking coffee', 'Crossing the street', 'Shouting'], a: 0, m: 'They were drinking coffee.', ex: '"We were drinking coffee when the rain stopped."' }
  ],
  grammar: {
    q: '¿Cómo cuento lo que estaba pasando en un momento del pasado?',
    cards: [
      { h: 'Past continuous', p: '<b>was / were + verbo-ing</b>: una acción en progreso en un momento del pasado. <i>At five o\'clock I <b>was walking</b> home.</i>', tl: [['Afirmativo y negativo', 'I / he / she <b>was</b> (wasn\'t) walking · you / we / they <b>were</b> (weren\'t) walking'], ['Pregunta', 'What <b>were</b> you <b>doing</b>? · <b>Was</b> it <b>raining</b>?']] },
      { h: 'La escena y la interrupción', tl: [['when + past simple', 'I <b>was walking</b> home <b>when</b> the storm <b>started</b>. (la acción larga se interrumpe)'], ['while + past continuous', '<b>While</b> I <b>was waiting</b>, the street <b>turned</b> into a river.']], p2: 'Piensa en una película: el past continuous es el fondo de la escena; el past simple es lo que pasa de repente.' },
      { h: 'Verbos que no van en -ing', p: 'Algunos verbos de estado casi nunca van en continuo: <b>know, like, want, need, believe</b>. <i>I <b>knew</b> the danger</i>, no <s>I was knowing</s>.', tip: true }
    ]
  },
  practice: [
    { t: 'mc', item: 'pc', q: 'At eight o\'clock last night, my parents ___ the news.', o: ['were watching', 'was watching', 'watching'], a: 0, m: 'My parents were watching the news.', ex: 'My parents = they → were watching.' },
    { t: 'mc', item: 'when', q: 'I was having a shower when the lights ___ off.', o: ['went', 'were going', 'go'], a: 0, m: 'I was having a shower when the lights went off.', ex: 'La interrupción repentina va en past simple: went.' },
    { t: 'cloze', item: 'while', text: '___ we were playing football, it started to rain.', o: ['While', 'When', 'During'], a: 0, m: 'While we were playing football, it started to rain.', ex: 'While + past continuous (la acción larga).' },
    { t: 'cloze', item: 'ps', text: 'Daniela ___ the thunder and woke up at 3 a.m.', o: ['heard', 'was hearing', 'hears'], a: 0, m: 'Daniela heard the thunder and woke up.', ex: 'Acciones cortas en secuencia → past simple.' },
    { t: 'type', item: 'pcq', text: 'What ___ you doing when I called you?', acc: ['were'], m: 'What were you doing when I called you?', ex: 'You → were + -ing.' },
    { t: 'type', item: 'pc', text: 'It ___ (not / rain) when we left school.', acc: ['wasn\'t raining', 'was not raining'], m: 'It wasn\'t raining when we left school.', ex: 'Negativo: wasn\'t + -ing.' },
    { t: 'order', item: 'when', es: 'Estaba haciendo la tarea cuando se fue la luz.', words: ['I', 'was', 'doing', 'my', 'homework', 'when', 'the', 'power', 'went', 'off.'], m: 'I was doing my homework when the power went off.', ex: 'Fondo (past continuous) + when + interrupción (past simple).' },
    { t: 'dict', item: 'while', say: 'While I was waiting, the street turned into a river.', acc: ['While I was waiting, the street turned into a river', 'While I was waiting the street turned into a river'], m: 'While I was waiting, the street turned into a river.', ex: 'While + acción en progreso.' },
    { t: 'read', title: 'Arroyos: stay safe', task: 'Lee la información de seguridad y responde.', text: ['In some cities of the Colombian Caribbean, like Barranquilla, heavy rain can turn streets into fast rivers in a few minutes. People call them arroyos. The water can be very strong and it can carry cars, motorbikes and people. In recent years the city has built underground channels for some arroyos, but there are still dangerous streets.', 'Remember: never try to cross an arroyo, on foot or in a vehicle. Stay in a safe, high place and wait until the water goes down. Follow the official alerts. If you see a person in danger, call the emergency number 123 and do not enter the water.'], src: 'Texto original escrito para Ceiba con recomendaciones públicas de gestión del riesgo. Línea de emergencias en Colombia: 123.' },
    { t: 'mc', item: 'safe', ref: true, q: 'What should you do during an arroyo?', o: ['Stay in a high place and wait.', 'Cross it quickly on a motorbike.', 'Walk in the water carefully.'], a: 0, m: 'Stay in a safe, high place and wait.', ex: '"Stay in a safe, high place and wait until the water goes down."' },
    { t: 'mc', item: 'safe', ref: true, q: 'What number can you call if someone is in danger?', o: ['123', '911', '100'], a: 0, m: 'You can call 123.', ex: 'En Colombia la línea única de emergencias es el 123.' }
  ],
  write: {
    kind: 'relato', task: 'Un día que no olvidas', prompt: 'Cuenta algo inesperado que te pasó (una tormenta, un apagón, una sorpresa). Describe la escena con el past continuous y lo que pasó de repente con el past simple.',
    min: 50, max: 100, check: ['Describí la escena con el past continuous.', 'Usé when con una interrupción en past simple.', 'Usé while al menos una vez.', 'Conté cómo terminó la historia.'],
    model: 'Last year there was a blackout in my town. It was nine o\'clock and my family was watching a film. My sister was doing her homework and my dad was cooking. Suddenly, all the lights went off. While we were looking for candles, my little brother started to cry. Then my grandmother began to tell stories. It was the best night of the year!'
  },
  chat: {
    who: 'D', item: 'pc', goal: 'cuéntale a Daniela qué estabas haciendo cuando empezó la tormenta y qué pasó.',
    persona: 'You are Daniela, a 16-year-old student from Santo Tomás, Atlántico. Yesterday there was a big storm and you ask a friend about it.', focus: 'the past continuous with when and while',
    re: '\\b(was|were) [a-z]+ing\\b', tip: 'Usa was / were + -ing para lo que estaba pasando.',
    turns: [
      { s: 'What were you doing when the storm started?', g: 'Wow, I see!', o: [['I was watching TV when the storm started.', 2, 'You were watching TV. At least you were at home!'], ['I watched TV.', 1, 'Oh, you were watching TV. Good, you were at home!'], ['I was watch TV.', 1, 'So you were watching TV. Good!']] },
      { s: 'Where was your family?', g: 'I\'m glad everybody was OK.', o: [['My mum was cooking and my brothers were sleeping.', 2, 'Your mum was cooking and your brothers were sleeping. Cosy!'], ['My mum cooking and brothers sleeping.', 1, 'Your mum was cooking and your brothers were sleeping. OK!'], ['My mum were cooking.', 1, 'Your mum was cooking. Nice!']] },
      { s: 'And what happened then?', g: 'What a story!', o: [['While we were having dinner, the power went off.', 2, 'The power went off while you were having dinner! Scary!'], ['While we had dinner, the power was going off.', 1, 'Oh, the power went off while you were having dinner!'], ['The power go off.', 1, 'The power went off? What a night!']] }
    ]
  },
  cando: ['I can describe what was happening at a moment in the past.', 'I can tell a short story with when and while.', 'I can ask what someone was doing.', 'I can understand basic safety information in English.'],
  now: 'Contar historias con el <b>past continuous</b> como fondo y el <b>past simple</b> para lo que pasó de repente, usando <b>when</b> y <b>while</b>.',
  exam: [
    { t: 'mc', item: 'pc', q: 'We ___ in the park when we saw the accident.', o: ['were walking', 'was walking', 'walked'], a: 0, m: 'We were walking in the park when we saw the accident.', ex: 'We → were + -ing (la escena).' },
    { t: 'cloze', item: 'when', text: 'She was crossing the street ___ her phone rang.', o: ['when', 'while', 'during'], a: 0, m: 'She was crossing the street when her phone rang.', ex: 'When + interrupción en past simple.' },
    { t: 'type', item: 'pcq', text: '___ it raining when you got home? — Yes, it was.', acc: ['Was', 'was'], m: 'Was it raining when you got home?', ex: 'It → Was it...ing?' },
    { t: 'order', item: 'while', es: 'Mientras mi mamá dormía, preparamos el desayuno.', words: ['While', 'my', 'mum', 'was', 'sleeping,', 'we', 'made', 'breakfast.'], m: 'While my mum was sleeping, we made breakfast.', ex: 'While + past continuous, past simple.' }
  ]
});
