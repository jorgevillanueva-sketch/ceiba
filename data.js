/* Ceiba · núcleo de contenido.
   Cada unidad vive en su propio archivo (unidades/a1-1.js, unidades/b2-3.js...) y se registra con CEIBA.addUnit({...}).
   Niveles según el Marco Común Europeo de Referencia (MCER, Consejo de Europa 2001 y Companion Volume 2020)
   y su nombre en Colombia según la Guía 22 del MEN (Estándares Básicos de Competencias en Lenguas Extranjeras: Inglés, 2006). */
(function (root) {
  const LEVELS = [
    {id:'A1', name:'Principiante', es:'Usuario básico', g22:'Guía 22: nivel A1 (grados 1.° a 3.°)', ces:'100–119', exam:'A1 Movers', color:'#ec5a42',
     desc:'Saludar, presentarte, hablar de tu familia, tu rutina y lo que ves a tu alrededor con frases sencillas.'},
    {id:'A2', name:'Básico', es:'Usuario básico', g22:'Guía 22: niveles A2.1 y A2.2 (grados 4.° a 7.°)', ces:'120–139', exam:'A2 Key', color:'#e0890b',
     desc:'Contar lo que hiciste, comparar, hacer planes, entender reglas y describir lo que pasaba.'},
    {id:'B1', name:'Pre-intermedio', es:'Usuario independiente', g22:'Guía 22: niveles B1.1 y B1.2 (grados 8.° a 11.°), meta nacional para 11.°', ces:'140–159', exam:'B1 Preliminary', color:'#1f9a63',
     desc:'Hablar de experiencias, planes y consejos, narrar viajes y explicar procesos.'},
    {id:'B2', name:'Intermedio', es:'Usuario independiente', g22:'MCER B2, el nivel que el MEN pide a los docentes de inglés', ces:'160–179', exam:'B2 First', color:'#11a3a0',
     desc:'Opinar con matices, reportar lo que otros dicen, deducir y hablar de hipótesis y del futuro.'},
    {id:'C1', name:'Pre-avanzado', es:'Usuario competente', g22:'MCER C1', ces:'180–199', exam:'C1 Advanced', color:'#7a5cff',
     desc:'Argumentar con precisión, escribir textos académicos y formales, y manejar el matiz y el registro.'}
  ];
  /* Las cinco habilidades de la Guía 22 del MEN */
  const SKILLS = {E:'Escucha', L:'Lectura', W:'Escritura', M:'Monólogos', C:'Conversación'};
  const UNITS = [];
  const lvIndex = id => LEVELS.findIndex(l => l.id === id);
  function addUnit(u) {
    if (!u || !u.id || UNITS.some(x => x.id === u.id)) return;
    UNITS.push(u);
    UNITS.sort((a, b) => lvIndex(a.level) - lvIndex(b.level) || a.n - b.n);
  }
  const unit = id => UNITS.find(u => u.id === id) || null;
  const unitsOf = lv => UNITS.filter(u => u.level === lv);

  /* La secuencia de una unidad: Escucha (0) · Descubre (1) · Practica (2) · Habla (3) · Repasa (4) · Reflexiona (5) */
  function lesson(u) {
    if (!u) return [];
    if (u.lesson) return u.lesson;
    const L = [{t:'story', step:0}];
    (u.check || []).forEach(x => L.push(Object.assign({step:0}, x)));
    L.push({t:'grammar', step:1});
    (u.practice || []).forEach(x => L.push(Object.assign({step:2}, x)));
    if (u.write) L.push(Object.assign({step:2}, u.write, {t:'write'}));
    L.push({t:'chat', step:3});
    L.push({t:'garden', step:4});
    L.push({t:'cando', step:5});
    return (u.lesson = L);
  }
  /* Prueba de nivel: los ítems de examen de todas las unidades del nivel (no aparecen en las lecciones) */
  function exam(lv) {
    const out = [];
    unitsOf(lv).forEach(u => (u.exam || []).forEach((x, k) => out.push(Object.assign({step:2, unit:u.id}, x))));
    return out;
  }
  /* Prueba de ubicación: 3 ítems por nivel, del más fácil al más difícil */
  function placement() {
    const out = [];
    LEVELS.forEach(l => {
      const us = unitsOf(l.id).filter(u => u.exam && u.exam.length);
      [0, 2, 4].forEach((j, k) => { const u = us[Math.min(j, us.length - 1)]; if (u) out.push(Object.assign({step:2, lv:l.id, unit:u.id}, u.exam[(k + 1) % u.exam.length])); });
    });
    return out;
  }

  /* Clave estable de cada audio: voz + velocidad + texto (FNV-1a sobre UTF-8) */
  function key(text, who, rate) {
    const s = unescape(encodeURIComponent(who + '|' + rate + '|' + text));
    let h = 0x811c9dc5;
    for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; }
    return ('0000000' + h.toString(16)).slice(-8);
  }
  /* Todo lo que una unidad puede decir en voz alta, con su voz */
  function clips(u) {
    const out = [];
    const add = (text, who, rate) => out.push({text, who, rate: rate || 1, file: 'audio/' + key(text, who, rate || 1) + '.mp3'});
    const ch = u.chat || {}, w = ch.who || 'S';
    (u.story || []).forEach(l => add(l[1], l[0]));
    lesson(u).forEach(x => {
      if (x.m) add(x.m, 'N');
      if (x.t === 'dict') { add(x.say, 'N'); add(x.say, 'N', 0.7); }
      if (x.t === 'chat') (ch.turns || []).forEach(t => { add(t.s, w); add(t.g, w); t.o.forEach(o => { add(o[0], 'N'); add(o[2], w); }); });
    });
    const seen = {};
    return out.filter(c => !seen[c.file] && (seen[c.file] = 1));
  }
  /* Solo las unidades marcadas con audio:true traen MP3 integrados (funcionan sin internet) */
  const audioFiles = () => UNITS.filter(u => u.audio).flatMap(u => clips(u).map(c => c.file));

  const api = {LEVELS, SKILLS, UNITS, addUnit, unit, unitsOf, lesson, exam, placement, key, clips, audioFiles};
  if (typeof module !== 'undefined') module.exports = api; else root.CEIBA = api;
})(this);
