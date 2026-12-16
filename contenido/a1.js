/* Ceiba · Nivel A1 (usuario básico, acceso). Contenido original escrito para Ceiba. */
(function (C) {
C.level({id: 'A1', name: 'Principiante', cefr: 'A1 · Acceso', mec: 'Principiante (A1), grados 1.° a 3.°', exam: 'Saber 11 (partes 1 a 3)', scale: 100,
  desc: 'Tus primeros pasos: te presentas, hablas de tu familia, tu rutina y tu ciudad.', tr: 'show'});

/* ---------- A1.1 ---------- */
C.unit({id: 'a1u1', level: 'A1', title: 'Hello, Ama!', sub: 'Verbo to be, pronombres y posesivos', mins: 10,
  hero: 'Valentina conoce a Ama por videollamada', scene: 'Episodio 1 · Videollamada, Pereira y Accra', ep: 'Valentina meets Ama',
  items: {be: 'am / is / are', age: "I'm fifteen", from: "I'm from...", my: 'my / your', q: 'Where are you from?', nice: 'Nice to meet you'},
  story: [
    ['A', 'Hello! Are you Valentina?', '¡Hola! ¿Eres Valentina?'],
    ['V', 'Yes, I am! Hi, Ama. Nice to meet you.', '¡Sí! Hola, Ama. Mucho gusto.'],
    ['A', "Nice to meet you too. I'm from Ghana. I'm fifteen.", 'Mucho gusto también. Soy de Ghana. Tengo quince años.'],
    ['V', "I'm from Colombia. My city is Pereira.", 'Yo soy de Colombia. Mi ciudad es Pereira.'],
    ['A', 'How old are you?', '¿Cuántos años tienes?'],
    ['V', "I'm sixteen. My brother Tomás is twelve.", 'Tengo dieciséis. Mi hermano Tomás tiene doce.'],
    ['A', 'Is he a student?', '¿Él es estudiante?'],
    ['V', 'Yes, he is. We are students at the same school.', 'Sí. Somos estudiantes del mismo colegio.']
  ],
  grammar: {q: '¿Por qué Ama dice "I\'m fifteen" y no "I have fifteen"?', cards: [
    {h: 'El verbo to be: am, is, are', p: 'Significa **ser** y también **estar**. Casi siempre se contrae al hablar.',
      tl: [['Afirmativo', ["I **am** (I'm) from Colombia.", "He / She **is** (he's / she's) twelve.", "We / You / They **are** (we're) students."]], ['Pregunta y negativo', ['**Are** you Valentina?', '**Is** he a student?', "I'm **not** from Canada. He **isn't** fifteen."]]]},
    {tip: 1, h: 'Pista para hispanohablantes', p: 'La edad se dice con to be: **I\'m fifteen** (o I\'m fifteen years old). "I have fifteen years" es un error muy común porque en español decimos "tengo quince años".'},
    {h: 'Posesivos', p: '**my** (mi), **your** (tu), **his** (su, de él), **her** (su, de ella), **our** (nuestro), **their** (su, de ellos).\nMy city is Pereira. Her name is Ama.'}
  ]},
  practice: [
    {pre: 1, t: 'mc', item: 'from', kick: 'Comprensión auditiva', listen: 1, say: "Nice to meet you too. I'm from Ghana. I'm fifteen.", who: 'A', q: 'Where is Ama from?', o: ['Ghana.', 'Colombia.', 'Canada.'], a: 0, m: "She's from Ghana.", ex: 'Ama dice: "I\'m from Ghana." Be from = ser de.', cam: 'Formato Saber 11 · comprensión de diálogo corto'},
    {t: 'mc', item: 'be', kick: 'Elige la forma de to be', q: 'My brother ___ twelve.', o: ['is', 'are', 'am'], a: 0, m: 'My brother is twelve.', ex: 'He / she / it (my brother = he) va con is.'},
    {t: 'type', item: 'age', kick: 'Traduce al inglés', text: 'Tengo quince años.', acc: ['I am fifteen', 'I am fifteen years old', 'I am 15', 'I am 15 years old'], m: "I'm fifteen.", ex: 'La edad va con to be: I\'m fifteen. Nunca "I have fifteen".'},
    {t: 'order', item: 'q', kick: 'Ordena la pregunta', es: '¿De dónde eres?', words: ['Where', 'are', 'you', 'from?'], m: 'Where are you from?', ex: 'Where + are + you + from? La preposición from va al final.'},
    {t: 'mc', item: 'be', kick: 'Lee el aviso', notice: 'WELCOME, NEW STUDENTS!\nClassroom 4 is on the second floor.', q: 'Where is Classroom 4?', o: ['On the second floor.', 'In the garden.', 'Next to the gym.'], a: 0, m: 'Classroom 4 is on the second floor.', ex: 'El aviso dice "on the second floor": en el segundo piso.', cam: 'Formato Saber 11 · Parte 1 (avisos)'},
    {t: 'type', item: 'my', kick: 'Escribe una palabra', text: 'Hi! ___ name is Tomás. I\'m twelve.', acc: ['my'], m: "Hi! My name is Tomás. I'm twelve.", ex: 'My = mi. Tomás habla de sí mismo: my name.'},
    {t: 'dict', item: 'nice', kick: 'Dictado: escucha y escribe', say: 'Nice to meet you.', acc: ['Nice to meet you'], m: 'Nice to meet you.', ex: 'Nice to meet you = mucho gusto.'},
    {t: 'mc', item: 'be', kick: 'Elige la forma de to be', q: 'Valentina and Tomás ___ students.', o: ['is', 'are', 'am'], a: 1, m: 'Valentina and Tomás are students.', ex: 'Dos personas = they: they are.'}
  ],
  mission: {who: 'A', item: 'be', cam: 'Inspirado en Saber 11 · conversación corta',
    goal: 'preséntate a Ama: tu nombre, de dónde eres y cuántos años tienes.',
    persona: 'You are Ama, a friendly 15-year-old girl from Accra, Ghana, on a video call with a new Colombian pen pal. The unit practises the verb to be and introductions.',
    re: '\\b(my name is|i am|he is|she is|we are)\\b', tip: 'Usa el verbo to be: My name is... / I\'m from... / I\'m sixteen.', ok: 'Ama te entendió perfectamente y usaste bien el verbo to be.',
    turns: [
      {s: "Hi! What's your name?", g: 'Nice to meet you!', o: [['My name is Laura.', 2, 'Hi, Laura! Nice to meet you.'], ['I name is Laura.', 1, 'Oh, your name is Laura. Nice to meet you!'], ['I have Laura.', 0, "Sorry? What's your name?"]]},
      {s: 'Where are you from?', g: "Wow, that's a beautiful country!", o: [["I'm from Colombia.", 2, "Colombia! That's great."], ['I from Colombia.', 1, "Oh, you're from Colombia. Cool!"], ['I am of Colombia.', 1, "Ah, you're from Colombia. Nice!"]]},
      {s: 'How old are you?', g: "Cool! I'm fifteen.", o: [["I'm sixteen.", 2, "Cool! I'm fifteen."], ['I have sixteen years.', 1, "Oh, you're sixteen. I'm fifteen!"], ["I'm sixteen years.", 1, "Ah, you're sixteen years old. Nice!"]]}
    ]},
  cando: ['I can say hello and introduce myself.', 'I can say where I am from and how old I am.', 'I can ask simple questions like "Where are you from?"', 'I can avoid the mistake "I have fifteen years".'],
  done: 'Saludar, presentarte y dar tus datos básicos con el verbo **to be** (am, is, are) y los posesivos **my, your, his, her**.'
});

/* ---------- A1.2 ---------- */
C.unit({id: 'a1u2', level: 'A1', title: 'Meet my family', sub: "Have got, posesivo 's, this / these", mins: 11,
  hero: 'Tomás le muestra a Ama las fotos de su familia', scene: 'Episodio 2 · Fotos en el celular', ep: 'This is my family',
  items: {hg: 'have got / has got', this: 'this / these', poss: "posesivo 's", her: 'his / her', fam: 'la familia'},
  story: [
    ['T', 'Look, Ama! This is my family.', '¡Mira, Ama! Esta es mi familia.'],
    ['A', 'Oh, nice! Who is this?', '¡Qué bien! ¿Quién es ella?'],
    ['T', "This is my mum. Her name is Luz. She's a nurse.", 'Esta es mi mamá. Se llama Luz. Es enfermera.'],
    ['A', 'And who are these people?', '¿Y quiénes son estas personas?'],
    ['T', "These are my grandparents. They've got a small coffee farm.", 'Estos son mis abuelos. Tienen una pequeña finca cafetera.'],
    ['V', "And this is our dog, Coco! He's got very big ears.", '¡Y este es nuestro perro, Coco! Tiene las orejas muy grandes.'],
    ['A', "Ha! I haven't got a dog, but I've got two cats.", '¡Ja! Yo no tengo perro, pero tengo dos gatos.']
  ],
  grammar: {q: '¿Cómo dice Tomás que sus abuelos "tienen" una finca?', cards: [
    {h: 'have got / has got = tener', p: 'Se usa para posesiones, familia y aspecto físico. Con he, she, it cambia a **has got**.',
      tl: [['Afirmativo', ["I / you / we / they **have got** ('ve got)", "He / she / it **has got** ('s got)", "They've got a farm."]], ['Negativo y pregunta', ["I **haven't got** a dog.", "She **hasn't got** a car.", '**Have** you **got** a pet?']]]},
    {h: "El posesivo 's", p: '"El perro de Tomás" se dice al revés: **Tomás\'s dog**. "La finca de mis abuelos": **my grandparents\' farm**.'},
    {tip: 1, h: 'Pista para hispanohablantes', p: 'En español "su" sirve para todos. En inglés eliges: **his** (de él) o **her** (de ella). Luz es mujer: **her** name. Coco es macho: **his** ears.'},
    {h: 'this / these, that / those', p: '**this** (este, esta) y **these** (estos) para lo cercano. **that** (ese) y **those** (esos) para lo lejano.'}
  ]},
  practice: [
    {pre: 1, t: 'mc', item: 'fam', kick: 'Comprensión auditiva', listen: 1, say: "This is my mum. Her name is Luz. She's a nurse.", who: 'T', q: "What is Luz's job?", o: ["She's a nurse.", "She's a teacher.", "She's a farmer."], a: 0, m: "Luz is a nurse.", ex: 'Tomás dice: "She\'s a nurse": es enfermera.'},
    {t: 'mc', item: 'hg', kick: 'Elige la forma correcta', q: 'My grandparents ___ a coffee farm.', o: ['have got', 'has got', 'is got'], a: 0, m: 'My grandparents have got a coffee farm.', ex: 'My grandparents = they, y they va con have got.'},
    {t: 'mc', item: 'hg', kick: 'Elige la forma correcta', q: 'Coco ___ very big ears.', o: ['has got', 'have got', 'is'], a: 0, m: 'Coco has got very big ears.', ex: 'Coco = he (o it): has got.'},
    {t: 'type', item: 'poss', kick: 'Traduce al inglés', text: 'El perro de Tomás.', acc: ["Tomás's dog", "Tomas's dog", "Tomás' dog"], m: "Tomás's dog.", ex: "Primero el dueño y luego la cosa: Tomás's dog."},
    {t: 'mc', item: 'her', kick: 'his o her', q: 'Valentina is my sister. ___ favourite colour is green.', o: ['Her', 'His', 'She'], a: 0, m: 'Valentina is my sister. Her favourite colour is green.', ex: 'De ella = her. She es "ella" como sujeto, no posesivo.'},
    {t: 'order', item: 'this', kick: 'Ordena la frase', es: 'Estos son mis abuelos.', words: ['These', 'are', 'my', 'grandparents.'], m: 'These are my grandparents.', ex: 'These (plural) va con are.'},
    {t: 'type', item: 'hg', kick: 'Escribe una palabra', text: '___ you got any brothers or sisters?', acc: ['have'], m: 'Have you got any brothers or sisters?', ex: 'Pregunta con have got: Have + you + got...?'},
    {t: 'dict', item: 'hg', kick: 'Dictado: escucha y escribe', say: "She's got long black hair.", acc: ['She has got long black hair'], m: "She's got long black hair.", ex: "She's got = she has got. El adjetivo va antes del sustantivo: long black hair."}
  ],
  mission: {who: 'A', item: 'hg', cam: 'Inspirado en A2 Key · Speaking Part 1',
    goal: 'cuéntale a Ama sobre tu familia: hermanos, el nombre de alguien y si tienes mascota.',
    persona: 'You are Ama, a friendly 15-year-old girl from Ghana, chatting with a Colombian pen pal about families. The unit practises have got, possessive \'s and his/her.',
    re: '\\b(have got|has got|have not got|has not got|her name|his name|i have|we have)\\b', tip: 'Usa have got / has got, y his o her para "su".', ok: 'Ama te entendió perfectamente y usaste bien have got.',
    turns: [
      {s: 'Have you got any brothers or sisters?', g: "Nice! I've got one sister.", o: [["Yes, I've got one brother.", 2, "One brother! That's nice."], ['Yes, I has got one brother.', 1, "Oh, you've got one brother. Cool!"], ['Yes, I am one brother.', 0, "Sorry, I don't understand. Have you got a brother?"]]},
      {s: "What's your mum's name?", g: "That's a lovely name.", o: [['Her name is Ana.', 2, 'Ana is a beautiful name.'], ['His name is Ana.', 1, 'Oh, her name is Ana. Beautiful!'], ['She name is Ana.', 1, 'Ah, her name is Ana. Nice!']]},
      {s: 'Have you got a pet?', g: 'Pets are great!', o: [["Yes, I've got a cat. Her name is Luna.", 2, 'A cat! I love cats.'], ["No, I haven't got a pet.", 2, "That's OK. Pets are a lot of work!"], ['Yes, I have a dog his name Max.', 1, "Oh, you've got a dog and his name is Max. Cool!"]]}
    ]},
  cando: ['I can talk about the members of my family.', 'I can say what people have got.', 'I can use this and these to show people and things.', 'I can choose his or her correctly.'],
  done: "Presentar a tu familia con **have got**, **this / these** y el posesivo **'s**, y distinguir **his** de **her**."
});

/* ---------- A1.3 ---------- */
C.unit({id: 'a1u3', level: 'A1', title: 'A day in Pereira', sub: 'Present simple, frecuencia y la hora', mins: 12,
  hero: 'Valentina le cuenta a Ama su rutina', scene: 'Episodio 3 · Mensajes de voz', ep: 'A school day',
  items: {ps: 'present simple', s3: '-s con he / she', do: 'do / does', freq: 'always, usually, never', time: 'la hora'},
  story: [
    ['A', 'What do you do on a school day?', '¿Qué haces en un día de colegio?'],
    ['V', 'I get up at half past five. School starts at six thirty.', 'Me levanto a las cinco y media. El colegio empieza a las seis y media.'],
    ['A', "Wow, that's early! Do you walk to school?", '¡Uy, qué temprano! ¿Caminas al colegio?'],
    ['V', "No, I don't. I usually take the bus. Tomás always walks with his friends.", 'No. Normalmente tomo el bus. Tomás siempre camina con sus amigos.'],
    ['A', 'What time does school finish?', '¿A qué hora termina el colegio?'],
    ['V', 'It finishes at half past twelve. In the afternoon I do my homework and I sometimes play volleyball.', 'Termina a las doce y media. En la tarde hago las tareas y a veces juego voleibol.'],
    ['A', 'I never play volleyball, but I often play football.', 'Yo nunca juego voleibol, pero juego fútbol a menudo.']
  ],
  grammar: {q: '¿Por qué Valentina dice "Tomás always walks" con -s?', cards: [
    {h: 'Present simple: hábitos y rutinas', p: 'Con **he, she, it** el verbo lleva **-s**: walk → walks, go → goes, study → studies.',
      tl: [['Afirmativo', ['I **take** the bus.', 'Tomás **walks** to school.', 'School **finishes** at 12:30.']], ['Negativo y pregunta', ["I **don't** walk. He **doesn't** walk.", '**Do** you walk to school?', 'What time **does** school finish?']]],
      foot: 'En negativo y en preguntas la -s se va al auxiliar: does / doesn\'t, y el verbo queda sin -s.'},
    {tip: 1, h: 'Pista para hispanohablantes', p: 'La -s de tercera persona es el error más frecuente en A1: "She **plays**", no "She play". En español el verbo también cambia (ella juega), así que piensa: ¿es he, she o it? Entonces -s.'},
    {h: 'Frecuencia y hora', p: '**always** (siempre) > **usually** (normalmente) > **often** (a menudo) > **sometimes** (a veces) > **never** (nunca). Van antes del verbo: I **usually** take the bus. Pero después de be: I\'m **always** tired.\nLa hora: 5:30 = **half past five**; 6:45 = **a quarter to seven**; 7:15 = **a quarter past seven**.'}
  ]},
  practice: [
    {pre: 1, t: 'mc', item: 'time', kick: 'Comprensión auditiva', listen: 1, say: 'I get up at half past five. School starts at six thirty.', who: 'V', q: 'What time does Valentina get up?', o: ['At 5:30.', 'At 6:30.', 'At 5:15.'], a: 0, m: 'She gets up at half past five.', ex: 'Half past five = cinco y media (5:30).'},
    {t: 'mc', item: 's3', kick: 'Elige el verbo', q: 'Tomás ___ to school with his friends.', o: ['walks', 'walk', 'walking'], a: 0, m: 'Tomás walks to school with his friends.', ex: 'Tomás = he: el verbo lleva -s (walks).'},
    {t: 'mc', item: 'do', kick: 'Elige el auxiliar', q: '___ your school finish at half past twelve?', o: ['Does', 'Do', 'Is'], a: 0, m: 'Does your school finish at half past twelve?', ex: 'Your school = it, así que la pregunta usa does.'},
    {t: 'type', item: 'do', kick: 'Traduce al inglés', text: 'Ella no juega voleibol.', acc: ["She doesn't play volleyball", 'She does not play volleyball'], m: "She doesn't play volleyball.", ex: "Negativo con she: doesn't + verbo sin -s (play)."},
    {t: 'order', item: 'freq', kick: 'Ordena la frase', es: 'Normalmente tomo el bus.', words: ['I', 'usually', 'take', 'the', 'bus.'], m: 'I usually take the bus.', ex: 'El adverbio de frecuencia va antes del verbo principal.'},
    {t: 'mc', item: 'freq', kick: '¿Cuál es correcta?', q: 'Choose the correct sentence.', o: ["I'm always tired on Mondays.", 'I always am tired on Mondays.', "Always I'm tired on Mondays."], a: 0, m: "I'm always tired on Mondays.", ex: 'Con el verbo be, el adverbio va después: I\'m always...'},
    {t: 'mc', item: 'time', kick: 'Di la hora', q: 'Son las siete menos cuarto. In English:', o: ["It's a quarter to seven.", "It's seven less quarter.", "It's a quarter past seven."], a: 0, m: "It's a quarter to seven.", ex: 'Menos cuarto = a quarter to. Y cuarto = a quarter past.'},
    {t: 'dict', item: 's3', kick: 'Dictado: escucha y escribe', say: 'He never eats breakfast.', acc: ['He never eats breakfast'], m: 'He never eats breakfast.', ex: 'He + eats (con -s). Never va antes del verbo.'}
  ],
  mission: {who: 'A', item: 'ps', cam: 'Inspirado en A2 Key · Speaking Part 1',
    goal: 'cuéntale a Ama tu rutina: a qué hora te levantas, cómo vas al colegio y qué haces en la tarde.',
    persona: 'You are Ama, a friendly 15-year-old girl from Ghana, chatting with a Colombian pen pal about daily routines. The unit practises the present simple, adverbs of frequency and telling the time.',
    re: '\\b(i|we) (always |usually |often |sometimes |never )?(get|go|have|eat|take|walk|study|play|do|watch|start|finish|wake|ride)\\b', tip: 'Usa el present simple: I get up at... / I usually take...', ok: 'Ama te entendió perfectamente y usaste bien el present simple.',
    turns: [
      {s: 'What time do you get up?', g: "That's early!", o: [["I get up at six o'clock.", 2, "Six o'clock! That's early."], ['I getting up at six.', 1, 'Oh, you get up at six. Early!'], ["Six o'clock I get up me.", 1, 'Ah, you get up at six. Wow!']]},
      {s: 'How do you go to school?', g: 'Nice!', o: [['I usually take the bus.', 2, 'The bus is a good idea.'], ['I usually takes the bus.', 1, 'Oh, you usually take the bus. Me too!'], ['I go school in bus.', 1, 'Ah, you go to school by bus. Cool!']]},
      {s: 'What do you do in the afternoon?', g: 'Sounds like a busy day!', o: [['I do my homework and I sometimes play football.', 2, 'Football! I love football too.'], ['I make my homework.', 1, 'Oh, you do your homework. Good student!'], ['Yes, I do.', 0, 'Sorry, I mean: what activities do you do?']]}
    ]},
  cando: ['I can describe my daily routine.', 'I can ask and answer questions about the time.', 'I can say how often I do things.', 'I can remember the -s with he and she.'],
  done: 'Contar tu rutina con el **present simple**, preguntar con **do / does**, decir la hora y usar **always, usually, sometimes, never**.'
});

/* ---------- A1.4 ---------- */
C.unit({id: 'a1u4', level: 'A1', title: 'Around my town', sub: 'There is / there are, preposiciones e indicaciones', mins: 12,
  hero: 'Ama quiere saber cómo es Pereira', scene: 'Episodio 4 · Un mapa de Pereira', ep: 'Is there a beach?',
  items: {there: 'there is / there are', any: 'Are there any...?', prep: 'next to, between, near', imp: 'imperativos', dir: 'turn left / right'},
  story: [
    ['A', 'Tell me about Pereira. Is there a beach?', 'Cuéntame de Pereira. ¿Hay playa?'],
    ['V', "No, there isn't. But there are beautiful mountains around the city.", 'No, no hay. Pero hay montañas hermosas alrededor de la ciudad.'],
    ['A', 'Are there any parks?', '¿Hay parques?'],
    ['V', "Yes, there are a lot of parks. There's a big zoo near the city too.", 'Sí, hay muchos parques. También hay un zoológico grande cerca de la ciudad.'],
    ['T', "My favourite place is the stadium. It's next to a big shopping centre.", 'Mi lugar favorito es el estadio. Está al lado de un centro comercial grande.'],
    ['A', 'How do you get there from your house?', '¿Cómo llegas allá desde tu casa?'],
    ['T', 'Go straight on, turn left at the bank, and the stadium is on the right.', 'Sigue derecho, gira a la izquierda en el banco y el estadio queda a la derecha.']
  ],
  grammar: {q: '¿Cómo se dice "hay" en inglés?', cards: [
    {h: 'there is / there are = hay', p: '**there is** (there\'s) + singular; **there are** + plural.',
      tl: [['Afirmativo y negativo', ["**There's** a big zoo.", '**There are** a lot of parks.', "**There isn't** a beach. **There aren't** any trains."]], ['Preguntas', ['**Is there** a beach?', '**Are there any** parks?', "Yes, there is. / No, there aren't."]]]},
    {tip: 1, h: 'Pista para hispanohablantes', p: 'No traduzcas "la ciudad **tiene** un parque" como "the city has a park" para decir que existe algo: lo natural es **There\'s a park in the city**. Y nunca "In my city has a park".'},
    {h: 'Dónde está: preposiciones', p: '**in** (en, dentro), **on** (sobre), **next to** (al lado de), **between** (entre), **opposite** (enfrente de), **near** (cerca de), **on the right / left** (a la derecha / izquierda).'},
    {h: 'Indicaciones con imperativo', p: 'El imperativo es el verbo solo: **Go** straight on. **Turn** left. **Cross** the street. Negativo: **Don\'t** cross here.'}
  ]},
  practice: [
    {pre: 1, t: 'mc', item: 'there', kick: 'Comprensión auditiva', listen: 1, say: "No, there isn't. But there are beautiful mountains around the city.", who: 'V', q: 'Is there a beach in Pereira?', o: ["No, there isn't.", 'Yes, there is.', 'Yes, there are two.'], a: 0, m: "No, there isn't. There are mountains.", ex: 'Valentina dice "No, there isn\'t": no hay playa, pero hay montañas.'},
    {t: 'mc', item: 'there', kick: 'Elige la forma', q: 'There ___ a lot of parks in Pereira.', o: ['are', 'is', 'has'], a: 0, m: 'There are a lot of parks in Pereira.', ex: 'A lot of parks es plural: there are.'},
    {t: 'mc', item: 'there', kick: '¡Cuidado! Error frecuente', q: 'En mi ciudad hay un río.', o: ['There is a river in my city.', 'In my city has a river.', 'My city there is a river.'], a: 0, m: "There's a river in my city.", ex: 'Hay = there is. "In my city has..." es un error típico por traducir palabra por palabra.'},
    {t: 'type', item: 'any', kick: 'Escribe una palabra', text: 'Is ___ a museum near here?', acc: ['there'], m: 'Is there a museum near here?', ex: 'Pregunta: Is there...? (¿Hay...?).'},
    {t: 'mc', item: 'imp', kick: 'Lee el aviso', notice: 'NO CYCLING IN THE PARK\nPlease walk your bike.', q: 'What does the notice say?', o: ["You can't ride a bike in the park.", 'You can buy a bike in the park.', 'Bikes are free in the park.'], a: 0, m: "You can't ride a bike in the park.", ex: 'No cycling = prohibido montar en bicicleta; walk your bike = lleva la bici caminando.', cam: 'Formato Saber 11 · Parte 1 (avisos)'},
    {t: 'mc', item: 'prep', kick: 'Elige la preposición', q: 'The bank is ___ the school and the church.', o: ['between', 'next', 'on'], a: 0, m: 'The bank is between the school and the church.', ex: 'Entre dos cosas = between. Next necesita to: next to.'},
    {t: 'order', item: 'dir', kick: 'Ordena la indicación', es: 'Gira a la izquierda en el banco.', words: ['Turn', 'left', 'at', 'the', 'bank.'], m: 'Turn left at the bank.', ex: 'Imperativo: el verbo va primero (Turn) y no lleva sujeto.'},
    {t: 'dict', item: 'dir', kick: 'Dictado: escucha y escribe', say: 'Go straight on and turn right.', acc: ['Go straight on and turn right'], m: 'Go straight on and turn right.', ex: 'Go straight on = sigue derecho. Turn right = gira a la derecha.'}
  ],
  mission: {who: 'A', item: 'there', cam: 'Inspirado en A2 Key · Speaking Part 2',
    goal: 'describe tu barrio o ciudad a Ama y explícale cómo llegar a tu colegio.',
    persona: 'You are Ama, a friendly 15-year-old girl from Ghana, asking a Colombian pen pal about their town. The unit practises there is/there are, prepositions of place and directions.',
    re: '\\b(there is|there are|there is not|there are not|turn|go straight|next to|near|between|opposite)\\b', tip: 'Usa there is / there are y verbos de indicación: go, turn.', ok: 'Ama te entendió perfectamente y usaste bien there is / there are.',
    turns: [
      {s: 'Is there a park near your house?', g: 'Parks are great for walking.', o: [['Yes, there is a big park near my house.', 2, "A big park! That's great."], ['Yes, it has a park near my house.', 1, 'Oh, there is a park near your house. Nice!'], ['Yes, there are a park.', 1, 'Ah, there is a park. Cool!']]},
      {s: 'What is there in your town centre?', g: 'It sounds like a lively place!', o: [['There are a lot of shops and a big church.', 2, 'Shops and a church. Sounds nice!'], ['There is a lot of shops.', 1, 'Oh, there are a lot of shops. Nice!'], ['It has many shops.', 1, 'Ah, there are many shops. Cool!']]},
      {s: 'How do I get to your school from the main square?', g: 'Thanks! I can find it.', o: [['Go straight on and turn left at the bank.', 2, 'Straight on, then left at the bank. Easy!'], ['You go straight and turn to left.', 1, 'OK, go straight on and turn left. Thanks!'], ['Turning left the bank.', 1, 'Ah, turn left at the bank. Got it!']]}
    ]},
  cando: ['I can describe the places in my town.', 'I can ask if there is a place near here.', 'I can say where things are with prepositions.', 'I can give simple directions.'],
  done: 'Describir tu ciudad con **there is / there are**, ubicar lugares con **preposiciones** y dar indicaciones con **imperativos**.'
});

/* ---------- A1.5 ---------- */
C.unit({id: 'a1u5', level: 'A1', title: 'What are you doing?', sub: "Present continuous, present simple y can / can't", mins: 12,
  hero: 'Ama llama en pleno partido de fútbol', scene: 'Episodio 5 · Sábado en la casa', ep: 'A busy Saturday',
  items: {pc: 'present continuous', vs: 'simple o continuous', can: "can / can't", ing: 'ortografía -ing', now: 'right now'},
  story: [
    ['A', 'Hi, Valentina! What are you doing?', '¡Hola, Valentina! ¿Qué estás haciendo?'],
    ['V', "I'm cooking arepas with my mum. And Tomás is watching a football match.", 'Estoy haciendo arepas con mi mamá. Y Tomás está viendo un partido de fútbol.'],
    ['T', 'Shh! Deportivo Pereira is playing right now!', '¡Shh! ¡Deportivo Pereira está jugando ahora mismo!'],
    ['A', 'Can you play football, Tomás?', '¿Sabes jugar fútbol, Tomás?'],
    ['T', "Yes, I can. I play every Saturday. But I can't cook!", 'Sí. Juego todos los sábados. ¡Pero no sé cocinar!'],
    ['V', "That's true. He usually eats and I usually cook!", '¡Es verdad! Normalmente él come y yo cocino.'],
    ['A', "Ha! Right now I'm sitting in the garden and it's raining.", '¡Ja! Ahora mismo estoy sentada en el jardín y está lloviendo.']
  ],
  grammar: {q: '¿Por qué Tomás dice "is playing" y luego "I play every Saturday"?', cards: [
    {h: 'Ahora mismo o siempre', p: '**Present continuous** (am / is / are + -ing) para lo que pasa ahora. **Present simple** para hábitos.',
      tl: [['Ahora (present continuous)', ["I'm **cooking** arepas.", 'Deportivo Pereira **is playing** right now.', 'What **are** you **doing**?']], ['Hábito (present simple)', ['I **play** every Saturday.', 'He usually **eats**.', 'What **do** you **do** on Saturdays?']]],
      foot: 'Pistas: now, right now, Look!, Listen! → continuous. Every day, usually, on Saturdays → simple.'},
    {h: 'Ortografía de -ing', p: 'cook → cook**ing**; make → mak**ing** (se va la e); sit → sit**ting**, run → run**ning** (se dobla la consonante final después de vocal corta).'},
    {tip: 1, h: 'can = poder, saber hacer', p: '**can** + verbo sin to: I **can swim**. Negativo: **can\'t**. Pregunta: **Can** you cook?\nError típico: "I can **to** swim". Y en inglés no se usa "know" para habilidades: "I **can** play football", no "I know play".'}
  ]},
  practice: [
    {pre: 1, t: 'mc', item: 'pc', kick: 'Comprensión auditiva', listen: 1, say: "I'm cooking arepas with my mum. And Tomás is watching a football match.", who: 'V', q: 'What is Tomás doing?', o: ["He's watching a football match.", "He's cooking arepas.", "He's playing football."], a: 0, m: 'Tomás is watching a football match.', ex: 'Valentina dice: "Tomás is watching a football match."'},
    {t: 'mc', item: 'now', kick: 'Elige el tiempo verbal', q: 'Listen! Somebody ___ at the door.', o: ['is knocking', 'knocks', 'knock'], a: 0, m: 'Listen! Somebody is knocking at the door.', ex: 'Listen! indica que pasa ahora: present continuous.'},
    {t: 'mc', item: 'vs', kick: 'Elige el tiempo verbal', q: 'Tomás ___ football every Saturday.', o: ['plays', 'is playing', 'play'], a: 0, m: 'Tomás plays football every Saturday.', ex: 'Every Saturday es un hábito: present simple con -s.'},
    {t: 'type', item: 'can', kick: 'Traduce al inglés', text: 'Ella sabe nadar.', acc: ['She can swim'], m: 'She can swim.', ex: 'Saber hacer algo = can + verbo sin to: She can swim.'},
    {t: 'order', item: 'pc', kick: 'Ordena la pregunta', es: '¿Qué estás haciendo?', words: ['What', 'are', 'you', 'doing?'], m: 'What are you doing?', ex: 'What + are + you + verbo -ing.'},
    {t: 'type', item: 'ing', kick: 'Escribe la forma -ing de sit', text: "It's raining and Ama is ___ in the garden.", acc: ['sitting'], m: "It's raining and Ama is sitting in the garden.", ex: 'Sit termina en vocal corta + consonante: se dobla la t (sitting).'},
    {t: 'mc', item: 'can', kick: 'Elige la forma correcta', q: 'Tomás says: "I ___ cook!"', o: ["can't", "don't can", 'no can'], a: 0, m: "I can't cook!", ex: "El negativo de can es can't (cannot). Nunca \"don't can\"."},
    {t: 'dict', item: 'now', kick: 'Dictado: escucha y escribe', say: "We're having lunch right now.", acc: ['We are having lunch right now'], m: "We're having lunch right now.", ex: "We're = we are. Have lunch = almorzar."}
  ],
  mission: {who: 'A', item: 'pc', cam: 'Inspirado en A2 Key · Speaking Part 1',
    goal: 'cuéntale a Ama qué estás haciendo ahora, qué sabes hacer y qué haces los sábados.',
    persona: 'You are Ama, a friendly 15-year-old girl from Ghana, on a video call with a Colombian pen pal on a Saturday. The unit practises the present continuous vs present simple and can/can\'t.',
    re: "\\b(i am \\w+ing|i can|i cannot|i usually|i always|i often|i sometimes)\\b", tip: 'Usa I\'m + -ing para ahora y can para habilidades.', ok: 'Ama te entendió perfectamente y usaste bien los tiempos verbales.',
    turns: [
      {s: 'What are you doing right now?', g: 'Cool!', o: [["I'm studying English.", 2, 'Good for you!'], ['I study English now.', 1, "Oh, you're studying English right now. Great!"], ['I am study English.', 1, "Ah, you're studying English. Cool!"]]},
      {s: 'Can you play a musical instrument?', g: 'Music is wonderful.', o: [['Yes, I can play the guitar.', 2, 'The guitar! I love guitar music.'], ["No, I can't, but I can sing.", 2, 'Singing is great too!'], ['Yes, I can to play the guitar.', 1, 'Oh, you can play the guitar. Amazing!']]},
      {s: 'What do you usually do on Saturdays?', g: 'Sounds like a nice weekend!', o: [['I usually visit my grandparents.', 2, "That's lovely."], ['I am usually visiting my grandparents.', 1, 'Oh, you usually visit your grandparents. Nice!'], ['Saturdays I visiting my grandparents.', 1, 'Ah, on Saturdays you visit your grandparents. Lovely!']]}
    ]},
  cando: ['I can say what people are doing now.', 'I can tell the difference between habits and actions happening now.', "I can talk about what I can and can't do.", 'I can spell -ing forms like sitting and making.'],
  done: "Decir lo que pasa ahora con el **present continuous**, distinguirlo de los hábitos (**present simple**) y hablar de habilidades con **can / can't**."
});

})(window.CEIBA || require('../data.js'));
