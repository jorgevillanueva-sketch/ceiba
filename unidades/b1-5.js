/* Ceiba · B1 · Unidad 5 «From the bean to the cup». Contenido original escrito para Ceiba. Personajes ficticios. */
CEIBA.addUnit({
  id: 'b1-5', level: 'B1', n: 5, title: 'From the bean to the cup', topic: 'Voz pasiva: procesos, productos y lugares',
  ep: 'Valentina, the guide', place: 'Episodio 5 · Finca cafetera en Risaralda', hero: 'Valentina hace su primera visita guiada y Sam es su turista',
  mins: 13, skills: ['E', 'L', 'W', 'M', 'C'],
  people: { V: { name: 'Valentina', g: 'f', color: '#ec5a42' }, S: { name: 'Sam', g: 'm', color: '#11a3a0' } },
  items: { pres: 'present passive (is grown)', past: 'past passive (was founded)', by: 'by + agente', proc: 'secuencia: first, then, after that', modal: 'can be / must be + participio', why: 'cuándo usar la pasiva' },
  vocab: ['bean', 'cherry', 'plant', 'pick', 'wash', 'dry', 'roast', 'grind', 'export', 'harvest', 'slope', 'worldwide'],
  story: [
    ['V', 'Welcome to the farm! Today you\'ll see how coffee is produced.', '¡Bienvenidos a la finca! Hoy verán cómo se produce el café.'],
    ['S', 'I\'m ready. Where is the coffee grown?', 'Estoy listo. ¿Dónde se cultiva el café?'],
    ['V', 'Here, on these slopes. The plants are grown in the shade of banana trees.', 'Aquí, en estas laderas. Las matas se cultivan a la sombra de los plátanos.'],
    ['S', 'Are the cherries picked by machines?', '¿Las cerezas las recogen máquinas?'],
    ['V', 'No, in Colombia most coffee is picked by hand, because the mountains are too steep.', 'No, en Colombia la mayor parte del café se recoge a mano, porque las montañas son muy empinadas.'],
    ['S', 'And what happens after that?', '¿Y qué pasa después?'],
    ['V', 'The beans are washed and then they\'re dried in the sun. Finally, they\'re roasted, but that\'s usually done in other places.', 'Los granos se lavan y luego se secan al sol. Al final se tuestan, pero eso por lo general se hace en otros lugares.'],
    ['S', 'This house is beautiful. When was it built?', 'Esta casa es hermosa. ¿Cuándo la construyeron?'],
    ['V', 'It was built in 1930 by my great-grandfather. And this whole region was declared a World Heritage Site in 2011.', 'La construyó mi bisabuelo en 1930. Y toda esta región fue declarada Patrimonio de la Humanidad en 2011.'],
    ['S', 'You\'re an excellent guide, Vale!', '¡Eres una guía excelente, Vale!']
  ],
  check: [
    { t: 'mc', item: 'by', kick: 'Comprensión auditiva', listen: 4, q: 'How is most coffee picked in Colombia?', o: ['By hand', 'By machines', 'By tourists'], a: 0, m: 'Most coffee is picked by hand.', ex: '"Most coffee is picked by hand, because the mountains are too steep."' },
    { t: 'mc', item: 'past', kick: 'Comprensión auditiva', listen: 8, q: 'Who built the house?', o: ['Valentina\'s great-grandfather', 'Valentina\'s father', 'A Canadian architect'], a: 0, m: 'It was built by her great-grandfather.', ex: '"It was built in 1930 by my great-grandfather."' }
  ],
  grammar: {
    q: '¿Cómo hablo de un proceso cuando no importa quién lo hace?',
    cards: [
      { h: 'La voz pasiva', p: '<b>be + participio</b>. Se usa cuando lo importante es la acción o el objeto, no quién la hace. En español solemos decir <i>se cultiva, se recoge</i>.', tl: [['Presente', 'Coffee <b>is grown</b> here. The beans <b>are dried</b> in the sun.'], ['Pasado', 'The house <b>was built</b> in 1930. The region <b>was declared</b> a World Heritage Site.']] },
      { h: 'Activa → pasiva', tl: [['Activa', 'Farmers <b>pick</b> the cherries by hand.'], ['Pasiva', 'The cherries <b>are picked</b> by hand (by farmers).']], p2: 'Usa <b>by</b> solo si el agente es importante o nuevo: <i>It was built <b>by my great-grandfather</b></i>. Con modales: <i>Coffee <b>must be stored</b> in a dry place. It <b>can be grown</b> at 1,200 metres.</i>' },
      { h: 'Para describir procesos', p: 'Conectores: <b>first, then, after that, next, finally</b>. Error típico: olvidar el verbo be. <s>Coffee grown in Colombia</s> → <i>Coffee <b>is</b> grown in Colombia.</i> Y el participio irregular: grow → grown, make → made, build → built, find → found.', tip: true }
    ]
  },
  practice: [
    { t: 'mc', item: 'pres', q: 'Arepas ___ with corn flour.', o: ['are made', 'make', 'are make'], a: 0, m: 'Arepas are made with corn flour.', ex: 'Pasiva presente plural: are + made.' },
    { t: 'mc', item: 'past', q: 'One Hundred Years of Solitude ___ in 1967.', o: ['was published', 'published', 'is published'], a: 0, m: 'One Hundred Years of Solitude was published in 1967.', ex: 'Fecha en el pasado → was published.' },
    { t: 'cloze', item: 'pres', text: 'Every year, thousands of tons of Colombian coffee ___ to the United States and Europe.', o: ['are exported', 'exports', 'is exporting'], a: 0, m: 'Thousands of tons of coffee are exported every year.', ex: 'Las toneladas no se exportan solas: son exportadas → are exported.' },
    { t: 'cloze', item: 'modal', text: 'The beans must ___ in a cool, dry place.', o: ['be kept', 'keep', 'kept'], a: 0, m: 'The beans must be kept in a cool, dry place.', ex: 'Modal + be + participio.' },
    { t: 'type', item: 'past', text: 'The National Federation of Coffee Growers ___ (found) in 1927.', acc: ['was founded'], m: 'The National Federation of Coffee Growers was founded in 1927.', ex: 'Pasiva pasado: was + founded. Ojo: found (fundar) es regular: founded.' },
    { t: 'type', item: 'by', text: 'This song was written ___ Shakira.', acc: ['by'], m: 'This song was written by Shakira.', ex: 'El agente se introduce con by.' },
    { t: 'order', item: 'pres', es: 'El café se recoge a mano en las montañas.', words: ['Coffee', 'is', 'picked', 'by', 'hand', 'in', 'the', 'mountains.'], m: 'Coffee is picked by hand in the mountains.', ex: 'Sujeto + is + participio.' },
    { t: 'dict', item: 'proc', say: 'First the beans are washed, and then they are dried in the sun.', acc: ['First the beans are washed, and then they are dried in the sun', 'First the beans are washed and then they are dried in the sun', 'First, the beans are washed, and then they are dried in the sun', 'First the beans are washed, and then they\'re dried in the sun'], m: 'First the beans are washed, and then they\'re dried in the sun.', ex: 'Secuencia en pasiva con first y then.' },
    { t: 'read', title: 'The Coffee Cultural Landscape of Colombia', task: 'Lee y responde.', text: ['In 2011 the Coffee Cultural Landscape of Colombia was inscribed on UNESCO\'s World Heritage List. The landscape is made up of coffee farms, small towns and forests in parts of Caldas, Quindío, Risaralda and Valle del Cauca. It was recognised because it shows how a whole culture was built around coffee.', 'The farms are usually small and they are run by families. Many houses were built with bahareque, a mix of bamboo (guadua) and earth. The coffee is grown on very steep slopes, so it is still harvested by hand. Today the region is also visited by thousands of tourists every year.'], src: 'Texto original escrito para Ceiba con información pública de la UNESCO.' },
    { t: 'mc', item: 'why', ref: true, q: 'Why was the landscape recognised by UNESCO?', o: ['Because it shows how a culture was built around coffee.', 'Because it has the biggest coffee farms in the world.', 'Because the coffee is roasted there.'], a: 0, m: 'Because it shows how a whole culture was built around coffee.', ex: '"It was recognised because it shows how a whole culture was built around coffee."' },
    { t: 'mc', item: 'past', ref: true, q: 'What were many houses built with?', o: ['Bahareque: bamboo and earth', 'Stone and glass', 'Bricks from Bogotá'], a: 0, m: 'They were built with bahareque.', ex: '"Many houses were built with bahareque, a mix of bamboo (guadua) and earth."' }
  ],
  write: {
    kind: 'texto expositivo', task: 'Explica un proceso de tu región', prompt: 'Explica cómo se hace un producto típico de tu región (el bollo de yuca, el queso costeño, las mochilas, la cerámica...). Usa la pasiva en presente, al menos una pasiva en pasado y conectores de secuencia.',
    min: 80, max: 130, check: ['Usé la pasiva en presente para el proceso.', 'Usé al menos una pasiva en pasado.', 'Usé conectores: first, then, after that, finally.', 'Usé by solo cuando el agente era importante.'],
    model: 'Bollo de yuca is a traditional food of the Caribbean coast. First, the cassava is peeled and washed. Then it is ground until it becomes a soft dough. After that, a little salt is added and the dough is wrapped in corn husks. Finally, the bollos are boiled for about an hour. They are usually eaten with cheese for breakfast. In my family, the recipe was taught to my mother by my grandmother, and now it is being taught to me.'
  },
  chat: {
    who: 'S', item: 'pres', goal: 'eres guía: explícale a Sam cómo se hace un producto colombiano y responde sus preguntas de historia.',
    persona: 'You are Sam, a curious Canadian tourist on a guided tour in Colombia.', focus: 'the passive voice (present and past)',
    re: '\\b(is|are|was|were|be|been) (usually |still |often |also |first |then )?[a-z]+(ed|en|t|wn|de|ng|ht|un|ne)\\b', tip: 'Usa la pasiva: It is made..., They are grown..., It was built...',
    turns: [
      { s: 'What is this bag? It\'s beautiful!', g: 'Wow, I didn\'t know that!', o: [['It\'s a Wayuu bag. It\'s made by hand by Wayuu women.', 2, 'It\'s made by hand by Wayuu women. Amazing!'], ['Wayuu women make it.', 1, 'Ah, it\'s made by Wayuu women. Beautiful!'], ['It made by hand.', 1, 'It\'s made by hand? Wow!']] },
      { s: 'How long does it take?', g: 'That\'s a lot of work!', o: [['A big bag is usually finished in about three weeks.', 2, 'Three weeks for one bag! Incredible.'], ['They finish in three weeks.', 1, 'So a bag is finished in about three weeks. Incredible!'], ['Is finish in three weeks.', 1, 'It\'s finished in three weeks? Wow!']] },
      { s: 'And this old church? When was it built?', g: 'It\'s so beautiful.', o: [['It was built in the eighteenth century.', 2, 'It was built in the eighteenth century. So old!'], ['They built it in the eighteenth century.', 1, 'Ah, it was built in the eighteenth century. Fascinating!'], ['It is built in 1750.', 1, 'It was built in 1750? Fascinating!']] }
    ]
  },
  cando: ['I can describe a process with the present passive.', 'I can talk about historical facts with the past passive.', 'I can decide when to use by + agent.', 'I can understand a text about a World Heritage Site.'],
  now: 'Describir procesos con la <b>voz pasiva</b> en presente y pasado, con modales (<b>must be kept</b>) y decidir cuándo vale la pena decir <b>by</b> + agente.',
  exam: [
    { t: 'mc', item: 'pres', q: 'English ___ in many countries around the world.', o: ['is spoken', 'speaks', 'is speaking'], a: 0, m: 'English is spoken in many countries.', ex: 'Pasiva presente: is + spoken.' },
    { t: 'cloze', item: 'past', text: 'The bridge ___ by a strong flood in 2010.', o: ['was destroyed', 'destroyed', 'is destroying'], a: 0, m: 'The bridge was destroyed by a strong flood in 2010.', ex: 'El puente recibió la acción → was destroyed.' },
    { t: 'type', item: 'modal', text: 'Mobile phones can\'t ___ (use) during the exam.', acc: ['be used'], m: 'Mobile phones can\'t be used during the exam.', ex: 'Modal + be + participio.' },
    { t: 'order', item: 'past', es: 'Las cartas fueron enviadas ayer.', words: ['The', 'letters', 'were', 'sent', 'yesterday.'], m: 'The letters were sent yesterday.', ex: 'Plural pasado: were + participio.' }
  ]
});
