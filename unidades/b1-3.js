/* Ceiba · B1 · Unidad 3 «Stories from the road». Contenido original escrito para Ceiba. Personajes ficticios. */
CEIBA.addUnit({
  id: 'b1-3', level: 'B1', n: 3, title: 'Stories from the road', topic: 'Narrar: past simple, past continuous y past perfect',
  ep: 'Lost in La Guajira', place: 'Episodio 3 · Videollamada desde Cabo de la Vela', hero: 'Sam le cuenta a Valentina su aventura en La Guajira',
  mins: 13, skills: ['E', 'L', 'W', 'M', 'C'],
  people: { V: { name: 'Valentina', g: 'f', color: '#ec5a42' }, S: { name: 'Sam', g: 'm', color: '#11a3a0' } },
  items: { pp: 'past perfect (had left)', pc: 'past continuous (fondo)', ps: 'past simple (hechos)', by: 'already / by the time', link: 'conectores: then, after that, finally', feel: 'adjetivos -ed / -ing' },
  vocab: ['desert', 'sand dunes', 'lighthouse', 'driver', 'jeep', 'flat tyre', 'signal', 'sunset', 'exhausted', 'frightening', 'relieved', 'eventually'],
  story: [
    ['V', 'Sam! You look exhausted. What happened?', '¡Sam! Te ves agotado. ¿Qué pasó?'],
    ['S', 'What a day! When I got to the bus station in Riohacha, the jeep to Cabo de la Vela had already left.', '¡Qué día! Cuando llegué a la terminal de Riohacha, el carro a Cabo de la Vela ya se había ido.'],
    ['V', 'Oh no! So what did you do?', '¡Ay, no! ¿Y qué hiciste?'],
    ['S', 'A man offered me a ride in his truck. We were driving across the desert when we got a flat tyre.', 'Un señor me ofreció llevarme en su camioneta. Íbamos atravesando el desierto cuando se nos pinchó una llanta.'],
    ['V', 'In the middle of the desert? That sounds frightening.', '¿En pleno desierto? Suena aterrador.'],
    ['S', 'It was, a bit. There was no phone signal, and I had finished my water an hour before.', 'Un poco. No había señal y me había tomado toda el agua una hora antes.'],
    ['V', 'And how did you get there?', '¿Y cómo llegaste?'],
    ['S', 'Eventually some Wayuu fishermen stopped and helped us. By the time we arrived, the sun was setting over the sea.', 'Al final unos pescadores wayuu pararon y nos ayudaron. Para cuando llegamos, el sol se estaba poniendo sobre el mar.'],
    ['V', 'I\'m so relieved you\'re OK! Was the sunset worth it?', '¡Qué alivio que estés bien! ¿Valió la pena el atardecer?'],
    ['S', 'Absolutely. I had never seen anything so beautiful.', 'Totalmente. Nunca había visto algo tan hermoso.']
  ],
  check: [
    { t: 'mc', item: 'pp', kick: 'Comprensión auditiva', listen: 1, q: 'Why didn\'t Sam take the jeep?', o: ['It had already left when he arrived.', 'It was too expensive.', 'It had a flat tyre.'], a: 0, m: 'It had already left when he arrived.', ex: '"When I got to the bus station, the jeep had already left." Primero salió el carro y después llegó Sam.' },
    { t: 'mc', item: 'pc', kick: 'Comprensión auditiva', listen: 7, q: 'What was happening when they arrived?', o: ['The sun was setting.', 'It was raining.', 'The fishermen were sleeping.'], a: 0, m: 'The sun was setting.', ex: '"By the time we arrived, the sun was setting over the sea."' }
  ],
  grammar: {
    q: '¿Cómo ordeno los hechos cuando cuento una historia?',
    cards: [
      { h: 'Tres tiempos para narrar', tl: [['Past simple: la cadena de hechos', 'A man <b>offered</b> me a ride. The fishermen <b>stopped</b> and <b>helped</b> us.'], ['Past continuous: el fondo', 'We <b>were driving</b> across the desert when we got a flat tyre.']], p2: '<b>Past perfect</b> (had + participio): algo que pasó <b>antes</b> de otro momento del pasado. <i>When I got there, the jeep <b>had</b> already <b>left</b>.</i>' },
      { h: 'Compara', tl: [['When I arrived, the jeep left.', 'Llegué y en ese momento salió el carro (lo vi salir).'], ['When I arrived, the jeep had left.', 'Cuando llegué, ya se había ido (no lo vi).']], p2: 'Palabras que acompañan al past perfect: <b>already, just, never, by the time, before</b>. <i>By the time we arrived, the shops <b>had closed</b>.</i>' },
      { h: 'Adjetivos -ed y -ing', p: '<b>-ed</b> = cómo se siente una persona: <i>I was <b>exhausted</b>, <b>frightened</b>, <b>relieved</b>.</i> <b>-ing</b> = cómo es la cosa que lo causa: <i>The trip was <b>exhausting</b>, <b>frightening</b>.</i> <s>I was boring</s> significa «yo era aburrido».', tip: true }
    ]
  },
  practice: [
    { t: 'mc', item: 'pp', q: 'I couldn\'t get in because I ___ my keys at school.', o: ['had left', 'was leaving', 'have left'], a: 0, m: 'I couldn\'t get in because I had left my keys at school.', ex: 'Dejar las llaves pasó antes de no poder entrar → past perfect.' },
    { t: 'mc', item: 'pc', q: 'The children ___ on the beach when the storm began.', o: ['were playing', 'had played', 'played'], a: 0, m: 'The children were playing on the beach when the storm began.', ex: 'Acción en progreso interrumpida → past continuous.' },
    { t: 'cloze', item: 'by', text: 'By the time the firefighters arrived, the fire ___ out.', o: ['had gone', 'went', 'was going'], a: 0, m: 'By the time the firefighters arrived, the fire had gone out.', ex: 'By the time + past simple → la otra acción en past perfect.' },
    { t: 'cloze', item: 'feel', text: 'The journey was long and ___. I slept for twelve hours afterwards.', o: ['exhausting', 'exhausted', 'exhaust'], a: 0, m: 'The journey was long and exhausting.', ex: 'Describe el viaje (la causa) → -ing.' },
    { t: 'type', item: 'pp', text: 'She was nervous because she ___ (never / fly) before.', acc: ['had never flown', '\'d never flown'], m: 'She had never flown before.', ex: 'Experiencia anterior a otro momento pasado: had (never) flown.' },
    { t: 'type', item: 'feel', text: 'We were very ___ (relieve) when we saw the lights of the town.', acc: ['relieved'], m: 'We were very relieved when we saw the lights of the town.', ex: 'Cómo se sentían ellos → -ed: relieved.' },
    { t: 'order', item: 'link', es: 'Después de que habíamos cenado, salimos a caminar por la playa.', words: ['After', 'we', 'had', 'eaten,', 'we', 'went', 'for', 'a', 'walk', 'on', 'the', 'beach.'], m: 'After we had eaten, we went for a walk on the beach.', ex: 'La primera acción (comer) en past perfect, la segunda en past simple.' },
    { t: 'dict', item: 'pp', say: 'I had never seen anything so beautiful.', acc: ['I had never seen anything so beautiful', 'I\'d never seen anything so beautiful'], m: 'I\'d never seen anything so beautiful.', ex: 'Had se contrae: I\'d never seen.' },
    { t: 'read', title: 'Cabo de la Vela and Jepirra', task: 'Lee y responde.', text: ['Cabo de la Vela is a small village on the Guajira Peninsula, in the far north of Colombia. Most of the people who live there are Wayuu, the largest Indigenous people in the country. For centuries, the Wayuu had lived from fishing, goat herding and trading long before tourists started to arrive.', 'Near the village, by the sea, there is a place that the Wayuu call Jepirra. In their tradition, it is the place where the souls of the dead go. Visitors who climb the nearby Pilón de Azúcar hill at sunset often say that they had never imagined the desert could meet the sea in such a beautiful way. Travellers should remember that they are guests in a sacred territory.'], src: 'Texto original escrito para Ceiba con información pública sobre el pueblo wayuu.' },
    { t: 'mc', item: 'pp', ref: true, q: 'What did the Wayuu do before tourists arrived?', o: ['They lived from fishing, goat herding and trading.', 'They built hotels.', 'They worked in coal mines.'], a: 0, m: 'They had lived from fishing, goat herding and trading.', ex: 'El texto usa past perfect: "they had lived from fishing, goat herding and trading long before tourists started to arrive".' },
    { t: 'mc', item: 'ps', ref: true, q: 'What is Jepirra in Wayuu tradition?', o: ['The place where the souls of the dead go', 'A fishing village', 'A desert festival'], a: 0, m: 'It is the place where the souls of the dead go.', ex: '"It is the place where the souls of the dead go."' }
  ],
  write: {
    kind: 'relato', task: 'Una historia de viaje', prompt: 'Cuenta una historia real o inventada de un viaje en el que algo salió mal. Usa los tres tiempos del pasado, conectores (first, then, after that, eventually) y al menos un adjetivo -ed y uno -ing.',
    min: 80, max: 140, check: ['Usé el past simple para la secuencia de hechos.', 'Usé el past continuous para describir la escena.', 'Usé el past perfect para algo que pasó antes.', 'Usé conectores y adjetivos -ed / -ing.'],
    model: 'Last December my family drove to Mompox for a wedding. We were driving along a narrow road when it started to rain heavily. My dad stopped the car because he couldn\'t see anything. Then we realised that we had forgotten the wedding present at home! My mum was furious, but my little sister thought it was amusing. After an hour the rain stopped and we continued. Eventually we arrived just before the ceremony began. It had been an exhausting journey, but the party was fantastic.'
  },
  chat: {
    who: 'V', item: 'pp', goal: 'cuéntale a Valentina una mala experiencia en un viaje o paseo: qué pasaba, qué salió mal y qué había pasado antes.',
    persona: 'You are Valentina, a friendly student from Pereira who loves travel stories.', focus: 'narrative tenses: past simple, past continuous and past perfect',
    re: '\\b(i|we) (was|were|felt) (really |very |so )?[a-z]+(ed|ing)\\b|\\b(had [a-z]+(ed|en|t|wn|ne|ft|ght|ld|id)|had already|had never|had just|was [a-z]+ing|were [a-z]+ing)\\b', tip: 'Usa had + participio para lo que había pasado antes.',
    turns: [
      { s: 'Tell me about a trip that went wrong. Where were you going?', g: 'Oh, I can imagine!', o: [['We were going to Santa Marta for a family holiday.', 2, 'You were going to Santa Marta with your family. And then?'], ['We go to Santa Marta.', 1, 'You were going to Santa Marta. And then?'], ['We was going to Santa Marta.', 1, 'You were going to Santa Marta. OK!']] },
      { s: 'What was the problem?', g: 'Oh no! That\'s terrible.', o: [['When we got to the hotel, we realised we had left the passports at home.', 2, 'You had left the passports at home! Oh no!'], ['We left the passports before, when we arrived.', 1, 'Oh, you had left the passports at home before you arrived!'], ['We had leave the passports.', 1, 'You had left the passports? Oh no!']] },
      { s: 'How did you feel at that moment?', g: 'I understand completely.', o: [['I was really frustrated, but it was an amusing story later.', 2, 'Frustrated at first, but now it\'s an amusing story. Ha!'], ['I was very frustrating.', 1, 'You felt frustrated, of course. It was a frustrating situation!'], ['I was boring and tired.', 1, 'You were bored and tired. I understand!']] }
    ]
  },
  cando: ['I can tell a story in the past with a clear sequence of events.', 'I can use the past perfect to show what happened earlier.', 'I can describe feelings with -ed and -ing adjectives.', 'I can understand a cultural text about an Indigenous people.'],
  now: 'Narrar historias combinando <b>past simple</b>, <b>past continuous</b> y <b>past perfect</b>, con conectores y adjetivos <b>-ed / -ing</b> bien usados.',
  exam: [
    { t: 'mc', item: 'pp', q: 'When we arrived at the cinema, the film ___.', o: ['had already started', 'already starts', 'has already started'], a: 0, m: 'When we arrived at the cinema, the film had already started.', ex: 'La película empezó antes de que llegáramos → past perfect.' },
    { t: 'cloze', item: 'feel', text: 'I was ___ because the class lasted three hours.', o: ['bored', 'boring', 'bore'], a: 0, m: 'I was bored because the class lasted three hours.', ex: 'Cómo me sentía yo → bored. "I was boring" = yo era aburrido.' },
    { t: 'type', item: 'pc', text: 'What ___ you doing at ten last night? — I was reading.', acc: ['were'], m: 'What were you doing at ten last night?', ex: 'Past continuous: were + -ing.' },
    { t: 'order', item: 'by', es: 'Para cuando llegó la policía, el ladrón ya había escapado.', words: ['By', 'the', 'time', 'the', 'police', 'arrived,', 'the', 'thief', 'had', 'escaped.'], m: 'By the time the police arrived, the thief had escaped.', ex: 'By the time + past simple, past perfect.' }
  ]
});
