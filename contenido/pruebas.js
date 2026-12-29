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
  Object.assign(mc('Cuantificadores', 'How ___ water do you drink every day?', ['much', 'many', 'lots']), {lv: 'A2'}),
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
  ls('V', 'Hi! I\'m Valentina. I\'m sixteen and I\'m from Pereira.', 'How old is Valentina?', ['Sixteen.', 'Seventeen.', 'Sixty.'], 'Sixteen = 16. Sixty = 60.'),
  mc('Verbo to be', 'We ___ students at the same school.', ['are', 'is', 'am'], 'We + are.'),
  mc('Verbo to be (preguntas)', '___ your brother at home?', ['Is', 'Are', 'Do'], 'Pregunta con to be: Is + he/she/it.'),
  mc('Have got', 'Ama ___ two sisters and a brother.', ['has got', 'have got', 'is'], 'He / she / it + has got.'),
  mc('Posesivos', 'This is Tomás and that is ___ dog, Coco.', ['his', 'her', 'their'], 'De él = his.'),
  mc('Presente simple (negativo)', 'My dad ___ coffee in the evening.', ["doesn't drink", "don't drink", 'not drink'], 'He / she / it: doesn\'t + verbo base.'),
  mc('Frecuencia', 'I ___ late for school. I\'m very punctual!', ['am never', 'never am', 'never'], 'Con to be, el adverbio va después: I am never late.'),
  ty('La hora', 'School starts at half ___ seven (7:30).', ['past'], 'Half past seven = 7:30.'),
  mc('There is / there are', 'There ___ a bank next to the supermarket.', ['is', 'are', 'be'], 'There is + singular.'),
  mc('Preposiciones de lugar', 'The cat is ___ the table. It\'s sleeping on the floor below it.', ['under', 'on', 'behind'], 'Under = debajo.'),
  mc('Imperativos', '___ left at the church and walk straight on.', ['Turn', 'Turns', 'Turning'], 'Imperativo = verbo base.'),
  mc('Presente continuo', 'Look! Ama ___ a photo of the mountains.', ['is taking', 'takes', 'take'], 'Ahora mismo: am / is / are + -ing.'),
  mc('Can', 'Ama ___ speak three languages.', ['can', 'cans', 'can to'], 'Can no lleva -s ni to.'),
  ty('Vocabulario de familia', 'My mother\'s mother is my ___.', ['grandmother', 'grandma', 'granny'], 'La madre de mi madre = grandmother.'),
  cz('Lectura corta', 'Valentina lives in Pereira. She ___ to school by bus every day.', ['goes', 'go', 'going', 'is go'], 'Rutina, tercera persona: goes.'),
ls('A', "My brother is a nurse and my mum is a teacher.", 'What is Ama\'s brother\'s job?', ['He is a nurse.', 'He is a teacher.', 'He is a student.'], '"My brother is a nurse."'),
  ls('T', 'Go straight on and turn right at the bank.', 'Where do you turn right?', ['At the bank.', 'At the church.', 'At the school.'], '"Turn right at the bank."'),
  mc('Lee el aviso', 'Where can you see this notice?', ['In a library.', 'In a swimming pool.', 'On a bus.'], 'Books y quiet: biblioteca.', {notice: 'PLEASE BE QUIET. RETURN YOUR BOOKS HERE.', m: 'Please be quiet. Return your books here.'}),
  mc('Lee el aviso', 'What does this notice mean?', ['You cannot take food inside.', 'You can buy food here.', 'The food is free.'], 'No food = no se permite comida.', {notice: 'NO FOOD OR DRINKS IN THE CLASSROOM', m: 'No food or drinks in the classroom.'}),
  mc('Conversación', '"How are you?" "___"', ["I'm fine, thanks.", "I'm sixteen.", "I'm Ama."], 'How are you? pregunta cómo estás, no la edad.', {m: "I'm fine, thanks."}),
  mc('Conversación', '"What time does the film start?" "___"', ['At half past six.', 'On Saturday morning.', 'At the cinema.'], 'What time pide una hora.', {m: 'At half past six.'}),
  mc('Presente simple (preguntas)', '___ your sister play volleyball?', ['Does', 'Do', 'Is'], 'He / she / it: Does + sujeto + verbo base.'),
  mc('Presente continuo', "They ___ TV. They're doing homework.", ["aren't watching", "don't watching", "isn't watching"], "They + aren't + -ing."),
  ty('Preposiciones', 'My birthday is ___ May.', ['in'], 'Con meses: in May.'),
  mc('Posesivos', 'We are in the garden with ___ grandparents.', ['our', 'us', 'we'], 'De nosotros = our.')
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
  mc('Obligación', 'Cyclists ___ use lights at night. It\'s the law.', ['have to', "don't have to", 'can'], 'Obligación externa: have to.'),
  mc('Consejo', 'You look tired. You ___ go to bed early.', ['should', 'must to', 'have'], 'Consejo: should + verbo.'),
  cz('Normas de tránsito', 'Pedestrians should cross the street at the zebra ___.', ['crossing', 'line', 'walk', 'road'], 'Zebra crossing = paso de cebra.'),
  ty('Invitaciones', 'Would you like ___ come to my party on Saturday?', ['to'], 'Would you like + to + verbo.'),
ls('M', "We need a kilo of tomatoes and some rice, but we don't need any milk.", "What don't they need?", ['Milk.', 'Rice.', 'Tomatoes.'], '"We don\'t need any milk."'),
  ls('V', "I'm going to visit the zoo on Saturday, but I'm studying on Sunday.", 'What is Valentina doing on Sunday?', ['Studying.', 'Visiting the zoo.', 'Meeting a friend.'], '"I\'m studying on Sunday."'),
  mc('Lee el aviso', 'What does this notice tell you?', ['You can swim only with an adult if you are under twelve.', 'Children cannot use the pool.', 'Adults must pay for children.'], 'Under 12 = menores de doce años; must be with an adult = con un adulto.', {notice: 'POOL: CHILDREN UNDER 12 MUST BE WITH AN ADULT', m: 'Children under twelve must be with an adult.'}),
  mc('Lee el mensaje', 'Why is Tomás writing?', ['To ask for something.', 'To say sorry.', 'To give directions.'], '"Can you bring...?" es un pedido.', {notice: "Hi! I left my helmet at your house. Can you bring it to school tomorrow? Tomás", m: 'Can you bring it to school tomorrow?'}),
  mc('Lectura', 'What was the best part of the day for Ama?', ['The food.', 'The horses.', 'The rain.'], '"But I liked the trout best" responde la pregunta.', {passage: "On Saturday we went to Salento. Tomás rode a horse and Valentina took hundreds of photos. It rained in the afternoon, but we didn't mind. I liked the horses, but I liked the trout best!", m: 'I liked the trout best!'}),
  ty('Comparativos', 'Salento is quieter ___ Bogotá.', ['than'], 'Comparar: quieter than.'),
  mc('Comparativos', 'My new bike is ___ my old one.', ['better than', 'more good than', 'the best than'], 'Good → better than.'),
  mc('Prohibición u opción', "The museum is free, so you ___ pay.", ["don't have to", "mustn't", "shouldn't to"], "No es necesario = don't have to."),
  cz('Vocabulario', 'I went to the market and bought a ___ of water.', ['bottle', 'kilo', 'slice', 'piece'], 'A bottle of water.'),
  mc('Pasado simple', 'They ___ to Cartagena two years ago.', ['travelled', 'travel', 'have travel'], 'Two years ago = pasado simple.')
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
  ty('Open cloze', "She has worked at this hostel ___ three years.", ['for'], 'For + duración: for three years.'),
  mc('Lee el mensaje', 'What does Sam want Valentina to do?', ['Tell him if she can meet later.', 'Wait for him at the station.', 'Buy him a bus ticket.'], '"Can we meet at five instead?" pide cambiar la hora y espera respuesta.', {notice: "Hi Vale! My bus has broken down, so I'll be late. Can we meet at five instead? Let me know. Sam", m: 'Can we meet at five instead?'}),
  cz('Vocabulario de viajes', 'Our flight was ___ because of the storm, so we left the next day.', ['delayed', 'missed', 'lost', 'late'], 'Delayed = retrasado.'),
  ty('Open cloze', "I'll call you as soon ___ I get home.", ['as'], 'As soon as = tan pronto como.'),
  mc('Lectura', 'Why did Laura enjoy the trip in the end?', ['She discovered a place she had not planned to visit.', 'The weather was perfect all day.', 'She got to the festival on time.'], 'Perdieron el festival, pero encontraron una cascada: lo mejor fue lo inesperado.', {passage: "We had planned to go to the music festival, but our bus broke down on the way. While the driver was fixing the engine, a farmer told us about a waterfall near the road. We walked there in the rain and swam for an hour. We missed the festival, but nobody was sorry.", m: 'We missed the festival, but nobody was sorry.'}),
  cz('Cloze de opción múltiple', 'I always ___ friends easily when I travel.', ['make', 'do', 'have', 'take'], 'Colocación: make friends.'),
ls('G', 'The cherries are picked by hand, and then they are washed and dried.', 'What happens to the cherries first?', ['They are picked.', 'They are washed.', 'They are dried.'], '"Picked by hand, and then..."'),
  ls('V', "I might go to the coast in December, but I haven't decided yet.", 'What do we know about Valentina\'s plan?', ['She is not sure about it.', 'She has already bought a ticket.', 'She does not want to travel.'], 'Might y "haven\'t decided yet" muestran duda.'),
  mc('Lee el aviso', 'What should visitors do?', ['Book before they come.', 'Arrive before nine o\'clock.', 'Pay in cash.'], '"Must be booked in advance" = se reserva con anticipación.', {notice: 'COFFEE TOURS MUST BE BOOKED IN ADVANCE. NO TICKETS SOLD AT THE GATE.', m: 'Coffee tours must be booked in advance.'}),
  mc('Texto con huecos', 'Which sentence fits the gap?', ['Luckily, a kind woman let me use her phone.', 'She has never been to Medellín.', 'The coffee is grown on steep mountains.'], 'El hueco necesita la solución al problema del celular.', {passage: "When I arrived at the hostel, it was closed and my phone had no battery. ___ Ten minutes later, the owner opened the door and gave me some hot chocolate.", m: 'Luckily, a kind woman let me use her phone.'}),
  mc('Consejo', "If I ___ you, I'd report it to the police.", ['were', 'am', 'would be'], 'If I were you: consejo.'),
  mc('Pasado perfecto', 'When we got to the station, the bus ___.', ['had already left', 'has already left', 'already leaves'], 'Salió antes de que llegaran: had left.'),
  mc('Unless', "You won't improve ___ you practise.", ['unless', 'if', 'when'], 'Unless = a menos que.'),
  mc('Presente perfecto', "I haven't finished my homework ___.", ['yet', 'already', 'ever'], 'Yet va al final en negativas.'),
  ty('Open cloze', 'This farm ___ founded in 1952.', ['was'], 'Pasiva en pasado: was founded.'),
  cz('Cloze de opción múltiple', 'Can you give me some ___ about universities?', ['advice', 'advices', 'suggestion', 'tip'], 'Advice es incontable. Suggestion y tip necesitarían plural.')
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
  cz('Multiple-choice cloze', 'The detective tried to ___ out who had taken the painting.', ['figure', 'make', 'take', 'look'], 'Figure out = descifrar, averiguar.'),
ls('O', "You've been working hard lately, and it shows. The essay still needs a stronger conclusion, though.", 'What is the teacher\'s opinion of the essay?', ['It is good but could end better.', 'It must be written again.', 'It is perfect as it is.'], 'Elogia el trabajo y señala la conclusión (though = sin embargo).'),
  ls('K', "I thought I'd hate the cold, but it turned out to be my favourite season.", 'How does Maya feel about winter now?', ['She likes it more than she expected.', 'She still hates it.', 'She has never seen snow.'], 'Turned out = resultó ser.'),
  mc('Lectura: actitud', 'How does the writer feel about the change?', ['Relieved, despite some doubts at first.', 'Angry with the head teacher.', 'Indifferent to the result.'], '"To my surprise, I no longer miss it" muestra alivio.', {passage: "When our school banned phones at break, I was sure it would be a disaster. What would we do for thirty minutes? To my surprise, I no longer miss mine. People have started playing chess, and I've discovered that two of my classmates are hilarious.", m: 'To my surprise, I no longer miss mine.'}),
  mc('Get used to', "Don't worry, you'll soon ___ the noise.", ['get used to', 'used to', 'be use to'], 'Get used to = acostumbrarse.'),
  kw("The last time I saw Maya was in June.", 'SEEN', 'I ___ June.', ["haven't seen Maya since", 'have not seen Maya since'], 'The last time + pasado = presente perfecto negativo + since.'),
  kw("It's possible that the guard forgot to lock the door.", 'MIGHT', 'The guard ___ to lock the door.', ['might have forgotten'], 'Posibilidad en el pasado: might have + participio.'),
  wf('IMPRESS', 'Her progress has been truly ___.', ['impressive'], 'impress → impressive (adjetivo).'),
  wf('RESPONSIBLE', 'Looking after a pet is a big ___.', ['responsibility'], 'responsible → responsibility (sustantivo).'),
  cz('Cloze de opción múltiple', "I've always got ___ well with my cousins.", ['on', 'up', 'in', 'over'], 'Get on well with = llevarse bien con.'),
  ty('Open cloze', 'I asked her ___ she wanted to join the club, and she said yes.', ['if', 'whether'], 'Pregunta de sí o no en estilo indirecto: if o whether.')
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
  cz('Colocaciones', 'The new campaign aims to ___ awareness of road safety among teenagers.', ['raise', 'rise', 'arise', 'grow'], 'Colocación: raise awareness.'),
ls('R', "It's not that the results are wrong; it's that they've been taken out of context.", 'What is Dr. Ruiz\'s point?', ['The data is right, but it has been misinterpreted.', 'The results were invented.', 'The study should be repeated.'], 'Out of context = fuera de contexto.'),
  ls('V', "I'd hardly call it a failure. If anything, it taught us how to listen.", 'What is the speaker\'s attitude to the experience?', ['She sees something valuable in it.', 'She regrets it deeply.', 'She refuses to talk about it.'], 'I\'d hardly call it... = no lo llamaría así.'),
  mc('Lectura: tono', "What does the writer imply about speed-reading courses?", ['Their promises should be treated with caution.', 'They are the best way to improve reading.', 'They have been banned by universities.'], '"Suspiciously" y "tends to" expresan duda con lenguaje atenuado.', {passage: "Speed-reading courses suspiciously promise that anyone can finish a novel over lunch. The evidence, however, tends to point the other way: beyond a certain pace, comprehension drops. One wonders what exactly these readers have finished.", m: 'Beyond a certain pace, comprehension drops.'}),
  mc('Inversión', 'Not only ___ the prize, but she also gave it away.', ['did she win', 'she won', 'she did win'], 'Not only al inicio: auxiliar + sujeto.'),
  mc('Hedging', 'The findings ___ to suggest that sleep improves memory.', ['appear', 'are appearing', 'appears'], 'Lenguaje académico atenuado: the findings appear to suggest.'),
  kw("I'd prefer you not to tell anyone.", 'RATHER', "I'd ___ anyone.", ["rather you didn't tell", 'rather you did not tell'], 'Would rather + persona + pasado.'),
  kw('He only realised his mistake when he got home.', 'UNTIL', 'Not ___ realise his mistake.', ['until he got home did he'], 'Not until + oración, y la inversión va en la segunda parte.'),
  wf('RELY', 'The article was rejected because its sources were ___.', ['unreliable'], 'rely → reliable → unreliable.'),
  ty('Open cloze', 'Little ___ we know that the plan would change everything.', ['did'], 'Little did we know: inversión con did.'),
  cz('Colocaciones', 'The committee will ___ your proposal into account.', ['take', 'have', 'make', 'put'], 'Colocación: take into account.')
);

})(window.CEIBA || require('../data.js'));
