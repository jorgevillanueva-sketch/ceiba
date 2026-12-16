/* Ceiba · B2 · Unidad 2 «Who said that?». Contenido original escrito para Ceiba. Personajes ficticios. */
CEIBA.addUnit({
  id: 'b2-2', level: 'B2', n: 2, title: 'Who said that?', topic: 'Reported speech y verbos de reporte: verificar noticias falsas',
  ep: 'The viral voice note', place: 'Episodio 2 · Pódcast Río Abajo, edición especial', hero: 'Isabel y Andrés verifican un audio viral sobre el colegio',
  mins: 14, skills: ['E', 'L', 'W', 'M', 'C'],
  people: { I: { name: 'Isabel', g: 'f', color: '#d6457a' }, A: { name: 'Andrés', g: 'm', color: '#2f7fd1' } },
  items: { back: 'cambio de tiempos (backshift)', said: 'say vs. tell', q: 'preguntas reportadas', verbs: 'claim, deny, admit, warn', ref: 'cambios de tiempo y lugar', media: 'verificar información' },
  vocab: ['viral', 'source', 'claim', 'deny', 'confirm', 'rumour', 'fact-check', 'evidence', 'headline', 'misleading', 'official statement', 'spread'],
  story: [
    ['A', 'Have you heard the voice note everyone is sharing? A woman says the school year will end two weeks early.', '¿Oíste el audio que todo el mundo está compartiendo? Una señora dice que el año escolar va a terminar dos semanas antes.'],
    ['I', 'I have. Let\'s fact-check it live. What exactly did she say?', 'Sí. Verifiquémoslo en vivo. ¿Qué dijo exactamente?'],
    ['A', 'She said that the Ministry had sent a secret letter and that classes would finish in October.', 'Dijo que el Ministerio había enviado una carta secreta y que las clases terminarían en octubre.'],
    ['I', 'A secret letter? That\'s already a red flag. Did she say who she was?', '¿Una carta secreta? Esa ya es una señal de alerta. ¿Dijo quién era?'],
    ['A', 'No. She just told people to share it before it was deleted.', 'No. Solo le dijo a la gente que lo compartiera antes de que lo borraran.'],
    ['I', 'Classic. So I called the Education Secretary\'s office this morning. They denied sending any letter.', 'Clásico. Así que esta mañana llamé a la Secretaría de Educación. Negaron haber enviado cualquier carta.'],
    ['A', 'What else did they tell you?', '¿Qué más te dijeron?'],
    ['I', 'They explained that the school calendar had been published in January, and they warned parents not to trust anonymous messages.', 'Explicaron que el calendario escolar se había publicado en enero y advirtieron a los padres que no confiaran en mensajes anónimos.'],
    ['A', 'And my cousin admitted that he had forwarded it to three groups without checking.', 'Y mi primo admitió que lo había reenviado a tres grupos sin verificarlo.'],
    ['I', 'Like half the country! Lesson of the day: if it makes you angry or scared, check it before you share it.', '¡Como medio país! Lección del día: si te da rabia o miedo, verifícalo antes de compartirlo.']
  ],
  check: [
    { t: 'mc', item: 'back', kick: 'Comprensión auditiva', listen: 2, q: 'According to the voice note, when would classes finish?', o: ['In October', 'In January', 'Two weeks later than usual'], a: 0, m: 'She said that classes would finish in October.', ex: '"She said that... classes would finish in October."' },
    { t: 'mc', item: 'verbs', kick: 'Comprensión auditiva', listen: 5, q: 'What did the Education Secretary\'s office do?', o: ['They denied sending any letter.', 'They confirmed the letter.', 'They didn\'t answer.'], a: 0, m: 'They denied sending any letter.', ex: '"They denied sending any letter."' }
  ],
  grammar: {
    q: '¿Cómo cuento lo que otra persona dijo?',
    cards: [
      { h: 'Un paso atrás en el tiempo', p: 'Con un verbo de reporte en pasado (said, told), el tiempo original suele retroceder:', tl: [['Directo', '"Classes <b>will</b> finish." · "The Ministry <b>has sent</b> a letter." · "I <b>am</b> worried."'], ['Reportado', 'She said classes <b>would</b> finish. · ...the Ministry <b>had sent</b> a letter. · ...she <b>was</b> worried.']], p2: 'También cambian palabras de tiempo y lugar: today → <b>that day</b>, tomorrow → <b>the next day</b>, here → <b>there</b>, this → <b>that</b>. Si lo dicho sigue siendo cierto, se puede no retroceder: <i>She said the calendar <b>is</b> online.</i>' },
      { h: 'Say y tell; preguntas', tl: [['say / tell', 'She <b>said</b> (that)... · She <b>told me</b> (that)... (tell necesita persona)'], ['Preguntas', '"Who are you?" → She asked who <b>I was</b>. · "Is it true?" → He asked <b>if</b> it <b>was</b> true. (orden de afirmación, sin do)']] },
      { h: 'Verbos de reporte con matiz', p: '<b>claim</b> (afirmar sin pruebas) · <b>deny + -ing</b> (They denied sending it) · <b>admit + -ing / that</b> · <b>warn</b> sb <b>(not) to</b> · <b>explain that</b> · <b>tell sb to</b> · <b>advise sb to</b>. Elegir bien el verbo es leer críticamente: «claimed» no es lo mismo que «confirmed».', tip: true }
    ]
  },
  practice: [
    { t: 'mc', item: 'back', q: '"I\'m tired." → She said she ___ tired.', o: ['was', 'is being', 'has been'], a: 0, m: 'She said she was tired.', ex: 'am → was.' },
    { t: 'mc', item: 'said', q: 'He ___ me that the bus was late.', o: ['told', 'said', 'spoke'], a: 0, m: 'He told me that the bus was late.', ex: 'Con persona (me) → told.' },
    { t: 'cloze', item: 'q', text: '"Where do you live?" → The journalist asked me where ___.', o: ['I lived', 'did I live', 'do I live'], a: 0, m: 'The journalist asked me where I lived.', ex: 'Pregunta reportada: orden de afirmación y retroceso: where I lived.' },
    { t: 'cloze', item: 'verbs', text: 'The politician ___ taking the money, but the video showed the opposite.', o: ['denied', 'admitted to', 'told'], a: 0, m: 'The politician denied taking the money.', ex: 'Negar → deny + -ing.' },
    { t: 'type', item: 'back', text: '"We will publish the results tomorrow." → They said they ___ publish the results the next day.', acc: ['would'], m: 'They said they would publish the results the next day.', ex: 'will → would; tomorrow → the next day.' },
    { t: 'type', item: 'q', text: '"Is the news true?" → She asked ___ the news was true.', acc: ['if', 'whether'], m: 'She asked if the news was true.', ex: 'Preguntas de sí/no: if o whether.' },
    { t: 'order', item: 'verbs', es: 'Nos advirtieron que no compartiéramos el audio.', words: ['They', 'warned', 'us', 'not', 'to', 'share', 'the', 'voice', 'note.'], m: 'They warned us not to share the voice note.', ex: 'warn + persona + not to + verbo.' },
    { t: 'dict', item: 'ref', say: 'She said that the letter had been sent the day before.', acc: ['She said that the letter had been sent the day before', 'She said the letter had been sent the day before'], m: 'She said that the letter had been sent the day before.', ex: 'yesterday → the day before; was sent → had been sent.' },
    { t: 'read', title: 'Five questions before you share', task: 'Lee la guía y responde.', text: ['False information spreads faster when it makes us feel strong emotions such as fear or anger. Before you forward a message, ask yourself five questions. Who is the source, and can I find their name? When was it published? Do other reliable media report the same thing? Does the headline match the content? Is the image really from this event?', 'Fact-checkers recommend searching for key words of the claim together with the word "false" or "hoax", and doing a reverse image search to see where a photo first appeared. Remember that a message saying "share before they delete it" is designed to stop you from thinking. Official institutions do not usually announce important decisions through anonymous voice notes.'], src: 'Texto original escrito para Ceiba a partir de recomendaciones públicas de alfabetización mediática.' },
    { t: 'mc', item: 'media', ref: true, q: 'Why does a message say "share before they delete it"?', o: ['To stop you from thinking critically.', 'Because the government asks for it.', 'To protect the source.'], a: 0, m: 'It is designed to stop you from thinking.', ex: '"A message saying share before they delete it is designed to stop you from thinking."' },
    { t: 'mc', item: 'media', ref: true, q: 'What can a reverse image search show?', o: ['Where a photo first appeared', 'Who forwarded a message', 'The real headline'], a: 0, m: 'It shows where a photo first appeared.', ex: '"...a reverse image search to see where a photo first appeared."' }
  ],
  write: {
    kind: 'noticia de verificación', task: 'Verifica un rumor', prompt: 'Escribe una nota corta para el periódico escolar sobre un rumor (real o inventado) que circuló en tu comunidad: qué decía, quién lo difundió, qué respondieron las fuentes oficiales y qué recomiendas. Usa reported speech y al menos tres verbos de reporte distintos.',
    min: 120, max: 180, check: ['Reporté lo que dijo el rumor con cambio de tiempos.', 'Usé al menos tres verbos de reporte: claim, deny, admit, warn, explain...', 'Reporté una pregunta con if o una palabra interrogativa.', 'Cerré con una recomendación para los lectores.'],
    model: 'Last week a message spread quickly among parents in our town. It claimed that the school canteen would close because the food was dangerous. The message said that several students had been taken to hospital. Many parents asked whether the information was true. When we contacted the principal, she denied that any student had been ill and explained that the canteen had passed an inspection the month before. She also warned families not to trust anonymous messages. Later, the person who started the rumour admitted that he had misunderstood a conversation. Rumours like this one can hurt real people: the cooks told us that some neighbours had stopped greeting them. Our advice: before you forward something, check who said it and ask the institution directly. It only takes two minutes.'
  },
  chat: {
    who: 'A', item: 'back', goal: 'cuéntale a Andrés un rumor o noticia que oíste: qué decía, quién lo dijo y qué preguntaste para verificarlo.',
    persona: 'You are Andrés, a curious university student in Barranquilla who co-hosts a student podcast about media literacy.', focus: 'reported speech and reporting verbs',
    re: '\\b(said|told|asked|claimed|denied|admitted|warned|explained|announced) (that |me |us |him |her |them |if |whether |where |who |when |why |what )?', tip: 'Reporta: He said that..., She told me that..., They asked if...',
    turns: [
      { s: 'Have you heard any rumour recently? What did it say?', g: 'Wow, people share everything!', o: [['My aunt said that a famous singer was coming to our town.', 2, 'Your aunt said a famous singer was coming. Exciting, but suspicious!'], ['My aunt said a singer is come to our town.', 1, 'Ah, she said that a singer was coming to your town. Interesting!'], ['My aunt told that a singer comes.', 1, 'Your aunt said that a singer was coming. Hmm!']] },
      { s: 'Did you ask anybody about it?', g: 'Smart move!', o: [['Yes, I asked my teacher if it was true.', 2, 'You asked your teacher if it was true. Smart!'], ['I asked my teacher is it true.', 1, 'You asked your teacher if it was true. Smart move!'], ['I asked to my teacher if true.', 1, 'So you asked your teacher if it was true. Good!']] },
      { s: 'And what did the official sources say?', g: 'Classic fake news!', o: [['The mayor\'s office denied that the concert was planned.', 2, 'They denied it. Classic fake news!'], ['The mayor\'s office denied to plan the concert.', 1, 'They denied planning the concert. I see!'], ['They said me that it is false.', 1, 'They told you it was false. Good to know!']] }
    ]
  },
  cando: ['I can report what other people said, asked and ordered.', 'I can choose reporting verbs that show attitude and certainty.', 'I can evaluate the reliability of a piece of information.', 'I can write a short fact-checking news item.'],
  now: 'Reportar lo que otros dicen con <b>reported speech</b> (cambio de tiempos, preguntas, say/tell) y verbos con matiz como <b>claim, deny, admit, warn</b>, para leer y verificar noticias.',
  exam: [
    { t: 'mc', item: 'back', q: '"I have finished my project." → She said she ___ her project.', o: ['had finished', 'has finished', 'finished already'], a: 0, m: 'She said she had finished her project.', ex: 'Present perfect → past perfect.' },
    { t: 'cloze', item: 'q', text: '"What time does the shop open?" → He asked me what time the shop ___.', o: ['opened', 'did open', 'does open'], a: 0, m: 'He asked me what time the shop opened.', ex: 'Pregunta reportada: sin do y con retroceso.' },
    { t: 'type', item: 'verbs', text: 'He admitted ___ (break) the window. (escribe la forma correcta)', acc: ['breaking', 'having broken'], m: 'He admitted breaking the window.', ex: 'Admit + -ing.' },
    { t: 'order', item: 'said', es: 'Me dijo que lo esperara en la entrada.', words: ['She', 'told', 'me', 'to', 'wait', 'for', 'her', 'at', 'the', 'entrance.'], m: 'She told me to wait for her at the entrance.', ex: 'Órdenes: tell + persona + to + verbo.' }
  ]
});
