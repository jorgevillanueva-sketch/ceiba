/* Lucerna · datos comunes y Capitulum I «Ēmerita Augusta». Contenido original escrito para Lucerna.
   Inspirado en el método natural de H. H. Ørberg (Lingua Latina per se illustrata) sin reproducir su texto.
   Los capítulos II-XLVIII llegan en capitula/*.js con LUCERNA.addChapter(). */
(function (root) {
  /* Personajes: la familia de Lūcius en Emerita Augusta, hacia el año 120 d. C. (reinado de Adriano) */
  const PEOPLE = {
    N: {name: 'Narrātor', color: '#7a4a2a'},
    L: {name: 'Lūcius', color: '#b5502f'},
    F: {name: 'Flāvia', color: '#a8322d'},
    T: {name: 'Titus', color: '#2d7f86'},
    U: {name: 'Tullia', color: '#c2417a'},
    C: {name: 'Nīciās', color: '#4b5bb5'},
    P: {name: 'Pompōnia', color: '#6b3f86'},
    Y: {name: 'Tū', color: '#2f8a57'}
  };

  /* Dibujos (SVG 120 × 90). Los capítulos añaden los suyos con pics:{} */
  const fig = (x, s, tunic, hair, extra='') => `<g transform="translate(${x} ${90 - 70*s}) scale(${s})"><path d="M-14 70 L-10 30 Q0 24 10 30 L14 70Z" fill="${tunic}"/><circle cx="0" cy="16" r="11" fill="#e2b48c"/><path d="M-11 14 Q0 0 11 14 Q4 8 -11 14Z" fill="${hair}"/>${extra}</g>`;
  const PICS = {
    urbs:`<rect width="120" height="90" fill="#f6d8a8"/><rect x="0" y="40" width="120" height="50" fill="#d9b483"/><g fill="#c9a06a"><rect x="8" y="28" width="16" height="12"/><rect x="96" y="28" width="16" height="12"/></g><path d="M34 90 V40 H86 V90 H72 V62 a12 12 0 0 0 -24 0 V90Z" fill="#e9cf9f"/><rect x="30" y="34" width="60" height="8" fill="#c9a671"/><path d="M48 90 V62 a12 12 0 0 1 24 0 V90Z" fill="#7a4a2a"/>`,
    map:`<rect width="120" height="90" fill="#bfe1e3"/><path d="M22 30 C 30 18, 60 14, 86 20 C 100 22, 104 32, 98 44 C 92 58, 84 70, 66 74 C 48 78, 30 74, 24 62 C 16 50, 16 40, 22 30Z" fill="#e7c48e" stroke="#9c6b3f" stroke-width="2"/><circle cx="44" cy="54" r="5" fill="#a8322d"/><text x="44" y="70" font-size="9" text-anchor="middle" font-family="Alegreya,serif" fill="#3a1b0c">Ēmerita</text>`,
    fluvius:`<rect width="120" height="90" fill="#cfe7dc"/><path d="M0 40 C 30 30, 60 50, 120 38 V90 H0Z" fill="#3d8f97"/><path d="M8 56 q10 -6 20 0 t20 0 M50 70 q10 -6 20 0 t20 0 M70 50 q10 -6 20 0 t20 0" stroke="#bfe6ea" stroke-width="3" fill="none"/><g stroke="#4f7a3a" stroke-width="3"><path d="M10 40 v-18 M16 40 v-24 M106 36 v-20"/></g>`,
    pons:`<rect width="120" height="90" fill="#f6d8a8"/><rect y="62" width="120" height="28" fill="#3d8f97"/><rect y="30" width="120" height="10" fill="#c9a671"/><path d="M0 40 H120 V66 H108 a12 12 0 0 0 -24 0 H72 a12 12 0 0 0 -24 0 H36 a12 12 0 0 0 -24 0 H0Z" fill="#e9cf9f"/>`,
    vir:`<rect width="120" height="90" fill="#f3e1c6"/>${fig(60,1,'#b5502f','#4a2c1a','<path d="M-9 20 Q0 30 9 20 Q6 28 0 28 Q-6 28 -9 20Z" fill="#4a2c1a"/>')}`,
    femina:`<rect width="120" height="90" fill="#f3e1c6"/>${fig(60,1,'#a8322d','#2c1a10','<circle cx="0" cy="4" r="6" fill="#2c1a10"/>')}`,
    puer:`<rect width="120" height="90" fill="#e3f0ee"/>${fig(60,.75,'#f4f1ea','#6a3a1e','<circle cx="0" cy="34" r="3.5" fill="#f2b632"/>')}`,
    puella:`<rect width="120" height="90" fill="#f6e3ea"/>${fig(60,.75,'#c2417a','#3a1b0c','<path d="M-11 14 q-4 14 2 22 M11 14 q4 14 -2 22" stroke="#3a1b0c" stroke-width="4" fill="none"/>')}`,
    familia:`<rect width="120" height="90" fill="#f3e1c6"/>${fig(22,.95,'#b5502f','#4a2c1a')}${fig(48,.95,'#a8322d','#2c1a10','<circle cx="0" cy="4" r="6" fill="#2c1a10"/>')}${fig(74,.7,'#f4f1ea','#6a3a1e')}${fig(98,.7,'#c2417a','#3a1b0c')}`,
    canis:`<rect width="120" height="90" fill="#eaf0dc"/><path d="M28 64 C 28 48, 44 44, 66 46 C 76 46, 80 40, 84 34 L 92 30 L 100 36 L 96 46 C 92 52, 88 56, 86 64 L 84 80 L 78 80 L 76 66 L 44 66 L 42 80 L 36 80 L 34 66 C 26 66, 20 60, 18 52 C 24 58, 28 60, 28 64Z" fill="#8a5a36"/><path d="M86 30 L 84 20 L 92 28Z" fill="#6d4426"/><circle cx="92" cy="37" r="2" fill="#1b120c"/><path d="M70 46 q4 6 10 4" stroke="#a8322d" stroke-width="3" fill="none"/>`,
    lucerna:`<rect width="120" height="90" fill="#2a1d2e"/><circle cx="92" cy="34" r="24" fill="#f2b632" opacity=".35"/><path d="M14 62 C 14 48, 40 44, 60 46 C 76 48, 84 50, 92 48 C 100 46, 104 52, 100 58 C 96 64, 84 68, 72 72 C 56 78, 20 78, 14 62Z" fill="#c2693a"/><ellipse cx="44" cy="54" rx="18" ry="6" fill="#a5532c"/><path d="M95 48 C 86 38, 92 26, 95 16 C 99 26, 108 38, 95 48Z" fill="#f7a524"/>`,
    via:`<rect width="120" height="90" fill="#f6d8a8"/><path d="M40 90 L54 30 H66 L80 90Z" fill="#b9a284"/><g stroke="#8d7a60" stroke-width="2" fill="none"><path d="M44 76 H76 M48 60 H72 M51 46 H69"/><path d="M60 90 V30"/></g><g transform="translate(70 50) scale(.45)"><path d="M28 64 C 28 48, 44 44, 66 46 C 76 46, 80 40, 84 34 L 92 30 L 100 36 L 96 46 C 92 52, 88 56, 86 64 L 84 80 L 78 80 L 76 66 L 44 66 L 42 80 L 36 80 L 34 66 C 26 66, 20 60, 18 52 C 24 58, 28 60, 28 64Z" fill="#8a5a36"/></g>`,
    paed:`<rect width="120" height="90" fill="#e4e6f4"/>${fig(60,1,'#4b5bb5','#d8d4cc','<path d="M-10 20 Q0 36 10 20 Q6 30 0 32 Q-6 30 -10 20Z" fill="#d8d4cc"/><path d="M-14 40 L14 64" stroke="#e9e4da" stroke-width="7"/>')}`
  };
  
  /* Lege: el episodio. pic = dibujo al margen; gl = glosas en latín (método natural) */
  const STORY = [
    {w:'N', la:'Ecce Ēmerita Augusta!', es:'¡Mira! Emerita Augusta.', pic:'urbs', gl:['ecce = ☞']},
    {w:'N', la:'Ēmerita Augusta urbs Rōmāna est.', es:'Emerita Augusta es una ciudad romana.', pic:'urbs', gl:['urbs: Rōma, Ēmerita']},
    {w:'N', la:'Ēmerita in Hispāniā est. Hispānia Rōmāna est.', es:'Emerita está en Hispania. Hispania es romana.', pic:'map', gl:['Hispānia ≈ España + Portugal']},
    {w:'N', la:'Anas fluvius est. In Hispāniā multī fluviī sunt: Anas, Tagus, Baetis.', es:'El Anas es un río. En Hispania hay muchos ríos: el Anas, el Tajo, el Betis.', pic:'fluvius', gl:['fluvius ≈ aqua', 'multī ↔ ūnus']},
    {w:'N', la:'Ecce pōns! Pōns nōn parvus est: pōns magnus et longus est.', es:'¡Mira, un puente! El puente no es pequeño: es grande y largo.', pic:'pons', gl:['magnus ↔ parvus']},
    {w:'N', la:'Lūcius vir Rōmānus est. Lūcius figulus est.', es:'Lucio es un hombre romano. Lucio es alfarero.', pic:'vir', gl:['figulus: lucernās facit']},
    {w:'L', la:'Ecce lucerna! Lucerna parva est.', es:'¡Mira, una lámpara! La lámpara es pequeña.', pic:'lucerna', gl:['lucerna = ☀ in nocte']},
    {w:'N', la:'Flāvia fēmina Rōmāna est. Titus puer est, Tullia puella est.', es:'Flavia es una mujer romana. Tito es un niño; Tulia es una niña.', pic:'familia', gl:['vir ↔ fēmina', 'puer ↔ puella']},
    {w:'N', la:'Lūcius et Flāvia Rōmānī sunt. Titus et Tullia līberī sunt.', es:'Lucio y Flavia son romanos. Tito y Tulia son sus hijos.', pic:'familia', gl:['līberī = puer + puella']},
    {w:'U', la:'Ubi est Ferōx?', es:'¿Dónde está Ferox?', pic:'canis', gl:['ubi? — in viā']},
    {w:'T', la:'Ferōx in viā est!', es:'¡Ferox está en la calle!', pic:'via', gl:['via: Ferōx in viā est']},
    {w:'C', la:'Quis est Ferōx? Estne Ferōx puer?', es:'¿Quién es Ferox? ¿Es Ferox un niño?', pic:'paed', gl:['quis? — Titus, Tullia', '-ne = ?']},
    {w:'U', la:'Minimē! Ferōx nōn puer est. Ferōx canis est.', es:'¡Para nada! Ferox no es un niño. Ferox es un perro.', pic:'canis', gl:['minimē ↔ ita']},
    {w:'C', la:'Ego nōn Rōmānus sum. Graecus sum: Nīciās paedagōgus sum.', es:'Yo no soy romano. Soy griego: soy Nicias, el pedagogo.', pic:'paed', gl:['ego sum ↔ is est', 'paedagōgus: magister Graecus']}
  ];

  /* Vocabulario del capítulo: clave → ficha. def es una glosa en latín; es, el significado. */
  const VOCAB1 = {
    ecce:{la:'ecce', def:'☞ «vidē!»', es:'¡mira!, he aquí', pic:'urbs'},
    urbs:{la:'urbs, urbis f.', def:'Rōma urbs est.', es:'ciudad', pic:'urbs', rad:'urbano, urbanidad'},
    romanus:{la:'Rōmānus, -a, -um', def:'Lūcius vir Rōmānus est.', es:'romano', pic:'vir', rad:'romano, románico, romance'},
    sum:{la:'sum, esse, fuī', def:'ego sum, tū es, is est; sunt (plūrēs)', es:'ser, estar', rad:'esencia, ente'},
    in:{la:'in (+ abl.)', def:'Ferōx in viā est.', es:'en', pic:'via'},
    hispania:{la:'Hispānia, -ae f.', def:'prōvincia Rōmāna', es:'Hispania (la península ibérica)', pic:'map', rad:'España, hispano'},
    provincia:{la:'prōvincia, -ae f.', def:'Hispānia, Graecia: prōvinciae', es:'provincia', pic:'map', rad:'provincia, provinciano'},
    anas:{la:'Anas, -ae m.', def:'fluvius in Hispāniā', es:'el Anas (hoy Guadiana)', pic:'fluvius', rad:'Guadiana (wādī + Anas)'},
    tagus:{la:'Tagus, -ī m.', def:'fluvius in Hispāniā', es:'el Tajo', pic:'fluvius'},
    baetis:{la:'Baetis, -is m.', def:'fluvius in Hispāniā', es:'el Betis (hoy Guadalquivir)', pic:'fluvius', rad:'Bética', f:[['Baetim','acusativo singular'],['Baetī','dativo / ablativo singular']]},
    fluvius:{la:'fluvius, -iī m.', def:'Anas fluvius est.', es:'río', pic:'fluvius', rad:'fluvial, fluir'},
    multus:{la:'multus, -a, -um', m:{comp:false, adv:false}, def:'multī ↔ ūnus', es:'mucho; multī: muchos', rad:'mucho, multitud, múltiple'},
    pons:{la:'pōns, pontis m.', def:'Ecce pōns!', es:'puente', pic:'pons', rad:'puente, pontífice, pontón'},
    non:{la:'nōn', def:'Ferōx nōn puer est.', es:'no', rad:'no'},
    parvus:{la:'parvus, -a, -um', m:{cmp:'minor', sup:'minim', adv:false}, def:'parvus ↔ magnus', es:'pequeño', pic:'lucerna', rad:'párvulo'},
    magnus:{la:'magnus, -a, -um', m:{cmp:'maior', sup:'maxim', adv:false}, def:'magnus ↔ parvus', es:'grande', pic:'pons', rad:'magno, magnífico, magnate'},
    et:{la:'et', def:'Titus et Tullia', es:'y', rad:'y (et > e > y)'},
    longus:{la:'longus, -a, -um', def:'pōns longus est', es:'largo', pic:'pons', rad:'longitud, luengo'},
    lucius:{la:'Lūcius, -iī m.', def:'vir Rōmānus, figulus', es:'Lucio', pic:'vir'},
    vir:{la:'vir, virī m.', def:'vir ↔ fēmina', es:'hombre, varón', pic:'vir', rad:'viril, virtud'},
    figulus:{la:'figulus, -ī m.', def:'figulus lucernās facit', es:'alfarero', pic:'vir', rad:'figura, ficción (de fingere, modelar)'},
    lucerna:{la:'lucerna, -ae f.', def:'lucerna in nocte lūcet', es:'lámpara de aceite', pic:'lucerna', rad:'lucerna, lucir, luz'},
    flavia:{la:'Flāvia, -ae f.', def:'fēmina Rōmāna', es:'Flavia', pic:'femina'},
    femina:{la:'fēmina, -ae f.', def:'fēmina ↔ vir', es:'mujer', pic:'femina', rad:'hembra, femenino'},
    titus:{la:'Titus, -ī m.', def:'puer Rōmānus', es:'Tito', pic:'puer'},
    puer:{la:'puer, puerī m.', def:'puer ↔ puella', es:'niño, muchacho', pic:'puer', rad:'pueril, puericultura'},
    tullia:{la:'Tullia, -ae f.', def:'puella Rōmāna', es:'Tulia', pic:'puella'},
    puella:{la:'puella, -ae f.', def:'puella ↔ puer', es:'niña, muchacha', pic:'puella'},
    liberi:{la:'līberī, -ōrum m. pl.', def:'puer + puella (Titus et Tullia)', es:'los hijos', pic:'familia'},
    ubi:{la:'ubi?', def:'ubi est Ferōx? — in viā', es:'¿dónde?', rad:'ubicar, ubicuo'},
    ferox:{la:'Ferōx, -ōcis', m:{comp:false}, def:'canis Lūciī', es:'Ferox («Fiero»)', pic:'canis', rad:'feroz'},
    via:{la:'via, -ae f.', def:'Ferōx in viā est.', es:'calle, camino', pic:'via', rad:'vía, viaje'},
    quis:{la:'quis?', def:'quis est? — Titus, Tullia', es:'¿quién?'},
    ne:{la:'-ne', nogen:true, def:'Estne Ferōx puer? = ?', es:'partícula de pregunta (¿…?)'},
    minime:{la:'minimē', def:'minimē ↔ ita', es:'¡para nada!, no'},
    ita:{la:'ita', def:'ita ↔ minimē', es:'sí, así'},
    canis:{la:'canis, canis m./f.', m:{i:false}, def:'Ferōx canis est.', es:'perro, perra', pic:'canis', rad:'can, canino'},
    ego:{la:'ego', f:[['ego','nominativo singular (yo)'],['mē','acusativo o ablativo singular'],['mihi','dativo singular'],['meī','genitivo singular']], def:'ego sum ↔ is est', es:'yo', rad:'ego, egoísmo'},
    graecus:{la:'Graecus, -a, -um', def:'Nīciās Graecus est.', es:'griego', pic:'paed', rad:'griego'},
    nicias:{la:'Nīciās, -ae m.', def:'paedagōgus Graecus', es:'Nicias', pic:'paed', f:[['Nīciā','vocativo singular (nombre griego)']]},
    paedagogus:{la:'paedagōgus, -ī m.', def:'magister Graecus līberōrum', es:'pedagogo (esclavo o liberto griego que acompañaba y enseñaba a los niños)', pic:'paed', rad:'pedagogo, pedagogía'},
    augusta:{la:'Augusta, -ae f.', def:'Ēmerita Augusta', es:'Augusta (en honor de Augusto)', rad:'augusto, agosto'},
    humanus:{la:'hūmānus, -a, -um', def:'homō → hūmānus', es:'humano', rad:'humano, humanidad'},
    alienus:{la:'aliēnus, -a, -um', def:'aliēnus ↔ meus', es:'ajeno, extraño', rad:'ajeno, alienar'},
    puto:{la:'putō, -āre, -āvī, -ātum', def:'putō = cōgitō', es:'pensar, considerar', rad:'computar, reputación'},
    magister:{la:'magister, magistrī m.', def:'magister docet, discipulus discit', es:'maestro', pic:'magister', rad:'maestro, magisterio'},
    emerita:{la:'Ēmerita, -ae f.', def:'urbs in Hispāniā', es:'Emerita (hoy Mérida)', pic:'urbs', rad:'Mérida, emérito'}
  };
  const CANDO = ['Ya puedo decir qué es algo o alguien en latín (Lūcius figulus est).','Ya distingo el singular del plural (est / sunt, -us / -ī).','Ya pregunto y respondo con ubi?, quis? y -ne.','Ya pronuncio c, v y ae como un romano del siglo I.'];
  const PREV = '<p class="ttl">Nota de Noctua</p>';
  /* Pasos del ciclo: 0 Lege, 1 Intellege, 2 Invenī, 3 Exercē, 4 Loquere, 5 Repete, 6 Cōgitā */
  const LESSON = [
    {t:'story', step:0, note:['Lectura con inducción contextual','El episodio está escrito solo en latín. El significado sale del dibujo, del contexto y de glosas en latín como «magnus ↔ parvus», a la manera del método natural de Ørberg. La traducción existe, pero hay que pedirla: así el cerebro intenta comprender antes de apoyarse en el español (input comprensible, Krashen, 1982).']},
    {t:'mc', step:1, item:'loc', kick:'Intellege · responde en latín', q:'Ubi est Ēmerita Augusta?', o:['In Hispāniā.','In Graeciā.','In Italiā.'], a:0, ex:'El texto dice: «Ēmerita in Hispāniā est.» Graecia e Italia no salen en el episodio, pero se adivinan por Graecus y por el mapa: eso es inducción.', note:['Comprensión antes que análisis','Las preguntas van en latín, como en los ejercicios de preguntas del método natural. Primero se comprueba que el sentido llegó; la gramática vendrá después.']},
    {t:'mc', step:1, item:'adj', listen:1, kick:'Intellege · escucha', q:'Estne pōns parvus?', o:['Minimē! Pōns magnus et longus est.','Ita, pōns parvus est.'], a:0, ex:'«Pōns nōn parvus est: pōns magnus et longus est.» Minimē niega con fuerza; ita afirma.', note:['Escucha activa','La pregunta se oye antes de leerse. La partícula -ne (estne?) convierte una afirmación en pregunta: el latín no necesita signos de interrogación para preguntar.']},
    {t:'mc', step:1, item:'voc', kick:'Intellege', q:'Quis figulus est?', o:['Lūcius','Titus','Nīciās'], a:0, ex:'«Lūcius figulus est»: Lucio es alfarero y hace lucernas, las lámparas de aceite que dan nombre a esta app.', note:['Vocabulario en contexto','Figulus no se tradujo: se dedujo de la escena (un hombre, una lámpara de barro). Cada palabra nueva vuelve varias veces en el capítulo para fijarse.']},
    {t:'grammar', step:2, item:'num', kick:'Invenī · descubre la regla', q:'Mira las palabras resaltadas. ¿Qué cambia cuando hablamos de más de uno?', ex2:[['Lūcius Rōmān<b>us</b> <b>est</b>.','Lūcius et Flāvia Rōmān<b>ī</b> <b>sunt</b>.'],['Anas fluvi<b>us</b> <b>est</b>.','Multī fluvi<b>ī</b> <b>sunt</b>.']], o:['El verbo pasa de est a sunt y la terminación -us pasa a -ī.','Solo cambia el verbo: est pasa a sunt.','No cambia nada: el latín no distingue el plural.'], a:0, ex:'Exacto: en latín la terminación lleva la información. -us es singular y -ī es plural; est es singular y sunt es plural.', note:['Enfoque en la forma, por descubrimiento','La regla no se da: se descubre comparando frases que el estudiante ya entendió (Long, 1991). Luego se formula y se contrasta con el español.']},
    {t:'rule', step:2, rule:'c1', note:['Contraste con el español','Los errores típicos del hispanohablante vienen de su lengua: busca artículos (el latín no los tiene), traduce est siempre como «es» (también significa «está») y no mira el final de la palabra.']},
    {t:'cloze', step:3, item:'est', kick:'Exercē · formae', text:'Tullia puella ___.', o:['est','sunt'], a:0, ex:'Tullia es una sola persona: est.', note:['Práctica de recuperación','Elegir obliga a recuperar la regla de memoria, lo que fortalece el recuerdo más que releerla (Roediger y Karpicke, 2006).']},
    {t:'cloze', step:3, item:'est', kick:'Exercē · formae', text:'Titus et Tullia līberī ___.', o:['est','sunt'], a:1, ex:'Titus y Tullia son dos: sunt. Fíjate también en līber-ī, que ya está en plural.', note:['Concordancia','El sujeto compuesto (Titus et Tullia) pide verbo en plural, igual que en español.']},
    {t:'cloze', step:3, item:'adj', kick:'Exercē · terminaciones', text:'Flāvia fēmina Rōmān___ est.', o:['a','us','ī'], a:0, ex:'Fēmina es femenina y termina en -a: el adjetivo concuerda, Rōmān-a. Vir Rōmān-us, fēmina Rōmān-a.', note:['Ejercicio de terminaciones','Completar solo la terminación centra la atención en la morfología, el corazón del latín. Es el tipo de ejercicio más característico del método natural.']},
    {t:'cloze', step:3, item:'num', kick:'Exercē · terminaciones', text:'In Hispāniā multī fluvi___ sunt.', o:['ī','us','a'], a:0, ex:'Multī y sunt anuncian plural masculino: fluvi-ī.', note:['Pistas redundantes','Multī, sunt y la terminación -ī dicen lo mismo tres veces: el latín es redundante y eso ayuda a leer.']},
    {t:'pairs', step:3, item:'voc', kick:'Exercē · verba', q:'Une cada palabra con su contrario.', pairs:[['magnus','parvus'],['vir','fēmina'],['puer','puella'],['ita','minimē']], note:['Antónimos en lugar de traducción','Ørberg define muchas palabras por su contrario (magnus ↔ parvus). Así el vocabulario se organiza en latín, sin pasar por el español.']},
    {t:'mc', step:3, item:'voc', kick:'Exercē · verba', pic:'pons', q:'Quid est?', o:['Pōns est.','Fluvius est.','Urbs est.'], a:0, ex:'Es el puente romano de Emerita sobre el Anas, uno de los puentes romanos más largos que se conservan.', note:['Imagen y palabra','Asociar la palabra con la imagen, sin español de por medio, imita la inducción del texto ilustrado (Comenio, Orbis pictus, 1658).']},
    {t:'build', step:3, item:'ord', kick:'Exercē · respōnsa', q:'Quis est Titus?', words:['Titus','puer','est','puella','sunt'], ans:['Titus','puer','est'], ex:'Titus puer est. El verbo suele ir al final de la oración latina.', note:['Responder en latín','Ordenar palabras para responder obliga a producir una oración completa, con un andamio que evita la frustración.']},
    {t:'build', step:3, item:'ord', kick:'Exercē · respōnsa', q:'Ubi est Ēmerita?', words:['Ēmerita','in','Hispāniā','est','viā','sunt'], ans:['Ēmerita','in','Hispāniā','est'], ex:'Ēmerita in Hispāniā est. Con in, la a final es larga (Hispāniā): esa ā es una marca de caso que verás en el capítulo III.', note:['Andamiaje','Las palabras distractoras (viā, sunt) obligan a pensar en el sentido y en el número, no solo en el orden.']},
    {t:'talk', step:4, note:['Latín vivo y colloquia','Los escolares romanos bilingües practicaban diálogos de la vida diaria (Dickey, 2016). Hablar, aunque sea poco, fija la pronunciación y la cantidad de las vocales. La grabación queda solo en tu dispositivo.'], turns:[
      {c:'Salvē! Ego Nīciās sum.', es:'¡Hola! Yo soy Nicias.', o:['Salvē, magister!','Valē, magister!'], a:0, ex:'Salvē saluda al llegar; valē despide.'},
      {c:'Ubi est Ēmerita?', es:'¿Dónde está Emerita?', o:['Ēmerita in Hispāniā est.','Ēmerita in viā est.'], a:0, ex:'Emerita está en Hispania; Ferox es el que está en la calle.'},
      {c:'Estne Anas fluvius parvus?', es:'¿Es el Anas un río pequeño?', o:['Minimē! Anas fluvius magnus est.','Ita, Anas puella est.'], a:0, ex:'El Anas es un río grande. Y no es una niña…'},
      {c:'Optimē! Valē!', es:'¡Muy bien! ¡Adiós!', o:['Valē, magister!'], a:0, ex:'Valē: «que estés bien», la despedida romana.'}
    ]},
    {t:'pics', step:5, kick:'Repete · tesserae', note:['Repaso espaciado','Cada palabra dominada coloca una tesela en el mosaico. Las que fallas vuelven antes; las que aciertas, más tarde (Cepeda et al., 2006).'], items:[['canis',['canis','puer','vir']],['lucerna',['lucerna','pons','urbs']],['puella',['puella','femina','puer']],['fluvius',['fluvius','via','pons']]]},
    {t:'mc', step:6, item:'rad', kick:'Cōgitā · rādīcēs', q:'De fēmina salieron dos palabras españolas. ¿Cuál cambió en boca del pueblo durante siglos (palabra patrimonial)?', o:['hembra','femenino'], a:0, ex:'fēmina › fémna › hembra: la f- inicial pasó a h- y el grupo -mn- se volvió -mbr- (como en hominem › hombre). Femenino es un cultismo: se tomó del latín escrito y casi no cambió.', note:['Del latín al español','Patrimoniales y cultismos muestran que el español es latín que siguió vivo. Esta ruta conecta con Lengua Castellana y le da sentido inmediato al latín.']},
    {t:'mc', step:6, item:'rad', kick:'Cōgitā · rādīcēs', q:'El español heredó los sustantivos del acusativo latino. ¿Qué palabra viene de pontem (acusativo de pōns)?', o:['puente','pontífice','pontón'], a:0, ex:'pŏntem › puente: la o breve tónica diptonga en ue. Pontífice es culto: pontifex, «el que hace puentes», título del sumo sacerdote romano que hoy lleva el papa.', note:['Rigor filológico','Se parte del acusativo (pontem) y no del nominativo (pōns) porque de ahí vienen casi todos los sustantivos españoles.']},
    {t:'sent', step:6, sent:'c1', note:['Sententia antiqua','Cada capítulo cierra con una frase auténtica que ya se puede leer en parte. Sirve de puente con Filosofía: la frase de Terencio se cita en debates sobre la dignidad humana y los derechos humanos.']},
    {t:'cando', step:6, cando:CANDO, note:['Autoevaluación','Los enunciados «Ya puedo…» hacen visible el logro y ayudan a regular el propio aprendizaje. Al docente le dicen qué reforzar.']}
  ];

  const RULE = {
    title:'Singular y plural',
    rows:[['','singular','plural'],['masculino (-us)','fluvius, Rōmānus','fluviī, Rōmānī'],['femenino (-a)','puella, Rōmāna','puellae, Rōmānae'],['verbo','est','sunt']],
    es:['El latín no tiene artículos: urbs es «la ciudad» o «una ciudad».','Est sirve para «es» y para «está»: Ferōx in viā est.','El verbo suele ir al final: Lūcius figulus est.','El adjetivo copia el género y el número: vir Rōmānus, fēmina Rōmāna, Rōmānī sunt.']
  };
  const SENT = {la:'Homō sum; hūmānī nihil ā mē aliēnum putō.', es:'Soy humano; nada de lo humano lo considero ajeno a mí.', src:'Terencio, Heautontimorumenos, verso 77 (163 a. C.)', know:['sum'], ask:'¿Ves la palabra sum? Ya la conoces. ¿Qué significaría hoy esta frase para la convivencia en tu colegio?'};
  const MOSAIC = ['ecce','urbs','romanus','sum','hispania','ita','fluvius','multus','pons','magnus','parvus','vir','figulus','lucerna','femina','puer','puella','liberi','ubi','via','quis','minime','canis','paedagogus'];


  const VOCAB = Object.assign({}, VOCAB1), FORMS = {}, PARSE = {}, EXTRA = {};
  const CHAPTERS = [{key:'c1', n:1, grade:1, title:'Capitulum I · Ēmerita Augusta', es:'Una ciudad, un puente, una familia', small:'Gradus I · singular y plural, est y sunt',
    desc:'Una ciudad, un puente, una familia y un perro. Singular y plural, est y sunt.',
    end:['Ya lees latín', 'Leíste 14 frases latinas sin diccionario. En el Capítulo II conocerás a la avia Pompōnia y el genitivo: Tullia fīlia Lūciī est.'],
    culture:['Ēmerita Augusta', 'Augusto fundó la ciudad en el 25 a. C. para sus soldados licenciados (ēmeritī) de las guerras cántabras; fue capital de la provincia de Lusitania. Su puente sobre el Guadiana, de unos 790 metros, es uno de los puentes romanos más largos que se conservan, y su teatro todavía se usa cada verano en un festival de teatro clásico.'],
    story:STORY, vocab:VOCAB1, lesson:LESSON, rules:{c1:RULE}, sents:{c1:SENT}, mosaic:MOSAIC}];
  const addChapter = ch => {
    CHAPTERS.push(ch);
    Object.assign(VOCAB, ch.vocab || {}); Object.assign(EXTRA, ch.forms || {});
    Object.assign(PEOPLE, ch.people || {}); Object.assign(PICS, ch.pics || {});
  };
  const addWords = w => { Object.assign(VOCAB, w.vocab || {}); Object.assign(EXTRA, w.forms || {}); Object.assign(PICS, w.pics || {}); };
  /* Cuando todo ha cargado: genera todas las formas de cada palabra (morph.js) */
  const finish = () => { if (!finish.done) { root.LMORPH.build(VOCAB, FORMS, PARSE, EXTRA); finish.done = true; } };
  root.LUCERNA = {PEOPLE, VOCAB, FORMS, PARSE, CHAPTERS, PICS, addChapter, addWords, finish, fig};
})(window);
