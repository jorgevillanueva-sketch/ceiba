/* Ceiba · B2 · Unidad 1 «If only I had known». Contenido original escrito para Ceiba. Personajes ficticios. */
CEIBA.addUnit({
  id: 'b2-1', level: 'B2', n: 1, title: 'If only I had known', topic: 'Third y mixed conditionals; wish e if only para arrepentimientos',
  ep: 'The missed deadline', place: 'Episodio 1 · Cabina del pódcast universitario, Barranquilla', hero: 'Andrés perdió una beca por un descuido e Isabel lo convierte en tema del pódcast',
  mins: 14, skills: ['E', 'L', 'W', 'M', 'C'],
  people: { I: { name: 'Isabel', g: 'f', color: '#d6457a' }, A: { name: 'Andrés', g: 'm', color: '#2f7fd1' } },
  items: { third: 'third conditional', mixed: 'mixed conditional', wishp: 'wish + past simple (presente)', wishpp: 'wish + past perfect (pasado)', would: 'wish + would (quejas)', regret: 'should have + participio' },
  vocab: ['deadline', 'scholarship', 'application', 'regret', 'blame', 'hindsight', 'make up for', 'second chance', 'reminder', 'procrastinate', 'take for granted', 'turn out'],
  story: [
    ['I', 'Welcome back to Río Abajo. Today my co-host Andrés has a confession to make.', 'Bienvenidos otra vez a Río Abajo. Hoy mi compañero Andrés tiene una confesión que hacer.'],
    ['A', 'Yes... I missed the deadline for the exchange scholarship. By one day.', 'Sí... Se me pasó la fecha límite de la beca de intercambio. Por un día.'],
    ['I', 'Ouch. What happened?', 'Uy. ¿Qué pasó?'],
    ['A', 'I thought it closed on Friday, but it closed on Thursday. If I had read the instructions carefully, I would have sent it on time.', 'Pensé que cerraba el viernes, pero cerraba el jueves. Si hubiera leído bien las instrucciones, la habría enviado a tiempo.'],
    ['I', 'And if you had got it, you\'d be packing for Montreal right now.', 'Y si te la hubieras ganado, estarías empacando para Montreal en este momento.'],
    ['A', 'Exactly. I wish I hadn\'t left everything until the last week. I really should have started earlier.', 'Exacto. Ojalá no lo hubiera dejado todo para la última semana. De verdad debí haber empezado antes.'],
    ['I', 'Our listeners know the feeling. Do you have any advice for them?', 'Nuestros oyentes conocen esa sensación. ¿Tienes algún consejo para ellos?'],
    ['A', 'Set two reminders, not one. And honestly, I wish universities would send a warning email the day before.', 'Pongan dos recordatorios, no uno. Y la verdad, ojalá las universidades mandaran un correo de aviso el día anterior.'],
    ['I', 'Well, the good news is that there\'s another call in March. If only you were as organised as your playlists!', 'Bueno, la buena noticia es que hay otra convocatoria en marzo. ¡Si tan solo fueras tan organizado como tus listas de música!'],
    ['A', 'Ha! Point taken.', '¡Ja! Entendido.']
  ],
  check: [
    { t: 'mc', item: 'third', kick: 'Comprensión auditiva', listen: 3, q: 'Why did Andrés miss the deadline?', o: ['He thought it closed on Friday.', 'His computer broke.', 'He decided not to apply.'], a: 0, m: 'He thought it closed on Friday, but it closed on Thursday.', ex: '"I thought it closed on Friday, but it closed on Thursday."' },
    { t: 'mc', item: 'would', kick: 'Comprensión auditiva', listen: 7, q: 'What does Andrés wish universities did?', o: ['Send a warning email the day before', 'Give more scholarships', 'Accept late applications'], a: 0, m: 'He wishes they would send a warning email the day before.', ex: '"I wish universities would send a warning email the day before."' }
  ],
  grammar: {
    q: '¿Cómo hablo de lo que pudo haber sido y de lo que lamento?',
    cards: [
      { h: 'Third conditional: un pasado imaginario', p: '<b>if + past perfect, would have + participio</b>. <i>If I <b>had read</b> the instructions, I <b>would have sent</b> it on time.</i> (No las leyó; no la envió.) También con <b>could have / might have</b>.' },
      { h: 'Mixed conditionals: pasado y presente cruzados', tl: [['Pasado → presente', 'If you <b>had got</b> it, you<b>\'d be</b> packing now. (condición pasada, resultado presente)'], ['Presente → pasado', 'If I <b>were</b> more organised, I <b>wouldn\'t have missed</b> it. (rasgo presente, resultado pasado)']] },
      { h: 'Wish e if only', tl: [['Presente: wish + past simple', 'I wish I <b>had</b> more time. · If only you <b>were</b> organised.'], ['Pasado: wish + past perfect', 'I wish I <b>hadn\'t left</b> everything until the last week.']], p2: '<b>wish + would</b> = queja sobre lo que otro hace o no hace: <i>I wish they <b>would</b> send reminders.</i> No con uno mismo: <s>I wish I would</s>. Y el arrepentimiento: <b>should have + participio</b> = debí haber... <i>I <b>should have started</b> earlier.</i>' },
      { h: 'Calco del español', p: '<i>Si lo hubiera sabido, te habría llamado</i> → <i>If I <b>had known</b>, I <b>would have called</b> you.</i> Nunca <s>If I would have known</s>: would no va en la parte del if.', tip: true }
    ]
  },
  practice: [
    { t: 'mc', item: 'third', q: 'If we ___ the earlier bus, we wouldn\'t have missed the concert.', o: ['had taken', 'would have taken', 'took'], a: 0, m: 'If we had taken the earlier bus, we wouldn\'t have missed the concert.', ex: 'Parte del if en third conditional: past perfect.' },
    { t: 'mc', item: 'mixed', q: 'If she hadn\'t moved to Bogotá, she ___ in Barranquilla now.', o: ['would still live', 'would have lived', 'will live'], a: 0, m: 'If she hadn\'t moved to Bogotá, she would still live in Barranquilla now.', ex: 'Condición pasada + resultado presente (now) → would + verbo.' },
    { t: 'cloze', item: 'wishp', text: 'I wish I ___ how to play the accordion. Vallenato sounds amazing.', o: ['knew', 'know', 'had known'], a: 0, m: 'I wish I knew how to play the accordion.', ex: 'Deseo sobre el presente → wish + past simple.' },
    { t: 'cloze', item: 'wishpp', text: 'I wish I ___ that comment on social media. Everybody saw it.', o: ['hadn\'t posted', 'didn\'t post', 'wouldn\'t post'], a: 0, m: 'I wish I hadn\'t posted that comment.', ex: 'Arrepentimiento del pasado → wish + past perfect.' },
    { t: 'type', item: 'regret', text: 'I failed the test. I should ___ studied more. (una palabra)', acc: ['have'], m: 'I should have studied more.', ex: 'Should have + participio = debí haber...' },
    { t: 'type', item: 'would', text: 'I wish my neighbours ___ turn down the music at night. (queja, una palabra)', acc: ['would'], m: 'I wish my neighbours would turn down the music at night.', ex: 'Queja sobre otros: wish + would.' },
    { t: 'order', item: 'third', es: 'Si me hubieras avisado, te habría ayudado.', words: ['If', 'you', 'had', 'told', 'me,', 'I', 'would', 'have', 'helped', 'you.'], m: 'If you had told me, I would have helped you.', ex: 'If + had + participio, would have + participio.' },
    { t: 'dict', item: 'wishpp', say: 'I wish I hadn\'t left everything until the last week.', acc: ['I wish I hadn\'t left everything until the last week', 'I wish I had not left everything until the last week'], m: 'I wish I hadn\'t left everything until the last week.', ex: 'Wish + past perfect.' },
    { t: 'read', title: 'Why we remember what we didn\'t do', task: 'Lee el artículo y responde.', text: ['Psychologists who study regret have found an interesting pattern. In the short term, people tend to regret things they did: an angry message, a bad decision. In the long term, however, they are more likely to regret things they didn\'t do: the trip they never took, the course they never started.', 'One explanation is that actions have clear consequences, so we learn from them and move on. Inaction, on the other hand, leaves an open question: what would have happened if I had tried? Our imagination keeps answering that question, and the answers are usually better than reality would have been. The lesson, some researchers suggest, is not to avoid all risks, but to ask ourselves which choice we would regret more in ten years.'], src: 'Texto original escrito para Ceiba a partir de hallazgos divulgados en psicología del arrepentimiento (p. ej., Gilovich y Medvec, 1995).' },
    { t: 'mc', item: 'third', ref: true, q: 'Why do people regret inaction more in the long term?', o: ['Because it leaves an open question that imagination keeps answering.', 'Because actions are always worse.', 'Because they forget what they did.'], a: 0, m: 'Because inaction leaves an open question that our imagination keeps answering.', ex: 'El texto: la inacción deja una pregunta abierta y la imaginación la responde con versiones mejores que la realidad.' },
    { t: 'mc', item: 'mixed', ref: true, q: 'What question do the researchers suggest asking?', o: ['Which choice would I regret more in ten years?', 'What did I do wrong yesterday?', 'How can I avoid all risks?'], a: 0, m: 'Which choice would I regret more in ten years?', ex: 'La recomendación final del texto.' }
  ],
  write: {
    kind: 'artículo de opinión breve', task: 'Una decisión que cambió las cosas', prompt: 'Escribe para el blog del colegio sobre una decisión (tuya, de tu familia o de un personaje histórico) que cambió el rumbo de las cosas. Imagina qué habría pasado si hubiera sido distinta y termina con una reflexión.',
    min: 120, max: 180, check: ['Usé el third conditional para imaginar otro pasado.', 'Usé un mixed conditional (pasado → presente).', 'Usé wish o if only.', 'Terminé con una reflexión o consejo para el lector.'],
    model: 'In 1998 my grandmother made a decision that changed our family. She was offered a job in Caracas, but she decided to stay in Santo Tomás and open a small bakery. If she had accepted that job, my mother would have grown up in Venezuela, and I probably wouldn\'t be writing this in Atlántico today. The bakery was hard work. Sometimes she says she wishes she had travelled more when she was young. But if she hadn\'t stayed, our town wouldn\'t have its favourite pan de queso, and she wouldn\'t know every family on our street. If only we could see where each road leads! Since we can\'t, the best we can do is choose with our values, not only with our fears.'
  },
  chat: {
    who: 'I', item: 'third', goal: 'participa en el pódcast de Isabel: cuenta algo que lamentas y qué habría pasado si hubieras actuado distinto.',
    persona: 'You are Isabel, a warm and witty university student in Barranquilla who hosts a student podcast called Río Abajo.', focus: 'third and mixed conditionals, wish and should have',
    re: '\\b(had [a-z]+), .*would|would have|could have|might have|should have|wish (i|we|they|he|she|you) (had|hadn|were|was|knew|could|would)|if only\\b', tip: 'Usa If I had..., I would have... o I wish I had...',
    turns: [
      { s: 'Tell our listeners about a small mistake you regret.', g: 'We\'ve all been there!', o: [['I wish I had studied more for my maths exam last term.', 2, 'You wish you had studied more. We\'ve all been there!'], ['I wish I studied more for the exam last term.', 1, 'Ah, you wish you had studied more. Totally relatable!'], ['I would study more if I knew.', 1, 'So you wish you had studied more. Relatable!']] },
      { s: 'What would have happened if you had done it differently?', g: 'Interesting!', o: [['If I had studied more, I would have passed with a better grade.', 2, 'You would have passed with a better grade. Makes sense!'], ['If I would have studied, I passed.', 1, 'If you had studied more, you would have passed. Right!'], ['If I studied more, I would pass.', 1, 'So if you had studied more, you would have passed. OK!']] },
      { s: 'And how would your life be different now?', g: 'That\'s a great reflection.', o: [['If I had passed, I would be in the advanced group now.', 2, 'You\'d be in the advanced group now. Great reflection!'], ['If I passed, I am in the advanced group.', 1, 'If you had passed, you\'d be in the advanced group now. I see!'], ['I would have be in the advanced group.', 1, 'You\'d be in the advanced group now. Interesting!']] }
    ]
  },
  cando: ['I can speculate about the past with the third conditional.', 'I can connect past events with present results using mixed conditionals.', 'I can express regrets and wishes with wish, if only and should have.', 'I can follow the argument of a short popular-science article.'],
  now: 'Imaginar pasados alternativos con el <b>third conditional</b>, cruzar tiempos con los <b>mixed conditionals</b> y expresar deseos y arrepentimientos con <b>wish, if only</b> y <b>should have</b>.',
  exam: [
    { t: 'mc', item: 'third', q: 'She ___ the job if she had prepared for the interview.', o: ['would have got', 'would get', 'had got'], a: 0, m: 'She would have got the job if she had prepared for the interview.', ex: 'Resultado del pasado imaginario → would have + participio.' },
    { t: 'cloze', item: 'wishp', text: 'It\'s so hot! I wish we ___ air conditioning in the classroom.', o: ['had', 'have', 'would have had'], a: 0, m: 'I wish we had air conditioning in the classroom.', ex: 'Deseo sobre el presente → past simple.' },
    { t: 'type', item: 'mixed', text: 'If I hadn\'t eaten so late, I ___ feel sick now. (negativo)', acc: ['wouldn\'t', 'would not'], m: 'If I hadn\'t eaten so late, I wouldn\'t feel sick now.', ex: 'Pasado → presente: would(n\'t) + verbo base.' },
    { t: 'order', item: 'regret', es: 'No debiste haberle dicho eso.', words: ['You', 'shouldn\'t', 'have', 'said', 'that', 'to', 'her.'], m: 'You shouldn\'t have said that to her.', ex: 'Shouldn\'t have + participio.' }
  ]
});
