/* Ceiba · B2 · Unidad 4 «It must have been amazing». Contenido original escrito para Ceiba. Personajes ficticios. */
CEIBA.addUnit({
  id: 'b2-4', level: 'B2', n: 4, title: 'It must have been amazing', topic: 'Modales de deducción: must, might, could, can\'t (presente y pasado)',
  ep: 'The Lost City', place: 'Episodio 4 · Teyuna (Ciudad Perdida), Sierra Nevada', hero: 'Isabel y Andrés llegan a Teyuna y tratan de imaginar cómo era',
  mins: 14, skills: ['E', 'L', 'W', 'M', 'C'],
  people: { I: { name: 'Isabel', g: 'f', color: '#d6457a' }, A: { name: 'Andrés', g: 'm', color: '#2f7fd1' } },
  items: { mustp: 'must / can\'t (presente)', might: 'might / may / could', musthave: 'must have + participio', canthave: 'can\'t / couldn\'t have', mighthave: 'might have / could have', evid: 'deducir con evidencia' },
  vocab: ['terrace', 'stairway', 'ruins', 'archaeologist', 'settlement', 'ancestors', 'jungle', 'trek', 'abandon', 'evidence', 'ceremony', 'guardian'],
  story: [
    ['A', 'Finally! One thousand two hundred steps... My legs must be made of jelly now.', '¡Por fin! Mil doscientos escalones... Mis piernas deben ser de gelatina a estas alturas.'],
    ['I', 'Look at those round stone terraces. They must have been the bases of houses.', 'Mira esas terrazas redondas de piedra. Deben haber sido las bases de las casas.'],
    ['A', 'Thousands of people might have lived here. It can\'t have been easy to build all this in the middle of the jungle.', 'Pudieron haber vivido aquí miles de personas. No pudo haber sido fácil construir todo esto en medio de la selva.'],
    ['I', 'The guide said the stones came from the river. They must have carried them up by hand.', 'El guía dijo que las piedras venían del río. Deben haberlas subido a mano.'],
    ['A', 'And why did they leave? Do you think it could have been a disease?', '¿Y por qué se fueron? ¿Crees que pudo haber sido una enfermedad?'],
    ['I', 'It may have been diseases brought by the Spanish, or wars. Nobody knows for sure.', 'Puede que hayan sido enfermedades traídas por los españoles, o guerras. Nadie lo sabe con certeza.'],
    ['A', 'Who is that man in white near the top terrace?', '¿Quién es ese señor de blanco cerca de la terraza más alta?'],
    ['I', 'He might be a mamo, a spiritual leader of the Kogui. For them this isn\'t a ruin; it\'s a living sacred place.', 'Puede ser un mamo, un líder espiritual kogui. Para ellos esto no es una ruina; es un lugar sagrado vivo.'],
    ['A', 'Then we should be quiet and respectful. This must be one of the most special places in Colombia.', 'Entonces deberíamos estar en silencio y con respeto. Este debe ser uno de los lugares más especiales de Colombia.']
  ],
  check: [
    { t: 'mc', item: 'musthave', kick: 'Comprensión auditiva', listen: 1, q: 'What does Isabel think the stone terraces were?', o: ['The bases of houses', 'Football fields', 'Modern buildings'], a: 0, m: 'They must have been the bases of houses.', ex: '"They must have been the bases of houses." Deducción casi segura sobre el pasado.' },
    { t: 'mc', item: 'might', kick: 'Comprensión auditiva', listen: 7, q: 'Who might the man in white be?', o: ['A mamo, a Kogui spiritual leader', 'A tourist guide', 'An archaeologist from Bogotá'], a: 0, m: 'He might be a mamo, a spiritual leader of the Kogui.', ex: '"He might be a mamo, a spiritual leader of the Kogui."' }
  ],
  grammar: {
    q: '¿Cómo digo qué tan seguro estoy de algo que no puedo comprobar?',
    cards: [
      { h: 'Presente: deducir con evidencia', tl: [['Casi seguro que sí / que no', 'This <b>must be</b> a sacred place. · That <b>can\'t be</b> the guide; he\'s too young.'], ['Posible', 'He <b>might / may / could be</b> a mamo.']], p2: 'Ojo: lo contrario de <b>must</b> en deducción es <b>can\'t</b>, no <s>mustn\'t</s> (que significa prohibido).' },
      { h: 'Pasado: modal + have + participio', tl: [['Casi seguro', 'They <b>must have carried</b> the stones by hand. · It <b>can\'t have been</b> easy.'], ['Posible', 'It <b>might have been</b> a disease. · They <b>could have left</b> because of wars.']] },
      { h: 'Grados de certeza', p: '100 % → <b>must (have)</b> · 50 % → <b>might / may / could (have)</b> · 0 % → <b>can\'t / couldn\'t (have)</b>. Compara con el español: <i>Debe haber sido difícil</i> = It <b>must have been</b> difficult. <i>Pudo haber sido</i> = It <b>could/might have been</b>. Error típico: <s>must have went</s> → must have <b>gone</b> (participio).', tip: true }
    ]
  },
  practice: [
    { t: 'mc', item: 'mustp', q: 'She\'s been walking for five hours. She ___ tired.', o: ['must be', 'can\'t be', 'mustn\'t be'], a: 0, m: 'She must be tired.', ex: 'Evidencia fuerte → must be.' },
    { t: 'mc', item: 'mustp', q: 'That ___ Andrés. He\'s in Bogotá this week.', o: ['can\'t be', 'mustn\'t be', 'must be'], a: 0, m: 'That can\'t be Andrés.', ex: 'Imposible → can\'t be (no mustn\'t).' },
    { t: 'cloze', item: 'musthave', text: 'The streets are wet. It ___ rained last night.', o: ['must have', 'can\'t have', 'should'], a: 0, m: 'It must have rained last night.', ex: 'Evidencia (calles mojadas) → must have + participio.' },
    { t: 'cloze', item: 'canthave', text: 'He ___ the exam. He didn\'t even go to school that day!', o: ['can\'t have passed', 'must have passed', 'might pass'], a: 0, m: 'He can\'t have passed the exam.', ex: 'Imposible en el pasado → can\'t have + participio.' },
    { t: 'type', item: 'mighthave', text: 'I can\'t find my keys. I ___ have left them at school. (posibilidad)', acc: ['might', 'may', 'could'], m: 'I might have left them at school.', ex: 'Posibilidad en el pasado: might / may / could have.' },
    { t: 'type', item: 'musthave', text: 'The ancient people must have ___ (know) a lot about engineering.', acc: ['known'], m: 'The ancient people must have known a lot about engineering.', ex: 'Must have + participio: known.' },
    { t: 'order', item: 'canthave', es: 'No pudo haber sido fácil vivir sin electricidad.', words: ['It', 'can\'t', 'have', 'been', 'easy', 'to', 'live', 'without', 'electricity.'], m: 'It can\'t have been easy to live without electricity.', ex: 'Can\'t have been = no pudo haber sido.' },
    { t: 'dict', item: 'mighthave', say: 'It might have been abandoned during the Spanish conquest.', acc: ['It might have been abandoned during the Spanish conquest'], m: 'It might have been abandoned during the Spanish conquest.', ex: 'Might have been + participio (pasiva).' },
    { t: 'read', title: 'Teyuna, the city in the clouds', task: 'Lee y responde.', text: ['High in the Sierra Nevada de Santa Marta lies Teyuna, better known as Ciudad Perdida. Archaeologists believe it was founded around the ninth century, which would make it several centuries older than Machu Picchu. More than 150 stone terraces, connected by paths and stairways, must have supported houses, temples and crops.', 'The city was abandoned around the time of the Spanish conquest. It may have suffered from new diseases or from conflicts in the region. It was "rediscovered" in the 1970s by looters, but the Indigenous peoples of the Sierra had always known it was there. Today visitors can only reach it after a trek of several days, and its care is shared with the Kogui, Arhuaco and Wiwa communities, for whom it remains a sacred place.'], src: 'Texto original escrito para Ceiba con información pública del ICANH. Las fechas son estimaciones arqueológicas.' },
    { t: 'mc', item: 'evid', ref: true, q: 'Why does the text put "rediscovered" in quotation marks?', o: ['Because the Indigenous peoples had always known the city existed.', 'Because the looters lied about the date.', 'Because it was never lost.'], a: 0, m: 'Because the Indigenous peoples of the Sierra had always known it was there.', ex: 'Las comillas cuestionan la palabra: los pueblos de la Sierra siempre supieron que estaba allí.' },
    { t: 'mc', item: 'mighthave', ref: true, q: 'According to the text, why was the city abandoned?', o: ['Nobody knows for sure; it may have been diseases or conflicts.', 'It was destroyed by an earthquake.', 'The people moved to Santa Marta.'], a: 0, m: 'It may have suffered from new diseases or conflicts.', ex: 'El texto usa may have: es una hipótesis, no un hecho comprobado.' }
  ],
  write: {
    kind: 'texto especulativo', task: 'El misterio de la foto', prompt: 'Imagina que encuentras una foto antigua de tu pueblo o de tu familia, sin fecha ni nombres. Descríbela y deduce: quiénes deben ser, cuándo pudo haber sido tomada, qué pudo haber pasado. Usa modales de deducción en presente y en pasado.',
    min: 120, max: 180, check: ['Usé must / might / can\'t en presente.', 'Usé must have / might have / can\'t have + participio.', 'Justifiqué cada deducción con evidencia de la foto.', 'Usé distintos grados de certeza.'],
    model: 'In my grandmother\'s house I found a black-and-white photo of a big group of people in front of a church. It must be the church of Santo Tomás, because I recognise the tower. The photo can\'t have been taken recently: the men are wearing hats and the cars look very old. It might have been taken in the 1960s. Everybody is wearing elegant clothes, so it must have been a special day. It could have been a wedding, but I can\'t see a bride. Maybe it was a religious celebration. The little girl in the front might be my grandmother, because she has the same eyes. If she doesn\'t remember, someone at the church might know the story. I must ask her this weekend!'
  },
  chat: {
    who: 'A', item: 'musthave', goal: 'ayuda a Andrés a resolver pequeños misterios con deducciones en presente y pasado.',
    persona: 'You are Andrés, a university student who loves mysteries and archaeology, chatting after a trip to Ciudad Perdida.', focus: 'modals of deduction (must, might, could, can\'t) in the present and past',
    re: '\\b(must|might|may|could|can\'t|cannot|can not|couldn\'t|could not)( not)? (be|have)\\b', tip: 'Deduce: It must be..., It might have been..., It can\'t have...',
    turns: [
      { s: 'There\'s a big bag outside the classroom door. Whose do you think it is?', g: 'Good thinking, detective!', o: [['It must be the new student\'s. He had a big bag this morning.', 2, 'It must be the new student\'s. Good thinking!'], ['It must to be the new student\'s.', 1, 'It must be the new student\'s. Good deduction!'], ['It is maybe of the new student.', 1, 'It might be the new student\'s. Possible!']] },
      { s: 'My plants died while I was away. What could have happened?', g: 'Poor plants!', o: [['They might have died because nobody watered them.', 2, 'Nobody watered them. That might be it!'], ['They must died for no water.', 1, 'They must have died because there was no water. Poor plants!'], ['Maybe they have died because of the sun.', 1, 'They might have died because of the sun. Possible!']] },
      { s: 'People built Teyuna without machines. How did they do it?', g: 'Incredible, right?', o: [['They must have worked together for many years.', 2, 'They must have worked together for years. Incredible!'], ['They must worked together.', 1, 'They must have worked together. Incredible!'], ['It can\'t be easy.', 1, 'It can\'t have been easy, right? Incredible!']] }
    ]
  },
  cando: ['I can make deductions about the present with must, might and can\'t.', 'I can speculate about the past with modal + have + past participle.', 'I can show how certain I am about a fact or hypothesis.', 'I can understand a text that separates facts from hypotheses.'],
  now: 'Deducir y especular con <b>must, might, could, can\'t</b> en presente y con <b>modal + have + participio</b> en pasado, mostrando cuánta certeza tienes.',
  exam: [
    { t: 'mc', item: 'canthave', q: 'You ___ seen Daniel at the party. He was in Medellín.', o: ['can\'t have', 'must have', 'should have'], a: 0, m: 'You can\'t have seen Daniel at the party.', ex: 'Imposible en el pasado → can\'t have.' },
    { t: 'cloze', item: 'might', text: 'Don\'t throw that box away. We ___ need it later.', o: ['might', 'must have', 'can\'t'], a: 0, m: 'We might need it later.', ex: 'Posibilidad futura → might.' },
    { t: 'type', item: 'musthave', text: 'The lights are off and nobody answers. They must ___ gone out. (una palabra)', acc: ['have'], m: 'They must have gone out.', ex: 'Must have + participio.' },
    { t: 'order', item: 'mighthave', es: 'Puede que hayan perdido el bus.', words: ['They', 'might', 'have', 'missed', 'the', 'bus.'], m: 'They might have missed the bus.', ex: 'Might have + participio = puede que hayan...' }
  ]
});
