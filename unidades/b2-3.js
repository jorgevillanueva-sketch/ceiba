/* Ceiba · B2 · Unidad 3 «People and places that shaped us». Contenido original escrito para Ceiba. Personajes ficticios (los datos sobre personas reales son públicos). */
CEIBA.addUnit({
  id: 'b2-3', level: 'B2', n: 3, title: 'People and places that shaped us', topic: 'Oraciones de relativo: who, which, that, whose, where, when',
  ep: 'A Caribbean quiz', place: 'Episodio 3 · Pódcast Río Abajo: concurso en vivo', hero: 'Isabel reta a Andrés con un concurso sobre el Caribe colombiano',
  mins: 14, skills: ['E', 'L', 'W', 'M', 'C'],
  people: { I: { name: 'Isabel', g: 'f', color: '#d6457a' }, A: { name: 'Andrés', g: 'm', color: '#2f7fd1' } },
  items: { def: 'defining (who, which, that)', nondef: 'non-defining (con comas)', whose: 'whose', where: 'where / when', omit: 'omitir el pronombre', which: ', which (toda la oración)' },
  vocab: ['writer', 'novel', 'award', 'hometown', 'craftsman', 'filigree', 'jewellery', 'heritage', 'foundation', 'charity', 'colonial', 'riverside'],
  story: [
    ['I', 'Welcome to our Caribbean quiz! Andrés, first question: who is the writer whose novel made a fictional town famous all over the world?', '¡Bienvenidos a nuestro concurso del Caribe! Andrés, primera pregunta: ¿quién es el escritor cuya novela hizo famoso en todo el mundo a un pueblo inventado?'],
    ['A', 'Easy. That\'s Gabriel García Márquez, who was born in Aracataca in 1927. The town is Macondo.', 'Fácil. Es Gabriel García Márquez, que nació en Aracataca en 1927. El pueblo es Macondo.'],
    ['I', 'Correct! And what\'s the prize that he won in 1982?', '¡Correcto! ¿Y cuál es el premio que ganó en 1982?'],
    ['A', 'The Nobel Prize in Literature, which made him the first Colombian to win a Nobel.', 'El Premio Nobel de Literatura, lo que lo convirtió en el primer colombiano en ganar un Nobel.'],
    ['I', 'Two points. Next: name a singer from Barranquilla who started a foundation when she was only eighteen.', 'Dos puntos. La siguiente: nombra a una cantante de Barranquilla que creó una fundación cuando tenía solo dieciocho años.'],
    ['A', 'Shakira! Her foundation, which is called Pies Descalzos, builds schools for children in poor areas.', '¡Shakira! Su fundación, que se llama Pies Descalzos, construye colegios para niños de zonas pobres.'],
    ['I', 'Perfect. Last question: what\'s the town on the Magdalena where artisans make gold and silver filigree?', 'Perfecto. Última pregunta: ¿cuál es el pueblo a orillas del Magdalena donde los artesanos hacen filigrana de oro y plata?'],
    ['A', 'Hmm... it\'s the place my grandmother always talks about... Mompox!', 'Mmm... es el lugar del que siempre habla mi abuela... ¡Mompox!'],
    ['I', 'Yes! Santa Cruz de Mompox, whose historic centre is a World Heritage Site. You win!', '¡Sí! Santa Cruz de Mompox, cuyo centro histórico es Patrimonio de la Humanidad. ¡Ganaste!']
  ],
  check: [
    { t: 'mc', item: 'nondef', kick: 'Comprensión auditiva', listen: 1, q: 'Where was García Márquez born?', o: ['In Aracataca', 'In Barranquilla', 'In Mompox'], a: 0, m: 'He was born in Aracataca in 1927.', ex: '"...Gabriel García Márquez, who was born in Aracataca in 1927."' },
    { t: 'mc', item: 'where', kick: 'Comprensión auditiva', listen: 6, q: 'What do artisans make in Mompox?', o: ['Gold and silver filigree', 'Wayuu bags', 'Coffee'], a: 0, m: 'They make gold and silver filigree.', ex: '"...the town on the Magdalena where artisans make gold and silver filigree."' }
  ],
  grammar: {
    q: '¿Cómo junto ideas con who, which, whose y where?',
    cards: [
      { h: 'El pronombre correcto', tl: [['Personas y cosas', '<b>who</b> (personas) · <b>which</b> (cosas) · <b>that</b> (ambas, solo en defining)'], ['Posesión, lugar, tiempo', '<b>whose</b> = cuyo: the writer <b>whose</b> novel... · <b>where</b>: the town <b>where</b> artisans work · <b>when</b>: the year <b>when</b> he won']] },
      { h: 'Defining y non-defining', tl: [['Defining: identifica (sin comas)', 'The singer <b>who started a foundation</b> is from Barranquilla. (¿cuál cantante? esa)'], ['Non-defining: agrega información (con comas)', 'Shakira, <b>who was born in 1977</b>, is from Barranquilla. (ya sabemos quién es)']], p2: 'En non-defining no se usa <b>that</b> ni se omite el pronombre. <s>Shakira, that was born...</s>' },
      { h: 'Omitir y comentar', p: 'Si el pronombre es el <b>objeto</b> en una defining, se puede omitir: <i>the place (that) my grandmother talks about</i>. Si es el sujeto, no: <i>the man <b>who</b> lives next door</i>. Y <b>, which</b> puede comentar toda la frase: <i>He won the Nobel, <b>which</b> made the country proud.</i> Ojo con <s>the man which</s> y con <s>the woman who her son</s>: el pronombre ya reemplaza a <i>her</i>.', tip: true }
    ]
  },
  practice: [
    { t: 'mc', item: 'def', q: 'A goalkeeper is a player ___ can touch the ball with the hands.', o: ['who', 'which', 'whose'], a: 0, m: 'A goalkeeper is a player who can touch the ball with the hands.', ex: 'Persona como sujeto → who (o that).' },
    { t: 'mc', item: 'whose', q: 'That\'s the artist ___ paintings are in the museum.', o: ['whose', 'who', 'which'], a: 0, m: 'That\'s the artist whose paintings are in the museum.', ex: 'Las pinturas del artista → whose.' },
    { t: 'cloze', item: 'nondef', text: 'Barranquilla, ___ is the fourth largest city in Colombia, hosts a famous carnival.', o: ['which', 'that', 'where'], a: 0, m: 'Barranquilla, which is the fourth largest city in Colombia, hosts a famous carnival.', ex: 'Non-defining con cosa → which (nunca that después de coma).' },
    { t: 'cloze', item: 'where', text: 'This is the house ___ my father grew up.', o: ['where', 'which', 'when'], a: 0, m: 'This is the house where my father grew up.', ex: 'Lugar → where.' },
    { t: 'type', item: 'where', text: 'I\'ll never forget the day ___ I first saw the sea. (tiempo)', acc: ['when', 'that'], m: 'I\'ll never forget the day when I first saw the sea.', ex: 'Tiempo → when (o that).' },
    { t: 'type', item: 'which', text: 'Our team won the final, ___ surprised everyone. (comenta toda la oración)', acc: ['which'], m: 'Our team won the final, which surprised everyone.', ex: ', which comenta la idea completa.' },
    { t: 'order', item: 'omit', es: 'El libro que me prestaste es increíble.', words: ['The', 'book', 'you', 'lent', 'me', 'is', 'amazing.'], m: 'The book you lent me is amazing.', ex: 'Pronombre objeto omitido: the book (that) you lent me.' },
    { t: 'dict', item: 'nondef', say: 'Mompox, which is on the Magdalena River, is famous for its filigree.', acc: ['Mompox, which is on the Magdalena River, is famous for its filigree', 'Mompox which is on the Magdalena River is famous for its filigree'], m: 'Mompox, which is on the Magdalena River, is famous for its filigree.', ex: 'Non-defining entre comas.' },
    { t: 'read', title: 'The silver threads of Mompox', task: 'Lee y responde.', text: ['Santa Cruz de Mompox is a colonial town on an island in the Magdalena River. In the sixteenth and seventeenth centuries it was an important port, where goods that travelled between Cartagena and the interior of the country were stored. Its historic centre, which has kept much of its original architecture, was declared a World Heritage Site by UNESCO in 1995.', 'Mompox is also known for its filigree, a technique in which artisans twist very thin threads of gold or silver to create delicate jewellery. The craft, which is passed down from one generation to the next, is practised in small family workshops where visitors can watch the artisans at work. Many young people whose parents are jewellers are now learning the technique too.'], src: 'Texto original escrito para Ceiba con información pública de la UNESCO.' },
    { t: 'mc', item: 'def', ref: true, q: 'Why was Mompox important in colonial times?', o: ['It was a port where goods were stored.', 'It was the capital of Colombia.', 'It had the biggest gold mine.'], a: 0, m: 'It was a port where goods were stored.', ex: '"...an important port, where goods that travelled between Cartagena and the interior... were stored."' },
    { t: 'mc', item: 'whose', ref: true, q: 'Who is learning the technique now?', o: ['Young people whose parents are jewellers', 'Tourists who visit for a day', 'Students from Cartagena'], a: 0, m: 'Young people whose parents are jewellers.', ex: '"Many young people whose parents are jewellers are now learning the technique."' }
  ],
  write: {
    kind: 'perfil biográfico', task: 'Alguien que vale la pena conocer', prompt: 'Escribe un perfil para una revista juvenil sobre una persona de tu región (famosa o de tu comunidad: una artesana, un músico, una profesora). Incluye datos, su aporte y por qué la admiras. Usa al menos cinco oraciones de relativo distintas.',
    min: 120, max: 180, check: ['Usé who, which y whose correctamente.', 'Usé where o when.', 'Usé una non-defining con comas.', 'Omití un pronombre objeto al menos una vez.'],
    model: 'Doña Carmen is a woman who has made our town proud. She is a cook whose fritos are famous in the whole of Atlántico. Every afternoon she sells arepas de huevo and carimañolas in the square where I used to play as a child. She learned the recipes from her mother, who also had a food stall. In 2019 she won a regional gastronomy contest, which was a big surprise for her. The prize money she received was used to repair her kitchen and to teach young people from the neighbourhood. What I admire most is the way she treats everybody: she remembers the name of every customer who visits her stall. People like her, whose work is often invisible, are the real heritage of the Caribbean.'
  },
  chat: {
    who: 'I', item: 'def', goal: 'juega al concurso de Isabel: define personas, lugares y objetos con oraciones de relativo.',
    persona: 'You are Isabel, a fun university student who hosts a quiz on the podcast Río Abajo.', focus: 'relative clauses (who, which, that, whose, where)',
    re: '\\b(who|which|that|whose|where|when)\\b', tip: 'Define con who / which / where: It\'s a place where...',
    turns: [
      { s: 'Define a "vallenato" for our foreign listeners.', g: 'Great definition!', o: [['It\'s a kind of music which is played with an accordion, a drum and a guacharaca.', 2, 'Music which is played with an accordion, a drum and a guacharaca. Perfect!'], ['It\'s music who has an accordion.', 1, 'It\'s music which has an accordion. Right!'], ['Is a music, the accordion plays it.', 1, 'It\'s a kind of music which is played with an accordion. Good!']] },
      { s: 'Now describe a person you admire.', g: 'What a great person!', o: [['My grandmother, who raised six children, is the strongest person I know.', 2, 'Your grandmother, who raised six children! Amazing woman.'], ['My grandmother which raised six children.', 1, 'Your grandmother, who raised six children. Amazing!'], ['My grandmother, that she raised six children.', 1, 'Your grandmother, who raised six children. Wonderful!']] },
      { s: 'And a place that is special for you?', g: 'Sounds beautiful!', o: [['The river is the place where I spend my afternoons with my friends.', 2, 'The place where you spend afternoons with friends. Lovely!'], ['The river is the place which I spend afternoons.', 1, 'The place where you spend your afternoons. Lovely!'], ['The river, I go there with friends.', 1, 'The river is a place where you go with friends. Nice!']] }
    ]
  },
  cando: ['I can give precise definitions with defining relative clauses.', 'I can add extra information with non-defining relative clauses.', 'I can use whose, where and when correctly.', 'I can write a short biographical profile.'],
  now: 'Unir ideas con <b>oraciones de relativo</b>: elegir <b>who / which / that / whose / where / when</b>, distinguir <b>defining</b> y <b>non-defining</b> y omitir el pronombre cuando se puede.',
  exam: [
    { t: 'mc', item: 'whose', q: 'I met a girl ___ brother plays for Junior.', o: ['whose', 'who', 'which'], a: 0, m: 'I met a girl whose brother plays for Junior.', ex: 'Posesión → whose.' },
    { t: 'cloze', item: 'nondef', text: 'My English teacher, ___ is from Cartagena, speaks four languages.', o: ['who', 'that', 'which'], a: 0, m: 'My English teacher, who is from Cartagena, speaks four languages.', ex: 'Non-defining con persona → who (no that).' },
    { t: 'type', item: 'where', text: 'That\'s the restaurant ___ we celebrated my birthday.', acc: ['where'], m: 'That\'s the restaurant where we celebrated my birthday.', ex: 'Lugar → where.' },
    { t: 'order', item: 'omit', es: 'La película que vimos anoche fue aburrida.', words: ['The', 'film', 'we', 'watched', 'last', 'night', 'was', 'boring.'], m: 'The film we watched last night was boring.', ex: 'Se omite el pronombre objeto: the film (that) we watched.' }
  ]
});
