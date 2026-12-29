/* Saray · Simulacro de inglés para Saber 11, con las siete partes de la guía de orientación del Icfes para 2026.
   Preguntas originales: no se copió ninguna del examen. Resultado orientativo, no es un puntaje oficial. */
(function (C) {
const add = (part, name, items) => items.forEach(x => C.SABER.push(Object.assign({t: 'mc', part, kick: `Parte ${part}: ${name}`, a: 0}, x)));
/* Parte 1 · relacionar descripciones con palabras (siete palabras, dos o más sobran) */
const W = ['kitchen', 'bedroom', 'garden', 'garage', 'bathroom', 'dining room', 'balcony'];
const p1 = (q, w, ex) => ({q, o: W, a: W.indexOf(w), fixed: 1, grid: 1, sub: 'Lugares de la casa', ex});
add(1, 'palabras y descripciones', [
  p1('People keep their car or motorbike here.', 'garage', 'Car, motorbike: garage.'),
  p1('You wash your hands and brush your teeth in this place.', 'bathroom', 'Brush your teeth: bathroom.'),
  p1('Flowers and vegetables grow here.', 'garden', 'Flowers and vegetables grow: garden.'),
  p1('You use the fridge and the cooker in this room.', 'kitchen', 'Fridge y cooker: kitchen.')
]);
/* Parte 2 · ¿dónde puedes ver el aviso? */
add(2, 'avisos y lugares', [
  {notice: 'KEEP YOUR SEAT BELT ON UNTIL THE PLANE STOPS', q: 'Where can you see this notice?', o: ['On an aeroplane.', 'In a cinema.', 'In a car park.'], ex: 'Plane = avión.'},
  {notice: 'TAKE THIS MEDICINE WITH WATER AFTER LUNCH', q: 'Where can you see this notice?', o: ['On a bottle.', 'On a menu.', 'On a door.'], ex: 'Son las instrucciones de un medicamento, escritas en su frasco.'},
  {notice: 'TRY ON A MAXIMUM OF FOUR ITEMS', q: 'Where can you see this notice?', o: ['In a clothes shop.', 'In a museum.', 'In a restaurant.'], ex: 'Try on = probarse ropa.'}
]);
/* Parte 3 · completar conversaciones cortas */
add(3, 'conversaciones cortas', [
  {q: '"Would you like to come to the cinema with us?"', o: ["I'd love to, thanks.", 'I like it a lot.', 'Yes, I went.'], ex: 'Una invitación se acepta con I\'d love to.'},
  {q: '"I failed my maths test."', o: ["I'm sorry to hear that.", 'Congratulations!', "You're welcome."], ex: 'Ante una mala noticia: I\'m sorry to hear that.'},
  {q: '"Do you mind if I open the window?"', o: ['Not at all.', 'Yes, I mind it.', 'It is a window.'], ex: 'Do you mind...? pregunta si te molesta. Not at all = para nada.'},
  {q: '"How long have you been here?"', o: ['For about ten minutes.', 'Ten minutes ago.', 'In ten minutes.'], ex: 'How long...? pide duración: for ten minutes.'}
]);
/* Parte 4 · gramática en un texto, tres opciones */
const T4 = "**The bookmobile donkeys**\nIn the 1990s, a teacher called Luis Soriano (1) ___ worried because many children in rural Magdalena had no books at home. He had two donkeys, so he decided to (2) ___ them to carry books. Since then, he (3) ___ many small communities. The children listen to stories and borrow books, (4) ___ they return on his next visit. His project, the Biblioburro, is now known (5) ___ many countries.";
const p4 = (n, o, ex) => ({passage: T4, q: `Hueco (${n})`, o, ex});
add(4, 'gramática en un texto', [
  p4(1, ['was', 'were', 'is'], 'Un sujeto singular y un momento pasado: was.'),
  p4(2, ['use', 'using', 'used'], 'Decide to + verbo base.'),
  p4(3, ['has visited', 'visits', 'visit'], 'Since then conecta el pasado con hoy: has visited.'),
  p4(4, ['which', 'who', 'where'], 'Which se refiere a los libros.'),
  p4(5, ['in', 'at', 'on'], 'Con países: in.')
]);
/* Parte 5 · lectura literal, tres opciones */
const T5 = "**A year without buying clothes**\nLast January, Natalia Ríos, a seventeen-year-old student from Manizales, made a promise: she would not buy any new clothes for a year. The idea came from a documentary about how much water is needed to make a pair of jeans.\nThe first months were the hardest, especially when her friends went shopping. In March, she started to repair her old clothes with her grandfather, who had been a tailor. By June, her classmates were asking for help with their own trousers and jackets, so she opened a small repair club at school. It meets every Thursday.\nNatalia broke her promise only once, when she needed black shoes for a concert. Now the year is over, but the club continues. \"I still like fashion,\" she says. \"I just like it more slowly.\"";
const p5 = (q, o, ex) => ({passage: T5, q, o, ex});
add(5, 'lectura literal', [
  p5('Where did Natalia get her idea?', ['From a film about the clothes industry.', 'From a teacher.', 'From a shop in Manizales.'], '"The idea came from a documentary."'),
  p5('When did she find the promise most difficult?', ['At the beginning.', 'In June.', 'At the end.'], '"The first months were the hardest."'),
  p5('Who taught her to repair clothes?', ['A member of her family.', 'A classmate.', 'A shop owner.'], 'Su abuelo, que había sido sastre (tailor).'),
  p5('What happens on Thursdays?', ['Students repair clothes together.', 'Natalia goes shopping.', 'There is a concert.'], 'El club de reparación se reúne los jueves.'),
  p5('What did Natalia buy during the year?', ['Shoes.', 'Jeans.', 'Nothing.'], 'Rompió la promesa una vez: compró zapatos negros.')
]);
/* Parte 6 · lectura inferencial, cuatro opciones */
const T6 = "**Learning to be bored**\nWhen I tell my students that boredom is good for them, they look at me as if I had suggested giving up food. I understand them. I also reach for my phone in the queue at the bank, and I am fifty-two.\nYet some of the best ideas in my notebooks were born on long bus journeys with nothing to do but look out of the window. When the mind has no task, it begins to wander, and while wandering it joins things that seemed to have no connection. A constant stream of videos does not leave room for that.\nI am not asking anyone to throw their phone into the river. Last month I simply invited my class to spend ten minutes a day doing nothing. Three of them told me it was the longest ten minutes of their lives. One of them, however, came back with a poem.";
const p6 = (q, o, ex) => ({passage: T6, q, o, ex});
add(6, 'lectura inferencial', [
  p6("What is the writer's main purpose?", ['To defend the value of having nothing to do.', 'To complain about the use of phones in banks.', 'To teach readers how to write poems.', 'To describe a long journey by bus.'], 'Todo el texto defiende que aburrirse sirve para crear.'),
  p6('Why does the writer mention the bank?', ['To admit that he or she has the same habit.', 'To show that banks are slow.', 'To say that older people never use phones.', 'To recommend taking a book.'], '"I also reach for my phone": reconoce que le pasa lo mismo.'),
  p6('What does the last sentence suggest?', ['The exercise can produce something valuable.', 'Most students enjoyed the exercise.', 'The writer prefers poems to videos.', 'The student did not follow the instructions.'], 'However contrasta: a uno le resultó productivo.'),
  p6('What would the writer probably say to a student?', ['"Leave some empty moments in your day."', '"Get rid of your phone today."', '"Boredom means you are lazy."', '"Watch more educational videos."'], 'No pide botar el celular, solo dejar espacio al aburrimiento.')
]);
/* Parte 7 · gramática y vocabulario, cuatro opciones */
const T7 = "**The sound of the forest**\nBirdwatching has become (1) ___ popular in Colombia, a country with more bird species than any other. At first, most visitors came from abroad, but today many young Colombians are (2) ___ part as well. All you need is patience and, if possible, a pair of binoculars. Experts recommend (3) ___ up early, since birds are most active at dawn. If you (4) ___ quietly, you will probably hear a bird long before you see it. Some communities that used to hunt birds now (5) ___ a living as guides. As one of them puts it, \"a living bird is worth (6) ___ more than a dead one\".";
const p7 = (n, o, ex) => ({passage: T7, q: `Hueco (${n})`, o, ex});
add(7, 'gramática y vocabulario en un texto', [
  p7(1, ['increasingly', 'increase', 'increased', 'increases'], 'Antes de un adjetivo va un adverbio: increasingly popular.'),
  p7(2, ['taking', 'making', 'having', 'doing'], 'Colocación: take part.'),
  p7(3, ['getting', 'get', 'to getting', 'got'], 'Recommend + -ing.'),
  p7(4, ['walk', 'will walk', 'walked', 'would walk'], 'Primer condicional: if + presente, will.'),
  p7(5, ['earn', 'win', 'gain', 'pay'], 'Colocación: earn a living = ganarse la vida.'),
  p7(6, ['much', 'very', 'many', 'lot'], 'Para reforzar un comparativo: much more.')
]);
})(window.CEIBA || require('../data.js'));
