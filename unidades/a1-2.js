/* Ceiba · A1 · Unidad 2 «My family, my town». Contenido original escrito para Ceiba. Personajes ficticios. */
CEIBA.addUnit({
  id: 'a1-2', level: 'A1', n: 2, title: 'My family, my town', topic: 'Have got, posesivos y there is / there are',
  ep: 'A photo on the phone', place: 'Episodio 2 · La plaza de Santo Tomás', hero: 'Daniela le muestra a Leo su familia y su pueblo',
  mins: 11, skills: ['E', 'L', 'W', 'C'],
  people: { D: { name: 'Daniela', g: 'f', color: '#ec5a42' }, L: { name: 'Leo', g: 'm', color: '#11a3a0' } },
  items: { have: 'have got / has got', poss: 'my, your, his, her, our, their', apos: '\'s (Leo\'s sister)', there: 'there is / there are', fam: 'family words', place: 'places in town' },
  vocab: ['mother', 'father', 'brother', 'sister', 'grandmother', 'cousin', 'square', 'church', 'park', 'shop', 'river', 'big', 'small'],
  story: [
    ['L', 'Who is this in the photo?', '¿Quién es esta persona de la foto?'],
    ['D', 'That\'s my family. This is my mum and that\'s my dad. His name is Rafael.', 'Esa es mi familia. Esta es mi mamá y ese es mi papá. Se llama Rafael.'],
    ['L', 'Have you got any brothers or sisters?', '¿Tienes hermanos o hermanas?'],
    ['D', 'Yes, I\'ve got two brothers. They\'re twins! Their names are Juan and José.', 'Sí, tengo dos hermanos. ¡Son gemelos! Se llaman Juan y José.'],
    ['L', 'Twins! And who is the woman with the dog?', '¡Gemelos! ¿Y quién es la señora con el perro?'],
    ['D', 'That\'s my grandmother, Rosa. She\'s got a small shop near the square.', 'Es mi abuela Rosa. Tiene una tiendita cerca de la plaza.'],
    ['L', 'Is there a park in Santo Tomás?', '¿Hay un parque en Santo Tomás?'],
    ['D', 'Yes, there is. There\'s a park, a church and there are two schools. And the Magdalena River is very near!', 'Sí. Hay un parque, una iglesia y hay dos colegios. ¡Y el río Magdalena queda muy cerca!'],
    ['L', 'Your town is small but beautiful.', 'Tu pueblo es pequeño pero bonito.']
  ],
  check: [
    { t: 'mc', item: 'fam', kick: 'Comprensión auditiva', listen: 3, q: 'How many brothers has Daniela got?', o: ['Two', 'One', 'Three'], a: 0, m: 'She has got two brothers.', ex: '"I\'ve got two brothers. They\'re twins!"' },
    { t: 'mc', item: 'there', kick: 'Comprensión auditiva', listen: 7, q: 'What is very near Santo Tomás?', o: ['The Magdalena River', 'The sea', 'A big airport'], a: 0, m: 'The Magdalena River is very near.', ex: '"The Magdalena River is very near!"' }
  ],
  grammar: {
    q: '¿Cómo digo «tengo», «mi» y «hay»?',
    cards: [
      { h: 'Have got: tener (familia y cosas)', p: 'En inglés británico es muy común <b>have got</b>. El americano prefiere <b>have</b>; los dos son correctos.', tl: [['Afirmativo', 'I<b>\'ve got</b> two brothers. · She<b>\'s got</b> a shop.'], ['Pregunta y negativo', '<b>Have</b> you <b>got</b> a dog? · He <b>hasn\'t got</b> a car.']] },
      { h: 'De quién es: posesivos y \'s', tl: [['Adjetivos posesivos', 'my · your · <b>his</b> (de él) · <b>her</b> (de ella) · its · our · their'], ['El \'s', '<b>Leo\'s</b> sister = la hermana de Leo. <b>My grandmother\'s</b> shop = la tienda de mi abuela.']], p2: 'Ojo: <b>his</b> y <b>her</b> concuerdan con el dueño, no con la cosa. <i>Daniela and her brothers</i> (los hermanos de ella).' },
      { h: 'Hay = there is / there are', p: 'Singular: <b>There is</b> (There\'s) a park. Plural: <b>There are</b> two schools. Pregunta: <b>Is there</b> a park? <b>Are there</b> any shops?', tip: true }
    ]
  },
  practice: [
    { t: 'mc', item: 'have', q: 'My grandmother ___ a small shop.', o: ['has got', 'have got', 'is got'], a: 0, m: 'My grandmother has got a small shop.', ex: 'She / he / it → has got.' },
    { t: 'mc', item: 'poss', q: 'Leo is from Jamaica. ___ sister is fourteen.', o: ['His', 'Her', 'Their'], a: 0, m: 'His sister is fourteen.', ex: 'La hermana de Leo (de él) → his.' },
    { t: 'cloze', item: 'poss', text: 'Juan and José are twins. ___ grandmother is Rosa.', o: ['Their', 'His', 'Our'], a: 0, m: 'Their grandmother is Rosa.', ex: 'De ellos dos → their.' },
    { t: 'cloze', item: 'there', text: 'In my town ___ two schools and a church.', o: ['there are', 'there is', 'it has'], a: 0, m: 'In my town there are two schools and a church.', ex: 'Two schools es plural → there are. «It has» es un calco del español «tiene».' },
    { t: 'type', item: 'apos', text: 'The dog of Daniela = Daniela___ dog', acc: ['\'s', 's'], m: 'Daniela\'s dog', ex: 'Para decir de quién es algo: nombre + \'s. Daniela\'s dog.' },
    { t: 'order', item: 'there', es: '¿Hay un parque cerca de tu casa?', words: ['Is', 'there', 'a', 'park', 'near', 'your', 'house?'], m: 'Is there a park near your house?', ex: 'Pregunta: Is there + singular...?' },
    { t: 'dict', item: 'fam', say: 'I have got two cousins.', acc: ['I have got two cousins', 'I\'ve got two cousins'], m: 'I\'ve got two cousins.', ex: 'Cousins = primos o primas.' },
    { t: 'read', title: 'Santo Tomás', task: 'Lee la descripción del pueblo y responde.', text: ['Santo Tomás is a town in the department of Atlántico, in the north of Colombia. It is about 40 kilometres from Barranquilla, near the Magdalena River.', 'There is a main square with a church. There are small shops, schools and a sports field. The town is famous for its Holy Week traditions. Many families have got relatives in Barranquilla.'], src: 'Texto original escrito para Ceiba con datos públicos del municipio de Santo Tomás.' },
    { t: 'mc', item: 'place', ref: true, q: 'Where is Santo Tomás?', o: ['In Atlántico, near the Magdalena River', 'In the south of Colombia', 'Next to the sea in Cartagena'], a: 0, m: 'It is in Atlántico, near the Magdalena River.', ex: 'El texto dice que está en el Atlántico, cerca del río Magdalena.' },
    { t: 'mc', item: 'there', ref: true, q: 'What is in the main square?', o: ['A church', 'A river', 'An airport'], a: 0, m: 'There is a church in the main square.', ex: '"There is a main square with a church."' }
  ],
  write: {
    kind: 'descripción', task: 'Describe a tu familia y tu barrio', prompt: 'Escribe a Leo sobre tu familia (2 o 3 personas: nombre, edad o trabajo) y sobre tu barrio o pueblo (qué hay y qué no hay).',
    min: 30, max: 70, check: ['Usé have got / has got para mi familia.', 'Usé his / her bien según la persona.', 'Usé there is y there are.', 'Mencioné algo que no hay (There isn\'t...).'],
    model: 'I\'ve got a big family. My mother is Luz and she\'s a cook. My father is Hernán. I\'ve got one sister. Her name is Sara and she\'s ten. In my neighbourhood there\'s a church and there are three small shops. There isn\'t a cinema, but there\'s a football field.'
  },
  chat: {
    who: 'L', item: 'have', goal: 'cuéntale a Leo sobre tu familia y tu pueblo.',
    persona: 'You are Leo, a friendly 16-year-old exchange student from Jamaica, living in Santo Tomás, Atlántico.', focus: 'have got, possessive adjectives and there is / there are',
    re: '\\b(she is|he is|have got|has got|have|has|there is|there are|there\'s|my|his|her|their)\\b', tip: 'Usa I\'ve got... para tu familia y There is / There are para tu pueblo.',
    turns: [
      { s: 'Have you got any brothers or sisters?', g: 'Nice! I\'ve got one sister.', o: [['Yes, I\'ve got one sister. Her name is Luisa.', 2, 'Cool, you\'ve got a sister called Luisa!'], ['Yes, I have one sister. His name is Luisa.', 1, 'Oh, you\'ve got a sister. Her name is Luisa. Nice!'], ['Yes, there is one sister.', 1, 'So you\'ve got one sister. Nice!']] },
      { s: 'What is your mum\'s job?', g: 'That\'s a great job!', o: [['She\'s a nurse at the hospital.', 2, 'Your mum is a nurse! That\'s a great job.'], ['She nurse.', 1, 'Oh, she\'s a nurse. That\'s a great job!'], ['Is nurse.', 1, 'So she\'s a nurse. Great!']] },
      { s: 'What is there in your town?', g: 'Sounds nice! I want to see it.', o: [['There\'s a big square and there are two parks.', 2, 'There\'s a big square and two parks. Nice!'], ['It has a big square and two parks.', 1, 'Ah, there\'s a big square and there are two parks. Cool!'], ['There is two parks.', 1, 'Right, there are two parks. Nice!']] }
    ]
  },
  cando: ['I can talk about my family with have got.', 'I can say who things belong to with my, his, her and \'s.', 'I can describe my town with there is and there are.', 'I can understand a short text about a town.'],
  now: 'Hablar de tu familia con <b>have got</b>, de quién son las cosas con <b>his, her, their</b> y <b>\'s</b>, y describir tu pueblo con <b>there is / there are</b>.',
  exam: [
    { t: 'mc', item: 'have', q: '___ you got a pet?', o: ['Have', 'Has', 'Are'], a: 0, m: 'Have you got a pet?', ex: 'Pregunta con you: Have you got...?' },
    { t: 'cloze', item: 'poss', text: 'This is my aunt Marta and this is ___ son, Felipe.', o: ['her', 'his', 'their'], a: 0, m: 'This is her son, Felipe.', ex: 'El hijo de Marta (de ella) → her.' },
    { t: 'type', item: 'there', text: '___ any shops near the river? (pregunta, plural)', acc: ['are there', 'Are there'], m: 'Are there any shops near the river?', ex: 'Pregunta en plural: Are there any...?' },
    { t: 'order', item: 'apos', es: 'El carro de mi tío es rojo.', words: ['My', 'uncle\'s', 'car', 'is', 'red.'], m: 'My uncle\'s car is red.', ex: 'Dueño + \'s + cosa: my uncle\'s car.' }
  ]
});
