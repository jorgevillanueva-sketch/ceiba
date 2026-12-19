/* Ceiba · Nivel B1 (usuario independiente, umbral). Contenido original escrito para Ceiba. */
(function (C) {
C.level({id: 'B1', name: 'Intermedio', cefr: 'B1 · Umbral', mec: 'Pre intermedio (B1.1 y B1.2), grados 8.° a 11.°', exam: 'B1 Preliminary for Schools', scale: 140,
  desc: 'La meta del colegio: te defiendes en viajes, cuentas experiencias y das opiniones con razones.', tr: 'show'});

/* ---------- B1.1 ---------- */
C.unit({id: 'b1u1', level: 'B1', title: 'First impressions', sub: 'Present perfect: experiencias y duración', mins: 12,
  hero: 'Valentina conoce a Sam en Salento', scene: 'Episodio 1 · Finca cafetera, Salento', ep: 'Valentina meets Sam',
  items: {pp: 'present perfect', for: 'for / since', ever: 'ever / never', make: 'make friends', ps: 'past simple', agree: 'I agree', how: 'How long...?'},
  story: [
    ['V', 'Hi! Is this your first time in Colombia?', '¡Hola! ¿Es tu primera vez en Colombia?'],
    ['S', "Yes, it is. I've been here for two weeks. I arrived in Bogota on the third.", 'Sí. Llevo dos semanas aquí. Llegué a Bogotá el tres.'],
    ['V', 'Have you tried our coffee yet?', '¿Ya probaste nuestro café?'],
    ['S', "I tried it yesterday at the market. I've never tasted anything like it!", 'Lo probé ayer en el mercado. ¡Nunca había probado algo así!'],
    ['V', "I've lived in Pereira all my life, but I've only visited this farm twice.", 'He vivido en Pereira toda mi vida, pero solo he visitado esta finca dos veces.'],
    ['S', 'Have you ever been to Canada?', '¿Alguna vez has ido a Canadá?'],
    ['V', "Not yet. I'd love to go one day.", 'Todavía no. Me encantaría ir algún día.']
  ],
  notes: {story: ['Input comprensible', 'El episodio usa vocabulario del English Vocabulary Profile hasta B1 y presenta la estructura nueva en uso real antes de explicarla (Krashen, 1982; Ellis, 2003). Toca cada burbuja para escucharla; la traducción aparece debajo para reducir la carga cognitiva.'],
    grammar: ['Enfoque en la forma', 'La regla aparece porque la historia la necesita (Long, 1991). Se contrasta con el español: en Colombia decimos "llevo dos semanas", no "he estado dos semanas", y esa diferencia es la fuente del error.'],
    garden: ['Memoria visible', 'Cada palabra o estructura es una flor. Florece si la recuperaste bien y se marchita si pasa el tiempo sin repasarla. En la app real, el algoritmo FSRS programa el repaso cuando la probabilidad de recordar baja de 90 %.']},
  grammar: {q: '¿Por qué Sam dice "I\'ve been here for two weeks"?', cards: [
    {h: 'Present perfect: have + participio', p: 'Conecta el pasado con el ahora: experiencias de vida y situaciones que siguen.', axis: ['llegó', 'ahora'],
      tl: [['Present perfect', ["I've been here for two weeks.", 'Have you ever been to Canada?']], ['Past simple', ['I arrived on the third.', 'I tried it yesterday.']]],
      foot: 'Si dices cuándo (yesterday, in 2019, on the third), usa past simple.'},
    {tip: 1, h: 'Pista para hispanohablantes', p: '"Llevo dos semanas aquí" no se dice con present simple. Es **I\'ve been here for two weeks**, nunca "I am here since two weeks".'},
    {h: 'for o since', p: '**for** + duración: for two weeks, for ten years.\n**since** + punto de inicio: since 2019, since I was born.'}
  ]},
  practice: [
    {pre: 1, t: 'mc', item: 'how', kick: 'Comprensión auditiva', listen: 1, say: "Yes, it is. I've been here for two weeks. I arrived in Bogota on the third.", who: 'S', q: 'How long has Sam been in Colombia?', o: ['For two weeks.', 'Since yesterday.', 'For three days.'], a: 0, m: "He's been in Colombia for two weeks.", ex: 'Sam dice: "I\'ve been here for two weeks." Con for indicamos la duración.', note: ['Comprensión antes de producción', 'Primero se verifica que el significado llegó. Pregunta de detalle como en B1 Preliminary, Listening.'], cam: 'Formato B1 Preliminary · Listening'},
    {t: 'mc', item: 'ps', kick: 'Elige el tiempo verbal', q: "Sam ___ Valentina's coffee yesterday.", o: ['tried', 'has tried', 'have tried'], a: 0, m: "Sam tried Valentina's coffee yesterday.", ex: 'Yesterday es un momento terminado: va con past simple (tried).'},
    {t: 'cloze', item: 'make', kick: 'Multiple-choice cloze', text: 'Since he arrived in Colombia, Sam has ___ a lot of new friends.', o: ['made', 'done', 'taken', 'got'], a: 0, m: 'Since he arrived in Colombia, Sam has made a lot of new friends.', ex: 'La colocación es make friends. Los hispanohablantes suelen decir do por influencia de "hacer".', note: ['Colocaciones', 'Las colocaciones son el punto débil típico de B1. Make y do están entre las confusiones más frecuentes de los hispanohablantes.'], cam: 'Formato B1 Preliminary · Reading Part 5'},
    {t: 'type', item: 'for', kick: 'Open cloze: escribe una palabra', text: 'Valentina has lived in Pereira ___ she was born.', acc: ['since'], m: 'Valentina has lived in Pereira since she was born.', ex: 'Since marca el punto de inicio (since she was born). For marca la duración (for 17 years).', cam: 'Formato B1 Preliminary · Reading Part 6'},
    {t: 'order', item: 'ever', kick: 'Ordena la pregunta', es: '¿Alguna vez has ido a Canadá?', words: ['Have', 'you', 'ever', 'been', 'to', 'Canada?'], m: 'Have you ever been to Canada?', ex: 'Have + sujeto + ever + participio: Have you ever been to...?', note: ['Sintaxis de la pregunta', 'Construir la pregunta palabra por palabra automatiza el orden auxiliar + sujeto, distinto del español.']},
    {t: 'dict', item: 'ever', kick: 'Dictado: escucha y escribe', say: "I've never tasted anything like it.", acc: ['i have never tasted anything like it'], m: "I've never tasted anything like it.", ex: "I've never tasted anything like it. (I've = I have)"},
    {t: 'mc', item: 'agree', kick: '¡Cuidado! Error frecuente', q: 'Valentina says: "Canada is cold." Sam answers correctly:', o: ['I am agree with you.', 'I agree with you.', 'I am agree to you.'], a: 1, m: 'I agree with you.', ex: 'En inglés agree es un verbo: I agree. "I am agree" es uno de los errores más comunes de hispanohablantes.', note: ['Errores anticipados', 'Ceiba anticipa los errores típicos de hispanohablantes y los enseña justo cuando aparecen.']},
    {t: 'type', item: 'pp', kick: 'Traduce al inglés', text: 'Nunca he estado en Cartagena.', acc: ['i have never been to cartagena', 'i have never been in cartagena'], m: "I've never been to Cartagena.", ex: "I've never been to Cartagena. Con experiencias se usa been to.", note: ['Traducción con varias respuestas válidas', 'El sistema acepta variantes correctas y contracciones; no castiga diferencias que no cambian el significado.']}
  ],
  mission: {who: 'S', item: 'pp', cam: 'Inspirado en B1 Preliminary · Speaking Part 1',
    goal: 'cuéntale a Sam cuánto tiempo llevas en tu ciudad, tu mejor experiencia y si has viajado.',
    persona: 'You are Sam, a friendly Canadian backpacker in Salento, Colombia. The unit practises the present perfect (for/since, ever/never).',
    re: "\\b(have|has|haven't|hasn't)( not| never| ever| already| just| only)? (been|lived|eaten|had|tried|seen|visited|gone|made|done|travelled|traveled|known|loved|tasted|met|worked|studied)\\b|\\b(i|we|they) (have|has) not\\b",
    tip: 'Responde con present perfect: have + participio.', ok: 'Sam te entendió perfectamente y usaste bien el present perfect.',
    turns: [
      {s: 'So, how long have you lived in Pereira?', g: "Wow, that's a long time! Pereira must feel like home.", o: [["I've lived here since I was born.", 2, "Oh, you've lived here since you were born! That's amazing."], ['I live here since I was born.', 1, "Ah, so you've lived here since you were born. Cool!"], ['I lived here for all my life.', 1, "Right, you've lived here all your life. Nice!"]]},
      {s: "What's the best thing you've ever eaten here?", g: "That sounds delicious! I'll add it to my list.", o: [["The best thing I've ever eaten is bandeja paisa.", 2, "Bandeja paisa! I've seen it, but I haven't tried it yet."], ['The best thing I ever ate it is bandeja paisa.', 1, "Ah, the best thing you've ever eaten is bandeja paisa. I need to try it!"], ['Yes, I have eaten.', 0, "Sorry, I mean: which food? What's your favourite?"]]},
      {s: 'Have you ever been abroad?', g: 'Travelling is the best way to practise English, right?', o: [["No, I haven't. But I'd love to visit Canada.", 2, 'You should! You can stay with my family in Toronto.'], ['No, I never been abroad.', 1, "Oh, you've never been abroad? We'll change that!"], ['Yes, I went to abroad last year.', 1, 'Oh, you went abroad last year? Where did you go?']]}
    ]},
  cando: ['I can understand a short conversation between two people who have just met.', 'I can talk about my life experiences with the present perfect.', 'I can ask and answer how long someone has lived or been somewhere.', 'I can avoid common mistakes like "I am agree".'],
  done: 'Hablar de tus experiencias con **present perfect**, distinguirlo del **past simple** y usar **for** y **since** con naturalidad.'
});

/* ---------- B1.2 ---------- */
C.unit({id: 'b1u2', level: 'B1', title: 'Plans and predictions', sub: 'Will, going to, may / might y when / as soon as', mins: 13,
  hero: 'Sam planea su viaje por Colombia', scene: 'Episodio 2 · Café en Salento', ep: "Sam's big trip",
  items: {will: 'will (predicción y decisión)', going: 'going to (plan / evidencia)', might: 'may / might', when: 'when / as soon as + presente', wont: "won't"},
  story: [
    ['S', "I'm going to travel around Colombia next month. I've already booked a flight to Medellín.", 'Voy a recorrer Colombia el próximo mes. Ya reservé un vuelo a Medellín.'],
    ['V', "Great! You'll love it. People call it the City of Eternal Spring.", '¡Genial! Te va a encantar. La llaman la Ciudad de la Eterna Primavera.'],
    ['S', "Do you think it'll be crowded?", '¿Crees que va a estar lleno de gente?'],
    ['V', "It might be busy in December, but it won't be too bad.", 'Puede que esté concurrido en diciembre, pero no será tan grave.'],
    ['S', "OK. I'll text you as soon as I arrive.", 'Listo. Te escribo apenas llegue.'],
    ['V', 'When you get there, take the Metrocable. The views will be amazing.', 'Cuando llegues, súbete al Metrocable. La vista será increíble.'],
    ['S', "Look at the sky! It's going to rain. I'll take my umbrella.", '¡Mira el cielo! Va a llover. Voy a llevar mi paraguas.']
  ],
  grammar: {q: '¿Por qué Sam dice "I\'ll text you as soon as I arrive" y no "as soon as I will arrive"?', cards: [
    {h: 'will o be going to', p: 'Los dos hablan del futuro, pero no son iguales.',
      tl: [['will', ["Opinión: I think you**'ll love** it.", "Decisión en el momento: I**'ll take** my umbrella.", "Promesa: I**'ll text** you."]], ['be going to', ["Plan ya decidido: I**'m going to travel** around Colombia.", "Evidencia: Look at the sky! It**'s going to rain**.", '']]]},
    {h: 'may / might: posibilidad', p: 'It **might** be busy (puede que esté lleno). I **may** go to Cali (quizás vaya). Negativo: might not.'},
    {tip: 1, h: 'Pista para hispanohablantes', p: '"Cuando llegue" usa subjuntivo en español; en inglés va en **presente**: **When I arrive**, **as soon as I get** there, **before I leave**. Nunca "when I will arrive".'}
  ]},
  practice: [
    {pre: 1, t: 'mc', item: 'might', kick: 'Comprensión auditiva', listen: 1, say: "It might be busy in December, but it won't be too bad.", who: 'V', q: 'What does Valentina say about Medellín in December?', o: ['It might be busy.', 'It will be closed.', "It's going to be cold."], a: 0, m: 'It might be busy in December.', ex: 'Might = puede que. Valentina no está segura.', cam: 'Formato B1 Preliminary · Listening Part 2'},
    {t: 'mc', item: 'will', kick: 'Decisión en el momento', q: "I've left my wallet at home! — Don't worry, I ___ pay for you.", o: ["'ll", "'m going to", 'am paying'], a: 0, m: "Don't worry, I'll pay for you.", ex: 'Decides en ese momento ayudar: will.'},
    {t: 'mc', item: 'going', kick: 'Predicción con evidencia', q: "Look at those dark clouds! It ___ rain.", o: ["'s going to", 'will', 'might to'], a: 0, m: "Look at those dark clouds! It's going to rain.", ex: 'Ves la evidencia: be going to.'},
    {t: 'type', item: 'when', kick: 'Open cloze: escribe una palabra', text: "I'll text you as soon as I ___ in Medellín.", acc: ['arrive', 'land'], m: "I'll text you as soon as I arrive in Medellín.", ex: 'Después de as soon as va el presente: as soon as I arrive.', cam: 'Formato B1 Preliminary · Reading Part 6'},
    {t: 'cloze', item: 'might', kick: 'Multiple-choice cloze', text: "Take an umbrella. It ___ rain later, but I'm not sure.", o: ['might', 'must', 'shall', 'would'], a: 0, m: "Take an umbrella. It might rain later, but I'm not sure.", ex: '"I\'m not sure" indica posibilidad: might.', cam: 'Formato B1 Preliminary · Reading Part 5'},
    {t: 'mc', item: 'when', kick: '¡Cuidado! Error frecuente', q: 'Choose the correct sentence.', o: ["When I finish school, I'll travel.", "When I will finish school, I'll travel.", 'When I finish school, I travel will.'], a: 0, m: "When I finish school, I'll travel.", ex: 'When + presente (finish), y will en la otra parte.'},
    {t: 'type', item: 'will', kick: 'Traduce al inglés', text: 'Creo que te va a encantar.', acc: ["I think you'll love it", 'I think you will love it', "I think you're going to love it"], m: "I think you'll love it.", ex: 'Opinión sobre el futuro: I think + will.'},
    {t: 'dict', item: 'wont', kick: 'Dictado: escucha y escribe', say: "It won't be too bad.", acc: ['It will not be too bad'], m: "It won't be too bad.", ex: "Won't = will not."}
  ],
  mission: {who: 'S', item: 'will', cam: 'Inspirado en B1 Preliminary · Speaking Part 1',
    goal: 'cuéntale a Sam tus planes, haz una predicción y ofrécele un plan para cuando visite tu ciudad.',
    persona: 'You are Sam, a friendly Canadian backpacker travelling around Colombia. The unit practises will, be going to, may/might and future time clauses with when/as soon as.',
    re: '\\b(will|will not|going to|might|may)\\b', tip: 'Usa will, going to o might. Y recuerda: when + presente.', ok: 'Sam te entendió perfectamente y usaste bien el futuro.',
    turns: [
      {s: 'What are you going to do after you finish school?', g: 'Sounds like a great plan!', o: [["I'm going to study engineering at university.", 2, "Engineering! That's a great plan."], ['I will to study engineering.', 1, "Oh, you're going to study engineering. Great!"], ['When I will finish school, I study.', 1, "So when you finish school, you'll study. Good plan!"]]},
      {s: 'Do you think Colombia will win the next World Cup?', g: "We'll see!", o: [["I think they might win, but it won't be easy.", 2, 'Ha! I hope so. Canada might surprise everyone too!'], ['Yes, they will won.', 1, 'Oh, you think they will win! I hope so!'], ['Maybe they win.', 1, "Maybe they'll win. We'll see!"]]},
      {s: "I'm visiting your city next week. Any plans for us?", g: "I can't wait!", o: [["When you arrive, I'll show you the city.", 2, "Perfect! I'll call you as soon as I get there."], ['When you will arrive, I show you the city.', 1, "Great, when you arrive, you'll show me the city. Thanks!"], ['I am show you the city.', 1, "Oh, you'll show me the city. Amazing!"]]}
    ]},
  cando: ['I can make predictions with will, might and going to.', 'I can talk about plans and decisions.', 'I can use when and as soon as with the present to talk about the future.', 'I can make promises and offers with will.'],
  done: 'Hacer predicciones y planes con **will**, **be going to** y **may / might**, y usar **when / as soon as** + presente para hablar del futuro.'
});

/* ---------- B1.3 ---------- */
C.unit({id: 'b1u3', level: 'B1', title: 'Stories from the road', sub: 'Past continuous, past perfect y conectores', mins: 13,
  hero: 'El bus de Sam se vara camino a Medellín', scene: 'Episodio 3 · Mensajes de voz desde Medellín', ep: 'An adventure on the bus',
  items: {pcont: 'past continuous', while: 'when / while', pperf: 'past perfect', conn: 'luckily, in the end', story: 'contar una anécdota'},
  story: [
    ['V', 'How was your trip to Medellín?', '¿Cómo te fue en el viaje a Medellín?'],
    ['S', 'An adventure! We were driving through the mountains when the bus suddenly stopped.', '¡Una aventura! Íbamos por las montañas cuando el bus se detuvo de repente.'],
    ['V', 'Oh no! What happened?', '¡Ay, no! ¿Qué pasó?'],
    ['S', 'The engine had broken down. While the driver was fixing it, it started to rain.', 'El motor se había dañado. Mientras el conductor lo arreglaba, empezó a llover.'],
    ['V', 'What did you do?', '¿Y qué hicieron?'],
    ['S', 'Luckily, a woman had brought a big bag of arepas, and she shared them with everyone!', 'Por suerte, una señora había llevado una bolsa grande de arepas, ¡y las compartió con todos!'],
    ['V', "That's so Colombian! Did you arrive late?", '¡Tan colombiano! ¿Llegaste tarde?'],
    ['S', 'Yes. By the time we got to Medellín, the hostel had closed. In the end, a kind man helped me find another one.', 'Sí. Cuando llegamos a Medellín, el hostal ya había cerrado. Al final, un señor muy amable me ayudó a encontrar otro.']
  ],
  grammar: {q: '¿Por qué "we were driving" y "the engine had broken down"?', cards: [
    {h: 'Past continuous + past simple', p: '**was / were + -ing** describe la acción de fondo; el **past simple** la interrumpe.',
      tl: [['Fondo (past continuous)', ['We **were driving** through the mountains...', '**While** the driver **was fixing** it...', '']], ['Interrupción (past simple)', ['...**when** the bus suddenly **stopped**.', '...it **started** to rain.', '']]],
      foot: 'when + past simple (la interrupción); while + past continuous (lo que estaba pasando).'},
    {h: 'Past perfect: el pasado del pasado', p: '**had + participio** para algo que ocurrió **antes** de otro momento pasado: By the time we got there, the hostel **had closed** (cerró antes de que llegáramos).'},
    {tip: 1, h: 'Pista para hispanohablantes', p: '"Ya había cerrado" = **had already closed**. Compara: When we arrived, the hostel **closed** (cerró justo al llegar) / **had closed** (ya estaba cerrado).\nConectores para narrar: **at first, suddenly, then, luckily, unfortunately, in the end**.'}
  ]},
  practice: [
    {pre: 1, t: 'mc', item: 'pcont', kick: 'Comprensión auditiva', listen: 1, say: 'We were driving through the mountains when the bus suddenly stopped.', who: 'S', q: 'What was happening when the bus stopped?', o: ['They were driving through the mountains.', 'They were sleeping at the hostel.', 'They were eating arepas.'], a: 0, m: 'They were driving through the mountains.', ex: '"We were driving through the mountains" es la acción de fondo.', cam: 'Formato B1 Preliminary · Listening Part 1'},
    {t: 'mc', item: 'while', kick: 'Elige el tiempo verbal', q: 'While the driver ___ the engine, it started to rain.', o: ['was fixing', 'fixed', 'had fixed'], a: 0, m: 'While the driver was fixing the engine, it started to rain.', ex: 'While + past continuous: la acción que estaba en curso.'},
    {t: 'mc', item: 'pperf', kick: 'Elige el tiempo verbal', q: 'By the time we got to Medellín, the hostel ___.', o: ['had closed', 'was closing', 'closes'], a: 0, m: 'By the time we got to Medellín, the hostel had closed.', ex: 'Cerró antes de que llegaran: past perfect (had closed).'},
    {t: 'type', item: 'pcont', kick: 'Escribe watch en past continuous', text: 'I ___ a film when the lights went out.', acc: ['was watching'], m: 'I was watching a film when the lights went out.', ex: 'Acción de fondo interrumpida: was + -ing.'},
    {t: 'cloze', item: 'conn', kick: 'Multiple-choice cloze', text: 'We were hungry and cold. ___, a woman had brought a big bag of arepas.', o: ['Luckily', 'Unfortunately', 'Firstly', 'Although'], a: 0, m: 'Luckily, a woman had brought a big bag of arepas.', ex: 'Es una buena noticia: luckily (por suerte).', cam: 'Formato B1 Preliminary · Reading Part 5'},
    {t: 'order', item: 'pperf', kick: 'Ordena la frase', es: 'Ella me dijo que había perdido el bus.', words: ['She', 'told', 'me', 'she', 'had', 'missed', 'the', 'bus.'], m: 'She told me she had missed the bus.', ex: 'Perder el bus = miss the bus. Había perdido = had missed.'},
    {t: 'mc', item: 'pperf', kick: 'Elige el tiempo verbal', q: "When we arrived at the cinema, the film ___, so we saw it from the beginning.", o: ["hadn't started", "didn't start yet", "wasn't start"], a: 0, m: "When we arrived at the cinema, the film hadn't started.", ex: 'Todavía no había empezado antes de llegar: hadn\'t started.'},
    {t: 'dict', item: 'conn', kick: 'Dictado: escucha y escribe', say: 'In the end, a kind man helped me.', acc: ['In the end, a kind man helped me', 'In the end a kind man helped me'], m: 'In the end, a kind man helped me.', ex: 'In the end = al final.'}
  ],
  mission: {who: 'S', item: 'story', cam: 'Inspirado en B1 Preliminary · Writing Part 2 (historia)',
    goal: 'cuéntale a Sam una anécdota: dónde estabas, qué pasó de repente y cómo terminó.',
    persona: 'You are Sam, a friendly Canadian backpacker who loves stories, listening to a Colombian teenager tell an anecdote. The unit practises the past continuous, past simple, past perfect and narrative connectors.',
    re: '\\b((was|were) \\w+ing|had \\w+|suddenly|luckily|unfortunately|in the end|then)\\b', tip: 'Usa was / were + -ing para el fondo y conectores como suddenly o in the end.', ok: 'Sam te entendió perfectamente y contaste la historia con orden.',
    turns: [
      {s: 'Tell me about something strange that happened to you. Where were you?', g: 'Go on!', o: [['I was walking home from school.', 2, 'Oh, I like where this is going!'], ['I walked home when.', 1, 'So you were walking home. And then?'], ['I was walk home.', 1, 'Ah, you were walking home. Go on!']]},
      {s: 'And what happened?', g: 'Oh no!', o: [['Suddenly, it started to rain very hard.', 2, 'Oh no! Did you have an umbrella?'], ['Suddenly it was starting rain.', 1, 'Oh, suddenly it started to rain! Oh no!'], ['It rains a lot.', 1, 'Ah, it started to rain a lot. Oh no!']]},
      {s: 'How did it end?', g: 'What a story!', o: [["In the end, a friend's mum gave me a ride. I had forgotten my umbrella!", 2, 'Ha! What a lucky ending.'], ["In the end my friend's mum give me a ride.", 1, "So in the end your friend's mum gave you a ride. Lucky!"], ['Finish good.', 0, 'Sorry, how did the story end?']]}
    ]},
  cando: ['I can tell a story about something that happened to me.', 'I can describe background actions with the past continuous.', 'I can show that one past action happened before another with the past perfect.', 'I can use connectors like suddenly, luckily and in the end.'],
  done: 'Contar una anécdota en orden con **past continuous**, **past simple** y **past perfect**, y conectores como **suddenly, luckily, in the end**.'
});

/* ---------- B1.4 ---------- */
C.unit({id: 'b1u4', level: 'B1', title: 'If I were you...', sub: 'Primer y segundo condicional para aconsejar', mins: 13,
  hero: 'Sam tiene un problema y pide consejo', scene: 'Episodio 4 · Un parque en Medellín', ep: "Sam's problem",
  items: {c1: 'primer condicional', c2: 'segundo condicional', were: "If I were you, I'd...", unless: 'unless', could: 'could / would'},
  story: [
    ['S', "I've got a problem. I've lost my phone, and my flight home is in two weeks.", 'Tengo un problema. Perdí el celular, y mi vuelo de regreso es en dos semanas.'],
    ['V', "If I were you, I'd go to the police station first. They'll give you a report.", 'Si yo fuera tú, iría primero a la estación de policía. Te darán una constancia.'],
    ['S', "Good idea. If I find it, I'll be so happy!", 'Buena idea. ¡Si lo encuentro, me pondré feliz!'],
    ['V', "And if you call the airline, they'll help you with your ticket.", 'Y si llamas a la aerolínea, te ayudarán con el tiquete.'],
    ['S', "Actually, I'd love to stay longer. If I had more money, I'd stay six more months.", 'La verdad, me encantaría quedarme más. Si tuviera más dinero, me quedaría seis meses más.'],
    ['V', 'If you taught English here, you could earn some money.', 'Si enseñaras inglés aquí, podrías ganar algo de dinero.'],
    ['S', "That's a great idea! But unless I find a job soon, I'll have to go home.", '¡Qué buena idea! Pero a menos que encuentre trabajo pronto, tendré que volver a casa.']
  ],
  grammar: {q: '¿Por qué "If I find it, I\'ll..." pero "If I had more money, I\'d..."?', cards: [
    {h: 'Dos condicionales, dos mundos', p: 'El **primero** habla de algo posible y real. El **segundo**, de algo imaginario o poco probable.',
      tl: [['Primer condicional (real)', ['If + presente, will + verbo', "If I **find** it, I**'ll be** happy.", "If you **call** them, they**'ll help** you."]], ['Segundo condicional (imaginario)', ['If + pasado, would + verbo', "If I **had** more money, I**'d stay**.", 'If you **taught** English, you **could** earn money.']]],
      foot: 'Si la frase empieza con if, va una coma en medio: If it rains, we\'ll stay home.'},
    {h: 'Aconsejar: If I were you...', p: '**If I were you, I\'d** (I would) go to the police. Con if se prefiere **were** para todas las personas, aunque en la conversación se oye "if I was".\n**unless** = if not: Unless I find a job, I\'ll have to go home.'},
    {tip: 1, h: 'Pista para hispanohablantes', p: '"Si tuviera dinero, viajaría" = **If I had money, I would travel**. Error típico: "If I would have money". Would nunca va en la parte del if.'}
  ]},
  practice: [
    {pre: 1, t: 'mc', item: 'were', kick: 'Comprensión auditiva', listen: 1, say: "If I were you, I'd go to the police station first. They'll give you a report.", who: 'V', q: 'What does Valentina advise Sam to do?', o: ['Go to the police station.', 'Buy a new phone.', 'Call his mum.'], a: 0, m: "She advises him to go to the police station.", ex: '"If I were you, I\'d go to the police station."', cam: 'Formato B1 Preliminary · Listening Part 1'},
    {t: 'mc', item: 'c1', kick: 'Primer condicional', q: 'If I find my phone, I ___ so happy.', o: ["'ll be", 'would be', 'am'], a: 0, m: "If I find my phone, I'll be so happy.", ex: 'Situación posible: if + presente, will + verbo.'},
    {t: 'mc', item: 'c2', kick: 'Segundo condicional', q: "If I ___ more money, I'd stay six more months.", o: ['had', 'have', 'would have'], a: 0, m: "If I had more money, I'd stay six more months.", ex: 'Situación imaginaria: if + pasado (had), would + verbo.'},
    {t: 'type', item: 'were', kick: 'Traduce al inglés', text: 'Si yo fuera tú, estudiaría más.', acc: ["If I were you, I'd study more", 'If I were you, I would study more', "If I was you, I'd study more", 'If I was you, I would study more'], m: "If I were you, I'd study more.", ex: "Para aconsejar: If I were you, I'd + verbo."},
    {t: 'cloze', item: 'unless', kick: 'Multiple-choice cloze', text: "You'll miss the bus ___ you leave now.", o: ['unless', 'if', 'when', 'because'], a: 0, m: "You'll miss the bus unless you leave now.", ex: 'Unless = if not: perderás el bus si no sales ya.', cam: 'Formato B1 Preliminary · Reading Part 5'},
    {t: 'mc', item: 'c2', kick: '¡Cuidado! Error frecuente', q: 'Choose the correct sentence.', o: ['If I had a car, I would drive to the coast.', 'If I would have a car, I would drive to the coast.', 'If I have a car, I would drive to the coast.'], a: 0, m: 'If I had a car, I would drive to the coast.', ex: 'Would no va en la parte del if. Segundo condicional: if + pasado.'},
    {t: 'order', item: 'c1', kick: 'Ordena la frase', es: 'Si llueve, nos quedaremos en casa.', words: ['If', 'it', 'rains,', "we'll", 'stay', 'at', 'home.'], m: "If it rains, we'll stay at home.", ex: "If + presente (rains), will + verbo (we'll stay)."},
    {t: 'dict', item: 'could', kick: 'Dictado: escucha y escribe', say: 'If you taught English here, you could earn some money.', acc: ['If you taught English here, you could earn some money', 'If you taught English here you could earn some money'], m: 'If you taught English here, you could earn some money.', ex: 'Could = podrías. Taught es el pasado de teach.'}
  ],
  mission: {who: 'S', item: 'were', cam: 'Inspirado en B1 Preliminary · Speaking Part 2',
    goal: 'dale un consejo a Sam, imagina dónde vivirías y di qué harás si llueve el sábado.',
    persona: 'You are Sam, a friendly Canadian backpacker in Medellín asking a Colombian teenager for advice. The unit practises the first and second conditional, If I were you and unless.',
    re: '\\b(if|would|will|could|unless)\\b', tip: 'Usa If I were you, I\'d... o If + pasado, would + verbo.', ok: 'Sam te entendió perfectamente y usaste muy bien los condicionales.',
    turns: [
      {s: 'I want to improve my Spanish fast. What should I do?', g: 'Thanks for the advice!', o: [["If I were you, I'd watch Colombian series with subtitles.", 2, "Great idea! I'll start tonight."], ['If I am you, I watch series.', 1, "Oh, if you were me, you'd watch series. Nice idea!"], ['You should to watch series.', 1, 'Right, I should watch series. Thanks!']]},
      {s: 'If you could live in any country, where would you live?', g: 'Interesting choice!', o: [["If I could live anywhere, I'd live in Japan.", 2, 'Japan! Why Japan?'], ['I will live in Japan.', 1, "Oh, you'd live in Japan. Interesting!"], ['If I can, I live Japan.', 1, "So if you could, you'd live in Japan. Cool!"]]},
      {s: 'What will you do if it rains on Saturday?', g: 'Sounds like a plan!', o: [["If it rains, I'll stay at home and watch films.", 2, 'That sounds relaxing.'], ['If it will rain, I stay at home.', 1, "So if it rains, you'll stay at home. Nice!"], ['If rain, I would stayed home.', 1, "Ah, if it rains, you'll stay at home. OK!"]]}
    ]},
  cando: ['I can give advice with "If I were you, I\'d...".', 'I can talk about real possibilities with the first conditional.', 'I can imagine situations with the second conditional.', 'I can use unless correctly.'],
  done: "Dar consejos con **If I were you, I'd...**, hablar de posibilidades reales (**primer condicional**) e imaginarias (**segundo condicional**) y usar **unless**."
});

/* ---------- B1.5 ---------- */
C.unit({id: 'b1u5', level: 'B1', title: 'Coffee and the world', sub: 'Voz pasiva en presente y pasado', mins: 13,
  hero: 'Visita a una cooperativa cafetera', scene: 'Episodio 5 · Cooperativa cafetera, Risaralda', ep: 'From the farm to your cup',
  items: {pass: 'voz pasiva (presente)', ppast: 'voz pasiva (pasado)', by: 'by + agente', proc: 'describir un proceso', seq: 'first, then, after that'},
  story: [
    ['G', 'Welcome to our cooperative! Here, coffee is grown by more than two hundred families.', '¡Bienvenidos a nuestra cooperativa! Aquí más de doscientas familias cultivan café.'],
    ['S', 'How is it picked? By machines?', '¿Cómo se recoge? ¿Con máquinas?'],
    ['G', 'No, the cherries are picked by hand, because the mountains are too steep for machines.', 'No, las cerezas se recogen a mano, porque las montañas son demasiado empinadas para las máquinas.'],
    ['V', "My grandparents' coffee is sold here too!", '¡El café de mis abuelos también se vende aquí!'],
    ['G', "That's right. After the cherries are washed, the beans are dried in the sun.", 'Así es. Después de lavar las cerezas, los granos se secan al sol.'],
    ['S', 'Where is the coffee exported?', '¿A dónde se exporta el café?'],
    ['G', "It's sent to the United States, Europe and Japan. This farm was founded in 1952 by my grandfather.", 'Se envía a Estados Unidos, Europa y Japón. Esta finca la fundó mi abuelo en 1952.']
  ],
  grammar: {q: '¿Por qué Don Arturo dice "coffee is grown" y no "coffee grows"?', cards: [
    {h: 'Voz pasiva: be + participio', p: 'Se usa cuando importa más **la acción** que **quién** la hace, por ejemplo al describir procesos.',
      tl: [['Presente', ['Coffee **is grown** here.', 'The cherries **are picked** by hand.', 'The beans **are dried** in the sun.']], ['Pasado', ['This farm **was founded** in 1952.', 'The first trees **were planted** by my grandfather.', '']]],
      foot: 'Si importa quién lo hizo, se añade **by**: by my grandfather, by two hundred families.'},
    {tip: 1, h: 'Pista para hispanohablantes', p: 'La pasiva refleja del español ("**se** cultiva", "**se** habla", "**se** vende") casi siempre se traduce con la voz pasiva: Coffee **is grown**. English **is spoken**. Coffee **is sold** here.'},
    {h: 'Describir un proceso', p: 'Ordena los pasos con **first, then, after that, next, finally**: First, the cherries are picked. Then they are washed. After that, the beans are dried.'}
  ]},
  practice: [
    {pre: 1, t: 'mc', item: 'pass', kick: 'Comprensión auditiva', listen: 1, say: 'No, the cherries are picked by hand, because the mountains are too steep for machines.', who: 'G', q: 'How are the coffee cherries picked?', o: ['By hand.', 'By machines.', 'By robots.'], a: 0, m: 'The cherries are picked by hand.', ex: 'Don Arturo dice "the cherries are picked by hand".', cam: 'Formato B1 Preliminary · Listening Part 1'},
    {t: 'mc', item: 'by', kick: 'Elige la forma', q: 'Here, coffee ___ by more than two hundred families.', o: ['is grown', 'grows', 'is growing'], a: 0, m: 'Here, coffee is grown by more than two hundred families.', ex: 'Las familias lo cultivan: voz pasiva (is grown) + by.'},
    {t: 'mc', item: 'ppast', kick: 'Elige la forma', q: 'This farm ___ in 1952.', o: ['was founded', 'is founded', 'founded'], a: 0, m: 'This farm was founded in 1952.', ex: 'Pasado + pasiva: was + participio (founded).'},
    {t: 'type', item: 'pass', kick: 'Escribe el participio de speak', text: 'In Colombia, Spanish is ___ by most people.', acc: ['spoken'], m: 'In Colombia, Spanish is spoken by most people.', ex: 'Speak es irregular: speak, spoke, spoken.'},
    {t: 'type', item: 'pass', kick: 'Traduce al inglés', text: 'Aquí se vende café.', acc: ['Coffee is sold here', 'Here coffee is sold', 'Coffee is sold here.'], m: 'Coffee is sold here.', ex: '"Se vende" = is sold (voz pasiva).'},
    {t: 'mc', item: 'ppast', kick: 'Lee el texto y responde', passage: 'The Coffee Cultural Landscape of Colombia was declared a World Heritage Site by UNESCO in 2011. It includes coffee farms and towns in Caldas, Quindío, Risaralda and Valle del Cauca. Visitors are attracted by its green mountains, its traditional houses and, of course, its coffee.', q: 'Who declared the region a World Heritage Site?', o: ['UNESCO.', 'The coffee farmers.', 'The visitors.'], a: 0, m: 'It was declared a World Heritage Site by UNESCO in 2011.', ex: '"was declared a World Heritage Site by UNESCO": el agente va después de by.', note: ['Lectura con propósito', 'Texto informativo breve, real y verificable. Leer para responder una pregunta concreta entrena la búsqueda de información.'], cam: 'Formato B1 Preliminary · Reading Part 3'},
    {t: 'order', item: 'proc', kick: 'Ordena la frase', es: 'El café se exporta a Japón.', words: ['Coffee', 'is', 'exported', 'to', 'Japan.'], m: 'Coffee is exported to Japan.', ex: 'Sujeto + is + participio + complemento.'},
    {t: 'dict', item: 'seq', kick: 'Dictado: escucha y escribe', say: 'After that, the beans are dried in the sun.', acc: ['After that, the beans are dried in the sun', 'After that the beans are dried in the sun'], m: 'After that, the beans are dried in the sun.', ex: 'After that = después de eso. Are dried = se secan.'}
  ],
  mission: {who: 'S', item: 'pass', cam: 'Inspirado en B1 Preliminary · Speaking Part 2',
    goal: 'explícale a Sam cómo se produce el café colombiano, paso a paso, y a dónde se vende.',
    persona: 'You are Sam, a curious Canadian backpacker visiting a coffee cooperative in Risaralda, Colombia. The unit practises the present and past passive to describe processes.',
    re: '\\b(is|are|was|were) \\w+(ed|en|wn|ld|nt|ht|t)\\b', tip: 'Usa la voz pasiva: is / are + participio (are picked, is sold).', ok: 'Sam te entendió perfectamente y usaste muy bien la voz pasiva.',
    turns: [
      {s: 'How is coffee made in Colombia? What happens first?', g: 'Interesting!', o: [['First, the cherries are picked by hand.', 2, "By hand! That's a lot of work."], ['First, the cherries picks by hand.', 1, 'Ah, first the cherries are picked by hand. Wow!'], ['First, they are pick the cherries.', 1, 'So first, the cherries are picked. Interesting!']]},
      {s: 'And after that?', g: "I didn't know that!", o: [['Then the beans are dried in the sun.', 2, "In the sun! I didn't know that."], ['Then the beans is dried in the sun.', 1, 'Oh, then the beans are dried in the sun. Cool!'], ['Then they dry it the sun.', 1, 'So then the beans are dried in the sun. Nice!']]},
      {s: 'Where is most Colombian coffee sold?', g: "That's amazing!", o: [["It's exported to many countries, like the United States.", 2, 'So my morning coffee in Canada might be from Risaralda!'], ['It exports to the United States.', 1, "Ah, it's exported to the United States. Cool!"], ['Is sell in United States.', 1, "Oh, it's sold in the United States. Interesting!"]]}
    ]},
  cando: ['I can describe a process using the passive.', 'I can say when and by whom something was done.', 'I can understand a short informative text about Colombian coffee.', 'I can use sequence words like first, then and after that.'],
  done: 'Describir procesos y hechos con la **voz pasiva** en presente y pasado, con **by** cuando importa quién lo hizo.'
});

})(window.CEIBA || require('../data.js'));
