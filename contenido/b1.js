/* Ceiba · Nivel B1 (usuario independiente, umbral). Contenido original escrito para Ceiba. */
(function (C) {
C.level({id: 'B1', name: 'Intermedio', cefr: 'B1 · Umbral', mec: 'Pre intermedio (B1.1 y B1.2), grados 8.° a 11.°', exam: 'B1 Preliminary for Schools', scale: 140,
  desc: 'La meta del colegio: te defiendes en viajes, cuentas experiencias y das opiniones con razones.', tr: 'show'});

/* ---------- B1.1 ---------- */
C.unit({id: 'b1u1', level: 'B1', title: 'First impressions', sub: 'Present perfect: experiencias y duración', mins: 12,
  hero: 'Valentina conoce a Sam en Salento', scene: 'Episodio 1 · Finca cafetera, Salento', ep: 'Valentina meets Sam',
  items: {pp: 'present perfect', for: 'for / since', ever: 'ever / never', make: 'make friends', ps: 'past simple', agree: 'I agree', how: 'How long...?'},
  story: [
    ['V', 'Hi! Is this your first time in Colombia?', '¡Hola! ¿Es tu primera vez en Colombia?'],
    ['S', "Yes, it is. I've been here for two weeks. I arrived in Bogota on the third.", 'Sí. Llevo dos semanas aquí. Llegué a Bogotá el tres.'],
    ['V', 'Have you tried our coffee yet?', '¿Ya probaste nuestro café?'],
    ['S', "I tried it yesterday at the market. I've never tasted anything like it!", 'Lo probé ayer en el mercado. ¡Nunca había probado algo así!'],
    ['V', "I've lived in Pereira all my life, but I've only visited this farm twice.", 'He vivido en Pereira toda mi vida, pero solo he visitado esta finca dos veces.'],
    ['S', 'Have you ever been to Canada?', '¿Alguna vez has ido a Canadá?'],
    ['V', "Not yet. I'd love to go one day.", 'Todavía no. Me encantaría ir algún día.']
  ],
  notes: {story: ['Input comprensible', 'El episodio usa vocabulario del English Vocabulary Profile hasta B1 y presenta la estructura nueva en uso real antes de explicarla (Krashen, 1982; Ellis, 2003). Toca cada burbuja para escucharla; la traducción aparece debajo para reducir la carga cognitiva.'],
    grammar: ['Enfoque en la forma', 'La regla aparece porque la historia la necesita (Long, 1991). Se contrasta con el español: en Colombia decimos "llevo dos semanas", no "he estado dos semanas", y esa diferencia es la fuente del error.'],
    garden: ['Memoria visible', 'Cada palabra o estructura es una flor. Florece si la recuperaste bien y se marchita si pasa el tiempo sin repasarla. En la app real, el algoritmo FSRS programa el repaso cuando la probabilidad de recordar baja de 90 %.']},
  grammar: {q: '¿Por qué Sam dice "I\'ve been here for two weeks"?', cards: [
    {h: 'Present perfect: have + participio', p: 'Conecta el pasado con el ahora: experiencias de vida y situaciones que siguen.', axis: ['llegó', 'ahora'],
      tl: [['Present perfect', ["I've been here for two weeks.", 'Have you ever been to Canada?']], ['Past simple', ['I arrived on the third.', 'I tried it yesterday.']]],
      foot: 'Si dices cuándo (yesterday, in 2019, on the third), usa past simple.'},
    {tip: 1, h: 'Pista para hispanohablantes', p: '"Llevo dos semanas aquí" no se dice con present simple. Es **I\'ve been here for two weeks**, nunca "I am here since two weeks".'},
    {h: 'for o since', p: '**for** + duración: for two weeks, for ten years.\n**since** + punto de inicio: since 2019, since I was born.'}
  ]},
  practice: [
    {pre: 1, t: 'mc', item: 'how', kick: 'Comprensión auditiva', listen: 1, say: "Yes, it is. I've been here for two weeks. I arrived in Bogota on the third.", who: 'S', q: 'How long has Sam been in Colombia?', o: ['For two weeks.', 'Since yesterday.', 'For three days.'], a: 0, m: "He's been in Colombia for two weeks.", ex: 'Sam dice: "I\'ve been here for two weeks." Con for indicamos la duración.', note: ['Comprensión antes de producción', 'Primero se verifica que el significado llegó. Pregunta de detalle como en B1 Preliminary, Listening.'], cam: 'Formato B1 Preliminary · Listening'},
    {t: 'mc', item: 'ps', kick: 'Elige el tiempo verbal', q: "Sam ___ Valentina's coffee yesterday.", o: ['tried', 'has tried', 'have tried'], a: 0, m: "Sam tried Valentina's coffee yesterday.", ex: 'Yesterday es un momento terminado: va con past simple (tried).'},
    {t: 'cloze', item: 'make', kick: 'Multiple-choice cloze', text: 'Since he arrived in Colombia, Sam has ___ a lot of new friends.', o: ['made', 'done', 'taken', 'got'], a: 0, m: 'Since he arrived in Colombia, Sam has made a lot of new friends.', ex: 'La colocación es make friends. Los hispanohablantes suelen decir do por influencia de "hacer".', note: ['Colocaciones', 'Las colocaciones son el punto débil típico de B1. Make y do están entre las confusiones más frecuentes de los hispanohablantes.'], cam: 'Formato B1 Preliminary · Reading Part 5'},
    {t: 'type', item: 'for', kick: 'Open cloze: escribe una palabra', text: 'Valentina has lived in Pereira ___ she was born.', acc: ['since'], m: 'Valentina has lived in Pereira since she was born.', ex: 'Since marca el punto de inicio (since she was born). For marca la duración (for 17 years).', cam: 'Formato B1 Preliminary · Reading Part 6'},
    {t: 'order', item: 'ever', kick: 'Ordena la pregunta', es: '¿Alguna vez has ido a Canadá?', words: ['Have', 'you', 'ever', 'been', 'to', 'Canada?'], m: 'Have you ever been to Canada?', ex: 'Have + sujeto + ever + participio: Have you ever been to...?', note: ['Sintaxis de la pregunta', 'Construir la pregunta palabra por palabra automatiza el orden auxiliar + sujeto, distinto del español.']},
    {t: 'dict', item: 'ever', kick: 'Dictado: escucha y escribe', say: "I've never tasted anything like it.", acc: ['i have never tasted anything like it'], m: "I've never tasted anything like it.", ex: "I've never tasted anything like it. (I've = I have)"},
    {t: 'mc', item: 'agree', kick: '¡Cuidado! Error frecuente', q: 'Valentina says: "Canada is cold." Sam answers correctly:', o: ['I am agree with you.', 'I agree with you.', 'I am agree to you.'], a: 1, m: 'I agree with you.', ex: 'En inglés agree es un verbo: I agree. "I am agree" es uno de los errores más comunes de hispanohablantes.', note: ['Errores anticipados', 'Ceiba anticipa los errores típicos de hispanohablantes y los enseña justo cuando aparecen.']},
    {t: 'type', item: 'pp', kick: 'Traduce al inglés', text: 'Nunca he estado en Cartagena.', acc: ['i have never been to cartagena', 'i have never been in cartagena'], m: "I've never been to Cartagena.", ex: "I've never been to Cartagena. Con experiencias se usa been to.", note: ['Traducción con varias respuestas válidas', 'El sistema acepta variantes correctas y contracciones; no castiga diferencias que no cambian el significado.']}
  ],
  mission: {who: 'S', item: 'pp', cam: 'Inspirado en B1 Preliminary · Speaking Part 1',
    goal: 'cuéntale a Sam cuánto tiempo llevas en tu ciudad, tu mejor experiencia y si has viajado.',
    persona: 'You are Sam, a friendly Canadian backpacker in Salento, Colombia. The unit practises the present perfect (for/since, ever/never).',
    re: "\\b(have|has|haven't|hasn't)( not| never| ever| already| just| only)? (been|lived|eaten|had|tried|seen|visited|gone|made|done|travelled|traveled|known|loved|tasted|met|worked|studied)\\b",
    tip: 'Responde con present perfect: have + participio.', ok: 'Sam te entendió perfectamente y usaste bien el present perfect.',
    turns: [
      {s: 'So, how long have you lived in Pereira?', g: "Wow, that's a long time! Pereira must feel like home.", o: [["I've lived here since I was born.", 2, "Oh, you've lived here since you were born! That's amazing."], ['I live here since I was born.', 1, "Ah, so you've lived here since you were born. Cool!"], ['I lived here for all my life.', 1, "Right, you've lived here all your life. Nice!"]]},
      {s: "What's the best thing you've ever eaten here?", g: "That sounds delicious! I'll add it to my list.", o: [["The best thing I've ever eaten is bandeja paisa.", 2, "Bandeja paisa! I've seen it, but I haven't tried it yet."], ['The best thing I ever ate it is bandeja paisa.', 1, "Ah, the best thing you've ever eaten is bandeja paisa. I need to try it!"], ['Yes, I have eaten.', 0, "Sorry, I mean: which food? What's your favourite?"]]},
      {s: 'Have you ever been abroad?', g: 'Travelling is the best way to practise English, right?', o: [["No, I haven't. But I'd love to visit Canada.", 2, 'You should! You can stay with my family in Toronto.'], ['No, I never been abroad.', 1, "Oh, you've never been abroad? We'll change that!"], ['Yes, I went to abroad last year.', 1, 'Oh, you went abroad last year? Where did you go?']]}
    ]},
  cando: ['I can understand a short conversation between two people who have just met.', 'I can talk about my life experiences with the present perfect.', 'I can ask and answer how long someone has lived or been somewhere.', 'I can avoid common mistakes like "I am agree".'],
  done: 'Hablar de tus experiencias con **present perfect**, distinguirlo del **past simple** y usar **for** y **since** con naturalidad.'
});

})(window.CEIBA || require('../data.js'));
