/* Saray · Nivel A2 (usuario básico, plataforma). Contenido original escrito para Saray. */
(function (C) {
C.level({id: 'A2', name: 'Básico', cefr: 'A2 · Plataforma', mec: 'Básico 1 y 2 (A2.1 y A2.2), grados 4.° a 7.°', exam: 'A2 Key for Schools', scale: 120,
  desc: 'Cuentas lo que hiciste, compras, comparas, haces planes y entiendes normas sencillas.', tr: 'show'});

/* ---------- A2.1 ---------- */
C.unit({id: 'a2u1', level: 'A2', title: 'Last weekend', sub: 'Past simple regular e irregular, was / were', mins: 12,
  hero: 'Valentina cuenta su paseo a Salento', scene: 'Episodio 6 · Lunes, videollamada', ep: 'A weekend in Salento',
  items: {was: 'was / were', reg: 'verbos regulares -ed', irr: 'verbos irregulares', did: "did / didn't", ago: 'last / ago'},
  story: [
    ['A', 'How was your weekend?', '¿Qué tal tu fin de semana?'],
    ['V', 'It was great! We went to Salento with my parents.', '¡Estuvo genial! Fuimos a Salento con mis papás.'],
    ['A', 'What did you do there?', '¿Qué hicieron allá?'],
    ['V', 'We walked in the Cocora Valley and we saw the tall wax palms.', 'Caminamos por el valle de Cocora y vimos las palmas de cera altísimas.'],
    ['T', 'I rode a horse! But then it started to rain and we were very wet.', '¡Yo monté a caballo! Pero luego empezó a llover y quedamos empapados.'],
    ['A', 'Did you eat anything special?', '¿Comieron algo especial?'],
    ['V', 'Yes, we did. We had trout with patacones. It was delicious.', 'Sí. Comimos trucha con patacones. Estaba deliciosa.']
  ],
  grammar: {q: '¿Por qué Valentina dice "we went" y no "we goed"?', cards: [
    {h: 'Past simple: acciones terminadas', p: 'Regulares: verbo + **-ed** (walk → walked, start → started, study → studied). Irregulares: hay que aprenderlos (go → **went**, see → **saw**, ride → **rode**, have → **had**, eat → **ate**).',
      tl: [['Afirmativo', ['We **walked** in the valley.', 'We **saw** the wax palms.', 'It **was** great. We **were** wet.']], ['Negativo y pregunta', ["It **didn't** rain in the morning.", '**Did** you **eat** anything special?', 'What **did** you **do**?']]],
      foot: 'Con did y didn\'t, el verbo vuelve a su forma base: Did you go? (no "Did you went?").'},
    {tip: 1, h: 'Pista para hispanohablantes', p: '"¿Qué hiciste?" es **What did you do?** La pregunta necesita **did** antes del sujeto. Error típico: "What you did?"'},
    {h: 'Cuándo pasó', p: '**last** weekend / night / year (el pasado...); two days **ago** (hace dos días); **yesterday** (ayer); **in** 2019.\nPronunciación de -ed: walk**ed** /t/, play**ed** /d/, start**ed** /ɪd/ (solo después de t o d se oye una sílaba más).'}
  ]},
  practice: [
    {pre: 1, t: 'mc', item: 'irr', kick: 'Comprensión auditiva', listen: 1, say: 'We walked in the Cocora Valley and we saw the tall wax palms.', who: 'V', q: 'What did they see?', o: ['Tall wax palms.', 'A big lake.', 'A football stadium.'], a: 0, m: 'They saw the tall wax palms.', ex: 'Valentina dice: "we saw the tall wax palms". Saw es el pasado de see.', cam: 'Formato A2 Key · Listening Part 1'},
    {t: 'mc', item: 'irr', kick: 'Elige el pasado', q: 'We ___ to Salento last weekend.', o: ['went', 'goed', 'go'], a: 0, m: 'We went to Salento last weekend.', ex: 'Go es irregular: go → went.'},
    {t: 'mc', item: 'did', kick: 'Elige el auxiliar', q: '___ you eat anything special?', o: ['Did', 'Do', 'Were'], a: 0, m: 'Did you eat anything special?', ex: 'Pregunta en pasado con verbo normal: Did + sujeto + verbo base.'},
    {t: 'type', item: 'did', kick: 'Traduce al inglés', text: 'Ayer no llovió.', acc: ["It didn't rain yesterday", 'It did not rain yesterday', "Yesterday it didn't rain", 'Yesterday it did not rain'], m: "It didn't rain yesterday.", ex: "Negativo en pasado: didn't + verbo base (rain)."},
    {t: 'mc', item: 'was', kick: 'was o were', q: 'After the rain, we ___ very wet.', o: ['were', 'was', 'did'], a: 0, m: 'After the rain, we were very wet.', ex: 'We, you, they → were. I, he, she, it → was.'},
    {t: 'order', item: 'did', kick: 'Ordena la pregunta', es: '¿Qué hiciste el fin de semana pasado?', words: ['What', 'did', 'you', 'do', 'last', 'weekend?'], m: 'What did you do last weekend?', ex: 'What + did + you + do...? El auxiliar did va antes del sujeto.'},
    {t: 'type', item: 'ago', kick: 'Open cloze: escribe una palabra', text: 'I went to Cartagena two years ___.', acc: ['ago'], m: 'I went to Cartagena two years ago.', ex: 'Hace dos años = two years ago. Ago va después del tiempo.', cam: 'Formato A2 Key · Reading Part 5'},
    {t: 'type', item: 'reg', kick: 'Escribe el pasado del verbo', text: 'We ___ (walk) for three hours in the Cocora Valley.', acc: ['walked'], m: 'We walked for three hours in the Cocora Valley.', ex: 'Verbo regular: walk → walked. Se suma -ed; después de k, p, s, sh o ch la -ed suena /t/ (walked, stopped, watched).'},
    {t: 'dict', item: 'irr', kick: 'Dictado: escucha y escribe', say: 'Tomás rode a horse.', acc: ['Tomás rode a horse', 'Tomas rode a horse'], m: 'Tomás rode a horse.', ex: 'Ride → rode (irregular).'}
  ],
  mission: {who: 'A', item: 'irr', cam: 'Inspirado en A2 Key · Speaking Part 1',
    goal: 'cuéntale a Ama qué hiciste el fin de semana pasado, si fue divertido y qué comiste.',
    persona: 'You are Ama, a friendly 15-year-old girl from Ghana, asking a Colombian pen pal about last weekend. The unit practises the past simple (regular and irregular verbs) and was/were.',
    re: '\\b(i|we|it) (went|saw|had|ate|visited|played|watched|stayed|was|were|did|walked|studied|made|cooked|met|bought)\\b', tip: 'Usa el past simple: I went... / We ate... / It was...', ok: 'Ama te entendió perfectamente y usaste bien el past simple.',
    turns: [
      {s: 'What did you do last weekend?', g: 'That sounds fun!', o: [['I visited my cousins in Armenia.', 2, 'Armenia! Is that near Pereira?'], ['I visit my cousins last weekend.', 1, 'Oh, you visited your cousins. Nice!'], ['I goed to the cinema.', 1, 'Ah, you went to the cinema. Cool!']]},
      {s: 'Was it fun?', g: "I'm happy for you!", o: [['Yes, it was really fun.', 2, 'Great!'], ['Yes, it were fun.', 1, 'Oh, it was fun. Great!'], ['Yes, it is fun.', 1, "Ah, it was fun. I'm glad!"]]},
      {s: 'What did you eat?', g: 'Delicious!', o: [['We ate pizza and ice cream.', 2, 'Yum! I love ice cream.'], ['We eated pizza.', 1, 'Oh, you ate pizza. Yum!'], ['We did eat pizza yesterday?', 1, 'Ah, you ate pizza. Delicious!']]}
    ]},
  cando: ['I can talk about what I did last weekend.', 'I can use regular and irregular verbs in the past.', 'I can ask questions with "Did you...?"', 'I can say when things happened with last and ago.'],
  done: 'Narrar lo que hiciste con el **past simple** (regulares e irregulares), preguntar con **did** y usar **was / were**, **last** y **ago**.'
});

/* ---------- A2.2 ---------- */
C.unit({id: 'a2u2', level: 'A2', title: 'At the market', sub: 'Contables e incontables, some / any, how much / many', mins: 12,
  hero: 'Ama llega a Colombia y conoce la plaza de mercado', scene: 'Episodio 7 · Plaza de mercado, Pereira', ep: 'Ama at the market',
  items: {some: 'some / any', count: 'contables e incontables', many: 'how much / how many', like: "I'd like...", price: 'precios'},
  story: [
    ['M', 'Welcome to Colombia, Ama! This is the market.', '¡Bienvenida a Colombia, Ama! Esta es la plaza de mercado.'],
    ['A', "Wow! There's so much fruit. What's that?", '¡Uy! Cuánta fruta. ¿Qué es eso?'],
    ['V', "It's a lulo. You can make juice with it.", 'Es un lulo. Con él se hace jugo.'],
    ['F', 'Good morning! What would you like?', '¡Buenos días! ¿Qué desea?'],
    ['M', "I'd like some lulos and a kilo of tomatoes, please.", 'Quisiera unos lulos y un kilo de tomates, por favor.'],
    ['F', 'How many lulos would you like?', '¿Cuántos lulos quiere?'],
    ['M', 'Six, please. And have you got any coriander?', 'Seis, por favor. ¿Y tiene cilantro?'],
    ['F', "Sorry, I haven't got any coriander today. But I've got some fresh mangoes.", 'Lo siento, hoy no tengo cilantro. Pero tengo mangos frescos.'],
    ['A', 'How much is a mango?', '¿Cuánto vale un mango?']
  ],
  grammar: {q: '¿Por qué Don Fabio dice "any coriander" pero "some mangoes"?', cards: [
    {h: 'Contables e incontables', p: '**Contables**: se pueden contar (a lulo, two lulos, six tomatoes). **Incontables**: no llevan a ni plural (water, rice, money, fruit, information).',
      tl: [['some', ["I'd like **some** lulos.", "I've got **some** fresh mangoes.", 'Would you like **some** water? (ofrecer)']], ['any', ["I haven't got **any** coriander.", 'Have you got **any** coriander?', "There aren't **any** apples."]]],
      foot: 'some en frases afirmativas y al ofrecer o pedir; any en negativas y preguntas.'},
    {h: 'how many / how much', p: '**How many** + contable en plural: How many lulos? **How much** + incontable: How much rice? Para preguntar el precio: **How much is** a mango? **How much are** the tomatoes?'},
    {tip: 1, h: 'Pista para hispanohablantes', p: '**I\'d like** (quisiera) suena más amable que "I want". Y cuidado: **information** y **advice** son incontables: some information, nunca "informations".'}
  ]},
  practice: [
    {pre: 1, t: 'mc', item: 'some', kick: 'Comprensión auditiva', listen: 1, say: "Sorry, I haven't got any coriander today. But I've got some fresh mangoes.", who: 'F', q: "What hasn't Don Fabio got today?", o: ['Coriander.', 'Mangoes.', 'Tomatoes.'], a: 0, m: "He hasn't got any coriander.", ex: '"I haven\'t got any coriander": hoy no tiene cilantro.', cam: 'Formato A2 Key · Listening Part 1'},
    {t: 'mc', item: 'many', kick: 'much o many', q: 'How ___ lulos would you like?', o: ['many', 'much', 'any'], a: 0, m: 'How many lulos would you like?', ex: 'Lulos se pueden contar: how many.'},
    {t: 'mc', item: 'price', kick: 'Pregunta el precio', q: 'How ___ is a mango?', o: ['much', 'many', 'some'], a: 0, m: 'How much is a mango?', ex: 'Para precios siempre: How much is / are...?'},
    {t: 'mc', item: 'some', kick: 'some o any', q: 'Have you got ___ coriander?', o: ['any', 'some', 'a'], a: 0, m: 'Have you got any coriander?', ex: 'En preguntas normales se usa any. Coriander es incontable: no lleva a.'},
    {t: 'type', item: 'like', kick: 'Traduce al inglés', text: 'Quisiera un jugo de lulo, por favor.', acc: ["I'd like a lulo juice, please", 'I would like a lulo juice, please', "I'd like a lulo juice", 'I would like a lulo juice', 'Can I have a lulo juice, please', "I'd like a juice of lulo, please"], m: "I'd like a lulo juice, please.", ex: "Quisiera = I'd like (I would like). Más natural: a lulo juice."},
    {t: 'mc', item: 'count', kick: '¡Cuidado! Error frecuente', q: 'Choose the correct sentence.', o: ['Can you give me some information?', 'Can you give me some informations?', 'Can you give me an information?'], a: 0, m: 'Can you give me some information?', ex: 'Information es incontable: sin plural y sin an.'},
    {t: 'mc', item: 'price', kick: 'Lee el aviso', notice: 'FRESH JUICE · 3,000 PESOS\nBuy two, get one free!', q: 'If you buy two juices,', o: ['you get a third juice free.', 'you pay 3,000 pesos for both.', "you can't buy a third one."], a: 0, m: 'If you buy two juices, you get a third juice free.', ex: 'Buy two, get one free = compra dos y te regalan uno.', cam: 'Formato A2 Key · Reading Part 1'},
    {t: 'dict', item: 'count', kick: 'Dictado: escucha y escribe', say: 'We need some rice and a bottle of water.', acc: ['We need some rice and a bottle of water'], m: 'We need some rice and a bottle of water.', ex: 'Rice y water son incontables: some rice, a bottle of water.'}
  ],
  mission: {who: 'F', item: 'like', cam: 'Inspirado en A2 Key · Speaking Part 2',
    goal: 'compra fruta a Don Fabio: pide con cortesía, di cuántas quieres y pregunta un precio.',
    persona: 'You are Don Fabio, a friendly fruit seller at a market in Pereira, Colombia, speaking simple English to a teenage customer. The unit practises I\'d like, some/any, how much/how many.',
    re: '\\b(i would like|can i have|how much|how many|some|any|please)\\b', tip: 'Pide con I\'d like... y pregunta precios con How much is...?', ok: 'Don Fabio te entendió perfectamente y pediste con mucha cortesía.',
    turns: [
      {s: 'Good morning! What would you like?', g: 'Of course! Here you are.', o: [["I'd like some mangoes, please.", 2, "Of course! They're very sweet today."], ['I want mangoes.', 1, "Sure! You'd like some mangoes. Here you are."], ['Give me a mangoes.', 1, "Ah, you'd like some mangoes. No problem!"]]},
      {s: 'How many would you like?', g: 'Perfect.', o: [['Four, please.', 2, 'Four mangoes. Here you are.'], ["I'd like much mangoes.", 1, "Oh, you'd like a lot of mangoes! Let's say six."], ['Yes, please.', 0, 'Sorry, how many? Two? Five?']]},
      {s: 'Anything else?', g: 'Thank you very much!', o: [['How much is a pineapple?', 2, "It's four thousand pesos."], ['How many costs the pineapple?', 1, 'How much is the pineapple? Four thousand pesos.'], ['No, thank you. How much is it?', 2, "That's eight thousand pesos, please."]]}
    ]},
  cando: ['I can buy food at a market.', 'I can ask about prices with "How much...?"', 'I can use some and any correctly.', 'I can ask politely with "I\'d like..."'],
  done: "Comprar y pedir comida con **I'd like**, distinguir contables e incontables y usar **some / any** y **how much / how many**."
});

/* ---------- A2.3 ---------- */
C.unit({id: 'a2u3', level: 'A2', title: 'The best place in Colombia', sub: 'Comparativos, superlativos y as ... as', mins: 12,
  hero: 'Debate familiar: ¿playa o montaña?', scene: 'Episodio 8 · La cena en familia', ep: 'Beach or mountains?',
  items: {comp: 'comparativos (-er / more)', sup: 'superlativos (the -est / the most)', than: 'than (que)', irr: 'good, better, the best', as: 'as ... as'},
  story: [
    ['T', "Let's take Ama to Cartagena. The beach is better than the mountains!", 'Llevemos a Ama a Cartagena. ¡La playa es mejor que la montaña!'],
    ['V', 'No way! Cartagena is hotter and more expensive than the Coffee Region.', '¡Ni loca! Cartagena es más caliente y más cara que el Eje Cafetero.'],
    ['M', 'The Coffee Region is quieter, and the views are more beautiful.', 'El Eje Cafetero es más tranquilo, y los paisajes son más bonitos.'],
    ['A', "What's the most famous place in Colombia?", '¿Cuál es el lugar más famoso de Colombia?'],
    ['V', "Maybe Cartagena. It's the most popular city for tourists.", 'Tal vez Cartagena. Es la ciudad más popular entre los turistas.'],
    ['T', 'And it has the best ice cream in the world!', '¡Y tiene el mejor helado del mundo!'],
    ['A', 'Ha! Is the sea as warm as in Ghana?', '¡Ja! ¿El mar es tan cálido como en Ghana?'],
    ['M', "Yes, it's just as warm.", 'Sí, es igual de cálido.']
  ],
  grammar: {q: '¿Por qué "hotter" pero "more expensive"?', cards: [
    {h: 'Comparar dos cosas', p: 'Adjetivo corto + **-er + than**: hot → hott**er** than, quiet → quiet**er** than, happy → happi**er** than. Adjetivo largo: **more** + adjetivo + **than**: more expensive than.',
      tl: [['Comparativo', ['Cartagena is **hotter than** Pereira.', 'It is **more expensive than** the Coffee Region.', 'The beach is **better than** the mountains.']], ['Superlativo', ['the **hottest** city', 'the **most popular** city', 'the **best** ice cream **in** the world']]]},
    {h: 'Irregulares', p: 'good → **better** → **the best**; bad → **worse** → **the worst**; far → **further** → **the furthest**.\nIgualdad: **as** warm **as** (tan cálido como). Negativo: not **as** big **as**.'},
    {tip: 1, h: 'Pista para hispanohablantes', p: '"Más grande que" es **bigger than**, nunca "more big that". Ojo: **than** (que, para comparar) no es lo mismo que **that** (ese, que). Y "el mejor del mundo" es **the best in the world**, no "of the world".'}
  ]},
  practice: [
    {pre: 1, t: 'mc', item: 'comp', kick: 'Comprensión auditiva', listen: 1, say: 'No way! Cartagena is hotter and more expensive than the Coffee Region.', who: 'V', q: 'What does Valentina say about Cartagena?', o: ["It's hotter and more expensive.", "It's quieter and cheaper.", "It's colder and smaller."], a: 0, m: 'Cartagena is hotter and more expensive than the Coffee Region.', ex: 'Valentina dice "hotter and more expensive".'},
    {t: 'mc', item: 'irr', kick: 'Elige la forma', q: 'Tomás thinks the beach is ___ than the mountains.', o: ['better', 'gooder', 'more good'], a: 0, m: 'Tomás thinks the beach is better than the mountains.', ex: 'Good es irregular: good → better → the best.'},
    {t: 'type', item: 'comp', kick: 'Escribe el comparativo de big', text: 'Bogotá is ___ than Pereira.', acc: ['bigger'], m: 'Bogotá is bigger than Pereira.', ex: 'Big termina en vocal + consonante: se dobla la g (bigger).'},
    {t: 'mc', item: 'sup', kick: 'Elige el superlativo', q: "Cartagena is ___ popular city for tourists.", o: ['the most', 'the more', 'most'], a: 0, m: 'Cartagena is the most popular city for tourists.', ex: 'Superlativo de un adjetivo largo: the most + adjetivo.'},
    {t: 'mc', item: 'than', kick: '¡Cuidado! Error frecuente', q: 'Choose the correct sentence.', o: ['My sister is taller than me.', 'My sister is more tall that me.', 'My sister is taller that me.'], a: 0, m: 'My sister is taller than me.', ex: 'Tall es corto: taller. Y para comparar se usa than, no that.'},
    {t: 'type', item: 'sup', kick: 'Traduce al inglés', text: 'Es el mejor helado del mundo.', acc: ["It's the best ice cream in the world", 'It is the best ice cream in the world'], m: "It's the best ice cream in the world.", ex: 'El mejor del mundo = the best in the world.'},
    {t: 'order', item: 'as', kick: 'Ordena la pregunta', es: '¿El mar es tan cálido como en Ghana?', words: ['Is', 'the', 'sea', 'as', 'warm', 'as', 'in', 'Ghana?'], m: 'Is the sea as warm as in Ghana?', ex: 'Tan... como = as ... as.'},
    {t: 'dict', item: 'sup', kick: 'Dictado: escucha y escribe', say: 'This is the most beautiful view in the city.', acc: ['This is the most beautiful view in the city'], m: 'This is the most beautiful view in the city.', ex: 'The most beautiful ... in the city.'}
  ],
  mission: {who: 'A', item: 'comp', cam: 'Inspirado en A2 Key · Speaking Part 2',
    goal: 'ayuda a Ama a decidir: compara la playa y la montaña y dile cuál es el lugar más bonito de tu región.',
    persona: 'You are Ama, a 15-year-old girl from Ghana visiting Colombia, asking a teenager to compare places. The unit practises comparatives, superlatives and as...as.',
    re: '\\b(\\w+er than|more \\w+ than|the most|the best|the worst|the \\w+est|as \\w+ as|better|worse)\\b', tip: 'Compara con -er than / more ... than, o usa the best / the most.', ok: 'Ama te entendió perfectamente y comparaste muy bien.',
    turns: [
      {s: 'Which is better, the beach or the mountains?', g: 'Interesting!', o: [['I think the mountains are better than the beach.', 2, "The mountains! I'm excited to see them."], ['The mountains are more better.', 1, 'Oh, the mountains are better. Great!'], ['The mountains are gooder than the beach.', 1, 'Ah, the mountains are better than the beach. OK!']]},
      {s: "What's the most beautiful place in your region?", g: "I'd love to visit it.", o: [['The most beautiful place is the Cocora Valley.', 2, 'I want to go there!'], ['The more beautiful place is Cocora.', 1, 'Oh, the most beautiful place is Cocora. Wow!'], ['Is very beautiful the Cocora Valley.', 1, 'Ah, the Cocora Valley is very beautiful. Amazing!']]},
      {s: 'Is Pereira bigger than Bogotá?', g: 'Thanks for explaining!', o: [["No, it's smaller than Bogotá.", 2, 'Ah, Bogotá is huge!'], ["No, it's more small than Bogotá.", 1, 'Oh, Pereira is smaller than Bogotá. I see.'], ['No, Pereira is small that Bogotá.', 1, 'Ah, Pereira is smaller than Bogotá. Thanks!']]}
    ]},
  cando: ['I can compare two places or things.', 'I can say which place is the best or the most beautiful.', 'I can use irregular forms like better and the best.', 'I can say that two things are equal with as ... as.'],
  done: 'Comparar lugares y cosas con **comparativos** y **superlativos**, las formas irregulares **better / the best** y **as ... as**.'
});

/* ---------- A2.4 ---------- */
C.unit({id: 'a2u4', level: 'A2', title: 'Weekend plans', sub: 'Be going to, presente continuo para planes e invitaciones', mins: 12,
  hero: 'Organizan una salida al Parque del Café', scene: 'Episodio 9 · Jueves en la noche', ep: 'Plans for Saturday',
  items: {going: 'be going to', pcf: 'presente continuo (planes fijos)', inv: 'Would you like to...?', ans: "I'd love to / Sorry, I can't", pred: 'predicción con evidencia'},
  story: [
    ['V', 'Ama, what are you doing on Saturday?', 'Ama, ¿qué vas a hacer el sábado?'],
    ['A', 'Nothing special. Why?', 'Nada especial. ¿Por qué?'],
    ['V', "We're going to visit the Parque del Café. Would you like to come?", 'Vamos a ir al Parque del Café. ¿Quieres venir?'],
    ['A', "I'd love to! What are we going to do there?", '¡Me encantaría! ¿Qué vamos a hacer allá?'],
    ['T', "I'm going to ride the roller coaster! It's going to be amazing.", '¡Me voy a subir a la montaña rusa! Va a ser increíble.'],
    ['M', "We're leaving at seven in the morning, so don't be late!", 'Salimos a las siete de la mañana, ¡así que no lleguen tarde!'],
    ['A', "Great! I'm going to bring my camera.", '¡Genial! Voy a llevar mi cámara.']
  ],
  grammar: {q: '¿Por qué "We\'re going to visit" y "We\'re leaving at seven"?', cards: [
    {h: 'be going to: planes y predicciones', p: 'am / is / are + **going to** + verbo para **planes** (intenciones) y **predicciones con evidencia**.',
      tl: [['Planes', ["We**'re going to visit** the park.", "I**'m going to bring** my camera.", 'What **are** you **going to do**?']], ['Predicción con evidencia', ["Look at those clouds! It**'s going to rain**.", "It**'s going to be** amazing.", 'Hurry! We**\'re going to be** late.']]]},
    {h: 'Presente continuo para planes fijos', p: 'Con hora o fecha acordada: We**\'re leaving** at seven. I**\'m meeting** Ama on Saturday.'},
    {tip: 1, h: 'Invitar y responder', p: 'Invitar: **Would you like to** come? / Do you want to...? / How about going to...?\nAceptar: **I\'d love to!** / Sounds great! Rechazar: **I\'m sorry, I can\'t.** I\'m busy.\nCuidado: "Do you like to come?" significa "¿te gusta venir?". Para invitar, **Would you like to...?**'}
  ]},
  practice: [
    {pre: 1, t: 'mc', item: 'inv', kick: 'Comprensión auditiva', listen: 1, say: "We're going to visit the Parque del Café. Would you like to come?", who: 'V', q: 'What is Valentina doing?', o: ["She's inviting Ama to the park.", "She's asking Ama for money.", "She's saying goodbye."], a: 0, m: "She's inviting Ama to the park.", ex: '"Would you like to come?" es una invitación.'},
    {t: 'mc', item: 'pred', kick: 'Predicción con evidencia', q: "Look at those black clouds! It ___ rain.", o: ["'s going to", 'goes to', 'is raining to'], a: 0, m: "Look at those black clouds! It's going to rain.", ex: 'Hay evidencia (nubes negras): be going to.'},
    {t: 'mc', item: 'inv', kick: 'Invita con cortesía', q: '___ to come with us on Saturday?', o: ['Would you like', 'Do you like', 'Are you like'], a: 0, m: 'Would you like to come with us on Saturday?', ex: 'Para invitar: Would you like to...? (Do you like = ¿te gusta?).'},
    {t: 'type', item: 'pcf', kick: 'Traduce al inglés (plan con hora fija)', text: 'Salimos a las siete.', acc: ["We're leaving at seven", 'We are leaving at seven', "We're going to leave at seven", 'We are going to leave at seven', 'We leave at seven'], m: "We're leaving at seven.", ex: 'Plan fijo con hora: presente continuo (We\'re leaving). Going to también es correcto.'},
    {t: 'mc', item: 'ans', kick: 'Responde con cortesía', q: 'Tomás invites you to the cinema, but you are busy. You say:', o: ["I'm sorry, I can't. I'm busy.", "No, I don't want.", "I'm not like the cinema."], a: 0, m: "I'm sorry, I can't. I'm busy.", ex: 'Rechazar con cortesía: I\'m sorry, I can\'t + una razón.'},
    {t: 'order', item: 'going', kick: 'Ordena la pregunta', es: '¿Qué vas a hacer este fin de semana?', words: ['What', 'are', 'you', 'going', 'to', 'do', 'this', 'weekend?'], m: 'What are you going to do this weekend?', ex: 'What + are + you + going to + verbo.'},
    {t: 'mc', item: 'going', kick: 'Lee el aviso', notice: 'SCHOOL TRIP TO THE PARK\nMeet at the main gate at 6:45 a.m.\nBring water and a hat.', q: 'What do students need to bring?', o: ['Water and a hat.', 'Money for lunch.', 'Their school books.'], a: 0, m: 'They need to bring water and a hat.', ex: 'El aviso dice "Bring water and a hat".', cam: 'Formato A2 Key · Reading Part 1'},
    {t: 'dict', item: 'going', kick: 'Dictado: escucha y escribe', say: "I'm going to bring my camera.", acc: ['I am going to bring my camera'], m: "I'm going to bring my camera.", ex: "I'm going to + verbo base."}
  ],
  mission: {who: 'A', item: 'going', cam: 'Inspirado en A2 Key · Speaking Part 2',
    goal: 'cuéntale a Ama tus planes, responde a su invitación y explica cómo vas a llegar.',
    persona: 'You are Ama, a 15-year-old girl from Ghana visiting Colombia, chatting with a teenager about plans. The unit practises be going to, the present continuous for arrangements and invitations.',
    re: '\\b(going to|i am \\w+ing|i would love|i would like|sorry i cannot|i cannot)\\b', tip: 'Usa I\'m going to + verbo, o I\'d love to / I\'m sorry, I can\'t.', ok: 'Ama te entendió perfectamente y usaste bien be going to.',
    turns: [
      {s: 'What are you going to do this weekend?', g: 'Sounds great!', o: [["I'm going to visit my grandparents.", 2, "That's nice!"], ['I go to visit my grandparents.', 1, "Oh, you're going to visit your grandparents. Lovely!"], ["I'm going visit my grandparents.", 1, "Ah, you're going to visit your grandparents. Nice!"]]},
      {s: 'Would you like to come to the cinema with me on Friday?', g: 'Great!', o: [["I'd love to! What time?", 2, "At six. It's going to be fun!"], ["I'm sorry, I can't. I'm studying for a test.", 2, 'No problem. Good luck with your test!'], ['Yes, I like.', 1, "Oh, you'd like to come! Great!"]]},
      {s: 'How are you going to get there?', g: 'See you there!', o: [["I'm going to take a taxi.", 2, 'Good idea. See you there!'], ['I will going by bus.', 1, "Oh, you're going to go by bus. OK!"], ['I going walk.', 1, "Ah, you're going to walk. Great exercise!"]]}
    ]},
  cando: ['I can talk about my plans for the weekend.', 'I can invite someone and answer an invitation politely.', 'I can make predictions when I see evidence.', 'I can use the present continuous for fixed plans.'],
  done: "Hacer planes con **be going to** y el **presente continuo**, invitar con **Would you like to...?** y aceptar o rechazar con cortesía."
});

/* ---------- A2.5 ---------- */
C.unit({id: 'a2u5', level: 'A2', title: 'Safe on the road', sub: "Must / mustn't, have to / don't have to, should", mins: 13,
  hero: 'Tomás aprende a ir en bicicleta por la ciudad', scene: 'Episodio 10 · La bicicleta nueva de Tomás', ep: 'Rules of the road',
  items: {must: "must / mustn't", have: "have to / don't have to", should: "should / shouldn't", sign: 'señales y avisos', diff: "mustn't ≠ don't have to"},
  notes: {grammar: ['Enfoque en la forma y cultura ciudadana', 'Los modales de obligación se aprenden con normas reales de movilidad. Educar en seguridad vial es parte de la cultura ciudadana; aquí practicamos el inglés, no damos asesoría legal (en Colombia rige la Ley 769 de 2002, Código Nacional de Tránsito).']},
  story: [
    ['T', 'Mum, can I ride my bike to school?', 'Mamá, ¿puedo ir al colegio en bicicleta?'],
    ['M', 'Yes, but you have to follow the rules. First, you must stop at red lights.', 'Sí, pero tienes que seguir las normas. Primero, debes parar en los semáforos en rojo.'],
    ['V', "And you must always wear a helmet. You're twelve, so it's the law.", 'Y siempre debes usar casco. Tienes doce años, así que es la ley.'],
    ['T', 'Do I have to ride on the road?', '¿Tengo que ir por la calle?'],
    ['M', "No, you don't have to. Use the bike lane when there is one. And you mustn't use your phone while you're riding.", 'No, no tienes que. Usa la ciclorruta cuando haya. Y no debes usar el celular mientras vas en la bici.'],
    ['A', 'In Accra my cousins say the same. And you should wear bright clothes, too.', 'En Accra mis primos dicen lo mismo. Y también deberías usar ropa de colores vivos.'],
    ['T', "OK! I'm going to be the safest cyclist in Pereira.", '¡Listo! Voy a ser el ciclista más seguro de Pereira.']
  ],
  grammar: {q: '¿Qué diferencia hay entre "mustn\'t" y "don\'t have to"?', cards: [
    {h: 'Obligación, prohibición y consejo', p: '**must / have to**: es obligatorio. **mustn\'t**: está prohibido. **don\'t have to**: no es necesario (puedes elegir). **should / shouldn\'t**: es un consejo.',
      tl: [['Obligatorio o prohibido', ['You **must** stop at red lights.', 'You **have to** use lights at night.', "You **mustn't** use your phone while riding."]], ['Opcional o consejo', ["You **don't have to** ride on the road.", 'You **should** wear bright clothes.', "You **shouldn't** ride too close to the cars."]]]},
    {tip: 1, h: 'Pista para hispanohablantes', p: '"No tienes que pagar" (es gratis) = **You don\'t have to pay**. "No debes cruzar" (prohibido) = **You mustn\'t cross**. Cambiarlos cambia todo el sentido.\nDespués de must y should no va to: You must stop (no "must to stop").'},
    {h: 'Cultura ciudadana', p: 'Las normas de tránsito protegen la vida de todos. En inglés, los avisos suelen usar MUST, NO + -ing (NO PARKING) o imperativos (STOP, KEEP LEFT).\nEn Colombia, los menores de edad deben usar casco en bicicleta (Resolución 160 de 2017), y de noche hay que llevar luz blanca adelante y roja atrás (Ley 769 de 2002). Para un caso real, consulta siempre la norma vigente.'}
  ]},
  practice: [
    {pre: 1, t: 'mc', item: 'must', kick: 'Comprensión auditiva', listen: 1, say: 'Yes, but you have to follow the rules. First, you must stop at red lights.', who: 'M', q: 'What must Tomás do at a red light?', o: ['Stop.', 'Go faster.', 'Ring his bell.'], a: 0, m: 'He must stop at red lights.', ex: 'Luz dice: "you must stop at red lights".', cam: 'Formato A2 Key · Listening Part 1'},
    {t: 'mc', item: 'diff', kick: 'Prohibido u opcional', q: "You ___ use your phone while you're riding. It's dangerous.", o: ["mustn't", "don't have to", 'should'], a: 0, m: "You mustn't use your phone while you're riding.", ex: 'Está prohibido porque es peligroso: mustn\'t.'},
    {t: 'mc', item: 'have', kick: 'Prohibido u opcional', q: "It's Sunday. You ___ get up early.", o: ["don't have to", "mustn't", 'must'], a: 0, m: "It's Sunday. You don't have to get up early.", ex: 'No es necesario madrugar el domingo: don\'t have to.'},
    {t: 'mc', item: 'sign', kick: 'Lee la señal', notice: 'CYCLISTS MUST USE THE BIKE LANE', q: 'What does the sign mean?', o: ['Bikes have to go in the bike lane.', "Bikes can't go in the bike lane.", "Cyclists don't have to use the bike lane."], a: 0, m: 'Bikes have to go in the bike lane.', ex: 'Must = have to: es obligatorio usar la ciclorruta.', cam: 'Formato A2 Key · Reading Part 1'},
    {t: 'type', item: 'should', kick: 'Traduce al inglés', text: 'Deberías revisar los frenos.', acc: ['You should check the brakes', 'You should check your brakes'], m: 'You should check the brakes.', ex: 'Consejo = should + verbo base, sin to.'},
    {t: 'mc', item: 'must', kick: '¿Cuál es correcta?', q: 'Choose the correct sentence.', o: ['You must stop at red lights.', 'You must to stop at red lights.', 'You musts stop at red lights.'], a: 0, m: 'You must stop at red lights.', ex: 'Must + verbo base, sin to y sin -s.'},
    {t: 'order', item: 'have', kick: 'Ordena la pregunta', es: '¿Tengo que ir por la calle?', words: ['Do', 'I', 'have', 'to', 'ride', 'on', 'the', 'road?'], m: 'Do I have to ride on the road?', ex: 'Pregunta con have to: Do + sujeto + have to + verbo.'},
    {t: 'dict', item: 'should', kick: 'Dictado: escucha y escribe', say: "You shouldn't ride too close to the cars.", acc: ['You should not ride too close to the cars'], m: "You shouldn't ride too close to the cars.", ex: "Shouldn't = should not: consejo negativo."}
  ],
  mission: {who: 'M', item: 'must', cam: 'Inspirado en A2 Key · Speaking Part 2',
    goal: 'conversa con Luz, la mamá de Valentina, sobre las normas para ir seguro en bicicleta.',
    persona: "You are Luz, Valentina's mother, a nurse in Pereira who cares a lot about road safety, talking in simple English with a teenager. The unit practises must, mustn't, have to, don't have to and should.",
    re: '\\b(must|must not|have to|has to|do not have to|should|should not)\\b', tip: 'Usa must, have to, mustn\'t, don\'t have to o should.', ok: 'Luz te entendió perfectamente y usaste muy bien los modales.',
    turns: [
      {s: 'What must cyclists do at a red light?', g: "That's right!", o: [['They must stop and wait.', 2, 'Exactly. Safety first!'], ['They must to stop.', 1, 'Right, they must stop. Good!'], ["They don't have to stop.", 0, 'Hmm, no! At a red light, cyclists must stop.']]},
      {s: 'What should a young cyclist wear?', g: 'Good advice!', o: [['They must wear a helmet, and they should wear bright clothes.', 2, 'Perfect! The helmet is the law, and bright clothes are a good idea.'], ['They must to wear a helmet.', 1, 'Yes, they must wear a helmet. Good!'], ['They must not wear a helmet.', 0, 'Oh no! Young cyclists must wear a helmet. It protects their head.']]},
      {s: 'Do you have to pay to use the bike lane?', g: 'Exactly!', o: [["No, you don't have to pay. It's free.", 2, "Exactly, it's free for everyone."], ["No, you mustn't pay.", 1, "Right, you don't have to pay. It's free!"], ['Yes, I have.', 1, "Actually, you don't have to pay. It's free!"]]}
    ]},
  cando: ['I can understand simple traffic signs and rules.', "I can say what people must and mustn't do.", "I can explain the difference between mustn't and don't have to.", 'I can give advice with should.'],
  done: "Entender normas y señales con **must / mustn't** y **have to / don't have to**, y dar consejos con **should**."
});

})(window.CEIBA || require('../data.js'));
