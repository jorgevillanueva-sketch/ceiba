/* Ceiba · Prueba de ubicación (4 preguntas por nivel) y retos de nivel (15 preguntas por nivel).
   Preguntas originales escritas para Ceiba, inspiradas en los formatos de los exámenes Cambridge, sin copiar ninguno. */
(function (C) {
const lvl = id => C.LEVELS.find(l => l.id === id);
const mc = (kick, q, o, ex, extra) => Object.assign({t: 'mc', kick, q, o, a: 0, m: q.replace('___', o[0]), ex}, extra || {});
const cz = (kick, text, o, ex, extra) => Object.assign({t: 'cloze', kick, text, o, a: 0, m: text.replace('___', o[0]), ex}, extra || {});
const ty = (kick, text, acc, ex, extra) => Object.assign({t: 'type', kick, text, acc, m: text.replace('___', acc[0]), ex}, extra || {});
const kw = (lead, key, text, acc, ex) => ({t: 'kwt', kick: 'Transformación con palabra clave', lead, key, text, acc, m: text.replace('___', acc[0]), ex});
const wf = (stem, text, acc, ex) => ({t: 'wf', kick: 'Formación de palabras', stem, text, acc, m: text.replace('___', acc[0]), ex});
const ls = (who, say, q, o, ex) => ({t: 'mc', kick: 'Comprensión auditiva', listen: 1, who, say, q, o, a: 0, m: say, ex});

/* ---------- Prueba de ubicación: de lo más fácil a lo más difícil ---------- */
C.placement([
  Object.assign(mc('Verbo to be', 'My name ___ Ama. I am from Ghana.', ['is', 'are', 'am']), {lv: 'A1'}),
  Object.assign(mc('Presente simple', 'Tomás ___ football every Saturday.', ['plays', 'play', 'playing']), {lv: 'A1'}),
  Object.assign(mc('There is / there are', '___ two parks near my house.', ['There are', 'There is', 'It is']), {lv: 'A1'}),
  Object.assign(ty('Preposiciones', 'I get up ___ 6 o\'clock.', ['at']), {lv: 'A1'}),
  Object.assign(mc('Pasado simple', 'Last weekend we ___ to Salento.', ['went', 'go', 'goed']), {lv: 'A2'}),
  Object.assign(mc('Comparativos', 'Bogotá is ___ than Pereira.', ['bigger', 'more big', 'biggest']), {lv: 'A2'}),
  Object.assign(mc('Cuantificadores', 'How ___ water do you drink every day?', ['much', 'many', 'lot']), {lv: 'A2'}),
  Object.assign(mc('Obligación', 'You ___ use your phone while you are driving.', ["mustn't", "don't have to", 'must']), {lv: 'A2'}),
  Object.assign(mc('Presente perfecto', 'I ___ to Cartagena three times.', ['have been', 'was', 'am going']), {lv: 'B1'}),
  Object.assign(mc('Segundo condicional', 'If I ___ more time, I would learn to play the guitar.', ['had', 'have', 'will have']), {lv: 'B1'}),
  Object.assign(mc('Voz pasiva', 'Colombian coffee ___ all over the world.', ['is sold', 'sells', 'is selling']), {lv: 'B1'}),
  Object.assign(mc('Pasado continuo', 'I ___ dinner when the phone rang.', ['was having', 'had', 'have had']), {lv: 'B1'}),
  Object.assign(mc('Used to / be used to', 'After a year in Toronto, I\'m used to ___ in the cold.', ['walking', 'walk', 'walked']), {lv: 'B2'}),
  Object.assign(mc('Estilo indirecto', 'She told me that she ___ the report the day before.', ['had finished', 'has finished', 'finishes']), {lv: 'B2'}),
  Object.assign(mc('Modales de deducción', 'The lights are off. They ___ gone to bed.', ['must have', 'should', 'can\'t']), {lv: 'B2'}),
  Object.assign(mc('Tercer condicional', 'If we had left earlier, we ___ the bus.', ["wouldn't have missed", "wouldn't miss", "didn't miss"]), {lv: 'B2'}),
  Object.assign(mc('Inversión negativa', 'Never ___ such a beautiful view.', ['have I seen', 'I have seen', 'I saw']), {lv: 'C1'}),
  Object.assign(mc('Condicional mixto', 'If I had studied medicine, I ___ a doctor now.', ['would be', 'would have been', 'will be']), {lv: 'C1'}),
  Object.assign(mc('Pasiva de reporte', 'The painting is believed ___ in the 17th century.', ['to have been painted', 'to paint', 'that it was painted']), {lv: 'C1'}),
  Object.assign(mc('Concesión', '___ the rain, the debate went ahead.', ['Despite', 'Although', 'Even though']), {lv: 'C1'})
]);

/* ---------- Reto A1 · tareas cortas tipo Saber 11 (partes 1 a 3) ---------- */
lvl('A1').test.push(
  ls('V', 'Hi! I\'m Valentina. I\'m fifteen and I\'m from Pereira.', 'How old is Valentina?', ['Fifteen.', 'Fourteen.', 'Fifty.'], 'Fifteen = 15. Fifty = 50.'),
  mc('Verbo to be', 'We ___ students at the same school.', ['are', 'is', 'am'], 'We + are.'),
  mc('Verbo to be (preguntas)', '___ your brother at home?', ['Is', 'Are', 'Do'], 'Pregunta con to be: Is + he/she/it.'),
  mc('Have got', 'Ama ___ two sisters and a brother.', ['has got', 'have got', 'is'], 'He / she / it + has got.'),
  mc('Posesivos', 'This is Tomás and that is ___ dog, Toby.', ['his', 'her', 'their'], 'De él = his.'),
  mc('Presente simple (negativo)', 'My dad ___ coffee in the evening.', ["doesn't drink", "don't drink", 'not drink'], 'He / she / it: doesn\'t + verbo base.'),
  mc('Frecuencia', 'I ___ late for school. I\'m very punctual!', ['am never', 'never am', 'never'], 'Con to be, el adverbio va después: I am never late.'),
  ty('La hora', 'School starts at half ___ seven (7:30).', ['past'], 'Half past seven = 7:30.'),
  mc('There is / there are', 'There ___ a bank next to the supermarket.', ['is', 'are', 'be'], 'There is + singular.'),
  mc('Preposiciones de lugar', 'The cat is ___ the table. It\'s sleeping on the floor below it.', ['under', 'on', 'behind'], 'Under = debajo.'),
  mc('Imperativos', '___ left at the church and walk straight on.', ['Turn', 'Turns', 'Turning'], 'Imperativo = verbo base.'),
  mc('Presente continuo', 'Look! Sam ___ a photo of the mountains.', ['is taking', 'takes', 'take'], 'Ahora mismo: am / is / are + -ing.'),
  mc('Can', 'Ama ___ speak three languages.', ['can', 'cans', 'can to'], 'Can no lleva -s ni to.'),
  ty('Vocabulario de familia', 'My mother\'s mother is my ___.', ['grandmother', 'grandma', 'granny'], 'La madre de mi madre = grandmother.'),
  cz('Lectura corta', 'Valentina lives in Pereira. She ___ to school by bus every day.', ['goes', 'go', 'going', 'is go'], 'Rutina, tercera persona: goes.')
);

/* ---------- Reto A2 · formato A2 Key ---------- */
lvl('A2').test.push(
  ls('T', 'Last Saturday I visited my grandparents in Salento. We ate trout and walked in the Cocora Valley.', 'What did Tomás do last Saturday?', ['He visited his grandparents.', 'He played football.', 'He stayed at home.'], '"Last Saturday I visited my grandparents in Salento."'),
  mc('Pasado simple', 'We ___ a great time at the festival.', ['had', 'haved', 'have'], 'Have → had (irregular).'),
  mc('Pasado simple (negativo)', 'I ___ the film. It was boring.', ["didn't like", "didn't liked", "not liked"], "Didn't + verbo base."),
  mc('Pasado simple (preguntas)', 'Where ___ you go on holiday?', ['did', 'were', 'do'], 'Where did you go...?'),
  mc('Some / any', 'Are there ___ bananas left?', ['any', 'some', 'a'], 'Any en preguntas y negativas.'),
  mc('How much / how many', 'How ___ eggs do we need for the cake?', ['many', 'much', 'lot'], 'Eggs se cuentan: how many.'),
  mc('Pedidos amables', "___ like a kilo of oranges, please.", ["I'd", 'I', "I'm"], "I'd like = quisiera."),
  mc('Comparativos', 'The Caribbean is ___ than the Andes.', ['hotter', 'more hot', 'hottest'], 'Hot → hotter (doble t).'),
  mc('Superlativos', 'Caño Cristales is one of ___ rivers in the world.', ['the most beautiful', 'the more beautiful', 'most beautiful'], 'Adjetivo largo: the most + adjetivo.'),
  mc('Going to', 'Look at those clouds! It ___ rain.', ['is going to', 'goes to', 'will going to'], 'Predicción con evidencia: going to.'),
  mc('Planes', "I can't come on Friday. I ___ my aunt.", ["'m visiting", 'visit', 'visited'], 'Plan fijo: presente continuo.'),
  mc('Obligación', 'Cyclists ___ wear a helmet. It\'s the law.', ['have to', "don't have to", 'can'], 'Obligación externa: have to.'),
  mc('Consejo', 'You look tired. You ___ go to bed early.', ['should', 'must to', 'have'], 'Consejo: should + verbo.'),
  cz('Normas de tránsito', 'Pedestrians should cross the street at the zebra ___.', ['crossing', 'line', 'walk', 'road'], 'Zebra crossing = paso de cebra.'),
  ty('Invitaciones', 'Would you like ___ come to my party on Saturday?', ['to'], 'Would you like + to + verbo.')
);

/* ---------- Reto B1 · formato B1 Preliminary ---------- */
lvl('B1').test.push(
  ls('S', "I've been to Colombia twice, but I've never visited the Pacific coast.", 'What has Sam never done?', ['Visited the Pacific coast.', 'Been to Colombia.', 'Travelled twice.'], '"...but I\'ve never visited the Pacific coast."'),
  mc('Presente perfecto', 'She ___ in Pereira since 2019.', ['has lived', 'lives', 'lived'], 'Since + punto de inicio: presente perfecto.'),
  mc('Presente perfecto vs. pasado', 'I ___ my keys yesterday, but I found them this morning.', ['lost', 'have lost', 'had lose'], 'Yesterday = momento terminado: pasado simple.'),
  mc('Futuro', "Don't worry, I ___ you with your homework.", ["'ll help", "'m helping", 'help'], 'Ofrecimiento espontáneo: will.'),
  mc('Pasado continuo', 'While we ___ along the road, a deer jumped out.', ['were driving', 'drove', 'have driven'], 'Acción en progreso interrumpida: was / were + -ing.'),
  mc('Segundo condicional', 'If I were you, I ___ the bus instead.', ['would take', 'will take', 'took'], 'Consejo: If I were you, I would...'),
  mc('Primer condicional', 'If it ___ tomorrow, we\'ll stay at home.', ['rains', 'will rain', 'rained'], 'If + presente, will + verbo.'),
  mc('Voz pasiva', 'The bridge ___ in 1950.', ['was built', 'built', 'is build'], 'Pasado pasivo: was / were + participio.'),
  mc('Voz pasiva', 'Coffee ___ in more than fifty countries.', ['is grown', 'grows up', 'is growing'], 'Hecho general pasivo: is + participio.'),
  kw("I started learning English three years ago.", 'BEEN', "I ___ English for three years.", ["have been learning", "'ve been learning"], 'For + periodo: have been + -ing.'),
  kw("It isn't necessary to bring food.", 'HAVE', "You ___ bring food.", ["don't have to", 'do not have to'], "No es necesario = don't have to."),
  cz('Vocabulario de viajes', 'Our flight was ___ because of the storm, so we left the next day.', ['delayed', 'missed', 'lost', 'late'], 'Delayed = retrasado.'),
  ty('Open cloze', 'I\'m looking forward ___ seeing you again.', ['to'], 'Look forward to + -ing.'),
  wf('DANGER', 'Driving fast in the rain is very ___.', ['dangerous'], 'danger → dangerous (adjetivo).'),
  mc('Relativos', 'That\'s the farm ___ my grandfather was born.', ['where', 'which', 'who'], 'Lugar: where.')
);

/* ---------- Reto B2 · formato B2 First ---------- */
lvl('B2').test.push(
  ls('R', "If I'd known about the strike, I would have taken an earlier flight.", 'What does Dr. Ruiz regret?', ['Not taking an earlier flight.', 'Going on strike.', 'Missing a meeting.'], 'Tercer condicional: lamenta no haber tomado un vuelo antes.'),
  mc('Used to', 'When I was a child, I ___ climb the mango tree in our garden.', ['used to', 'was used to', 'use to'], 'Hábito pasado: used to + verbo.'),
  mc('Be used to', "It took me months to get used to ___ on the left.", ['driving', 'drive', 'drove'], 'Get used to + -ing.'),
  mc('Presente perfecto continuo', "You look exhausted. ___ all night?", ['Have you been studying', 'Did you study', 'Are you studying'], 'Actividad reciente con efecto visible.'),
  mc('Estilo indirecto', 'He asked me where ___.', ['I lived', 'did I live', 'do I live'], 'Pregunta indirecta: orden de afirmación.'),
  mc('Verbos de reporte', 'She ___ me not to touch the painting.', ['warned', 'said', 'suggested'], 'Warn somebody not to do something.'),
  mc('Deducción en pasado', "He can't ___ the letter. He was in Medellín that day.", ['have written', 'write', 'had written'], "Imposible en el pasado: can't have + participio."),
  mc('Wish', 'I wish I ___ more time to travel.', ['had', 'have', 'will have'], 'Deseo presente: wish + pasado.'),
  mc('Wish (pasado)', "I wish I ___ so rude to her yesterday.", ["hadn't been", "wasn't", "haven't been"], 'Arrepentimiento: wish + past perfect.'),
  kw('I regret not studying harder for the exam.', 'WISH', 'I ___ harder for the exam.', ['wish I had studied', "wish I'd studied"], 'Wish + past perfect.'),
  kw('"Don\'t forget your passport," Mum said to me.', 'REMINDED', 'Mum ___ my passport.', ['reminded me not to forget', 'reminded me to take', 'reminded me to bring'], 'Remind somebody (not) to do something.'),
  kw("I'm sure she left the keys at the museum.", 'MUST', 'She ___ the keys at the museum.', ['must have left'], 'Seguridad en el pasado: must have + participio.'),
  wf('EXPECT', 'The museum mystery had a completely ___ ending.', ['unexpected'], 'expect → expected → unexpected.'),
  wf('DECIDE', 'Moving to Toronto was the best ___ I ever made.', ['decision'], 'decide → decision (sustantivo).'),
  cz('Multiple-choice cloze', 'The detective tried to ___ out who had taken the painting.', ['figure', 'make', 'take', 'look'], 'Figure out = descifrar, averiguar.')
);

/* ---------- Reto C1 · formato C1 Advanced ---------- */
lvl('C1').test.push(
  ls('D', 'Not only did the podcast reach thousands of listeners, but it also inspired other schools to start their own.', 'What else did the podcast achieve?', ['It inspired other schools to create podcasts.', 'It won a national prize.', 'It replaced English classes.'], '"...but it also inspired other schools to start their own."'),
  mc('Inversión negativa', 'Rarely ___ such dedication in a student.', ['have I seen', 'I have seen', 'I saw'], 'Rarely al inicio: auxiliar + sujeto.'),
  {t: 'mc', kick: 'Mediación: resume para otra persona', passage: 'CORREO DEL COLEGIO: Por la jornada electoral, el lunes no habrá clases. Las evaluaciones de esa semana pasan al miércoles y la salida pedagógica al Parque del Café se aplaza hasta nuevo aviso.', q: 'Your exchange friend from Toronto asks what the email says. Which is the best summary?', o: ["There's no school on Monday because of the elections, the tests have been moved to Wednesday, and the trip to the Parque del Café has been postponed.", 'School is closed all week, and the tests and the trip have been cancelled.', "Monday's tests will take place at the Parque del Café during the elections.", 'The trip is on Monday, and the tests will be after the elections.'], a: 0, m: "There's no school on Monday because of the elections, the tests have been moved to Wednesday, and the trip to the Parque del Café has been postponed.", ex: 'Mediar es transmitir lo esencial con exactitud: sin clases el lunes, evaluaciones el miércoles y salida aplazada (no cancelada).', cam: 'Formato C1 · mediación (MCER, Volumen complementario 2020)'},
  mc('Oraciones escindidas', '___ I admire most about her is her honesty.', ['What', 'That', 'Which'], 'What-cleft: What I admire most is...'),
  mc('Condicional mixto', "If she hadn't moved abroad, she ___ fluent in English now.", ["wouldn't be", "wouldn't have been", "won't be"], 'Causa pasada, resultado presente.'),
  mc('Would rather', "I'd rather you ___ me before posting the photo.", ['asked', 'ask', 'will ask'], 'Would rather + sujeto + pasado.'),
  mc('Pasiva de reporte', 'The ancient path is thought ___ by the Quimbaya people.', ['to have been used', 'to use', 'being used'], 'Pasado pasivo: to have been + participio.'),
  mc('Concesión', "That's a valid argument, ___ a rather simplistic one.", ['albeit', 'despite', 'whereas'], 'Albeit + adjetivo / sustantivo.'),
  mc('Cláusulas de participio', '___ the evidence, the committee changed its decision.', ['Having reviewed', 'Reviewed', 'To have reviewed'], 'Acción anterior: Having + participio.'),
  kw("It's time we did something about plastic waste.", 'HIGH', "It's ___ something about plastic waste.", ['high time we did'], "It's high time + pasado."),
  kw('People say that the bridge was designed by a local engineer.', 'SAID', 'The bridge ___ designed by a local engineer.', ['is said to have been'], 'Pasiva de reporte en pasado.'),
  kw('Although he was tired, he finished the essay.', 'SPITE', 'In ___ tired, he finished the essay.', ['spite of being', 'spite of feeling'], 'In spite of + -ing.'),
  wf('CONTROVERSY', 'The use of AI in exams remains highly ___.', ['controversial'], 'controversy → controversial.'),
  {t: 'mc', kick: 'Mediación: explica con palabras sencillas', passage: 'Notwithstanding the considerable benefits of artificial intelligence, educators have expressed reservations about its indiscriminate use in assessment.', q: 'Your brother Tomás (A2 level) asks what this sentence means. Which explanation is best for him?', o: ['AI is very useful, but teachers are worried about using it for tests without care.', 'Teachers think AI is useless and want to ban it.', 'AI has made tests much easier for teachers.', 'Teachers use AI to give students better marks.'], a: 0, m: 'AI is very useful, but teachers are worried about using it for tests without care.', ex: 'Mediar también es simplificar sin cambiar el sentido. Notwithstanding = a pesar de; reservations = dudas o preocupaciones; indiscriminate = sin criterio.', cam: 'Formato C1 · mediación (MCER, Volumen complementario 2020)'},
  cz('Colocaciones', 'The new campaign aims to ___ awareness of road safety among teenagers.', ['raise', 'rise', 'arise', 'grow'], 'Colocación: raise awareness.')
);

})(window.CEIBA || require('../data.js'));
