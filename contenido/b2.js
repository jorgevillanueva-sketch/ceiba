/* Ceiba · Nivel B2 (usuario independiente, avanzado). Contenido original escrito para Ceiba. */
(function (C) {
C.level({id: 'B2', name: 'Intermedio alto', cefr: 'B2 · Avanzado', mec: 'Por encima de la meta escolar (extensión)', exam: 'B2 First for Schools', scale: 160,
  desc: 'Argumentas con matices, cuentas lo que otros dijeron, haces deducciones y reflexionas sobre el pasado.', tr: 'tap'});

/* ---------- B2.1 ---------- */
C.unit({id: 'b2u1', level: 'B2', title: 'Settling in', sub: 'Used to, would, be used to y get used to', mins: 14,
  hero: 'Valentina llega de intercambio a Toronto', scene: 'Episodio 1 · Casa de la familia de Sam, Toronto', ep: 'A new life in Toronto',
  items: {used: 'used to (hábitos pasados)', would: 'would (rutinas pasadas)', beused: 'be used to + -ing', getused: 'get used to', didnt: "didn't use to"},
  story: [
    ['K', 'So, how are you finding Toronto, Valentina?', 'Bueno, ¿cómo te está pareciendo Toronto, Valentina?'],
    ['V', "I love it, but I'm still not used to the cold! In Pereira I used to wear T-shirts all year.", '¡Me encanta, pero todavía no me acostumbro al frío! En Pereira usaba camiseta todo el año.'],
    ['K', "Don't worry, you'll get used to it. I used to hate winter too.", 'Tranquila, te vas a acostumbrar. Yo también odiaba el invierno.'],
    ['V', 'And the food is different. At home, my grandma would make arepas every morning.', 'Y la comida es distinta. En casa, mi abuela hacía arepas todas las mañanas.'],
    ['K', 'What else is strange for you?', '¿Qué más te parece raro?'],
    ['V', "Dinner at six! I'm used to having dinner at eight.", '¡Cenar a las seis! Estoy acostumbrada a cenar a las ocho.'],
    ['K', "Give it a month. You'll be getting used to everything before you know it.", 'Dale un mes. Te estarás acostumbrando a todo antes de que te des cuenta.']
  ],
  grammar: {q: '¿Qué diferencia hay entre "I used to wear" y "I\'m used to having"?', cards: [
    {h: 'Cuatro estructuras que se confunden', p: 'Se parecen, pero significan cosas distintas.',
      tl: [['Pasado que ya no es', ['**used to** + verbo: I **used to wear** T-shirts. (solía)', '**would** + verbo (solo acciones repetidas): My grandma **would make** arepas.', "Negativo: I **didn't use to** like winter."]], ['Costumbre y adaptación', ["**be used to** + -ing / sustantivo: I**'m used to having** dinner at eight. (estoy acostumbrada)", "**get used to** + -ing / sustantivo: You**'ll get used to** the cold. (acostumbrarse)", '']]]},
    {tip: 1, h: 'Pista para hispanohablantes', p: 'Después de **be / get used to** va **-ing** o un sustantivo, porque "to" es preposición: I\'m used to **driving**, nunca "I\'m used to drive". Y **would** no sirve para estados: "I used to have long hair", no "I would have long hair".'},
    {h: 'Formato B2 First', p: 'En el Use of English aparecen la **transformación con palabra clave** (reescribir con 2 a 5 palabras sin cambiar la palabra dada) y la **formación de palabras**. Desde esta unidad las practicarás.'}
  ]},
  practice: [
    {pre: 1, t: 'mc', item: 'beused', kick: 'Comprensión auditiva', listen: 1, say: "I love it, but I'm still not used to the cold! In Pereira I used to wear T-shirts all year.", who: 'V', q: 'What is Valentina not used to?', o: ['The cold.', 'The food.', 'The language.'], a: 0, m: "She isn't used to the cold.", ex: '"I\'m still not used to the cold": aún no se acostumbra al frío.', cam: 'Formato B2 First · Listening Part 1'},
    {t: 'mc', item: 'beused', kick: 'Elige la forma', q: "I'm used to ___ dinner at eight.", o: ['having', 'have', 'had'], a: 0, m: "I'm used to having dinner at eight.", ex: 'Be used to + -ing (to es preposición).'},
    {t: 'mc', item: 'would', kick: 'Rutina del pasado', q: 'When I was little, my grandma ___ make arepas every morning.', o: ['would', 'was used to', 'is used to'], a: 0, m: 'When I was little, my grandma would make arepas every morning.', ex: 'Acción repetida en el pasado: would (o used to) + verbo.'},
    {t: 'kwt', item: 'used', kick: 'Transformación con palabra clave', lead: "Valentina often played volleyball when she lived in Pereira, but she doesn't now.", key: 'USED', text: 'Valentina ___ volleyball when she lived in Pereira.', acc: ['used to play'], m: 'Valentina used to play volleyball when she lived in Pereira.', ex: 'Hábito pasado que ya no ocurre: used to + verbo base.', cam: 'Formato B2 First · Use of English Part 4'},
    {t: 'wf', item: 'getused', kick: 'Formación de palabras', stem: 'DIFFER', text: 'There are many ___ between life in Colombia and life in Canada.', acc: ['differences'], m: 'There are many differences between life in Colombia and life in Canada.', ex: 'differ (verbo) → difference (sustantivo), en plural después de many.', cam: 'Formato B2 First · Use of English Part 3'},
    {t: 'cloze', item: 'getused', kick: 'Multiple-choice cloze', text: 'It took me a few weeks to ___ used to the snow.', o: ['get', 'be', 'make', 'take'], a: 0, m: 'It took me a few weeks to get used to the snow.', ex: 'El proceso de acostumbrarse: get used to.', cam: 'Formato B2 First · Use of English Part 1'},
    {t: 'type', item: 'didnt', kick: 'Traduce al inglés', text: 'Yo no solía levantarme temprano.', acc: ["I didn't use to get up early", 'I did not use to get up early', 'I never used to get up early', 'I used not to get up early', "I didn't use to wake up early", 'I did not use to wake up early'], m: "I didn't use to get up early.", ex: "Negativo: didn't use to (sin -d) + verbo."},
    {t: 'mc', item: 'beused', kick: '¡Cuidado! Error frecuente', q: 'Choose the correct sentence.', o: ["I'm not used to driving on the left.", "I'm not used to drive on the left.", "I don't used to driving on the left."], a: 0, m: "I'm not used to driving on the left.", ex: 'Be used to + -ing.'},
    {t: 'dict', item: 'getused', kick: 'Dictado: escucha y escribe', say: "You'll soon get used to it.", acc: ['You will soon get used to it'], m: "You'll soon get used to it.", ex: 'Get used to it = acostumbrarse.'}
  ],
  mission: {who: 'K', item: 'used', cam: 'Inspirado en B2 First · Speaking Part 1',
    goal: 'cuéntale a Maya qué solías hacer de niño, qué te costaría acostumbrarte en otro país y a qué estás acostumbrado.',
    persona: "You are Maya, Sam's 17-year-old sister, a friendly Canadian student in Toronto hosting a Colombian exchange student. The unit practises used to, would, be used to and get used to.",
    re: '\\b(used to|use to|get used|getting used|would)\\b', tip: 'Usa used to + verbo, o be / get used to + -ing.', ok: 'Maya te entendió perfectamente y usaste muy bien used to.',
    turns: [
      {s: "What did you use to do when you were a child that you don't do now?", g: 'That sounds lovely.', o: [['I used to play in the street with my cousins every afternoon.', 2, 'That sounds like so much fun!'], ['I use to play in the street.', 1, 'Oh, you used to play in the street. Fun!'], ['I was used to play in the street.', 1, 'Ah, you used to play in the street. Lovely!']]},
      {s: 'Imagine you moved to Canada. What would be hardest to get used to?', g: 'Totally understandable.', o: [['I think getting used to the cold would be the hardest part.', 2, "Ha! Everybody says that. You'd survive, I promise."], ['I would be hard to get use the cold.', 1, 'Right, getting used to the cold would be hard. True!'], ['The cold, I am not used.', 1, "Ah, you're not used to the cold. Me neither, honestly!"]]},
      {s: "Is there anything you're used to doing that people from other countries find strange?", g: "That's so interesting!", o: [["I'm used to eating rice with almost every meal.", 2, "Rice every day! I'd love that."], ["I'm used to eat rice every day.", 1, "Oh, you're used to eating rice every day. Interesting!"], ['I use to eat rice.', 1, "So you're used to eating rice a lot. Cool!"]]}
    ]},
  cando: ['I can talk about past habits that have changed.', "I can describe what I'm used to and what I'm getting used to.", 'I can use would for repeated actions in the past.', 'I can rewrite a sentence with used to without changing its meaning.'],
  done: 'Hablar de hábitos pasados con **used to** y **would**, y de adaptación con **be used to** y **get used to** + -ing.'
});

/* ---------- B2.2 ---------- */
C.unit({id: 'b2u2', level: 'B2', title: 'A busy semester', sub: 'Present perfect continuous frente a simple', mins: 14,
  hero: 'Primer mes en el colegio canadiense', scene: 'Episodio 2 · Pasillo del colegio, Toronto', ep: 'One month in',
  items: {ppc: 'present perfect continuous', pps: 'present perfect simple', howlong: 'How long have you been...?', state: 'verbos de estado', forsince: 'for / since'},
  story: [
    ['O', 'Valentina, you look tired. Have you been studying all night?', 'Valentina, te ves cansada. ¿Has estado estudiando toda la noche?'],
    ['V', "Not all night, but I've been working on my history project since Monday.", 'No toda la noche, pero llevo trabajando en mi proyecto de historia desde el lunes.'],
    ['O', 'How much have you written so far?', '¿Cuánto has escrito hasta ahora?'],
    ['V', "I've written three pages. I've been reading a lot about the history of Toronto.", 'He escrito tres páginas. He estado leyendo mucho sobre la historia de Toronto.'],
    ['O', 'Good. And have you joined any clubs yet?', 'Bien. ¿Y ya te uniste a algún club?'],
    ['V', "Yes, I've joined the debate club. We've been preparing for a competition for weeks.", 'Sí, me uní al club de debate. Llevamos semanas preparándonos para una competencia.'],
    ['O', "Impressive. And you've only been here for a month!", 'Impresionante. ¡Y solo llevas un mes aquí!']
  ],
  grammar: {q: '¿Por qué "I\'ve been working" pero "I\'ve written three pages"?', cards: [
    {h: 'Continuous o simple', p: 'Los dos conectan el pasado con el presente, pero miran cosas distintas.',
      tl: [['have been + -ing (proceso)', ["Duración: I**'ve been working** on it since Monday.", 'Actividad con huellas: You look tired. **Have** you **been studying**?', 'Pregunta típica: How long have you been...?']], ['have + participio (resultado)', ["Cantidad: I**'ve written** three pages.", "Algo terminado: I**'ve joined** the debate club.", 'Pregunta típica: How many / How much have you...?']]]},
    {h: 'Verbos de estado', p: '**know, like, love, believe, understand, own, want** casi nunca van en continuo: I**\'ve known** Maya for a month (no "I\'ve been knowing").'},
    {tip: 1, h: 'Pista para hispanohablantes', p: '"**Llevo** una hora esperando" = **I\'ve been waiting for an hour**. Error típico: "I am waiting since an hour". Recuerda: **for** + duración, **since** + punto de inicio.'}
  ]},
  practice: [
    {pre: 1, t: 'mc', item: 'forsince', kick: 'Comprensión auditiva', listen: 1, say: "Not all night, but I've been working on my history project since Monday.", who: 'V', q: 'How long has Valentina been working on her project?', o: ['Since Monday.', 'For a month.', 'All night.'], a: 0, m: "She's been working on it since Monday.", ex: '"since Monday": desde el lunes.', cam: 'Formato B2 First · Listening Part 1'},
    {t: 'mc', item: 'pps', kick: 'Proceso o resultado', q: "I've ___ three pages so far.", o: ['written', 'been writing', 'writing'], a: 0, m: "I've written three pages so far.", ex: 'Hay una cantidad (three pages): present perfect simple.'},
    {t: 'mc', item: 'ppc', kick: 'Elige el auxiliar', q: "You're out of breath. ___ you been running?", o: ['Have', 'Has', 'Did'], a: 0, m: "You're out of breath. Have you been running?", ex: 'Actividad reciente con huellas visibles: Have you been + -ing?'},
    {t: 'mc', item: 'state', kick: 'Verbo de estado', q: 'I ___ Maya since I arrived in Toronto.', o: ["'ve known", "'ve been knowing", 'know'], a: 0, m: "I've known Maya since I arrived in Toronto.", ex: 'Know es verbo de estado: no va en continuo.'},
    {t: 'type', item: 'howlong', kick: 'Traduce al inglés', text: 'Llevo una hora esperando el bus.', acc: ["I've been waiting for the bus for an hour", 'I have been waiting for the bus for an hour', "I've been waiting for an hour for the bus", 'I have been waiting for an hour for the bus'], m: "I've been waiting for the bus for an hour.", ex: 'Llevo + gerundio = have been + -ing + for.'},
    {t: 'kwt', item: 'ppc', kick: 'Transformación con palabra clave', lead: 'Valentina started learning to skate three weeks ago, and she is still learning.', key: 'BEEN', text: 'Valentina ___ to skate for three weeks.', acc: ['has been learning'], m: 'Valentina has been learning to skate for three weeks.', ex: 'Empezó en el pasado y sigue: has been + -ing + for.', cam: 'Formato B2 First · Use of English Part 4'},
    {t: 'wf', item: 'pps', kick: 'Formación de palabras', stem: 'PARTICIPATE', text: 'Her ___ in the debate club has impressed everyone.', acc: ['participation'], m: 'Her participation in the debate club has impressed everyone.', ex: 'participate (verbo) → participation (sustantivo).', cam: 'Formato B2 First · Use of English Part 3'},
    {t: 'cloze', item: 'forsince', kick: 'Multiple-choice cloze', text: "We've been preparing for the competition ___ weeks.", o: ['for', 'since', 'during', 'ago'], a: 0, m: "We've been preparing for the competition for weeks.", ex: 'Duración: for weeks.', cam: 'Formato B2 First · Use of English Part 1'},
    {t: 'dict', item: 'ppc', kick: 'Dictado: escucha y escribe', say: "We've been preparing for a competition for weeks.", acc: ['We have been preparing for a competition for weeks'], m: "We've been preparing for a competition for weeks.", ex: "We've been preparing = llevamos preparándonos."}
  ],
  mission: {who: 'O', item: 'ppc', cam: 'Inspirado en B2 First · Speaking Part 1',
    goal: 'responde a Mr. Okafor: qué has estado haciendo para mejorar tu inglés, cuánto llevas en tu colegio y qué has aprendido este año.',
    persona: "You are Mr. Okafor, a warm Nigerian-Canadian teacher at a secondary school in Toronto, chatting with an exchange student. The unit practises the present perfect continuous vs simple, for/since and state verbs.",
    re: '\\b(have been \\w+ing|has been \\w+ing|have \\w+|has \\w+|for|since)\\b', tip: 'Usa have been + -ing para la duración y have + participio para resultados.', ok: 'Mr. Okafor te entendió perfectamente y usaste muy bien el present perfect.',
    turns: [
      {s: 'What have you been doing lately to improve your English?', g: "That's a great habit.", o: [["I've been watching series in English and I've been reading a novel.", 2, 'Excellent. Which novel?'], ['I am watching series since two months.', 1, "I see, you've been watching series for two months. Great!"], ['I have watched series lately every day.', 1, "Ah, you've been watching series every day. Good habit!"]]},
      {s: 'How long have you been studying at your school?', g: "That's a long time!", o: [["I've been studying there for five years.", 2, 'Five years! You must know everyone.'], ['I study there since five years.', 1, "So you've been studying there for five years. Wow!"], ['I have been study there for five years.', 1, "Ah, you've been studying there for five years. Nice!"]]},
      {s: "What's the most interesting thing you've learnt this year?", g: 'Fascinating!', o: [["I've learnt a lot about how the brain works in my biology class.", 2, 'Fascinating! The brain is amazing.'], ["I've been learnt about the brain.", 1, "Oh, you've learnt about the brain. Fascinating!"], ['I learn about the brain this year.', 1, "So you've learnt about the brain this year. Wonderful!"]]}
    ]},
  cando: ['I can talk about activities that started in the past and continue now.', 'I can choose between the present perfect simple and continuous.', 'I can ask and answer "How long have you been...?"', 'I can avoid using state verbs in the continuous.'],
  done: 'Distinguir el **present perfect continuous** (duración, proceso) del **simple** (resultado, cantidad) y usar bien los **verbos de estado**.'
});

/* ---------- B2.3 ---------- */
C.unit({id: 'b2u3', level: 'B2', title: 'What they told me', sub: 'Estilo indirecto y verbos de reporte', mins: 14,
  hero: 'Valentina entrevista a una científica para el periódico escolar', scene: 'Episodio 3 · Universidad de Toronto', ep: 'The interview',
  items: {rep: 'estilo indirecto', back: 'cambio de tiempos', tell: 'say / tell', rq: 'preguntas indirectas', rverb: 'advise, promise, suggest'},
  story: [
    ['V', 'Dr. Ruiz, why did you become a scientist?', 'Doctora Ruiz, ¿por qué se hizo científica?'],
    ['R', "I've always loved the ocean. I grew up in Santa Marta.", 'Siempre he amado el océano. Crecí en Santa Marta.'],
    ['V', 'What are you working on now?', '¿En qué está trabajando ahora?'],
    ['R', "We're studying how plastic affects coral reefs. I'll publish the results next year.", 'Estamos estudiando cómo el plástico afecta los arrecifes de coral. Publicaré los resultados el próximo año.'],
    ['K', 'So, what did she say?', 'Bueno, ¿y qué te dijo?'],
    ['V', 'She told me she had always loved the ocean and that she had grown up in Santa Marta.', 'Me dijo que siempre había amado el océano y que había crecido en Santa Marta.'],
    ['V', 'She explained that they were studying plastic and coral reefs, and she said she would publish the results the following year.', 'Me explicó que estaban estudiando el plástico y los arrecifes, y dijo que publicaría los resultados al año siguiente.'],
    ['K', 'Did you ask her for advice?', '¿Le pediste algún consejo?'],
    ['V', 'Yes. She advised me to study maths and never to give up.', 'Sí. Me aconsejó estudiar matemáticas y no rendirme nunca.']
  ],
  grammar: {q: '¿Por qué "I\'ll publish" se convierte en "she would publish"?', cards: [
    {h: 'Estilo indirecto: un paso atrás', p: 'Al contar lo que alguien dijo, el tiempo verbal suele retroceder.',
      tl: [['Lo que dijo', ['"I **love** the ocean."', '"I**\'ve** always **loved** it." / "I **grew up** there."', '"I**\'ll publish** it **next year**."']], ['Lo que cuentas', ['She said she **loved** the ocean.', 'She said she **had** always **loved** it / **had grown up** there.', 'She said she **would publish** it **the following year**.']]],
      foot: 'También cambian tiempo y lugar: tomorrow → the next day, here → there, now → then.'},
    {h: 'Preguntas indirectas', p: 'Sin inversión y sin do: "Where do you live?" → She asked me **where I lived**. "Are you tired?" → She asked **if I was** tired.'},
    {tip: 1, h: 'say, tell y verbos de reporte', p: '**tell** + persona: She **told me** that... **say** sin persona: She **said** that... Error típico: "She said me".\nOtros verbos: **advise / tell someone to** do, **promise to** do, **explain that**, **suggest** + -ing.'}
  ]},
  practice: [
    {pre: 1, t: 'mc', item: 'back', kick: 'Comprensión auditiva', listen: 1, say: "We're studying how plastic affects coral reefs. I'll publish the results next year.", who: 'R', q: 'When will Dr. Ruiz publish her results?', o: ['Next year.', 'This month.', "She doesn't know."], a: 0, m: 'She will publish them next year.', ex: '"I\'ll publish the results next year."', cam: 'Formato B2 First · Listening Part 4'},
    {t: 'mc', item: 'tell', kick: 'say o tell', q: 'She ___ me she had grown up in Santa Marta.', o: ['told', 'said', 'explained'], a: 0, m: 'She told me she had grown up in Santa Marta.', ex: 'Con persona (me) se usa tell: told me.'},
    {t: 'mc', item: 'back', kick: 'Cambio de tiempo', q: '"I\'ll publish the results next year." → She said she ___ the results the following year.', o: ['would publish', 'will publish', 'publishes'], a: 0, m: 'She said she would publish the results the following year.', ex: 'Will → would al reportar.'},
    {t: 'type', item: 'rq', kick: 'Pregunta indirecta: escribe una palabra', text: '"Where do you live?" → She asked me where I ___.', acc: ['lived'], m: 'She asked me where I lived.', ex: 'Sin do ni inversión, y el tiempo retrocede: lived.'},
    {t: 'kwt', item: 'rverb', kick: 'Transformación con palabra clave', lead: '"You should study maths," Dr. Ruiz said to me.', key: 'ADVISED', text: 'Dr. Ruiz ___ maths.', acc: ['advised me to study'], m: 'Dr. Ruiz advised me to study maths.', ex: 'advise + persona + to + verbo.', cam: 'Formato B2 First · Use of English Part 4'},
    {t: 'wf', item: 'rep', kick: 'Formación de palabras', stem: 'SCIENCE', text: 'Dr. Ruiz is a well-known marine ___.', acc: ['scientist'], m: 'Dr. Ruiz is a well-known marine scientist.', ex: 'science → scientist (persona) → scientific (adjetivo).', cam: 'Formato B2 First · Use of English Part 3'},
    {t: 'mc', item: 'tell', kick: '¡Cuidado! Error frecuente', q: 'Choose the correct sentence.', o: ['She told me that she loved the ocean.', 'She said me that she loved the ocean.', 'She told that she loved the ocean.'], a: 0, m: 'She told me that she loved the ocean.', ex: 'Tell necesita persona (told me); say no la lleva directamente.'},
    {t: 'cloze', item: 'rverb', kick: 'Multiple-choice cloze', text: 'Maya ___ going to the aquarium, so we went there after lunch.', o: ['suggested', 'told', 'advised', 'promised'], a: 0, m: 'Maya suggested going to the aquarium.', ex: 'Suggest + -ing. Told y advised necesitan persona; promise va con to.', cam: 'Formato B2 First · Use of English Part 1'},
    {t: 'dict', item: 'rverb', kick: 'Dictado: escucha y escribe', say: 'She promised to send me the results.', acc: ['She promised to send me the results'], m: 'She promised to send me the results.', ex: 'Promise + to + verbo.'}
  ],
  mission: {who: 'K', item: 'rep', cam: 'Inspirado en B2 First · Speaking Part 1',
    goal: 'cuéntale a Maya lo que te dijeron: tu profesor sobre un examen, un buen consejo y una pregunta que te hizo una amiga.',
    persona: "You are Maya, Sam's 17-year-old sister in Toronto, chatting with a Colombian exchange student. The unit practises reported speech, reported questions and reporting verbs.",
    re: '\\b(said|told|asked|explained|advised|promised|suggested)\\b', tip: 'Usa said / told me / asked me if... y retrocede el tiempo verbal.', ok: 'Maya te entendió perfectamente y usaste muy bien el estilo indirecto.',
    turns: [
      {s: 'What did your teacher say about the next exam?', g: 'Good to know!', o: [['She said that it would be on Friday and that it would be difficult.', 2, 'On Friday! Better start studying.'], ['She said me the exam is on Friday.', 1, 'So she told you the exam was on Friday. OK!'], ['She told that it will be Friday.', 1, 'Ah, she said it would be on Friday. Good to know!']]},
      {s: 'Did anyone give you good advice this year?', g: "That's good advice.", o: [['My grandfather advised me to read every day.', 2, 'Wise man! Do you follow his advice?'], ['My grandfather advised me read every day.', 1, 'So he advised you to read every day. Good advice!'], ['My grandfather said me to read.', 1, 'Ah, he told you to read every day. Wise!']]},
      {s: 'And what did your friend ask you yesterday?', g: 'How nice of her!', o: [['She asked me if I wanted to go to the concert.', 2, 'And did you say yes?'], ['She asked me do you want to go to the concert.', 1, 'Ah, she asked you if you wanted to go. Fun!'], ['She asked if I want go to concert.', 1, 'So she asked if you wanted to go to the concert. Nice!']]}
    ]},
  cando: ['I can report what other people said.', 'I can change tenses and time words in reported speech.', 'I can report questions without inversion.', 'I can use reporting verbs like advise, promise and suggest.'],
  done: 'Contar lo que otros dijeron con el **estilo indirecto**, transformar **preguntas** y usar verbos como **advise, promise, explain, suggest**.'
});

/* ---------- B2.4 ---------- */
C.unit({id: 'b2u4', level: 'B2', title: 'Mystery at the museum', sub: 'Modales de deducción en presente y pasado', mins: 14,
  hero: 'Una pieza desaparece en una visita escolar', scene: 'Episodio 4 · Sala de arte precolombino de un museo', ep: 'The missing mask',
  items: {must: 'must (seguro que sí)', cant: "can't (seguro que no)", might: 'might / could (quizás)', musthave: 'must have + participio', canthave: "can't have + participio"},
  story: [
    ['O', "Everyone, stay together. The jade mask isn't in its case!", 'Todos, no se separen. ¡La máscara de jade no está en su vitrina!'],
    ['K', "Someone must have taken it. The glass isn't broken, though.", 'Alguien debe de habérsela llevado. Pero el vidrio no está roto.'],
    ['V', "Then the thief can't have broken the case. They must have had a key.", 'Entonces el ladrón no pudo haber roto la vitrina. Debió de tener una llave.'],
    ['K', 'It might be the guard. He was here all morning.', 'Puede que sea el guardia. Estuvo aquí toda la mañana.'],
    ['O', "It can't be him. He was with our group the whole time.", 'No puede ser él. Estuvo con nuestro grupo todo el tiempo.'],
    ['V', 'Look, there\'s a note: "Removed for cleaning." The museum staff must have moved it!', 'Miren, hay una nota: "Retirada para limpieza". ¡El personal del museo debió de moverla!'],
    ['O', "Mystery solved. You'd make a great detective, Valentina.", 'Misterio resuelto. Serías una gran detective, Valentina.']
  ],
  grammar: {q: '¿Cómo se expresa "debe de haberla tomado" en inglés?', cards: [
    {h: 'Deducir: de seguro a imposible', p: 'Los modales muestran qué tan seguro estás de algo.',
      tl: [['Presente', ['**must** be (seguro que sí)', '**might / may / could** be (quizás)', "**can't** be (seguro que no): It **can't be** him."]], ['Pasado: modal + have + participio', ['**must have** taken (seguro que lo hizo)', '**might / could have** moved (quizás lo hizo)', "**can't / couldn't have** broken (imposible que lo hiciera)"]]]},
    {tip: 1, h: 'Pista para hispanohablantes', p: 'Para "no puede haber sido" se usa **can\'t have been**, no "mustn\'t have been". **Mustn\'t** expresa prohibición, no deducción.\n"Debe de estar cansada" = She **must be** tired. "Debe de haber llovido" = It **must have rained**.'},
    {h: 'Justifica tu deducción', p: 'En B2 First Speaking se valora razonar: It must have been the staff **because** there\'s a note. The thief can\'t have broken the glass **since** it isn\'t broken.'}
  ]},
  practice: [
    {pre: 1, t: 'mc', item: 'musthave', kick: 'Comprensión auditiva', listen: 1, say: "Then the thief can't have broken the case. They must have had a key.", who: 'V', q: 'What does Valentina think?', o: ['The thief must have had a key.', 'The thief broke the glass.', 'The guard took the mask.'], a: 0, m: 'She thinks the thief must have had a key.', ex: '"They must have had a key."', cam: 'Formato B2 First · Listening Part 3'},
    {t: 'mc', item: 'canthave', kick: 'Deducción en pasado', q: "The glass isn't broken, so the thief ___ broken it.", o: ["can't have", "mustn't have", 'must have'], a: 0, m: "The glass isn't broken, so the thief can't have broken it.", ex: 'Imposible en el pasado: can\'t have + participio.'},
    {t: 'mc', item: 'cant', kick: 'Deducción en presente', q: 'He was with our group all morning. It ___ be him.', o: ["can't", 'must', 'might'], a: 0, m: "It can't be him.", ex: 'Estás seguro de que no: can\'t.'},
    {t: 'mc', item: 'might', kick: 'Posibilidad', q: "I'm not sure where Maya is. She ___ be in the gift shop.", o: ['might', 'must', "can't"], a: 0, m: 'She might be in the gift shop.', ex: 'No estás seguro: might.'},
    {t: 'kwt', item: 'musthave', kick: 'Transformación con palabra clave', lead: "I'm sure the museum staff moved the mask.", key: 'MUST', text: 'The museum staff ___ the mask.', acc: ['must have moved'], m: 'The museum staff must have moved the mask.', ex: 'Seguridad sobre el pasado: must have + participio.', cam: 'Formato B2 First · Use of English Part 4'},
    {t: 'wf', item: 'must', kick: 'Formación de palabras', stem: 'APPEAR', text: 'The sudden ___ of the mask surprised everyone.', acc: ['disappearance'], m: 'The sudden disappearance of the mask surprised everyone.', ex: 'appear → disappear (prefijo) → disappearance (sustantivo).', cam: 'Formato B2 First · Use of English Part 3'},
    {t: 'type', item: 'canthave', kick: 'Traduce al inglés', text: 'No puede haber sido Tomás.', acc: ["It can't have been Tomás", "It couldn't have been Tomás", 'It cannot have been Tomás', 'It could not have been Tomás'], m: "It can't have been Tomás.", ex: "Imposible en el pasado: can't have been."},
    {t: 'cloze', item: 'must', kick: 'Multiple-choice cloze', text: 'You ___ be exhausted after such a long trip! Sit down.', o: ['must', "can't", 'should', 'would'], a: 0, m: 'You must be exhausted after such a long trip!', ex: 'Deducción lógica en presente: must be.', cam: 'Formato B2 First · Use of English Part 1'},
    {t: 'dict', item: 'musthave', kick: 'Dictado: escucha y escribe', say: 'Someone must have taken it.', acc: ['Someone must have taken it'], m: 'Someone must have taken it.', ex: 'Must have taken = debe de haberla tomado.'}
  ],
  mission: {who: 'O', item: 'musthave', cam: 'Inspirado en B2 First · Speaking Part 2',
    goal: 'resuelve con Mr. Okafor tres pequeños misterios: deduce qué pasó y justifica tu respuesta.',
    persona: 'You are Mr. Okafor, a playful Canadian teacher who loves detective games, giving a student clues to solve. The unit practises modals of deduction in the present and past.',
    re: '\\b(must|might|could|cannot|may) (have|be)\\b', tip: 'Usa must / might / can\'t + have + participio para deducir sobre el pasado.', ok: 'Mr. Okafor te entendió perfectamente: ¡deducciones de detective!',
    turns: [
      {s: 'Look at this photo: a man with a wet umbrella and muddy shoes. What can you say about the weather?', g: 'Good thinking!', o: [['It must have been raining outside.', 2, 'Excellent deduction!'], ['It must rained outside.', 1, 'Yes, it must have been raining. Good!'], ['Maybe is raining.', 1, 'Right, it might be raining. Good thinking!']]},
      {s: 'The lights in the classroom are off and the door is locked. Where could the students be?', g: 'Well reasoned!', o: [['They might be in the library, or they could have gone home.', 2, 'Both possible. Well reasoned!'], ['They can be in the library.', 1, 'Yes, they might be in the library. Good!'], ['They must to be at home.', 1, 'Possibly, they must be at home. OK!']]},
      {s: "The guard says he didn't leave the room, but the camera shows him outside at noon. What do you think?", g: 'Sharp mind!', o: [["He can't have stayed in the room all morning.", 2, "Exactly. The camera doesn't lie."], ["He mustn't have stayed in the room.", 1, "Right, he can't have stayed in the room. Good!"], ['He no can be in the room.', 1, "Exactly, he can't have been in the room. Nice!"]]}
    ]},
  cando: ['I can make deductions about the present.', "I can make deductions about the past with must have and can't have.", 'I can express possibility with might and could.', 'I can justify my conclusions with evidence.'],
  done: "Hacer deducciones sobre el presente y el pasado con **must, might, could, can't** (+ **have** + participio) y justificarlas con evidencias."
});

/* ---------- B2.5 ---------- */
C.unit({id: 'b2u5', level: 'B2', title: 'Looking back', sub: 'Tercer condicional, I wish e if only', mins: 14,
  hero: 'Despedida de Toronto', scene: 'Episodio 5 · La última noche en Toronto', ep: 'Goodbye, Toronto',
  items: {c3: 'tercer condicional', wish: 'I wish + pasado', wishpp: 'I wish + past perfect', ifonly: 'if only', regret: 'arrepentimientos'},
  story: [
    ['K', "I can't believe you're leaving tomorrow!", '¡No puedo creer que te vas mañana!'],
    ['V', 'Me neither. I wish I could stay longer.', 'Yo tampoco. Ojalá pudiera quedarme más tiempo.'],
    ['K', "If you hadn't come to Toronto, we would never have met.", 'Si no hubieras venido a Toronto, nunca nos habríamos conocido.'],
    ['V', "I know! And if I hadn't joined the debate club, I wouldn't have made so many friends.", '¡Lo sé! Y si no me hubiera unido al club de debate, no habría hecho tantos amigos.'],
    ['K', 'Any regrets?', '¿Algún arrepentimiento?'],
    ['V', 'Only one. I wish I had visited Niagara Falls in summer. If only I had more time!', 'Solo uno. Ojalá hubiera visitado las cataratas del Niágara en verano. ¡Si tan solo tuviera más tiempo!'],
    ['K', "Then you'll just have to come back.", 'Entonces tendrás que volver.']
  ],
  grammar: {q: '¿Cómo se dice "si no hubieras venido, no nos habríamos conocido"?', cards: [
    {h: 'Tercer condicional: un pasado imaginario', p: '**If + past perfect, would have + participio**. Imagina un pasado distinto al que ocurrió.',
      tl: [['Lo que pasó', ['Valentina came to Toronto.', 'She joined the debate club.', '']], ['Lo que habría pasado', ["If she **hadn't come**, they **would never have met**.", "If she **hadn't joined**, she **wouldn't have made** so many friends.", '']]]},
    {h: 'Deseos y arrepentimientos', p: '**I wish + pasado**: quieres que el presente sea distinto (I wish I **had** more time). **I wish + could**: I wish I **could** stay. **I wish + past perfect**: te arrepientes del pasado (I wish I **had visited** Niagara). **If only** es igual, pero más intenso.'},
    {tip: 1, h: 'Pista para hispanohablantes', p: '"Ojalá hubiera viajado" = **I wish I had travelled**. Error típico: "If I would have known" → **If I had known**. Would nunca va en la parte del if.'}
  ]},
  practice: [
    {pre: 1, t: 'mc', item: 'c3', kick: 'Comprensión auditiva', listen: 1, say: "If you hadn't come to Toronto, we would never have met.", who: 'K', q: 'What does Maya mean?', o: ['They met because Valentina came to Toronto.', 'They met in Colombia.', "Valentina didn't want to come."], a: 0, m: 'They met because Valentina came to Toronto.', ex: 'El tercer condicional imagina lo contrario de lo que pasó: sí vino, y por eso se conocieron.', cam: 'Formato B2 First · Listening Part 1'},
    {t: 'mc', item: 'c3', kick: 'Tercer condicional', q: "If I hadn't joined the debate club, I ___ so many friends.", o: ["wouldn't have made", "won't make", "didn't make"], a: 0, m: "If I hadn't joined the debate club, I wouldn't have made so many friends.", ex: 'If + past perfect, would have + participio.'},
    {t: 'mc', item: 'wishpp', kick: 'Arrepentimiento', q: "I wish I ___ Niagara Falls in summer. (I didn't go.)", o: ['had visited', 'visited', 'would visit'], a: 0, m: 'I wish I had visited Niagara Falls in summer.', ex: 'Arrepentimiento del pasado: wish + past perfect.'},
    {t: 'mc', item: 'wish', kick: 'Deseo sobre el presente', q: 'I wish I ___ stay longer, but my flight is tomorrow.', o: ['could', 'can', 'will'], a: 0, m: 'I wish I could stay longer.', ex: 'Wish + could para lo que no puedes hacer ahora.'},
    {t: 'kwt', item: 'c3', kick: 'Transformación con palabra clave', lead: "I didn't study, so I failed the test.", key: 'IF', text: "I wouldn't have failed the test ___.", acc: ['if I had studied', "if I'd studied"], m: "I wouldn't have failed the test if I had studied.", ex: 'Tercer condicional: if + past perfect (had studied).', cam: 'Formato B2 First · Use of English Part 4'},
    {t: 'wf', item: 'regret', kick: 'Formación de palabras', stem: 'FORGET', text: 'Her year in Toronto was an ___ experience.', acc: ['unforgettable'], m: 'Her year in Toronto was an unforgettable experience.', ex: 'forget → forgettable → unforgettable (prefijo un-, sufijo -able).', cam: 'Formato B2 First · Use of English Part 3'},
    {t: 'type', item: 'wishpp', kick: 'Traduce al inglés', text: 'Ojalá hubiera traído más ropa de invierno.', acc: ['I wish I had brought more winter clothes', "I wish I'd brought more winter clothes", 'If only I had brought more winter clothes', "If only I'd brought more winter clothes"], m: 'I wish I had brought more winter clothes.', ex: 'Ojalá hubiera + participio = I wish I had + participio.'},
    {t: 'cloze', item: 'ifonly', kick: 'Multiple-choice cloze', text: "If only I ___ more time! There's so much to see.", o: ['had', 'have', 'would have', 'will have'], a: 0, m: 'If only I had more time!', ex: 'If only + pasado para el presente.', cam: 'Formato B2 First · Use of English Part 1'},
    {t: 'dict', item: 'wish', kick: 'Dictado: escucha y escribe', say: 'I wish I could stay longer.', acc: ['I wish I could stay longer'], m: 'I wish I could stay longer.', ex: 'I wish I could = ojalá pudiera.'}
  ],
  mission: {who: 'K', item: 'c3', cam: 'Inspirado en B2 First · Speaking Part 4',
    goal: 'reflexiona con Maya: algo que quisieras haber hecho distinto, un pasado imaginario y un deseo para tu ciudad.',
    persona: "You are Maya, Sam's 17-year-old sister, saying goodbye to a Colombian exchange student and talking about regrets and wishes. The unit practises the third conditional, I wish and if only.",
    re: '\\b(wish|if only|would have|had \\w+)\\b', tip: 'Usa I wish + past perfect o If + had + participio, would have + participio.', ok: 'Maya te entendió perfectamente y usaste muy bien el tercer condicional.',
    turns: [
      {s: 'Is there anything you wish you had done differently this year?', g: 'Same here!', o: [['I wish I had spent less time on my phone.', 2, "Ha! Don't we all?"], ['I wish I spent less time on my phone last year.', 1, 'So you wish you had spent less time on your phone. Same!'], ['I would wish to spend less time on phone.', 1, "Ah, you wish you'd spent less time on your phone. Me too!"]]},
      {s: 'If you had been born in another country, where would you have liked to be born?', g: 'Great choice!', o: [['If I had been born somewhere else, I would have liked to be born in Italy.', 2, 'Italy! Pizza and art, nice choice.'], ['If I was born in Italy, I would liked it.', 1, 'So you would have liked to be born in Italy. Lovely!'], ['I would have born in Italy.', 1, "Ah, you'd have liked to be born in Italy. Great choice!"]]},
      {s: 'What do you wish you could change about your city?', g: 'That would be great.', o: [['I wish there were more bike lanes and green areas.', 2, 'That would make a big difference.'], ['I wish there are more bike lanes.', 1, 'Oh, you wish there were more bike lanes. Me too!'], ['I wish to have more parks in my city.', 1, 'So you wish your city had more parks. Good idea!']]}
    ]},
  cando: ['I can imagine different outcomes in the past with the third conditional.', 'I can express regrets with I wish and if only.', 'I can express wishes about the present.', 'I can reflect on my own decisions in English.'],
  done: 'Reflexionar sobre el pasado con el **tercer condicional** y expresar deseos y arrepentimientos con **I wish** e **if only**.'
});

})(window.CEIBA || require('../data.js'));
