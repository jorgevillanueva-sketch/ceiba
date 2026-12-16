/* Ceiba · A1 · Unidad 1 «Hello, I'm Leo». Contenido original escrito para Ceiba. Personajes ficticios. */
CEIBA.addUnit({
  id: 'a1-1', level: 'A1', n: 1, title: 'Hello, I\'m Leo', topic: 'Verbo to be: saludos, países y edades',
  ep: 'A new student', place: 'Episodio 1 · Colegio en Santo Tomás, Atlántico', hero: 'Leo llega de Jamaica a un colegio del Atlántico',
  mins: 10, skills: ['E', 'L', 'W', 'C'],
  people: { D: { name: 'Daniela', g: 'f', color: '#ec5a42' }, L: { name: 'Leo', g: 'm', color: '#11a3a0' } },
  items: { be: 'am / is / are', neg: 'isn\'t / aren\'t', q: 'Are you...? Is he...?', from: 'I\'m from...', age: 'I\'m 16', hi: 'Nice to meet you' },
  vocab: ['hello', 'name', 'from', 'country', 'Jamaica', 'Colombian', 'student', 'teacher', 'classroom', 'years old', 'nice to meet you', 'friend'],
  story: [
    ['D', 'Hello! Are you the new student?', '¡Hola! ¿Eres el estudiante nuevo?'],
    ['L', 'Yes, I am. My name is Leo.', 'Sí, soy yo. Me llamo Leo.'],
    ['D', 'Nice to meet you, Leo. I\'m Daniela.', 'Mucho gusto, Leo. Yo soy Daniela.'],
    ['L', 'Nice to meet you too. Where are you from?', 'Mucho gusto también. ¿De dónde eres?'],
    ['D', 'I\'m from here, Santo Tomás. Are you from the United States?', 'Soy de aquí, de Santo Tomás. ¿Eres de Estados Unidos?'],
    ['L', 'No, I\'m not. I\'m from Kingston. It\'s the capital of Jamaica.', 'No. Soy de Kingston. Es la capital de Jamaica.'],
    ['D', 'Cool! How old are you?', '¡Qué chévere! ¿Cuántos años tienes?'],
    ['L', 'I\'m sixteen. My sister is fourteen. She isn\'t here today.', 'Tengo dieciséis. Mi hermana tiene catorce. Hoy no está aquí.'],
    ['D', 'We are in the same class! Come with me.', '¡Estamos en la misma clase! Ven conmigo.']
  ],
  check: [
    { t: 'mc', item: 'from', kick: 'Comprensión auditiva', listen: 5, q: 'Where is Leo from?', o: ['Kingston, Jamaica', 'Santo Tomás, Colombia', 'The United States'], a: 0, m: 'Leo is from Kingston, Jamaica.', ex: 'Leo dice: "I\'m from Kingston. It\'s the capital of Jamaica."' },
    { t: 'mc', item: 'age', kick: 'Comprensión auditiva', listen: 7, q: 'How old is Leo\'s sister?', o: ['Fourteen', 'Sixteen', 'Forty'], a: 0, m: 'His sister is fourteen.', ex: '"My sister is fourteen" (14). Ojo: fourteen (14) y forty (40) suenan parecido; en fourteen el acento va al final: four-TEEN.' }
  ],
  grammar: {
    q: '¿Cómo se dice «soy», «eres» y «es» en inglés?',
    cards: [
      { h: 'Un solo verbo: to be', p: 'En español tenemos <b>ser</b> y <b>estar</b>; en inglés las dos ideas son <b>to be</b>. <i>I am a student</i> (soy) · <i>I am in the classroom</i> (estoy).', tl: [['Formas', 'I <b>am</b> · you <b>are</b> · he / she / it <b>is</b> · we / they <b>are</b>'], ['Contracciones', 'I<b>\'m</b> · you<b>\'re</b> · he<b>\'s</b> · she<b>\'s</b> · it<b>\'s</b> · we<b>\'re</b> · they<b>\'re</b>']] },
      { h: 'Negativo y pregunta', p: 'Negativo: agrega <b>not</b>. <i>I\'m not from the US. She isn\'t here.</i>', tl: [['Pregunta', 'El verbo va primero: <b>Are</b> you the new student? <b>Is</b> she Colombian?'], ['Respuesta corta', 'Yes, I <b>am</b>. · No, I\'m <b>not</b>. · Yes, she <b>is</b>. · No, she <b>isn\'t</b>.']] },
      { h: 'La edad: se «es», no se «tiene»', p: 'En español <i>tengo 16 años</i>; en inglés <b>I am 16</b> o <b>I\'m 16 years old</b>. Decir <s>I have 16 years</s> es el error más común de los hispanohablantes.', tip: true }
    ]
  },
  practice: [
    { t: 'mc', item: 'be', q: 'Daniela ___ from Santo Tomás.', o: ['is', 'are', 'am'], a: 0, m: 'Daniela is from Santo Tomás.', ex: 'Daniela = she → is.' },
    { t: 'mc', item: 'be', q: 'Leo and Daniela ___ in the same class.', o: ['are', 'is', 'am'], a: 0, m: 'Leo and Daniela are in the same class.', ex: 'Dos personas = they → are.' },
    { t: 'cloze', item: 'neg', text: 'I\'m from Jamaica. I ___ from the United States.', o: ['\'m not', 'isn\'t', 'aren\'t'], a: 0, m: 'I\'m not from the United States.', ex: 'Con I el negativo es I\'m not (I am not).' },
    { t: 'type', item: 'age', text: 'I ___ fifteen years old.', acc: ['am', '\'m'], m: 'I am fifteen years old.', ex: 'La edad se dice con to be: I am fifteen. Nunca "I have fifteen years".' },
    { t: 'order', item: 'q', es: '¿Eres de Barranquilla?', words: ['Are', 'you', 'from', 'Barranquilla?'], m: 'Are you from Barranquilla?', ex: 'En la pregunta, el verbo to be va antes del sujeto: Are you...?' },
    { t: 'dict', item: 'hi', say: 'Nice to meet you.', acc: ['Nice to meet you', 'Nice to meet you.'], m: 'Nice to meet you.', ex: '«Mucho gusto»: Nice to meet you. La respuesta es Nice to meet you too.' },
    { t: 'read', title: 'A message from Leo', task: 'Lee el mensaje de Leo a su clase nueva y responde.', text: ['Hi, everyone! My name is Leo Campbell. I\'m sixteen years old and I\'m from Kingston, Jamaica. My family is in Colombia for one year. My mum is a teacher and my dad is a nurse.', 'I speak English and a little Spanish. My favourite sport is football and my favourite food is ackee and saltfish. Ackee is a fruit from Jamaica. I\'m happy to be in Santo Tomás!'], src: 'Texto original escrito para Ceiba.' },
    { t: 'mc', item: 'be', ref: true, q: 'What is Leo\'s dad\'s job?', o: ['He\'s a nurse.', 'He\'s a teacher.', 'He\'s a student.'], a: 0, m: 'His dad is a nurse.', ex: 'El texto dice: "my dad is a nurse". La mamá es profesora.' },
    { t: 'mc', item: 'from', ref: true, q: 'What is ackee?', o: ['A fruit from Jamaica', 'A sport', 'A city in Colombia'], a: 0, m: 'Ackee is a fruit from Jamaica.', ex: '"Ackee is a fruit from Jamaica."' }
  ],
  write: {
    kind: 'presentación', task: 'Preséntate a Leo', prompt: 'Escribe un mensaje corto para Leo: tu nombre, tu edad, de dónde eres, tu comida favorita y tu deporte o música favorita.',
    min: 25, max: 60, check: ['Usé I\'m para mi nombre, edad y origen.', 'Dije mi edad con I\'m, no con I have.', 'Usé mayúscula en nombres de personas y lugares.', 'Terminé con un saludo, como See you!'],
    model: 'Hi, Leo! My name is Camila. I\'m fifteen years old and I\'m from Santo Tomás. My favourite food is arroz de lisa and my favourite music is champeta. My brother is in your class. Welcome to Colombia. See you!'
  },
  chat: {
    who: 'L', item: 'be', goal: 'preséntate a Leo: tu nombre, de dónde eres y cuántos años tienes.',
    persona: 'You are Leo, a friendly 16-year-old exchange student from Kingston, Jamaica, at a school in Santo Tomás, Colombia.', focus: 'the verb to be for name, origin and age',
    re: '\\b(i am|i\'m|my name is|am|is)\\b', tip: 'Usa I\'m... (I am) para hablar de ti.',
    turns: [
      { s: 'Hi! I\'m Leo. What\'s your name?', g: 'Nice to meet you!', o: [['My name is Andrés. Nice to meet you.', 2, 'Nice to meet you too, Andrés!'], ['Me name Andrés.', 1, 'Oh, your name is Andrés. Nice to meet you!'], ['Andrés is.', 1, 'So your name is Andrés. Cool!']] },
      { s: 'Where are you from?', g: 'That\'s nice! I want to visit it.', o: [['I\'m from Santo Tomás, in Atlántico.', 2, 'You\'re from Santo Tomás! It\'s a nice town.'], ['I from Santo Tomás.', 1, 'Ah, you\'re from Santo Tomás. Nice!'], ['I is from Santo Tomás.', 1, 'Right, you\'re from Santo Tomás. Cool!']] },
      { s: 'How old are you?', g: 'Cool! We are almost the same age.', o: [['I\'m fifteen years old.', 2, 'You\'re fifteen! I\'m sixteen. Almost the same!'], ['I have fifteen years.', 1, 'Oh, you\'re fifteen years old. I\'m sixteen!'], ['Fifteen years have.', 1, 'So you\'re fifteen. Nice!']] }
    ]
  },
  cando: ['I can greet someone and say my name.', 'I can say where I am from and ask where someone is from.', 'I can say my age correctly in English.', 'I can understand a short introduction from a new classmate.'],
  now: 'Saludar, presentarte y preguntar con el verbo <b>to be</b> (<b>am, is, are</b>), y decir tu edad sin el error <i>I have 16 years</i>.',
  exam: [
    { t: 'mc', item: 'be', q: 'My parents ___ teachers.', o: ['are', 'is', 'am'], a: 0, m: 'My parents are teachers.', ex: 'My parents = they → are.' },
    { t: 'cloze', item: 'q', text: 'A: ___ she your sister? B: Yes, she is.', o: ['Is', 'Are', 'Am'], a: 0, m: 'Is she your sister?', ex: 'She → Is she...?' },
    { t: 'type', item: 'neg', text: 'We are Colombian. We ___ from Peru.', acc: ['are not', 'aren\'t', '\'re not'], m: 'We aren\'t from Peru.', ex: 'Con we: aren\'t (are not).' },
    { t: 'order', item: 'age', es: 'Mi hermano tiene doce años.', words: ['My', 'brother', 'is', 'twelve', 'years', 'old.'], m: 'My brother is twelve years old.', ex: 'La edad: sujeto + is + número + years old.' }
  ]
});
