/* Ceiba · B1 · Unidad 2 «Plans and predictions». Contenido original escrito para Ceiba. Personajes ficticios. */
CEIBA.addUnit({
  id: 'b1-2', level: 'B1', n: 2, title: 'Plans and predictions', topic: 'Futuro: will, be going to y present continuous para citas',
  ep: 'Next stop: Tayrona', place: 'Episodio 2 · Hostal en Santa Marta', hero: 'Valentina y Sam organizan su viaje al Tayrona',
  mins: 13, skills: ['E', 'L', 'W', 'C'],
  people: { V: { name: 'Valentina', g: 'f', color: '#ec5a42' }, S: { name: 'Sam', g: 'm', color: '#11a3a0' } },
  items: { arr: 'present continuous (arreglos fijos)', going: 'going to (intención)', will: 'will (predicción / opinión)', offer: 'I\'ll... (decisión en el momento)', prob: 'probably / definitely', time: 'when / as soon as + presente' },
  vocab: ['national park', 'trail', 'hike', 'hammock', 'campsite', 'entrance fee', 'book', 'forecast', 'tide', 'currents', 'indigenous', 'sacred'],
  story: [
    ['S', 'So, are we still going to Tayrona tomorrow?', 'Entonces, ¿sí vamos mañana al Tayrona?'],
    ['V', 'Yes! I\'ve checked everything. We\'re taking the 6 a.m. bus from the market.', '¡Sí! Ya revisé todo. Tomamos el bus de las 6 a. m. desde el mercado.'],
    ['S', 'Great. I\'m going to walk to Cabo San Juan. People say it\'s the most beautiful beach.', 'Genial. Voy a caminar hasta el Cabo San Juan. Dicen que es la playa más bonita.'],
    ['V', 'It\'s a long walk. It\'ll probably take two hours, and it\'ll be really hot.', 'Es una caminata larga. Probablemente tome dos horas y va a hacer mucho calor.'],
    ['S', 'Oh no, I haven\'t got a hat.', 'Ay, no tengo sombrero.'],
    ['V', 'Don\'t worry, I\'ll lend you mine. I\'ve got two.', 'Tranquilo, te presto el mío. Tengo dos.'],
    ['S', 'Thanks! Do you think we\'ll be able to swim there?', '¡Gracias! ¿Crees que podremos nadar allá?'],
    ['V', 'At Cabo San Juan, yes. But at some beaches the currents are very strong. We definitely won\'t swim where there are red flags.', 'En el Cabo San Juan, sí. Pero en algunas playas las corrientes son muy fuertes. Definitivamente no nadaremos donde haya banderas rojas.'],
    ['S', 'Deal. I\'ll set my alarm as soon as we finish dinner.', 'Trato hecho. Pongo la alarma apenas terminemos de cenar.']
  ],
  check: [
    { t: 'mc', item: 'arr', kick: 'Comprensión auditiva', listen: 1, q: 'How are they travelling to the park?', o: ['By bus, at 6 a.m.', 'By car, at noon', 'On foot from the hostel'], a: 0, m: 'They\'re taking the 6 a.m. bus.', ex: '"We\'re taking the 6 a.m. bus from the market." Es un arreglo fijo: present continuous.' },
    { t: 'mc', item: 'offer', kick: 'Comprensión auditiva', listen: 5, q: 'What does Valentina offer Sam?', o: ['To lend him a hat', 'To buy him a ticket', 'To carry his bag'], a: 0, m: 'She offers to lend him a hat.', ex: '"Don\'t worry, I\'ll lend you mine." Decide en el momento: will.' }
  ],
  grammar: {
    q: '¿Cuál futuro uso: will, going to o el present continuous?',
    cards: [
      { h: 'Tres futuros, tres ideas', tl: [['Present continuous: lo que ya está acordado', 'We<b>\'re taking</b> the 6 a.m. bus. (tenemos los tiquetes, hay hora)'], ['Be going to: lo que decidiste hacer', 'I<b>\'m going to walk</b> to Cabo San Juan. (es mi intención)']], p2: 'Y <b>will</b>: lo que crees o predices (<i>It<b>\'ll</b> be hot</i>), y lo que decides en ese instante: ofrecer, prometer, aceptar (<i>I<b>\'ll</b> lend you mine</i>).' },
      { h: 'Grados de seguridad', p: '<b>definitely</b> (100 %) · <b>probably</b> · <b>I think</b> · <b>I don\'t think</b> · <b>definitely won\'t</b>. Orden: <i>It\'ll <b>probably</b> rain</i>, pero <i>It <b>probably won\'t</b> rain</i> (antes de won\'t). <i>I don\'t think it\'ll rain</i> es más natural que <s>I think it won\'t rain</s>.' },
      { h: 'Después de when, as soon as, before, after, until', p: 'En español usamos subjuntivo (<i>cuando lleguemos</i>); en inglés va el <b>presente</b>, nunca will: <i>I\'ll call you <b>when</b> we <b>arrive</b></i>, no <s>when we will arrive</s>.', tip: true }
    ]
  },
  practice: [
    { t: 'mc', item: 'arr', q: 'I can\'t meet you on Friday. I ___ the dentist at four.', o: ['\'m seeing', '\'ll see', 'see'], a: 0, m: 'I\'m seeing the dentist at four.', ex: 'Cita con hora y lugar → present continuous.' },
    { t: 'mc', item: 'offer', q: 'A: This bag is really heavy! B: Wait, I ___ you.', o: ['\'ll help', '\'m going to help', '\'m helping'], a: 0, m: 'Wait, I\'ll help you.', ex: 'Ofrecimiento espontáneo → will.' },
    { t: 'cloze', item: 'going', text: 'I\'ve decided. After school I ___ study tourism.', o: ['\'m going to', '\'ll', 'am'], a: 0, m: 'After school I\'m going to study tourism.', ex: 'Una decisión ya tomada (I\'ve decided) → going to.' },
    { t: 'cloze', item: 'prob', text: 'The forecast says sun. I don\'t think it ___ rain tomorrow.', o: ['will', 'won\'t', 'is going'], a: 0, m: 'I don\'t think it will rain tomorrow.', ex: 'I don\'t think + will (la negación va en think).' },
    { t: 'type', item: 'time', text: 'I\'ll send you a message as soon as I ___ (get) to the hostel.', acc: ['get'], m: 'I\'ll send you a message as soon as I get to the hostel.', ex: 'Después de as soon as: presente (get), no will.' },
    { t: 'type', item: 'will', text: 'In 2050 most cars ___ (be) electric. (predicción)', acc: ['will be', '\'ll be'], m: 'In 2050 most cars will be electric.', ex: 'Predicción basada en opinión → will.' },
    { t: 'order', item: 'prob', es: 'Probablemente lleguemos tarde.', words: ['We\'ll', 'probably', 'arrive', 'late.'], m: 'We\'ll probably arrive late.', ex: 'Probably va después de will (we\'ll probably).' },
    { t: 'dict', item: 'arr', say: 'We\'re meeting our guide at the entrance at seven.', acc: ['We\'re meeting our guide at the entrance at seven', 'We are meeting our guide at the entrance at seven'], m: 'We\'re meeting our guide at the entrance at seven.', ex: 'Arreglo con hora y lugar → present continuous.' },
    { t: 'read', title: 'Visiting Tayrona responsibly', task: 'Lee la guía para visitantes y responde.', text: ['Tayrona National Natural Park is one of the most visited protected areas in Colombia. Its forests and beaches are part of the ancestral territory of the Kogui, Arhuaco, Wiwa and Kankuamo peoples of the Sierra Nevada de Santa Marta, who consider many places sacred.', 'The park closes for a few weeks several times a year. These closures allow nature to recover and respect the spiritual activities of the Indigenous communities, so check the dates before you go. Inside the park you won\'t find many shops, so bring water and take all your rubbish back with you. Swimming is prohibited on several beaches because of strong currents.'], src: 'Texto original escrito para Ceiba con información pública de Parques Nacionales Naturales de Colombia.' },
    { t: 'mc', item: 'will', ref: true, q: 'Why does the park close sometimes?', o: ['To let nature recover and respect Indigenous spiritual activities.', 'Because there are too many shops.', 'Because the beaches are private.'], a: 0, m: 'To let nature recover and respect Indigenous spiritual activities.', ex: 'El texto da las dos razones: recuperación de la naturaleza y respeto a las actividades espirituales.' },
    { t: 'mc', item: 'prob', ref: true, q: 'What should visitors do with their rubbish?', o: ['Take it back with them.', 'Leave it at the campsite.', 'Give it to the Indigenous communities.'], a: 0, m: 'They should take it back with them.', ex: '"Take all your rubbish back with you."' }
  ],
  write: {
    kind: 'correo', task: 'Tu plan de vacaciones', prompt: 'Escribe un correo a un amigo sobre tus planes para las vacaciones: qué ya está acordado (present continuous), qué piensas hacer (going to), qué crees que pasará (will) y ofrécele algo (I\'ll...).',
    min: 70, max: 120, check: ['Usé el present continuous para algo ya acordado.', 'Usé be going to para una intención.', 'Hice una predicción con will, probably o definitely.', 'Usé when o as soon as + presente.'],
    model: 'Hi Sam,\nGuess what? My family and I are travelling to La Guajira in December. We\'re leaving on the 20th and we\'re staying in Riohacha for three days. I\'m going to visit the salt flats in Manaure and I\'m going to try the local food. It\'ll probably be windy, but I think it\'ll be amazing. I\'ll send you photos as soon as I get there. If you want, I\'ll find you some information about the Wayuu bags.\nTalk soon,\nVale'
  },
  chat: {
    who: 'S', item: 'going', goal: 'cuéntale a Sam tus planes para el fin de semana, haz una predicción y ofrécele ayuda.',
    persona: 'You are Sam, a friendly Canadian backpacker travelling in the Colombian Caribbean.', focus: 'future forms: present continuous for arrangements, going to for intentions, will for predictions and offers',
    re: '[a-z]+\'ll\\b|\\b(going to|will|won\'t|will not|am [a-z]+ing|are [a-z]+ing|is [a-z]+ing|probably|definitely)\\b', tip: 'Usa going to para planes y will para predicciones u ofrecimientos.',
    turns: [
      { s: 'What are you doing this weekend?', g: 'Sounds like a plan!', o: [['I\'m visiting my cousins in Barranquilla on Saturday.', 2, 'You\'re visiting your cousins on Saturday. Nice plan!'], ['I will visit my cousins, I have tickets.', 1, 'Oh, you\'re visiting your cousins. You have tickets, cool!'], ['I visit my cousins.', 1, 'So you\'re visiting your cousins. Nice!']] },
      { s: 'Do you think the weather will be good?', g: 'Let\'s hope so!', o: [['It\'ll probably be hot, but I don\'t think it\'ll rain.', 2, 'Hot but no rain. Perfect!'], ['I think it won\'t rain probably.', 1, 'You don\'t think it\'ll rain. Great!'], ['It is going to be hot maybe.', 1, 'It\'ll probably be hot. OK!']] },
      { s: 'I don\'t know how to get to the bus station...', g: 'Thank you so much!', o: [['Don\'t worry, I\'ll take you there.', 2, 'You\'ll take me? That\'s so kind!'], ['I\'m going to take you there.', 1, 'You\'ll take me there? Thanks!'], ['I take you.', 1, 'You\'ll take me there? Thank you!']] }
    ]
  },
  cando: ['I can talk about fixed arrangements with the present continuous.', 'I can explain my intentions with be going to.', 'I can make predictions and offers with will.', 'I can understand a visitor guide to a natural park.'],
  now: 'Elegir el futuro adecuado: <b>present continuous</b> para lo acordado, <b>going to</b> para intenciones y <b>will</b> para predicciones y ofrecimientos, con <b>when / as soon as + presente</b>.',
  exam: [
    { t: 'mc', item: 'offer', q: 'A: I\'m thirsty. B: I ___ get you some water.', o: ['\'ll', '\'m getting', '\'m going to'], a: 0, m: 'I\'ll get you some water.', ex: 'Decisión espontánea → will.' },
    { t: 'cloze', item: 'arr', text: 'Our flight is booked. We ___ for Bogotá at 7:30 tomorrow.', o: ['are leaving', 'will leave', 'leave to'], a: 0, m: 'We are leaving for Bogotá at 7:30 tomorrow.', ex: 'Vuelo reservado → present continuous.' },
    { t: 'type', item: 'time', text: 'Call me before you ___ (go) to the airport.', acc: ['go'], m: 'Call me before you go to the airport.', ex: 'Después de before: presente.' },
    { t: 'order', item: 'prob', es: 'Probablemente no terminen la carretera este año.', words: ['They', 'probably', 'won\'t', 'finish', 'the', 'road', 'this', 'year.'], m: 'They probably won\'t finish the road this year.', ex: 'Probably va antes de won\'t.' }
  ]
});
