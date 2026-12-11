/* Ceiba · Unidad 1 (B1) · contenido de muestra escrito para el prototipo */
(function (root) {
  const ITEMS = {pp:'present perfect', for:'for / since', ever:'ever / never', make:'make friends', ps:'past simple', agree:'I agree', how:'How long...?'};
  const STORY = [
    ['V','Hi! Is this your first time in Colombia?','¡Hola! ¿Es tu primera vez en Colombia?'],
    ['S',"Yes, it is. I've been here for two weeks. I arrived in Bogota on the third.",'Sí. Llevo dos semanas aquí. Llegué a Bogotá el tres.'],
    ['V','Have you tried our coffee yet?','¿Ya probaste nuestro café?'],
    ['S',"I tried it yesterday at the market. I've never tasted anything like it!",'Lo probé ayer en el mercado. ¡Nunca había probado algo así!'],
    ['V',"I've lived in Pereira all my life, but I've only visited this farm twice.",'He vivido en Pereira toda mi vida, pero solo he visitado esta finca dos veces.'],
    ['S','Have you ever been to Canada?','¿Alguna vez has ido a Canadá?'],
    ['V',"Not yet. I'd love to go one day.",'Todavía no. Me encantaría ir algún día.']
  ];
  const LESSON = [
    {t:'story', step:0, note:['Input comprensible','El episodio usa vocabulario del English Vocabulary Profile hasta B1 y presenta la estructura nueva en uso real antes de explicarla (Krashen, 1982; Ellis, 2003). Toca cada burbuja para escucharla; la traducción aparece debajo para reducir la carga cognitiva.']},
    {t:'mc', step:0, item:'how', kick:'Comprensión auditiva', listen:1, q:'How long has Sam been in Colombia?', o:['For two weeks.','Since yesterday.','For three days.'], a:0, m:"He's been in Colombia for two weeks.", ex:'Sam dice: "I\'ve been here for two weeks." Con for indicamos la duración.', note:['Comprensión antes de producción','Primero se verifica que el significado llegó. Pregunta de detalle como en B1 Preliminary, Listening.'], cam:'Formato B1 Preliminary · Listening'},
    {t:'grammar', step:1, note:['Enfoque en la forma','La regla aparece porque la historia la necesita (Long, 1991). Se contrasta con el español: en Colombia decimos "llevo dos semanas", no "he estado dos semanas", y esa diferencia es la fuente del error.']},
    {t:'mc', step:2, item:'ps', kick:'Elige el tiempo verbal', q:"Sam ___ Valentina's coffee yesterday.", o:['tried','has tried','have tried'], a:0, m:"Sam tried Valentina's coffee yesterday.", ex:'Yesterday es un momento terminado: va con past simple (tried).', note:['Recuperación activa','Elegir obliga a recuperar la regla de memoria, lo que fortalece el recuerdo más que releerla (Roediger y Karpicke, 2006).']},
    {t:'cloze', step:2, item:'make', kick:'Multiple-choice cloze', text:'Since he arrived in Colombia, Sam has ___ a lot of new friends.', o:['made','done','taken','got'], a:0, m:'Since he arrived in Colombia, Sam has made a lot of new friends.', ex:'La colocación es make friends. Los hispanohablantes suelen decir do por influencia de "hacer".', note:['Colocaciones','Las colocaciones son el punto débil típico de B1. El Cambridge Learner Corpus muestra make y do entre los errores más frecuentes.'], cam:'Formato B1 Preliminary · Reading Part 5'},
    {t:'type', step:2, item:'for', kick:'Open cloze: escribe una palabra', text:'Valentina has lived in Pereira ___ she was born.', acc:['since'], m:'Valentina has lived in Pereira since she was born.', ex:'Since marca el punto de inicio (since she was born). For marca la duración (for 17 years).', note:['Producir, no reconocer','Sin opciones, el estudiante debe generar la palabra. Es más difícil y por eso deja una huella de memoria más fuerte.'], cam:'Formato B1 Preliminary · Reading Part 6'},
    {t:'order', step:2, item:'ever', kick:'Ordena la pregunta', es:'¿Alguna vez has ido a Canadá?', words:['Have','you','ever','been','to','Canada?'], m:'Have you ever been to Canada?', ex:'Have + sujeto + ever + participio: Have you ever been to...?', note:['Sintaxis de la pregunta','Construir la pregunta palabra por palabra automatiza el orden auxiliar + sujeto, distinto del español.']},
    {t:'dict', step:2, item:'ever', kick:'Dictado: escucha y escribe', say:"I've never tasted anything like it.", acc:['i have never tasted anything like it'], m:"I've never tasted anything like it.", ex:"I've never tasted anything like it. (I've = I have)", note:['Oído y ortografía','El dictado integra percepción auditiva y escritura. Se aceptan contracciones y mayúsculas indistintamente.']},
    {t:'mc', step:2, item:'agree', kick:'¡Cuidado! Error frecuente', q:'Valentina says: "Canada is cold." Sam answers correctly:', o:['I am agree with you.','I agree with you.','I am agree to you.'], a:1, m:'I agree with you.', ex:'En inglés agree es un verbo: I agree. "I am agree" es uno de los errores más comunes de hispanohablantes.', note:['Errores anticipados por corpus','Ceiba usa el Cambridge Learner Corpus para prever errores típicos de hispanohablantes y enseñarlos justo cuando aparecen.']},
    {t:'type', step:2, item:'pp', kick:'Traduce al inglés', text:'Nunca he estado en Cartagena.', acc:['i have never been to cartagena','i have never been in cartagena'], m:"I've never been to Cartagena.", ex:"I've never been to Cartagena. Con experiencias se usa been to.", note:['Traducción con varias respuestas válidas','El sistema acepta variantes correctas y contracciones; no castiga diferencias que no cambian el significado.']},
    {t:'chat', step:3, note:['Misión comunicativa','Hablar con un propósito es lo que más falta en las apps de frases. El estudiante responde en voz alta; Sam (con IA) entiende la respuesta libre, reformula los errores sin interrumpir (recast) y al final deja correcciones explícitas (Lyster y Saito, 2010).'], cam:'Inspirado en B1 Preliminary · Speaking Part 1', turns:[
      {s:'So, how long have you lived in Pereira?', g:"Wow, that's a long time! Pereira must feel like home.", o:[["I've lived here since I was born.",2,"Oh, you've lived here since you were born! That's amazing."],['I live here since I was born.',1,"Ah, so you've lived here since you were born. Cool!"],['I lived here for all my life.',1,"Right, you've lived here all your life. Nice!"]]},
      {s:"What's the best thing you've ever eaten here?", g:"That sounds delicious! I'll add it to my list.", o:[["The best thing I've ever eaten is bandeja paisa.",2,"Bandeja paisa! I've seen it, but I haven't tried it yet."],['The best thing I ever ate it is bandeja paisa.',1,"Ah, the best thing you've ever eaten is bandeja paisa. I need to try it!"],['Yes, I have eaten.',0,"Sorry, I mean: which food? What's your favourite?"]]},
      {s:'Have you ever been abroad?', g:'Travelling is the best way to practise English, right?', o:[["No, I haven't. But I'd love to visit Canada.",2,'You should! You can stay with my family in Toronto.'],['No, I never been abroad.',1,"Oh, you've never been abroad? We'll change that!"],['Yes, I went to abroad last year.',1,'Oh, you went abroad last year? Where did you go?']]}
    ]},
    {t:'garden', step:4, note:['Memoria visible','Cada palabra o estructura es una flor. Florece si la recuperaste bien y se marchita si pasa el tiempo sin repasarla. En la app real, el algoritmo FSRS programa el repaso cuando la probabilidad de recordar baja de 90 %.']},
    {t:'cando', step:5, note:['Metacognición','Los descriptores Can Do del MCER convierten la sesión en logros comunicativos. Así el estudiante sabe qué puede hacer, no solo cuántos puntos tiene.']}
  ];
  /* Clave estable de cada audio: voz + velocidad + texto (FNV-1a sobre UTF-8) */
  function key(text, who, rate) {
    const s = unescape(encodeURIComponent(who + '|' + rate + '|' + text));
    let h = 0x811c9dc5;
    for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; }
    return ('0000000' + h.toString(16)).slice(-8);
  }
  /* Todo lo que la app puede decir en voz alta, con su voz */
  function clips() {
    const out = [];
    const add = (text, who, rate) => out.push({text, who, rate: rate || 1, file: 'audio/' + key(text, who, rate || 1) + '.mp3'});
    STORY.forEach(l => add(l[1], l[0]));
    LESSON.forEach(x => {
      if (x.m) add(x.m, 'N');
      if (x.t === 'dict') { add(x.say, 'N'); add(x.say, 'N', 0.7); }
      if (x.t === 'chat') x.turns.forEach(t => { add(t.s, 'S'); add(t.g, 'S'); t.o.forEach(o => { add(o[0], 'N'); add(o[2], 'S'); }); });
    });
    const seen = {};
    return out.filter(c => !seen[c.file] && (seen[c.file] = 1));
  }
  const api = {ITEMS, STORY, LESSON, key, clips};
  if (typeof module !== 'undefined') module.exports = api; else root.CEIBA = api;
})(this);
