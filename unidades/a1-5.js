/* Ceiba · A1 · Unidad 5 «Carnival time!». Contenido original escrito para Ceiba. Personajes ficticios. */
CEIBA.addUnit({
  id: 'a1-5', level: 'A1', n: 5, title: 'Carnival time!', topic: 'Can / can\'t y present continuous: ropa, colores y lo que está pasando',
  ep: 'The Battle of Flowers', place: 'Episodio 5 · Vía 40, Barranquilla', hero: 'Leo vive su primer Carnaval de Barranquilla',
  mins: 12, skills: ['E', 'L', 'W', 'M', 'C'],
  people: { D: { name: 'Daniela', g: 'f', color: '#ec5a42' }, L: { name: 'Leo', g: 'm', color: '#11a3a0' } },
  items: { can: 'can / can\'t', cont: 'present continuous (is dancing)', contq: 'What are you doing?', clothes: 'ropa y colores', vs: 'present simple vs. continuous', see: 'I can see...' },
  vocab: ['parade', 'float', 'mask', 'costume', 'hat', 'skirt', 'shirt', 'colourful', 'dance', 'wear', 'throw', 'crowd', 'drum'],
  story: [
    ['L', 'Wow! What are those people doing?', '¡Uy! ¿Qué está haciendo esa gente?'],
    ['D', 'They\'re dancing cumbia. Look, the women are wearing long colourful skirts.', 'Están bailando cumbia. Mira, las mujeres llevan faldas largas de colores.'],
    ['L', 'And that man is wearing a mask with a long nose!', '¡Y ese señor lleva una máscara con una nariz larga!'],
    ['D', 'That\'s a marimonda. It\'s a famous character of the Carnival.', 'Esa es una marimonda. Es un personaje famoso del Carnaval.'],
    ['L', 'Can you dance cumbia, Daniela?', '¿Sabes bailar cumbia, Daniela?'],
    ['D', 'Yes, I can! Every year I dance with my school. Can you dance reggae?', '¡Sí! Todos los años bailo con mi colegio. ¿Tú sabes bailar reggae?'],
    ['L', 'Yes, I can, but I can\'t dance cumbia. Can you teach me?', 'Sí, pero no sé bailar cumbia. ¿Me enseñas?'],
    ['D', 'Sure! Now look: the floats are coming and people are throwing flour and foam!', '¡Claro! Ahora mira: vienen las carrozas y la gente está tirando harina y espuma.'],
    ['L', 'This is amazing. I\'m having a great time!', 'Esto es increíble. ¡La estoy pasando genial!']
  ],
  check: [
    { t: 'mc', item: 'cont', kick: 'Comprensión auditiva', listen: 1, q: 'What are the people doing?', o: ['They\'re dancing cumbia.', 'They\'re eating.', 'They\'re playing football.'], a: 0, m: 'They\'re dancing cumbia.', ex: '"They\'re dancing cumbia."' },
    { t: 'mc', item: 'can', kick: 'Comprensión auditiva', listen: 6, q: 'What can\'t Leo do?', o: ['He can\'t dance cumbia.', 'He can\'t dance reggae.', 'He can\'t see the parade.'], a: 0, m: 'He can\'t dance cumbia.', ex: '"Yes, I can, but I can\'t dance cumbia."' }
  ],
  grammar: {
    q: '¿Cómo digo lo que sé hacer y lo que está pasando ahora?',
    cards: [
      { h: 'Can: saber, poder', p: '<b>Can</b> es igual para todas las personas y va con el verbo base. <i>I can dance. She <b>can</b> swim</i> (no <s>she cans</s>, no <s>can to swim</s>).', tl: [['Negativo', 'I <b>can\'t</b> dance cumbia. (cannot)'], ['Pregunta', '<b>Can</b> you dance? — Yes, I <b>can</b>. / No, I <b>can\'t</b>.']] },
      { h: 'Present continuous: lo que pasa ahora', p: '<b>am / is / are + verbo-ing</b>. <i>They<b>\'re dancing</b>. He<b>\'s wearing</b> a mask.</i>', tl: [['Pregunta', 'What <b>are</b> you <b>doing</b>? · <b>Is</b> she <b>dancing</b>?'], ['Ortografía', 'dance → danc<b>ing</b> · come → com<b>ing</b> · run → ru<b>nning</b> · swim → swi<b>mming</b>']] },
      { h: 'Siempre o ahora', p: '<b>Present simple</b> = rutina: <i>Every year I <b>dance</b> with my school.</i> <b>Present continuous</b> = ahora: <i>Look! I<b>\'m dancing</b>!</i> Palabras pista: every day, usually → simple; now, look!, at the moment → continuous.', tip: true }
    ]
  },
  practice: [
    { t: 'mc', item: 'can', q: 'My little brother ___ swim. He\'s only three.', o: ['can\'t', 'don\'t can', 'isn\'t can'], a: 0, m: 'My little brother can\'t swim.', ex: 'El negativo de can es can\'t, igual para todos.' },
    { t: 'mc', item: 'cont', q: 'Look! The marimonda ___ to the music.', o: ['is dancing', 'dances', 'dancing'], a: 0, m: 'Look! The marimonda is dancing to the music.', ex: 'Look! indica que pasa ahora → is dancing.' },
    { t: 'cloze', item: 'vs', text: 'Every February my family ___ to the Carnival in Barranquilla.', o: ['goes', 'is going', 'go'], a: 0, m: 'Every February my family goes to the Carnival.', ex: 'Every February es una costumbre → present simple: goes.' },
    { t: 'cloze', item: 'clothes', text: 'The congos are ___ big hats with flowers.', o: ['wearing', 'carrying on', 'putting'], a: 0, m: 'The congos are wearing big hats with flowers.', ex: 'Llevar puesto = wear → are wearing.' },
    { t: 'type', item: 'contq', text: 'What ___ you doing? — I\'m taking photos.', acc: ['are'], m: 'What are you doing?', ex: 'Pregunta: What + are + you + doing?' },
    { t: 'order', item: 'can', es: '¿Puedes ver las carrozas?', words: ['Can', 'you', 'see', 'the', 'floats?'], m: 'Can you see the floats?', ex: 'Can + sujeto + verbo base.' },
    { t: 'dict', item: 'cont', say: 'The children are throwing foam.', acc: ['The children are throwing foam', 'The children\'re throwing foam'], m: 'The children are throwing foam.', ex: 'Throw = tirar, lanzar. Foam = espuma.' },
    { t: 'read', title: 'The Carnival of Barranquilla', task: 'Lee y responde.', text: ['The Carnival of Barranquilla is one of the biggest festivals in Colombia. It happens every year in February or March, before Ash Wednesday. In 2003 UNESCO named it a Masterpiece of the Oral and Intangible Heritage of Humanity.', 'There are many traditional dances, like cumbia, mapalé and congo. Some famous characters are the marimonda, with its big ears and long nose, and María Moñitos. The Battle of Flowers is the first big parade. It is on the Saturday of the Carnival, on the Vía 40.'], src: 'Texto original escrito para Ceiba con información pública de la UNESCO.' },
    { t: 'mc', item: 'see', ref: true, q: 'When is the Carnival?', o: ['In February or March', 'In December', 'In July'], a: 0, m: 'It is in February or March.', ex: '"It happens every year in February or March, before Ash Wednesday."' },
    { t: 'mc', item: 'clothes', ref: true, q: 'What has the marimonda got?', o: ['Big ears and a long nose', 'A long skirt', 'A big hat with flowers'], a: 0, m: 'It has got big ears and a long nose.', ex: '"the marimonda, with its big ears and long nose".' }
  ],
  write: {
    kind: 'mensaje en vivo', task: 'Desde el desfile', prompt: 'Estás en el Carnaval (o en una fiesta de tu pueblo). Escribe un mensaje a un amigo: qué ves, qué está haciendo la gente, qué ropa llevan y qué sabes o no sabes bailar.',
    min: 35, max: 80, check: ['Usé el present continuous para lo que pasa ahora.', 'Describí ropa y colores.', 'Usé can o can\'t.', 'Usé al menos una vez el present simple para una costumbre.'],
    model: 'Hi, Leo! I\'m at the Carnival with my cousins. It\'s very hot and the music is loud. A group of congos is passing now. They\'re wearing red and yellow costumes and big hats. My cousins are dancing mapalé, but I can\'t dance it. I can dance cumbia! We come here every year. Call me later!'
  },
  chat: {
    who: 'L', item: 'cont', goal: 'describe a Leo por teléfono lo que está pasando en el desfile y lo que sabes hacer.',
    persona: 'You are Leo, a 16-year-old from Jamaica. You are at home with a cold, and your friend is calling you from the Carnival of Barranquilla.', focus: 'the present continuous and can/can\'t',
    re: '\\b(am|is|are) [a-z]+ing\\b|\\bcan\\b|\\bcan not\\b|\\bcannot\\b', tip: 'Usa am / is / are + -ing para lo que pasa ahora.',
    turns: [
      { s: 'Hi! I can hear music! What are you doing?', g: 'That sounds so fun!', o: [['I\'m watching the parade with my family.', 2, 'You\'re watching the parade! Lucky you!'], ['I watch the parade now.', 1, 'Oh, you\'re watching the parade now. Fun!'], ['I am watch the parade.', 1, 'You\'re watching the parade. Nice!']] },
      { s: 'What are the dancers wearing?', g: 'Wow, I want to see them!', o: [['They\'re wearing long red skirts and flowers.', 2, 'Long red skirts and flowers. Beautiful!'], ['They wear red skirts now.', 1, 'So they\'re wearing red skirts right now. Beautiful!'], ['They wearing red skirts.', 1, 'They\'re wearing red skirts. Nice!']] },
      { s: 'Can you dance mapalé?', g: 'Ha! You can teach me next year.', o: [['No, I can\'t, but I can dance cumbia.', 2, 'You can\'t dance mapalé, but you can dance cumbia. Cool!'], ['No, I don\'t can.', 1, 'Oh, you can\'t dance it. That\'s OK!'], ['No, I can\'t to dance.', 1, 'You can\'t dance it. No problem!']] }
    ]
  },
  cando: ['I can say what I can and can\'t do.', 'I can describe what people are doing right now.', 'I can describe clothes and colours.', 'I can understand a short text about a festival.'],
  now: 'Decir lo que sabes y no sabes hacer con <b>can / can\'t</b>, describir lo que está pasando con el <b>present continuous</b> y distinguirlo de la rutina.',
  exam: [
    { t: 'mc', item: 'cont', q: 'Shh! The baby ___.', o: ['is sleeping', 'sleeps', 'sleep'], a: 0, m: 'Shh! The baby is sleeping.', ex: 'Algo que pasa ahora → is sleeping.' },
    { t: 'cloze', item: 'can', text: 'A: Can your sister play the drums? B: No, she ___.', o: ['can\'t', 'doesn\'t', 'isn\'t'], a: 0, m: 'No, she can\'t.', ex: 'Respuesta corta a Can...? → No, she can\'t.' },
    { t: 'type', item: 'vs', text: 'We usually ___ (wear) a uniform at school.', acc: ['wear'], m: 'We usually wear a uniform at school.', ex: 'Usually = costumbre → present simple: wear.' },
    { t: 'order', item: 'contq', es: '¿Por qué está llorando tu hermano?', words: ['Why', 'is', 'your', 'brother', 'crying?'], m: 'Why is your brother crying?', ex: 'Why + is + sujeto + verbo-ing?' }
  ]
});
