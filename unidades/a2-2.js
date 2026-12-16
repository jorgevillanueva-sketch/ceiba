/* Ceiba · A2 · Unidad 2 «The best place for our trip». Contenido original escrito para Ceiba. Personajes ficticios. */
CEIBA.addUnit({
  id: 'a2-2', level: 'A2', n: 2, title: 'The best place for our trip', topic: 'Comparativos y superlativos: lugares y clima del Caribe',
  ep: 'Choosing a destination', place: 'Episodio 2 · Salón de clase, reunión del curso', hero: 'El curso elige el destino de la excursión',
  mins: 12, skills: ['E', 'L', 'W', 'M', 'C'],
  people: { D: { name: 'Daniela', g: 'f', color: '#ec5a42' }, L: { name: 'Leo', g: 'm', color: '#11a3a0' } },
  items: { comp: '-er than / more ... than', sup: 'the -est / the most', irr: 'good-better-best, bad-worse-worst', as: 'as ... as / not as ... as', opin: 'I think... because...' },
  vocab: ['beach', 'island', 'mountain', 'national park', 'cheap', 'expensive', 'far', 'near', 'crowded', 'quiet', 'hot', 'humid', 'beautiful', 'dangerous'],
  story: [
    ['D', 'OK, we have three options for the class trip: Santa Marta, Tayrona Park or San Andrés.', 'Bueno, tenemos tres opciones para la excursión: Santa Marta, el Parque Tayrona o San Andrés.'],
    ['L', 'San Andrés has the most beautiful sea. People call it the sea of seven colours.', 'San Andrés tiene el mar más bonito. Le dicen el mar de los siete colores.'],
    ['D', 'Yes, but it\'s farther than the others. We need to take a plane, so it\'s more expensive.', 'Sí, pero queda más lejos que los otros. Hay que tomar avión, así que es más caro.'],
    ['L', 'True. Is Santa Marta cheaper?', 'Cierto. ¿Santa Marta es más barata?'],
    ['D', 'Yes, it\'s the cheapest option. And it\'s nearer: about three hours by bus.', 'Sí, es la opción más barata. Y queda más cerca: a unas tres horas en bus.'],
    ['L', 'What about Tayrona? I think it\'s quieter than Santa Marta.', '¿Y el Tayrona? Creo que es más tranquilo que Santa Marta.'],
    ['D', 'It is, and the beaches are wilder. But the walk is long and some beaches are more dangerous for swimming.', 'Sí, y las playas son más salvajes. Pero la caminata es larga y algunas playas son más peligrosas para nadar.'],
    ['L', 'Hmm. For me, Santa Marta is the best option. It isn\'t as expensive as San Andrés and we can visit Tayrona for one day.', 'Mmm. Para mí, Santa Marta es la mejor opción. No es tan cara como San Andrés y podemos visitar el Tayrona un día.'],
    ['D', 'Good idea! Let\'s vote.', '¡Buena idea! Votemos.']
  ],
  check: [
    { t: 'mc', item: 'comp', kick: 'Comprensión auditiva', listen: 2, q: 'Why is San Andrés more expensive?', o: ['Because they need to take a plane.', 'Because the hotels are new.', 'Because it\'s quieter.'], a: 0, m: 'Because they need to take a plane.', ex: '"We need to take a plane, so it\'s more expensive."' },
    { t: 'mc', item: 'sup', kick: 'Comprensión auditiva', listen: 4, q: 'Which is the cheapest option?', o: ['Santa Marta', 'San Andrés', 'Tayrona Park'], a: 0, m: 'Santa Marta is the cheapest option.', ex: '"Yes, it\'s the cheapest option."' }
  ],
  grammar: {
    q: '¿Cómo comparo lugares?',
    cards: [
      { h: 'Comparativos: más ... que', tl: [['Adjetivos cortos', 'cheap → cheap<b>er than</b> · hot → ho<b>tter</b> · near → near<b>er</b> · easy → eas<b>ier</b>'], ['Adjetivos largos', '<b>more</b> expensive <b>than</b> · <b>more</b> dangerous <b>than</b>']], p2: 'Error típico: <s>more cheaper</s>. Se usa -er <b>o</b> more, nunca los dos.' },
      { h: 'Superlativos: el más ...', tl: [['Cortos', '<b>the</b> cheap<b>est</b> · <b>the</b> hott<b>est</b> · <b>the</b> eas<b>iest</b>'], ['Largos', '<b>the most</b> beautiful · <b>the most</b> crowded']], p2: 'Irregulares: good → <b>better</b> → <b>the best</b> · bad → <b>worse</b> → <b>the worst</b> · far → <b>farther/further</b> → <b>the farthest</b>.' },
      { h: 'Tan ... como', p: '<b>as + adjetivo + as</b> = igual. <i>Tayrona is <b>as beautiful as</b> San Andrés.</i> <b>not as ... as</b> = menos. <i>Santa Marta <b>isn\'t as expensive as</b> San Andrés.</i>', tip: true }
    ]
  },
  practice: [
    { t: 'mc', item: 'comp', q: 'Barranquilla is ___ than Santo Tomás.', o: ['bigger', 'more big', 'biggest'], a: 0, m: 'Barranquilla is bigger than Santo Tomás.', ex: 'Big → bigger (se duplica la g).' },
    { t: 'mc', item: 'sup', q: 'August is ___ month of the year here.', o: ['the hottest', 'the most hot', 'hotter'], a: 0, m: 'August is the hottest month of the year here.', ex: 'Superlativo corto: the + hott + est.' },
    { t: 'cloze', item: 'comp', text: 'The plane is ___ than the bus, but it\'s faster.', o: ['more expensive', 'expensiver', 'most expensive'], a: 0, m: 'The plane is more expensive than the bus.', ex: 'Adjetivo largo → more expensive than.' },
    { t: 'cloze', item: 'irr', text: 'The food at this restaurant is ___ than at the hotel. I love it!', o: ['better', 'gooder', 'more good'], a: 0, m: 'The food here is better than at the hotel.', ex: 'Good → better (irregular).' },
    { t: 'type', item: 'irr', text: 'This is the ___ (bad) road in the region. It has a lot of holes.', acc: ['worst'], m: 'This is the worst road in the region.', ex: 'Bad → worse → the worst.' },
    { t: 'type', item: 'as', text: 'Santa Marta isn\'t as expensive ___ San Andrés.', acc: ['as'], m: 'Santa Marta isn\'t as expensive as San Andrés.', ex: 'Estructura: not as + adjetivo + as.' },
    { t: 'order', item: 'opin', es: 'Creo que el Tayrona es más tranquilo que Santa Marta.', words: ['I', 'think', 'Tayrona', 'is', 'quieter', 'than', 'Santa', 'Marta.'], m: 'I think Tayrona is quieter than Santa Marta.', ex: 'Quiet → quieter than.' },
    { t: 'dict', item: 'sup', say: 'It is the most beautiful beach in Colombia.', acc: ['It is the most beautiful beach in Colombia', 'It\'s the most beautiful beach in Colombia'], m: 'It\'s the most beautiful beach in Colombia.', ex: 'Superlativo largo: the most beautiful.' },
    { t: 'read', title: 'The Sierra Nevada de Santa Marta', task: 'Lee y responde.', text: ['The Sierra Nevada de Santa Marta is a group of mountains next to the Caribbean Sea. Its highest peaks are more than 5,700 metres high. It is the highest mountain range by the sea in the world. In a few hours you can go from hot beaches to cold, snowy mountains.', 'Santa Marta, at the foot of the Sierra, is the oldest city in Colombia that still exists. The Spanish founded it in 1525, eight years before Cartagena. Today it is a popular destination, and its climate is drier than the climate of Barranquilla.'], src: 'Texto original escrito para Ceiba con datos geográficos públicos.' },
    { t: 'mc', item: 'sup', ref: true, q: 'What is special about the Sierra Nevada?', o: ['It is the highest mountain range by the sea in the world.', 'It is the biggest island in Colombia.', 'It is the coldest city in the country.'], a: 0, m: 'It is the highest mountain range by the sea in the world.', ex: 'El texto dice que es la cordillera costera más alta del mundo.' },
    { t: 'mc', item: 'comp', ref: true, q: 'Which city is older?', o: ['Santa Marta', 'Cartagena', 'They are the same age.'], a: 0, m: 'Santa Marta is older than Cartagena.', ex: 'Santa Marta se fundó en 1525, ocho años antes que Cartagena (1533).' }
  ],
  write: {
    kind: 'opinión', task: '¿Adónde vamos de excursión?', prompt: 'Compara dos o tres lugares de la región Caribe para la excursión del curso y di cuál es el mejor y por qué. Usa comparativos, un superlativo y as ... as.',
    min: 50, max: 100, check: ['Comparé lugares con -er than o more ... than.', 'Usé al menos un superlativo.', 'Usé as ... as o not as ... as.', 'Di mi opinión con I think ... because ...'],
    model: 'I think the best place for our trip is Palomino, in La Guajira. It is farther than Santa Marta, but it is quieter and the beach is less crowded. The river is safer than the sea for swimming. San Andrés is the most beautiful place, but it is not as cheap as Palomino. For me, Palomino is the best option because it is beautiful and we can relax.'
  },
  chat: {
    who: 'D', item: 'comp', goal: 'ayuda a Daniela a decidir el destino: compara lugares y da tu opinión.',
    persona: 'You are Daniela, a 16-year-old student from Santo Tomás, Atlántico, helping to organise a class trip.', focus: 'comparatives, superlatives and as...as',
    re: '\\b([a-z]+er than|more [a-z]+|the [a-z]+est|the most|better|best|worse|worst|as [a-z]+ as)\\b', tip: 'Compara: It\'s cheaper than..., It\'s the most...',
    turns: [
      { s: 'Which is better for the trip, the mountains or the beach?', g: 'Good point!', o: [['I think the beach is better because it\'s more fun.', 2, 'The beach is better and more fun. I agree!'], ['The beach is more better.', 1, 'Ah, the beach is better. Good point!'], ['The beach is gooder.', 1, 'The beach is better, you think. OK!']] },
      { s: 'What is the most beautiful place you know?', g: 'I want to go there one day!', o: [['The most beautiful place I know is Tayrona Park.', 2, 'Tayrona Park is the most beautiful place you know. Amazing!'], ['The more beautiful place is Tayrona.', 1, 'So Tayrona is the most beautiful place you know. Nice!'], ['The beautifulest is Tayrona.', 1, 'Tayrona is the most beautiful. I agree!']] },
      { s: 'Is the bus as fast as the plane?', g: 'Exactly!', o: [['No, the bus isn\'t as fast as the plane, but it\'s cheaper.', 2, 'Right, the bus isn\'t as fast, but it\'s cheaper.'], ['No, the bus is more slow.', 1, 'Yes, the bus is slower than the plane.'], ['No, is slower that the plane.', 1, 'Right, it\'s slower than the plane.']] }
    ]
  },
  cando: ['I can compare two places with comparatives.', 'I can say which place is the best, the cheapest or the most beautiful.', 'I can give my opinion and a reason.', 'I can understand a short text with facts about geography.'],
  now: 'Comparar lugares con <b>-er than / more ... than</b>, elegir el mejor con <b>the -est / the most</b>, usar <b>better, best, worse</b> y <b>as ... as</b>.',
  exam: [
    { t: 'mc', item: 'comp', q: 'My new phone is ___ than my old one.', o: ['lighter', 'more light', 'lightest'], a: 0, m: 'My new phone is lighter than my old one.', ex: 'Light → lighter than.' },
    { t: 'cloze', item: 'sup', text: 'Bogotá is ___ city in Colombia.', o: ['the biggest', 'the most big', 'bigger'], a: 0, m: 'Bogotá is the biggest city in Colombia.', ex: 'Superlativo corto: the biggest.' },
    { t: 'type', item: 'irr', text: 'Today I feel ___ (good) than yesterday.', acc: ['better'], m: 'Today I feel better than yesterday.', ex: 'Good → better.' },
    { t: 'order', item: 'as', es: 'Mi hermana es tan alta como mi papá.', words: ['My', 'sister', 'is', 'as', 'tall', 'as', 'my', 'dad.'], m: 'My sister is as tall as my dad.', ex: 'as + adjetivo + as = tan ... como.' }
  ]
});
