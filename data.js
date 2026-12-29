/* Saray · registro de niveles y unidades.
   El contenido de cada nivel vive en contenido/a1.js, a2.js, b1.js, b2.js y c1.js.
   Este archivo solo define cómo se guarda y se arma ese contenido. */
(function (root) {
  const LEVELS = [];          // [{id, name, cefr, mec, exam, scale, desc, units:[...], test:[...]}]
  const UNITS = {};           // id -> unidad
  const PLACEMENT = [];       // prueba de ubicación
  const AVES = [], ERRORES = [], SABER = [];   // álbum de aves, errores típicos y simulacro Saber 11

  /* Personajes: nombre, color del avatar y voces */
  /* voice: voz de respaldo (equipo o Claude; us1 = femenina). kokoro: voz natural con que se grabó el audio integrado */
  const CAST = {
    N: {name: 'Narradora', color: '#7a5cff', voice: 'us1', pitch: 45, kokoro: 'af_heart'},
    P: {name: 'Narradora 2', color: '#7a5cff', voice: 'us1', pitch: 50, kokoro: 'af_nicole'}, // tercera voz del juego de oído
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
    garden: ['Memoria visible', 'Cada estructura es una flor. Florece cuando la recuperas bien en repasos cada vez más separados y se marchita si se vence la fecha de riego (repaso espaciado: Kim y Webb, 2022).'],
    cando: ['Metacognición', 'Los descriptores Can Do del MCER convierten la sesión en logros comunicativos. Así el estudiante sabe qué puede hacer, no solo cuántos puntos tiene.'],
    test: ['Reto de nivel', 'Preguntas con el formato del examen Cambridge del nivel. Las preguntas cambian en cada intento y las explicaciones llegan al final. Con 70 % o más se gana la insignia. Es práctica: no es un puntaje oficial.'],
    gist: ['Escuchar antes de leer', 'Primero se busca la idea general sin apoyo del texto. Así el oído trabaja de verdad y la lectura posterior confirma o corrige lo entendido (Vandergrift y Goh, 2012).'],
    vocab: ['Vocabulario con ficha propia', 'Cada palabra llega con sonido, significado y una frase. Después entra al sistema de riego, que la trae de vuelta justo cuando empieza a olvidarse (Nation, 2013).'],
    match: ['Unir forma y significado', 'Es el primer paso para aprender una palabra. Los siguientes serán reconocerla en una frase y escribirla sin ayuda.'],
    disc: ['Descubrir la regla', 'Antes de leer la explicación, el estudiante mira ejemplos y propone la regla. Formular una hipótesis hace más atenta la explicación que sigue.'],
    pron: ['Pronunciación para hacerse entender', 'La meta es la inteligibilidad, no perder el acento (Levis, 2018). Se trabaja el contraste que más confunde a quien habla español.'],
    pair: ['Oído entrenado con varias voces', 'Distinguir pares mínimos en voces distintas mejora la percepción de sonidos nuevos (Uchihara, Karas y Thomson, 2025).'],
    shadow: ['Repetir en sombra', 'Imitar una frase completa entrena ritmo, acento y enlace entre palabras. La grabación se queda en el celular.'],
    write: ['Escritura con propósito', 'Una tarea real con un lector claro. La app busca elementos de la consigna y errores típicos del hispanohablante; el texto modelo permite comparar. No pone nota ni reemplaza al docente.'],
    review: ['Riego', 'Repaso espaciado e intercalado: vuelven estructuras y palabras de distintas unidades cuando se cumple su fecha. Si aciertas, el intervalo crece; si fallas, se acorta.'],
    saber: ['Simulacro Saber 11', 'Siete partes con el formato de la guía del Icfes para 2026: avisos, lugares, conversaciones, gramática, lectura literal, lectura inferencial y texto con vocabulario. Preguntas originales; el resultado orienta y no equivale a un puntaje oficial.']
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
  /* Material de taller de cada unidad: vocabulario, escucha, descubrimiento, pronunciación y escritura */
  function extra(id, x) { if (!UNITS[id]) throw new Error('Unidad desconocida: ' + id); UNITS[id].x = x; }
  const wordForm = ex => (ex.match(/\[(.+?)\]/) || [])[1];
  const plain = ex => ex.replace(/[\[\]]/g, '');
  /* Los tres vuelos de una unidad. pid es la posición de cada reto en lesson(u): el panel docente analiza con ella. */
  function flights(u) {
    const seq = lesson(u).map((s, k) => Object.assign({}, s, {pid: k})), X = u.x || {};
    const get = t => seq.filter(s => s.t === t);
    const g = seq.findIndex(s => s.t === 'grammar');
    const pre = seq.slice(1, g), rest = seq.slice(g + 1).filter(s => !['chat', 'garden', 'cando'].includes(s.t));
    const N = t => ({note: NOTES[t]});
    const n1 = Math.max(2, Math.floor(rest.length * 0.3));
    const words = X.words || [], half = Math.ceil(words.length / 2);
    const batch = (a, b) => words.length ? [Object.assign({t: 'vocab', step: 0, from: a, to: b}, N('vocab')), Object.assign({t: 'match', step: 0, from: a, to: b}, N('match'))] : [];
    const f1 = [...batch(0, half)];
    if (X.gist) f1.push(mix(Object.assign({t: 'mc', step: 0, kick: 'Escucha sin leer', blind: 1, a: 0, fly: 1}, X.gist, N('gist'))));
    f1.push(...get('story'), ...pre);
    if (X.disc) f1.push(mix(Object.assign({t: 'mc', step: 1, kick: 'Descubre la regla', disc: X.disc.ex, q: X.disc.q, o: X.disc.o, a: 0, ex: X.disc.ok}, N('disc'))));
    f1.push(...get('grammar'), ...rest.slice(0, n1));
    const f2 = [...batch(half, words.length), ...rest.slice(n1)];
    if (X.pron) f2.push(Object.assign({t: 'pron', step: 3}, N('pron')), Object.assign({t: 'pair', step: 3}, N('pair')), Object.assign({t: 'shadow', step: 3, say: X.pron.say}, N('shadow')));
    const f3 = words.map((w, k) => k).filter(k => parseInt(key(words[k][0], 'recall', u.id), 16) % 2 === 0 || k % 3 === 0).slice(0, 5).map(k => Object.assign(wordItem(u, k, 2), {step: 2}, N('cloze')));
    f3.push(...get('chat'));
    if (X.write) f3.push(Object.assign({t: 'write', step: 3}, N('write')));
    f3.push(...get('garden'), ...get('cando'));
    return [f1, f2, f3];
  }
  /* Ejercicio de una palabra según qué tan firme está: 0-1 reconocer al oído, 2 elegir en la frase, 3 o más escribirla */
  function wordItem(u, k, box) {
    const W = u.x.words, w = W[k], ex = w[2], form = wordForm(ex), base = {card: 'w:' + u.id + '.' + k, m: plain(ex)};
    const n = W.length, off = 1 + parseInt(key(w[0], 'off', 1), 16) % (n - 3), others = [0, 1, 2].map(j => W[(k + off + j) % n === k ? (k + n - 1) % n : (k + off + j) % n]).filter((x, i, a) => x !== w && a.indexOf(x) === i).slice(0, 2);
    if (box < 2) return mix(Object.assign(base, {t: 'mc', kick: 'Palabra al oído', listen: 1, word: w[0], say: w[0], who: 'N', q: '¿Qué significa?', o: [w[1], ...others.map(x => x[1])], a: 0, ex: `**${w[0]}**: ${w[1]}.`}));
    if (box === 2) return mix(Object.assign(base, {t: 'cloze', kick: 'Palabra en su frase', text: ex.replace(/\[.+?\]/, '___'), hint: w[1], o: [form, ...others.map(x => wordForm(x[2])).map(x => /^[A-Z]/.test(form) ? x[0].toUpperCase() + x.slice(1) : /^I\b/.test(x) ? x : x[0].toLowerCase() + x.slice(1))], a: 0, ex: `**${w[0]}**: ${w[1]}.`}));
    return Object.assign(base, {t: 'type', kick: 'Escribe la palabra', text: ex.replace(/\[.+?\]/, '___'), hint: w[1], acc: [form], ex: `**${w[0]}**: ${w[1]}.`});
  }
  /* Ejercicio para regar una tarjeta: g:unidad.estructura o w:unidad.número */
  function cardItem(id, box, seed) {
    const [, kind, uid, it] = id.match(/^([gw]):(\w+)\.(\w+)$/) || [], u = UNITS[uid] || LIB[uid];
    if (!u) return null;
    if (kind === 'w') return u.x && u.x.words[+it] ? wordItem(u, +it, box) : null;
    const pool = u.kind ? u.practice.map(x => Object.assign(mix(x), {note: NOTES[x.t]})) : lesson(u).map((s, k) => Object.assign({}, s, {pid: k})).filter(s => s.item === it && s.t !== 'chat');
    if (!pool.length) return null;
    const easy = pool.filter(s => ['mc', 'cloze', 'order'].includes(s.t)), hard = pool.filter(s => !['mc', 'cloze', 'order'].includes(s.t));
    const set = box < 2 && easy.length ? easy : box > 2 && hard.length ? hard : pool;
    return Object.assign({}, set[seed % set.length], {card: id, pid: undefined, unit: uid});
  }

  /* ---------- Biblioteca: temas de vocabulario, gramática complementaria y lecturas ----------
     Cada pieza se comporta como una unidad pequeña: tiene id propio (va1_1, ga1_1, la1_1), nivel y título. Los id dependen del orden: agrega siempre al final. */
  const LIB = {}, SHELF = {v: [], g: [], l: []};
  function shelve(kind, level, title, o) {
    const n = SHELF[kind].filter(x => x.level === level).length + 1, u = Object.assign({id: kind + level.toLowerCase() + '_' + n, kind, level, n, title, items: {}, story: []}, o);
    SHELF[kind].push(u); LIB[u.id] = u; return u;
  }
  const rows = t => t.trim().split('\n').map(l => l.split('|').map(x => x.trim()));
  function vocab(level, title, text) { return shelve('v', level, title, {x: {words: rows(text)}}); }
  const fillGap = (t, w) => { let r = t.replace(/\s*\([^()]*\)\s*$/, ''); r = w === '–' ? r.replace(/___\s*/, '') : /^[,;]/.test(w) ? r.replace(/\s*___/, w) : r.replace('___', w); return r[0].toUpperCase() + r.slice(1); };
  function gram(level, title, g) {
    const cards = g.ideas.map(([h, p, ex]) => ({h, p, tl: ex && ex.length ? [['Ejemplos', ex]] : undefined})); cards.push({tip: 1, h: 'Pista para hispanohablantes', p: g.tip});
    const E = rows(g.elige).map(([text, a, b, c, ex]) => ({t: 'cloze', item: 'r', step: 2, kick: 'Elige', text, o: [a, b, c], a: 0, m: fillGap(text, a), ex}));
    const W = rows(g.escribe).map(([text, a, ex]) => { const acc = a.split(' / '); return {t: 'type', item: 'r', step: 2, kick: 'Escribe lo que falta', text, acc, m: fillGap(text, acc[0]), ex}; });
    const O = rows(g.ordena).map(([m, es]) => ({t: 'order', item: 'r', step: 2, kick: 'Ordena la frase', es, words: m.split(' '), m, ex: ''}));
    return shelve('g', level, title, {grammar: {q: g.q, cards}, items: {r: title}, practice: [...E.slice(0, 4), O[0], ...W.slice(0, 2), ...E.slice(4), O[1], ...W.slice(2)]});
  }
  /* Parte un texto en oraciones sin separar el diálogo de quien habla ("Is it heavy?" I asked) */
  const sents = p => {
    const out = [], w = p.split(' '); let cur = [];
    w.forEach((x, i) => {
      cur.push(x); const n = w[i + 1] || '', m = w[i + 2] || '';
      if (!n || (/[.!?]["”]?$/.test(x) && /^["“A-Z]/.test(n) && !/^(asked|said|thought|continued|Tulia,?)$/.test(m.replace(/[.,]$/, '')) )) { out.push(cur.join(' ')); cur = []; }
    });
    return out;
  };
  function lee(level, title, genre, who, text, o) {
    const paras = text.trim().split(/\n\s*\n/).map(p => sents(p.replace(/\s+/g, ' ').trim()));
    const gl = (o.gl || '').split(';').map(x => x.split('=').map(y => y.trim())).filter(x => x[1]);
    const qs = rows(o.q).map(([q, a, b, c, ex]) => ({t: 'mc', step: 2, kick: 'Comprende', src: 1, q, o: [a, b, c], a: 0, ex}));
    return shelve('l', level, title, {genre, who, paras, gl, qs, talk: o.talk, words: text.trim().split(/\s+/).length});
  }
  /* Sesiones de la Biblioteca. Un tema de vocabulario se parte en tandas de unas diez palabras. */
  const batches = u => { const n = u.x.words.length, k = Math.max(1, Math.round(n / 10)); return Array.from({length: k}, (_, i) => [Math.round(i * n / k), Math.round((i + 1) * n / k)]); };
  function libSession(id, part) {
    const u = LIB[id], N = t => ({note: NOTES[t]});
    if (u.kind === 'v') {
      const [from, to] = batches(u)[part || 0], ks = Array.from({length: to - from}, (_, i) => from + i), at = (f, box) => ks.filter(f).map(k => Object.assign(wordItem(u, k, box), {step: 2}, N('cloze')));
      return [Object.assign({t: 'vocab', step: 0, from, to}, N('vocab')), Object.assign({t: 'match', step: 0, from, to}, N('match')), ...at((k, i) => i % 2 === 0, 1), ...at((k, i) => i % 2 === 1, 2), ...at((k, i) => i % 3 === 0, 3)];
    }
    if (u.kind === 'g') return [Object.assign({t: 'grammar', step: 1}, N('grammar')), ...u.practice.map(x => mix(Object.assign({}, x, N(x.t))))];
    return [Object.assign({t: 'lee', step: 0}, N('read')), ...u.qs.map(x => mix(Object.assign({}, x, N('read')))), Object.assign({t: 'charla', step: 3}, N('write'))];
  }
  function libClips(id) {
    const u = LIB[id], out = [], add = (text, who, rate) => out.push({text, who, rate: rate || 1, file: 'audio/' + key(text, who, rate || 1) + '.mp3'});
    if (u.kind === 'v') u.x.words.forEach(w => { add(w[0], 'N'); add(plain(w[2]), 'N'); });
    if (u.kind === 'g') u.practice.forEach(x => add(x.m, 'N'));
    if (u.kind === 'l') u.paras.forEach(p => p.forEach(s => add(s, u.who)));
    return dedupe(out);
  }
  const PAIR_VOICES = ['N', 'V', 'P'];
  function extraClips(u) {
    const out = [], X = u.x; if (!X) return out;
    const add = (text, who, rate) => out.push({text, who, rate: rate || 1, file: 'audio/' + key(text, who, rate || 1) + '.mp3'});
    X.words.forEach(w => { add(w[0], 'N'); add(plain(w[2]), 'N'); });
    X.pron.pairs.forEach(p => p.forEach(w => PAIR_VOICES.forEach(v => add(w, v))));
    add(X.pron.say, 'N'); add(X.pron.say, 'N', 0.7);
    AVES.filter(a => a.at === u.id).forEach(a => { add(a.name, 'N'); add(a.en, 'N'); });
    return out;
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
    return dedupe(out.concat(extraClips(u)));
  }
  function testClips(items) {
    const out = [];
    items.forEach(x => { if (x.m) out.push({text: x.m, who: 'N', rate: 1, file: 'audio/' + key(x.m, 'N', 1) + '.mp3'}); if (x.say) out.push({text: x.say, who: x.who || 'N', rate: 1, file: 'audio/' + key(x.say, x.who || 'N', 1) + '.mp3'}); });
    return dedupe(out);
  }
  function dedupe(out) { const seen = {}; return out.filter(c => !seen[c.file] && (seen[c.file] = 1)); }
  /* Enigmas: nivel | pregunta | opciones (la correcta primero) | explicación | traducción */
  const ENIGMAS = [], INTRIGAS = {}, VISITAS = [];
  function enigmas(t) { t.trim().split('\n').forEach(l => { const [lv, q, o, x, tr] = l.split('|'); ENIGMAS.push({id: ENIGMAS.length, lv, q, o: o.split(';'), x, t: tr}); }); }
  const CAPSULAS = {A1: "Hello! I'm from Colombia, I'm learning English, and this is my voice today.", A2: 'Last weekend I visited my family, and next month I am going to learn something new.', B1: "I've been learning English for a while, and if I keep practising, I'll be able to speak with anyone.", B2: 'If I had started earlier, I would have learnt more, but the best time to begin is still today.', C1: 'Not only has learning a language changed the way I speak, but it has also changed the way I think.'};
  function clips() {
    const all = [];
    LEVELS.forEach(L => { L.units.forEach(u => all.push(...unitClips(u))); all.push(...testClips(L.test)); });
    all.push(...testClips(PLACEMENT));
    AVES.filter(a => /^test-/.test(a.at)).forEach(a => [a.name, a.en].forEach(t => all.push({text: t, who: 'N', rate: 1, file: 'audio/' + key(t, 'N', 1) + '.mp3'})));
    Object.keys(LIB).forEach(id => all.push(...libClips(id)));
    all.push({text: "Hi! I'm Valentina. Welcome to Saray.", who: 'V', rate: 1, file: 'audio/' + key("Hi! I'm Valentina. Welcome to Saray.", 'V', 1) + '.mp3'});
    [...ENIGMAS.flatMap(e => [e.q, e.x]), ...VISITAS.flatMap(v => [v.name, v.en]), ...Object.values(CAPSULAS)].forEach(t => all.push({text: t, who: 'N', rate: 1, file: 'audio/' + key(t, 'N', 1) + '.mp3'}));
    return dedupe(all);
  }

  const api = {VISITAS, ENIGMAS, INTRIGAS, CAPSULAS, enigmas, LEVELS, UNITS, PLACEMENT, CAST, NOTES, AVES, ERRORES, SABER, level, unit, placement, extra, plain, wordForm, wordItem, cardItem, flights, PAIR_VOICES, LIB, SHELF, vocab, gram, lee, batches, libSession, libClips, lesson, mix, scramble, key, unitClips, testClips, clips};
  if (typeof module !== 'undefined') module.exports = api; else root.CEIBA = api;
})(this);
