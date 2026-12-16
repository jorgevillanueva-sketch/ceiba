/* Ceiba · A1 · Unidad 3 «Every day». Contenido original escrito para Ceiba. Personajes ficticios. */
CEIBA.addUnit({
  id: 'a1-3', level: 'A1', n: 3, title: 'Every day', topic: 'Present simple: rutinas, la hora y adverbios de frecuencia',
  ep: 'Early school days', place: 'Episodio 3 · Antes de clase, 6:20 a. m.', hero: 'Leo descubre que el colegio empieza muy temprano',
  mins: 11, skills: ['E', 'L', 'W', 'C'],
  people: { D: { name: 'Daniela', g: 'f', color: '#ec5a42' }, L: { name: 'Leo', g: 'm', color: '#11a3a0' } },
  items: { ps: 'present simple (I get up)', s3: 'he/she gets, goes, has', neg: 'don\'t / doesn\'t', q: 'Do you...? Does she...?', freq: 'always, usually, never', time: 'at six thirty' },
  vocab: ['get up', 'have breakfast', 'go to school', 'start', 'finish', 'have lunch', 'do homework', 'go to bed', 'always', 'usually', 'sometimes', 'never'],
  story: [
    ['L', 'Good morning! Do you always get up so early?', '¡Buenos días! ¿Siempre te levantas tan temprano?'],
    ['D', 'Yes, I do. I get up at five o\'clock. School starts at six thirty.', 'Sí. Me levanto a las cinco. Las clases empiezan a las seis y media.'],
    ['L', 'Wow! In Kingston, my school starts at eight.', '¡Uy! En Kingston mi colegio empieza a las ocho.'],
    ['D', 'Here it\'s very hot at noon, so we start early. We finish at twelve thirty.', 'Aquí hace mucho calor al mediodía, por eso empezamos temprano. Terminamos a las doce y media.'],
    ['L', 'What do you do in the afternoon?', '¿Qué haces por la tarde?'],
    ['D', 'I have lunch with my family and I usually do my homework. My brothers play football. They never do homework!', 'Almuerzo con mi familia y por lo general hago mis tareas. Mis hermanos juegan fútbol. ¡Nunca hacen tareas!'],
    ['L', 'Ha! Does your grandmother work in her shop every day?', '¡Ja! ¿Tu abuela trabaja en su tienda todos los días?'],
    ['D', 'She opens it every day except Sunday. She doesn\'t work on Sundays. She goes to church.', 'La abre todos los días menos el domingo. Los domingos no trabaja. Va a misa.']
  ],
  check: [
    { t: 'mc', item: 'time', kick: 'Comprensión auditiva', listen: 1, q: 'What time does school start?', o: ['At six thirty', 'At five o\'clock', 'At eight o\'clock'], a: 0, m: 'School starts at six thirty.', ex: '"I get up at five o\'clock. School starts at six thirty." Las ocho es el horario de Leo en Kingston.' },
    { t: 'mc', item: 'neg', kick: 'Comprensión auditiva', listen: 7, q: 'When doesn\'t the grandmother work?', o: ['On Sundays', 'On Mondays', 'In the afternoon'], a: 0, m: 'She doesn\'t work on Sundays.', ex: '"She doesn\'t work on Sundays. She goes to church."' }
  ],
  grammar: {
    q: '¿Cómo hablo de lo que hago todos los días?',
    cards: [
      { h: 'Present simple', p: 'Para rutinas y hábitos usamos el verbo en su forma base. Con <b>he, she, it</b> agregamos <b>-s</b>.', tl: [['I / you / we / they', 'I <b>get up</b> at five. · They <b>play</b> football.'], ['he / she / it', 'She <b>opens</b> the shop. · He <b>goes</b> · she <b>has</b> · he <b>watches</b> · she <b>studies</b>']] },
      { h: 'Negativo y pregunta: do / does', tl: [['Negativo', 'I <b>don\'t</b> work. · She <b>doesn\'t</b> work. (no: <s>she doesn\'t works</s>)'], ['Pregunta', '<b>Do</b> you get up early? · <b>Does</b> she work on Sundays? — Yes, she <b>does</b>.']], p2: 'Cuando aparece <b>does</b>, el verbo pierde la -s: <i>Does she <b>go</b>?</i>' },
      { h: 'Frecuencia y hora', p: 'always (100 %) · usually · often · sometimes · never (0 %). Van <b>antes</b> del verbo: <i>I <b>usually</b> do my homework</i>, pero <b>después</b> de be: <i>I\'m <b>always</b> tired</i>. La hora va con <b>at</b>: at five o\'clock, at six thirty.', tip: true }
    ]
  },
  practice: [
    { t: 'mc', item: 's3', q: 'Daniela ___ up at five o\'clock.', o: ['gets', 'get', 'getting'], a: 0, m: 'Daniela gets up at five o\'clock.', ex: 'She → gets (con -s).' },
    { t: 'mc', item: 'q', q: '___ your brothers do homework?', o: ['Do', 'Does', 'Are'], a: 0, m: 'Do your brothers do homework?', ex: 'Your brothers = they → Do.' },
    { t: 'cloze', item: 'neg', text: 'My grandmother ___ on Sundays. She goes to church.', o: ['doesn\'t work', 'don\'t work', 'doesn\'t works'], a: 0, m: 'My grandmother doesn\'t work on Sundays.', ex: 'She → doesn\'t + verbo sin -s: doesn\'t work.' },
    { t: 'cloze', item: 'freq', text: 'I ___ have breakfast. I\'m hungry at school! (0 %)', o: ['never', 'always', 'usually'], a: 0, m: 'I never have breakfast.', ex: 'Never = nunca (0 %).' },
    { t: 'type', item: 's3', text: 'Leo ___ (watch) football on TV every Saturday.', acc: ['watches'], m: 'Leo watches football on TV every Saturday.', ex: 'Verbos terminados en -ch, -sh, -s, -x, -o agregan -es: watches, goes.' },
    { t: 'order', item: 'freq', es: 'Por lo general hago mi tarea por la tarde.', words: ['I', 'usually', 'do', 'my', 'homework', 'in', 'the', 'afternoon.'], m: 'I usually do my homework in the afternoon.', ex: 'El adverbio de frecuencia va antes del verbo principal.' },
    { t: 'dict', item: 'time', say: 'We finish at half past twelve.', acc: ['We finish at half past twelve'], m: 'We finish at half past twelve.', ex: 'Half past twelve = doce y media (también twelve thirty).' },
    { t: 'read', title: 'A day in the life of a fisherman', task: 'Lee sobre Don Efraín, un pescador del río Magdalena, y responde.', text: ['Don Efraín is a fisherman. He lives near the Magdalena River. He gets up at three o\'clock in the morning and goes to the river in his small boat. He usually catches bocachico, a popular fish in the region.', 'At nine o\'clock he sells the fish in the market. In the afternoon he repairs his nets and rests. He never fishes on Sundays. On Sundays he plays dominoes with his friends.'], src: 'Texto original escrito para Ceiba.' },
    { t: 'mc', item: 'time', ref: true, q: 'What time does Don Efraín get up?', o: ['At three o\'clock', 'At nine o\'clock', 'At five o\'clock'], a: 0, m: 'He gets up at three o\'clock.', ex: '"He gets up at three o\'clock in the morning."' },
    { t: 'mc', item: 'ps', ref: true, q: 'What does he do on Sundays?', o: ['He plays dominoes.', 'He fishes on the river.', 'He sells fish.'], a: 0, m: 'He plays dominoes with his friends.', ex: '"He never fishes on Sundays. On Sundays he plays dominoes."' }
  ],
  write: {
    kind: 'rutina', task: 'Tu día normal', prompt: 'Escribe sobre un día normal de colegio: a qué hora te levantas, qué haces por la mañana, por la tarde y por la noche. Usa al menos dos adverbios de frecuencia.',
    min: 35, max: 80, check: ['Usé el present simple para mi rutina.', 'Dije al menos dos horas con at.', 'Usé dos adverbios de frecuencia antes del verbo.', 'Escribí una frase negativa con don\'t.'],
    model: 'On school days I get up at five fifteen. I have a shower and I usually have arepa and coffee for breakfast. School starts at six thirty. In the afternoon I have lunch at home and I sometimes help my mum in the kitchen. I don\'t watch TV on weekdays. I always go to bed at ten.'
  },
  chat: {
    who: 'L', item: 'ps', goal: 'cuéntale a Leo tu rutina: a qué hora te levantas, qué haces por la tarde y qué haces los domingos.',
    persona: 'You are Leo, a 16-year-old exchange student from Jamaica, surprised that school in Colombia starts so early.', focus: 'the present simple and adverbs of frequency for routines',
    re: '\\b(get|gets|go|goes|have|has|do|does|play|plays|watch|watches|help|helps|eat|eats|sleep|sleeps|study|studies|visit|visits|always|usually|often|sometimes|never)\\b', tip: 'Usa el present simple: I get up..., I usually...',
    turns: [
      { s: 'What time do you get up on school days?', g: 'So early! I\'m always tired at that time.', o: [['I get up at five o\'clock.', 2, 'You get up at five! That\'s very early.'], ['I getting up at five.', 1, 'Oh, you get up at five. So early!'], ['I am get up at five.', 1, 'Right, you get up at five. Wow!']] },
      { s: 'What do you do in the afternoon?', g: 'That sounds like a good afternoon.', o: [['I usually do my homework and I play football.', 2, 'You usually do homework and play football. Nice!'], ['I do usually my homework.', 1, 'Ah, you usually do your homework. Good!'], ['Homework and football.', 1, 'So you do homework and play football. Cool!']] },
      { s: 'And what does your family do on Sundays?', g: 'That sounds lovely!', o: [['We usually visit my grandmother.', 2, 'You usually visit your grandmother. Lovely!'], ['We visits my grandmother.', 1, 'Oh, you visit your grandmother. Lovely!'], ['My family always go to grandmother.', 1, 'So your family always goes to your grandmother\'s house. Nice!']] }
    ]
  },
  cando: ['I can describe my daily routine with the present simple.', 'I can say the time of my activities.', 'I can say how often I do things.', 'I can ask a friend about his or her routine.'],
  now: 'Contar tu rutina con el <b>present simple</b>, recordar la <b>-s</b> de he/she, usar <b>do/does</b> y decir con qué frecuencia y a qué hora haces las cosas.',
  exam: [
    { t: 'mc', item: 's3', q: 'My mother ___ to work by bus.', o: ['goes', 'go', 'going'], a: 0, m: 'My mother goes to work by bus.', ex: 'She → goes.' },
    { t: 'cloze', item: 'q', text: 'A: ___ your cousin live in Barranquilla? B: Yes, he does.', o: ['Does', 'Do', 'Is'], a: 0, m: 'Does your cousin live in Barranquilla?', ex: 'He → Does...?' },
    { t: 'type', item: 'neg', text: 'They ___ (not / eat) meat. They\'re vegetarian.', acc: ['don\'t eat', 'do not eat'], m: 'They don\'t eat meat.', ex: 'They → don\'t + verbo.' },
    { t: 'order', item: 'freq', es: 'Ella nunca llega tarde al colegio.', words: ['She', 'is', 'never', 'late', 'for', 'school.'], m: 'She is never late for school.', ex: 'Con el verbo be, el adverbio va después: is never late.' }
  ]
});
