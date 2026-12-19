/* Ceiba · registro de niveles y unidades.
   El contenido de cada nivel vive en contenido/a1.js, a2.js, b1.js, b2.js y c1.js.
   Este archivo solo define cómo se guarda y se arma ese contenido. */
(function (root) {
  const LEVELS = [];          // [{id, name, cefr, mec, exam, scale, desc, units:[...], test:[...]}]
  const UNITS = {};           // id -> unidad
  const PLACEMENT = [];       // prueba de ubicación

  /* Personajes: nombre, color del avatar y voces */
  /* voice: voz de respaldo (equipo o Claude; us1 = femenina). kokoro: voz natural con que se grabó el audio integrado */
  const CAST = {
    N: {name: 'Narradora', color: '#7a5cff', voice: 'us1', pitch: 45, kokoro: 'af_heart'},
    V: {name: 'Valentina', color: '#ec5a42', voice: 'us1', pitch: 58, kokoro: 'af_bella'},
    S: {name: 'Sam', color: '#11a3a0', voice: 'us2', pitch: 42, kokoro: 'am_michael'},
    T: {name: 'Tomás', color: '#e0a514', voice: 'us3', pitch: 72, kokoro: 'am_puck'},
    A: {name: 'Ama', color: '#c2410c', voice: 'us1', pitch: 40, kokoro: 'bf_emma'},
    M: {name: 'Luz', color: '#a8558f', voice: 'us1', pitch: 48, kokoro: 'af_kore'},
    F: {name: 'Don Fabio', color: '#7c5c2e', voice: 'us2', pitch: 30, kokoro: 'am_fenrir'},
    K: {name: 'Maya', color: '#2f7fd8', voice: 'us1', pitch: 66, kokoro: 'af_sarah'},
    O: {name: 'Mr. Okafor', color: '#556b2f', voice: 'us3', pitch: 30, kokoro: 'bm_george'},
    D: {name: 'Daniel', color: '#0e7490', voice: 'us2', pitch: 52, kokoro: 'bm_fable'},
    R: {name: 'Dra. Ruiz', color: '#9d174d', voice: 'us1', pitch: 44, kokoro: 'af_aoede'},
    G: {name: 'Don Arturo', color: '#475569', voice: 'us2', pitch: 34, kokoro: 'bm_lewis'}
  };

  /* Notas pedagógicas por defecto para el panel «Lo que pasa por dentro» */
  const NOTES = {
    story: ['Input comprensible', 'El episodio presenta la estructura nueva en uso real antes de explicarla (Krashen, 1982; Ellis, 2003). Toca cada burbuja para escucharla.'],
    grammar: ['Enfoque en la forma', 'La regla aparece porque la historia la necesita (Long, 1991) y se contrasta con el español, que es la fuente de los errores más frecuentes.'],
    mc: ['Recuperación activa', 'Elegir obliga a recuperar la regla de memoria, lo que fortalece el recuerdo más que releerla (Roediger y Karpicke, 2006).'],
    listen: ['Comprensión antes de producción', 'Primero se verifica que el significado llegó. Pregunta de detalle sobre lo que se escuchó.'],
    cloze: ['Léxico en contexto', 'Elegir la palabra dentro de un texto entrena colocaciones y matices, el punto débil típico del estudiante intermedio.'],
    type: ['Producir, no reconocer', 'Sin opciones, el estudiante debe generar la forma. Es más difícil y por eso deja una huella de memoria más fuerte.'],
    order: ['Sintaxis', 'Construir la frase palabra por palabra automatiza el orden del inglés, distinto del español.'],
    dict: ['Oído y ortografía', 'El dictado integra percepción auditiva y escritura. Se aceptan contracciones y mayúsculas indistintamente.'],
    notice: ['Lectura de avisos', 'Entender letreros y mensajes cortos es una tarea real y aparece en Saber 11 y en A2 Key.'],
    kwt: ['Transformación con palabra clave', 'Decir lo mismo con otra estructura exige control gramatical y léxico a la vez. Es la tarea más exigente del Use of English.'],
    wf: ['Formación de palabras', 'Prefijos y sufijos amplían el vocabulario de forma productiva: una raíz da cuatro o cinco palabras nuevas.'],
    read: ['Lectura con propósito', 'Leer para responder una pregunta concreta entrena la búsqueda de información y la inferencia.'],
    chat: ['Misión comunicativa', 'Hablar con un propósito es lo que más falta en las apps de frases. El personaje reformula los errores sin interrumpir (recast) y al final deja correcciones explícitas (Lyster y Saito, 2010).'],
    garden: ['Memoria visible', 'Cada estructura es una flor. Florece si la recuperaste bien y se marchita si pasa el tiempo sin repasarla.'],
    cando: ['Metacognición', 'Los descriptores Can Do del MCER convierten la sesión en logros comunicativos. Así el estudiante sabe qué puede hacer, no solo cuántos puntos tiene.'],
    test: ['Reto de nivel', 'Preguntas con el formato del examen Cambridge del nivel. Con 70 % o más se gana la insignia. Es práctica: no es un puntaje oficial.']
  };

  function level(L) { L.units = L.units || []; L.test = L.test || []; LEVELS.push(L); return L; }
  function unit(u) {
    const L = LEVELS.find(l => l.id === u.level);
    if (!L) throw new Error('Nivel desconocido: ' + u.level);
    u.n = L.units.length + 1;
    L.units.push(u); UNITS[u.id] = u;
    return u;
  }
  function placement(items) { PLACEMENT.push(...items); }

  /* Secuencia de una sesión: episodio, comprensión, regla, práctica, misión, jardín y Can Do */
  function lesson(u) {
    const pre = u.practice.filter(x => x.pre), rest = u.practice.filter(x => !x.pre);
    const seq = [{t: 'story', step: 0, note: u.notes && u.notes.story}];
    pre.forEach(x => seq.push(Object.assign({step: 0}, x)));
    seq.push({t: 'grammar', step: 1, note: u.notes && u.notes.grammar});
    rest.forEach(x => seq.push(Object.assign({step: 2}, x)));
    seq.push(Object.assign({t: 'chat', step: 3}, u.mission));
    seq.push({t: 'garden', step: 4, note: u.notes && u.notes.garden});
    seq.push({t: 'cando', step: 5, note: u.notes && u.notes.cando});
    seq.forEach(x => { if (!x.note) x.note = NOTES[x.listen ? 'listen' : x.t]; });
    return seq.map(mix);
  }
  /* Baraja las opciones de forma estable (siempre igual para la misma pregunta), para que la correcta no quede siempre arriba */
  function mix(x) {
    if (!(x.t === 'mc' || x.t === 'cloze') || !x.o || x.fixed) return x;
    const s = (x.q || x.text || '') + '|' + x.o.join('|'), idx = x.o.map((o, k) => k);
    for (let i = idx.length - 1; i > 0; i--) { const j = parseInt(key(s, 'mix', i), 16) % (i + 1); [idx[i], idx[j]] = [idx[j], idx[i]]; }
    return Object.assign({}, x, {o: idx.map(k => x.o[k]), a: idx.indexOf(x.a)});
  }

  /* Baraja las fichas de «ordena la frase» de forma estable y nunca deja la frase ya ordenada.
     Devuelve pares [palabra, posición correcta]. */
  function scramble(words) {
    const s = words.join(' '), idx = words.map((w, k) => k);
    for (let i = idx.length - 1; i > 0; i--) { const j = parseInt(key(s, 'order', i), 16) % (i + 1); [idx[i], idx[j]] = [idx[j], idx[i]]; }
    const same = idx.every((k, p) => words[k] === words[p]);
    if (same && idx.length > 1) idx.push(idx.shift());
    return idx.map(k => [words[k], k]);
  }

  /* Clave estable de cada audio: versión de voz + personaje + velocidad + texto (FNV-1a sobre UTF-8).
     VOZ cambia cuando se vuelve a grabar todo, para que los celulares no sigan usando audios viejos guardados. */
  const VOZ = 'k1';
  function key(text, who, rate) {
    const s = unescape(encodeURIComponent(VOZ + '|' + who + '|' + rate + '|' + text));
    let h = 0x811c9dc5;
    for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; }
    return ('0000000' + h.toString(16)).slice(-8);
  }
  /* Todo lo que una unidad puede decir en voz alta, con su voz */
  function unitClips(u) {
    const out = [];
    const add = (text, who, rate) => text && out.push({text, who, rate: rate || 1, file: 'audio/' + key(text, who, rate || 1) + '.mp3'});
    u.story.forEach(l => add(l[1], l[0]));
    lesson(u).forEach(x => {
      if (x.m) add(x.m, 'N');
      if (x.t === 'dict') { add(x.say, 'N'); add(x.say, 'N', 0.7); }
      if (x.say && x.t !== 'dict') add(x.say, x.who || 'N');
      if (x.t === 'chat') x.turns.forEach(t => { add(t.s, x.who); add(t.g, x.who); t.o.forEach(o => { add(o[0], 'N'); add(o[2], x.who); }); });
    });
    return dedupe(out);
  }
  function testClips(items) {
    const out = [];
    items.forEach(x => { if (x.m) out.push({text: x.m, who: 'N', rate: 1, file: 'audio/' + key(x.m, 'N', 1) + '.mp3'}); if (x.say) out.push({text: x.say, who: x.who || 'N', rate: 1, file: 'audio/' + key(x.say, x.who || 'N', 1) + '.mp3'}); });
    return dedupe(out);
  }
  function dedupe(out) { const seen = {}; return out.filter(c => !seen[c.file] && (seen[c.file] = 1)); }
  function clips() {
    const all = [];
    LEVELS.forEach(L => { L.units.forEach(u => all.push(...unitClips(u))); all.push(...testClips(L.test)); });
    all.push(...testClips(PLACEMENT));
    return dedupe(all);
  }

  const api = {LEVELS, UNITS, PLACEMENT, CAST, NOTES, level, unit, placement, lesson, mix, scramble, key, unitClips, testClips, clips};
  if (typeof module !== 'undefined') module.exports = api; else root.CEIBA = api;
})(this);
