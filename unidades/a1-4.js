/* Ceiba · A1 · Unidad 4 «At grandma's shop». Contenido original escrito para Ceiba. Personajes ficticios. */
CEIBA.addUnit({
  id: 'a1-4', level: 'A1', n: 4, title: 'At Grandma Rosa\'s shop', topic: 'Some / any, contables e incontables, How much...? y pedir cosas',
  ep: 'Fruit and prices', place: 'Episodio 4 · La tienda de la abuela Rosa', hero: 'Leo compra frutas en la tienda de la abuela de Daniela',
  mins: 11, skills: ['E', 'L', 'W', 'C'],
  people: { R: { name: 'Doña Rosa', g: 'f', color: '#e0890b' }, L: { name: 'Leo', g: 'm', color: '#11a3a0' } },
  right: 'L',
  items: { some: 'some / any', count: 'contables e incontables', much: 'How much...? / How many...?', can: 'Can I have...?', price: 'precios en pesos', food: 'frutas y comida' },
  vocab: ['mango', 'guava', 'soursop', 'bananas', 'cheese', 'bread', 'water', 'juice', 'a kilo of', 'a bottle of', 'How much is it?', 'thousand pesos'],
  story: [
    ['R', 'Good afternoon, young man. Can I help you?', 'Buenas tardes, joven. ¿En qué le puedo ayudar?'],
    ['L', 'Good afternoon. Can I have some mangoes, please?', 'Buenas tardes. ¿Me da unos mangos, por favor?'],
    ['R', 'Of course. How many mangoes do you want?', 'Claro. ¿Cuántos mangos quiere?'],
    ['L', 'Four, please. Have you got any soursop?', 'Cuatro, por favor. ¿Tiene guanábana?'],
    ['R', 'Sorry, there isn\'t any soursop today. But there are some fresh guavas.', 'Lo siento, hoy no hay guanábana. Pero hay unas guayabas frescas.'],
    ['L', 'OK, some guavas and a bottle of water. How much is it?', 'Bueno, unas guayabas y una botella de agua. ¿Cuánto es?'],
    ['R', 'It\'s nine thousand pesos.', 'Son nueve mil pesos.'],
    ['L', 'Here you are. Thank you, Doña Rosa!', 'Aquí tiene. ¡Gracias, doña Rosa!']
  ],
  check: [
    { t: 'mc', item: 'some', kick: 'Comprensión auditiva', listen: 4, q: 'What fruit isn\'t there today?', o: ['Soursop', 'Guavas', 'Mangoes'], a: 0, m: 'There isn\'t any soursop today.', ex: '"Sorry, there isn\'t any soursop today." Soursop = guanábana.' },
    { t: 'mc', item: 'price', kick: 'Comprensión auditiva', listen: 6, q: 'How much does Leo pay?', o: ['9,000 pesos', '19,000 pesos', '90,000 pesos'], a: 0, m: 'He pays nine thousand pesos.', ex: '"It\'s nine thousand pesos." Nine thousand = 9.000.' }
  ],
  grammar: {
    q: '¿Cómo pido cosas y pregunto cuánto cuestan?',
    cards: [
      { h: 'Contables e incontables', p: 'Las cosas que se cuentan tienen plural: <i>a mango, two mangoes</i>. Otras no se cuentan: <i>water, bread, cheese, rice, money</i>. No decimos <s>two waters</s>, sino <b>two bottles of water</b>.', tl: [['How many + plural', '<b>How many</b> mangoes do you want?'], ['How much + incontable / precio', '<b>How much</b> water? · <b>How much</b> is it? (¿Cuánto cuesta?)']] },
      { h: 'Some y any', tl: [['some: afirmativo y pedidos', 'There are <b>some</b> guavas. · Can I have <b>some</b> bread?'], ['any: negativo y pregunta', 'There isn\'t <b>any</b> soursop. · Have you got <b>any</b> cheese?']] },
      { h: 'Pedir con cortesía', p: '<b>Can I have</b> ..., please? es la forma natural de pedir en una tienda. <i>I want</i> suena brusco. Los números grandes: 1.000 = <b>one thousand</b>; 2.500 = <b>two thousand five hundred</b>. En inglés el separador de miles es la coma: 9,000.', tip: true }
    ]
  },
  practice: [
    { t: 'mc', item: 'much', q: 'How ___ bananas do you want?', o: ['many', 'much', 'any'], a: 0, m: 'How many bananas do you want?', ex: 'Bananas se cuentan → How many.' },
    { t: 'mc', item: 'much', q: 'How ___ is the cheese?', o: ['much', 'many', 'some'], a: 0, m: 'How much is the cheese?', ex: 'Para preguntar el precio: How much is...?' },
    { t: 'cloze', item: 'some', text: 'Sorry, we haven\'t got ___ bread today.', o: ['any', 'some', 'a'], a: 0, m: 'We haven\'t got any bread today.', ex: 'En negativo: any.' },
    { t: 'cloze', item: 'count', text: 'Can I have two ___, please?', o: ['bottles of water', 'waters', 'water'], a: 0, m: 'Can I have two bottles of water, please?', ex: 'Water es incontable: se cuenta con bottles of.' },
    { t: 'type', item: 'can', text: '___ I have a kilo of rice, please?', acc: ['Can', 'can', 'Could', 'could'], m: 'Can I have a kilo of rice, please?', ex: 'Pedido cortés: Can I have...? (o Could I have...?, todavía más cortés).' },
    { t: 'order', item: 'some', es: '¿Tiene queso costeño?', words: ['Have', 'you', 'got', 'any', 'costeño', 'cheese?'], m: 'Have you got any costeño cheese?', ex: 'En preguntas usamos any.' },
    { t: 'dict', item: 'price', say: 'It is three thousand five hundred pesos.', acc: ['It is three thousand five hundred pesos', 'It\'s three thousand five hundred pesos'], m: 'It\'s three thousand five hundred pesos.', ex: 'Escríbelo en letras: 3.500 = three thousand five hundred.' },
    { t: 'read', title: 'Fruit of the Caribbean', task: 'Lee la ficha y responde.', text: ['Colombia has got many kinds of tropical fruit. On the Caribbean coast you can find mango, guava, papaya, soursop and níspero all year.', 'Corozo is a small red fruit from a palm tree. People in Atlántico and Bolívar make a cold juice with it. Many families buy fruit in small shops or from street sellers, and they make fresh juice at home with water or milk.'], src: 'Texto original escrito para Ceiba.' },
    { t: 'mc', item: 'food', ref: true, q: 'What is corozo?', o: ['A small red fruit from a palm tree', 'A kind of cheese', 'A drink from Jamaica'], a: 0, m: 'Corozo is a small red fruit from a palm tree.', ex: '"Corozo is a small red fruit from a palm tree."' },
    { t: 'mc', item: 'food', ref: true, q: 'Where do many families buy fruit?', o: ['In small shops or from street sellers', 'Only in big supermarkets', 'Online'], a: 0, m: 'In small shops or from street sellers.', ex: 'El texto menciona tiendas pequeñas y vendedores ambulantes.' }
  ],
  write: {
    kind: 'lista y mensaje', task: 'La lista para el paseo', prompt: 'Tu curso va de paseo al río. Escribe un mensaje al grupo: qué hay que comprar (con some y cantidades), qué no hay que comprar porque ya tienes (any) y cuánto cuesta más o menos.',
    min: 30, max: 70, check: ['Usé some para lo que hay que comprar.', 'Usé any en una frase negativa o pregunta.', 'Usé cantidades: a bottle of, a kilo of, a bag of...', 'Escribí un precio en pesos con números en inglés.'],
    model: 'Hi, everyone! For the trip we need some bread, some cheese and three bottles of water. We need a bag of oranges too. We don\'t need any plates, because my mum has got some. Has anyone got any juice? The food is about forty thousand pesos. See you on Saturday!'
  },
  chat: {
    who: 'R', item: 'can', goal: 'compra en la tienda de Doña Rosa: pide dos cosas, pregunta si hay algo y pregunta el precio.',
    persona: 'You are Doña Rosa, a kind grandmother who has a small shop in Santo Tomás, Atlántico. You speak simple English with a learner.', focus: 'Can I have...?, some/any and How much...?',
    re: '\\b(can i have|could i have|some|any|how much|how many|please)\\b', tip: 'Pide con Can I have some..., please?',
    turns: [
      { s: 'Good morning! What can I get you?', g: 'Of course, here you are.', o: [['Can I have some bread, please?', 2, 'Of course! Here is some fresh bread.'], ['I want bread.', 1, 'Ah, you want some bread. Here you are!'], ['Give me a bread.', 1, 'Some bread? Of course, here you are.']] },
      { s: 'Anything else?', g: 'Let me check... yes!', o: [['Have you got any mangoes?', 2, 'Yes, I\'ve got some lovely mangoes today.'], ['Have you got some mango?', 1, 'Any mangoes? Yes, I\'ve got some!'], ['There is mangoes?', 1, 'Are there any mangoes? Yes, there are!']] },
      { s: 'OK. Anything more, my dear?', g: 'Thank you! Have a nice day.', o: [['No, thanks. How much is it?', 2, 'It\'s six thousand pesos, please.'], ['How many is it?', 1, 'How much is it? It\'s six thousand pesos.'], ['How much cost?', 1, 'How much is it? Six thousand pesos, please.']] }
    ]
  },
  cando: ['I can ask for things politely in a shop.', 'I can ask and say prices in pesos.', 'I can use some and any correctly.', 'I can understand a short text about food.'],
  now: 'Comprar con cortesía (<b>Can I have...?</b>), usar <b>some/any</b>, distinguir <b>How much / How many</b> y decir precios grandes en pesos.',
  exam: [
    { t: 'mc', item: 'much', q: 'How ___ money have you got?', o: ['much', 'many', 'any'], a: 0, m: 'How much money have you got?', ex: 'Money es incontable → How much.' },
    { t: 'cloze', item: 'some', text: 'There are ___ oranges in the kitchen. Do you want one?', o: ['some', 'any', 'much'], a: 0, m: 'There are some oranges in the kitchen.', ex: 'Afirmativo con plural → some.' },
    { t: 'type', item: 'price', text: 'Escribe en letras: 2,000 = two ___', acc: ['thousand'], m: 'two thousand', ex: 'Mil = thousand. Sin -s: two thousand, no "two thousands".' },
    { t: 'order', item: 'can', es: '¿Me da un vaso de jugo de corozo, por favor?', words: ['Can', 'I', 'have', 'a', 'glass', 'of', 'corozo', 'juice,', 'please?'], m: 'Can I have a glass of corozo juice, please?', ex: 'Can I have + a glass of + bebida, please?' }
  ]
});
