/* Arjé · griego bíblico (koiné) · Πρόθυρον (el alfabeto) y Κεφάλαιον Α´ «Ἐν Κορίνθῳ».
   Contenido original escrito para esta app, con el método natural (texto ilustrado y comprensible, glosas en griego)
   y la secuencia de la Polis Method (escuchar → hablar → leer → escribir).
   Citas auténticas: Juan 1,1 (SBLGNT, © 2010 SBL y Logos Bible Software, licencia CC BY 4.0)
   y Génesis 1,1 de la Septuaginta (edición de H. B. Swete, Cambridge 1887–1894, dominio público).
   Frecuencias: lemas del Nuevo Testamento contados sobre MorphGNT SBLGNT (CC BY-SA 3.0). */
(function (root) {
  /* Ayudas de dibujo (las usan index.html y los capítulos) */
  root.fig = (x, s, tunic, hair, extra='') => `<g transform="translate(${x} ${90 - 70*s}) scale(${s})"><path d="M-14 70 L-10 30 Q0 24 10 30 L14 70Z" fill="${tunic}"/><circle cx="0" cy="16" r="11" fill="#d9a77c"/><path d="M-11 14 Q0 0 11 14 Q4 8 -11 14Z" fill="${hair}"/>${extra}</g>`;
  root.beard = c => `<path d="M-9 20 Q0 32 9 20 Q6 30 0 31 Q-6 30 -9 20Z" fill="${c}"/>`;
  root.scrollSvg = (x, y, w, h, txt='') => `<g transform="translate(${x} ${y})"><rect x="6" y="0" width="${w-12}" height="${h}" fill="#f3e3bd"/><rect x="0" y="-3" width="9" height="${h+6}" rx="4" fill="#9a6a35"/><rect x="${w-9}" y="-3" width="9" height="${h+6}" rx="4" fill="#9a6a35"/>${txt}</g>`;
  /* Personajes. Corinto, hacia el año 51 d. C. Familia ficticia; Filólogo lleva un nombre que sí aparece en Romanos 16,15. */
  const PEOPLE = {
    N: {name: 'Ἀφηγητής', es: 'Narrador', color: '#2c4a7a'},
    A: {name: 'Ἀρίστων', es: 'Aristón', color: '#9a4a1e'},
    X: {name: 'Χλόη', es: 'Cloe', color: '#a03358'},
    D: {name: 'Δίων', es: 'Dion', color: '#1f7a6d'},
    H: {name: 'Ἑλένη', es: 'Helena', color: '#b0408a'},
    P: {name: 'Φιλόλογος', es: 'Filólogo', color: '#4b4fb5'},
    Y: {name: 'Σύ', es: 'Tú', color: '#2f8a57'}
  };

  /* Ἀνάγνωθι: el episodio. pic = dibujo; gl = glosas en griego (método natural); es = traducción (solo con Auxilium). */
  const STORY = [
    {w:'N', gr:'Ἰδοὺ ἡ Κόρινθος.', es:'¡Mira! Aquí está Corinto.', pic:'polis', gl:['ἰδού = ☞']},
    {w:'N', gr:'Ἡ Κόρινθος πόλις μεγάλη ἐστίν.', es:'Corinto es una ciudad grande.', pic:'polis', gl:['πόλις: Κόρινθος, Ἀθῆναι, Ῥώμη']},
    {w:'N', gr:'Ἡ Κόρινθος ἐν τῇ Ἑλλάδι ἐστίν.', es:'Corinto está en Grecia.', pic:'hellas', gl:['Ἑλλάς ≈ 🇬🇷']},
    {w:'N', gr:'Ἰδοὺ ἡ θάλασσα. Ἡ θάλασσα οὐ μικρά ἐστιν· ἡ θάλασσα μεγάλη ἐστίν.', es:'Mira el mar. El mar no es pequeño: el mar es grande.', pic:'thalassa', gl:['μεγάλη ↔ μικρά', 'οὐ = ✗']},
    {w:'N', gr:'Ἀρίστων ἀνὴρ Κορίνθιός ἐστιν.', es:'Aristón es un hombre corintio.', pic:'aner', gl:['Κορίνθιος: ἐκ Κορίνθου']},
    {w:'N', gr:'Ἀρίστων γραμματεύς ἐστιν· γράφει βιβλία.', es:'Aristón es escriba: escribe libros.', pic:'grammateus', gl:['γραμματεύς: γράφει ✍']},
    {w:'A', gr:'Ἰδοὺ βιβλίον. Τὸ βιβλίον μικρόν ἐστιν.', es:'Mira, un libro. El libro es pequeño.', pic:'biblion', gl:['βιβλίον = 📜']},
    {w:'N', gr:'Χλόη γυνή ἐστιν. Δίων υἱός ἐστιν, Ἑλένη θυγάτηρ ἐστίν.', es:'Cloe es una mujer. Dion es un hijo; Helena es una hija.', pic:'familia', gl:['ἀνήρ ↔ γυνή', 'υἱός ↔ θυγάτηρ']},
    {w:'N', gr:'Ἀρίστων καὶ Χλόη Κορίνθιοί εἰσιν. Δίων καὶ Ἑλένη τέκνα εἰσίν.', es:'Aristón y Cloe son corintios. Dion y Helena son sus hijos.', pic:'familia', gl:['τέκνα = υἱὸς + θυγάτηρ', 'ἐστίν (1) ↔ εἰσίν (2+)']},
    {w:'H', gr:'Ποῦ ἐστιν ὁ Ἄργος;', es:'¿Dónde está Argos?', pic:'kyon', gl:['ποῦ; — ἐν τῇ ὁδῷ', '; = ?']},
    {w:'D', gr:'Ὁ Ἄργος ἐν τῇ ὁδῷ ἐστιν.', es:'Argos está en la calle.', pic:'hodos', gl:['ὁδός = ⛕']},
    {w:'P', gr:'Τίς ἐστιν ὁ Ἄργος; Ἄνθρωπός ἐστιν;', es:'¿Quién es Argos? ¿Es una persona?', pic:'didaskalos', gl:['τίς; — Δίων, Ἑλένη', 'ἄνθρωπος: ἀνὴρ ἢ γυνή']},
    {w:'H', gr:'Οὐχί. Ὁ Ἄργος οὐκ ἔστιν ἄνθρωπος· ὁ Ἄργος κύων ἐστίν.', es:'¡No! Argos no es una persona: Argos es un perro.', pic:'kyon', gl:['οὐχί ↔ ναί']},
    {w:'P', gr:'Ἐγὼ οὐκ εἰμὶ Κορίνθιος· Ἀλεξανδρεύς εἰμι. Ἐγὼ διδάσκαλός εἰμι.', es:'Yo no soy corintio: soy alejandrino. Yo soy maestro.', pic:'didaskalos', gl:['ἐγὼ εἰμί ↔ ἐστίν', 'διδάσκαλος: διδάσκει']},
    {w:'P', gr:'Ἰδοὺ βιβλίον ἱερόν. Ἀκούετε.', es:'Miren, un libro sagrado. Escuchen.', pic:'lxx', gl:['ἀκούετε = 👂']},
    {w:'P', gr:'Ἐν ἀρχῇ ἐποίησεν ὁ θεὸς τὸν οὐρανὸν καὶ τὴν γῆν.', es:'En el principio hizo Dios el cielo y la tierra.', pic:'genesis', gl:['οὐρανός ↔ γῆ', 'Γένεσις 1,1 (Septuaginta)'], src:'Génesis 1,1 en la Septuaginta'},
    {w:'D', gr:'Τί ἐστιν ἀρχή;', es:'¿Qué es «principio»?', pic:'arche', gl:['τί; (cosa) ↔ τίς; (persona)']},
    {w:'P', gr:'Ἄλφα ἀρχή ἐστιν, ὦ τέλος ἐστίν.', es:'La alfa es el principio; la omega es el final.', pic:'arche', gl:['ἀρχή ↔ τέλος', 'Α … Ω']}
  ];

  /* Vocabulario: clave → ficha. gr = entrada de diccionario; def = glosa en griego; es = significado;
     rad = palabras españolas emparentadas; nt = veces que el lema aparece en el NT (MorphGNT SBLGNT). */
  const VOCAB = {
    ho:{gr:'ὁ, ἡ, τό', def:'ὁ λόγος, ἡ ἀρχή, τὸ βιβλίον', es:'el, la, lo (artículo)', nt:19769},
    idou:{gr:'ἰδού', def:'☞ «βλέπε»', es:'¡mira!, he aquí', nt:200},
    korinthos:{gr:'Κόρινθος, -ου ἡ', def:'πόλις ἐν τῇ Ἑλλάδι', es:'Corinto (femenino: las ciudades lo son)', pic:'polis', nt:6, rad:'corintio, uva de Corinto (pasa)'},
    polis:{gr:'πόλις, -εως ἡ', def:'Κόρινθος πόλις ἐστίν', es:'ciudad', pic:'polis', nt:162, rad:'política, policía, metrópoli, cosmopolita'},
    megas:{gr:'μέγας, μεγάλη, μέγα', def:'μέγας ↔ μικρός', es:'grande', pic:'thalassa', nt:240, rad:'megáfono, megalito, megalómano'},
    mikros:{gr:'μικρός, -ά, -όν', def:'μικρός ↔ μέγας', es:'pequeño', pic:'biblion', nt:46, rad:'microscopio, microbio, ómicron'},
    en:{gr:'ἐν (+ dat.)', def:'ὁ Ἄργος ἐν τῇ ὁδῷ ἐστιν', es:'en', nt:2733, rad:'energía, entusiasmo (en + θεός)'},
    hellas:{gr:'Ἑλλάς, -άδος ἡ', def:'ἡ χώρα τῶν Ἑλλήνων', es:'Grecia, la Hélade', pic:'hellas', nt:1, rad:'helénico, helenismo'},
    thalassa:{gr:'θάλασσα, -ης ἡ', def:'ὕδωρ πολύ ☵', es:'mar', pic:'thalassa', nt:90, rad:'talasoterapia, talasocracia'},
    ou:{gr:'οὐ, οὐκ, οὐχ', def:'οὐ μικρά = μεγάλη', es:'no', nt:1605, rad:'utopía (οὐ + τόπος: «ningún lugar»)'},
    ouchi:{gr:'οὐχί', def:'οὐχί ↔ ναί', es:'¡no!, de ningún modo', nt:53},
    nai:{gr:'ναί', def:'ναί ↔ οὐχί', es:'sí', nt:33},
    aner:{gr:'ἀνήρ, ἀνδρός ὁ', def:'ἀνήρ ↔ γυνή', es:'hombre, varón; esposo', pic:'aner', nt:216, rad:'andrógino, Andrés (Ἀνδρέας, «viril»)'},
    korinthios:{gr:'Κορίνθιος, -α, -ον', def:'ἐκ Κορίνθου', es:'corintio', pic:'aner', nt:2, rad:'columna corintia, Carta a los Corintios'},
    grammateus:{gr:'γραμματεύς, -έως ὁ', def:'ὃς γράφει', es:'escriba, secretario; en los evangelios, experto en la Ley', pic:'grammateus', nt:62, rad:'gramática, gramo, telegrama'},
    eimi:{gr:'εἰμί', def:'ἐγώ εἰμι, σὺ εἶ, ἐστίν; εἰσίν (2+)', es:'ser, estar; ἦν = era', nt:2456, rad:'ontología (de ὤν, «el que es»)'},
    grapho:{gr:'γράφω', def:'ὁ γραμματεὺς γράφει ✍', es:'escribir', pic:'grammateus', nt:190, rad:'gráfico, ortografía, biografía, autógrafo'},
    biblion:{gr:'βιβλίον, -ου τό', def:'📜 ὁ γραμματεὺς γράφει βιβλία', es:'librito, rollo, documento', pic:'biblion', nt:34, rad:'Biblia (τὰ βιβλία: «los libros»), biblioteca, bibliografía'},
    gyne:{gr:'γυνή, γυναικός ἡ', def:'γυνή ↔ ἀνήρ', es:'mujer; esposa', pic:'gyne', nt:212, rad:'ginecología, misoginia'},
    huios:{gr:'υἱός, -οῦ ὁ', def:'υἱός ↔ θυγάτηρ', es:'hijo', pic:'huios', nt:375},
    thygater:{gr:'θυγάτηρ, -τρός ἡ', def:'θυγάτηρ ↔ υἱός', es:'hija', pic:'thygater', nt:28},
    kai:{gr:'καί', def:'Δίων καὶ Ἑλένη', es:'y; también', nt:8973},
    teknon:{gr:'τέκνον, -ου τό', def:'υἱὸς ἢ θυγάτηρ', es:'hijo, hija, niño (neutro)', pic:'familia', nt:99, rad:'tecnonimia'},
    pou:{gr:'ποῦ;', def:'ποῦ ἐστιν; — ἐν τῇ ὁδῷ', es:'¿dónde?', nt:47},
    hodos:{gr:'ὁδός, -οῦ ἡ', def:'⛕ ὁ Ἄργος ἐν τῇ ὁδῷ', es:'camino, calle (¡femenino!)', pic:'hodos', nt:101, rad:'método (μετά + ὁδός), éxodo, período, sínodo'},
    tis:{gr:'τίς; τί;', def:'τίς; (ἄνθρωπος) · τί; (πρᾶγμα)', es:'¿quién?, ¿qué?', nt:554},
    anthropos:{gr:'ἄνθρωπος, -ου ὁ', def:'ἀνὴρ ἢ γυνή', es:'ser humano, persona', pic:'familia', nt:550, rad:'antropología, filántropo, misántropo'},
    kyon:{gr:'κύων, κυνός ὁ', def:'ὁ Ἄργος κύων ἐστίν', es:'perro', pic:'kyon', nt:5, rad:'cínico (κυνικός, «perruno»: Diógenes)'},
    ego:{gr:'ἐγώ', def:'ἐγώ εἰμι ↔ σὺ εἶ', es:'yo', nt:2572, rad:'ego, egoísmo, egocéntrico'},
    su:{gr:'σύ', def:'σὺ εἶ ↔ ἐγώ εἰμι', es:'tú', nt:2894},
    alexandreus:{gr:'Ἀλεξανδρεύς, -έως ὁ', def:'ἐξ Ἀλεξανδρείας (ἐν Αἰγύπτῳ)', es:'alejandrino, de Alejandría', pic:'didaskalos', nt:2, rad:'Alejandría, alejandrino'},
    didaskalos:{gr:'διδάσκαλος, -ου ὁ', def:'ὃς διδάσκει τοὺς μαθητάς', es:'maestro', pic:'didaskalos', nt:58, rad:'didáctica, autodidacta'},
    mathetes:{gr:'μαθητής, -οῦ ὁ', def:'ὁ μανθάνων · μαθητής ↔ διδάσκαλος', es:'discípulo, alumno', nt:262, rad:'matemática (μάθημα: «lo que se aprende»)'},
    hieros:{gr:'ἱερός, -ά, -όν', def:'τοῦ θεοῦ', es:'sagrado; τὸ ἱερόν: el templo', pic:'lxx', nt:73, rad:'jerarquía, jeroglífico'},
    akouo:{gr:'ἀκούω', def:'👂 ἀκούετε!', es:'oír, escuchar; ἀκούετε = escuchen', nt:427, rad:'acústica'},
    arche:{gr:'ἀρχή, -ῆς ἡ', def:'ἀρχή ↔ τέλος · Α', es:'principio, origen; mando', pic:'arche', nt:55, rad:'arcaico, arquetipo, arquitecto, monarquía, anarquía'},
    poieo:{gr:'ποιέω', def:'ἐποίησεν = ἐποίει ἅπαξ (lo hizo)', es:'hacer, crear; ἐποίησεν = hizo', pic:'genesis', nt:568, rad:'poesía, poeta (el que «hace»)'},
    theos:{gr:'θεός, -οῦ ὁ', def:'ὃς ἐποίησεν τὸν οὐρανὸν καὶ τὴν γῆν', es:'Dios, dios', pic:'genesis', nt:1307, rad:'teología, ateo, entusiasmo, Teófilo'},
    ouranos:{gr:'οὐρανός, -οῦ ὁ', def:'οὐρανός ↔ γῆ ☁', es:'cielo', pic:'genesis', nt:273, rad:'Urano, uranio'},
    ge:{gr:'γῆ, γῆς ἡ', def:'γῆ ↔ οὐρανός', es:'tierra', pic:'genesis', nt:248, rad:'geografía, geometría, geología'},
    telos:{gr:'τέλος, -ους τό', def:'τέλος ↔ ἀρχή · Ω', es:'fin, meta, final', pic:'arche', nt:40, rad:'teleología, teleférico (que lleva lejos: τῆλε, otra raíz)'},
    alpha:{gr:'ἄλφα τό', def:'Α α · ἡ ἀρχὴ τῶν γραμμάτων', es:'alfa, primera letra', pic:'arche', nt:3, rad:'alfabeto (ἄλφα + βῆτα)'},
    omega:{gr:'ὦ τό (ὦ μέγα)', def:'Ω ω · τὸ τέλος τῶν γραμμάτων', es:'omega, última letra', pic:'arche', rad:'omega, ohmio (Ω)'},
    chaire:{gr:'χαῖρε', def:'λέγεις «χαῖρε» ὅτε ἔρχῃ', es:'¡hola! (literalmente «alégrate»)', nt:74, rad:'carisma, Eucaristía (de la misma raíz: χάρις)'},
    errwso:{gr:'ἔρρωσο', def:'λέγεις «ἔρρωσο» ὅτε ἀπέρχῃ', es:'¡adiós! (literalmente «que estés fuerte»)', nt:1},
    kalos:{gr:'καλῶς', def:'καλῶς = εὖ', es:'bien', nt:36, rad:'caligrafía, calidoscopio'},
    logos:{gr:'λόγος, -ου ὁ', def:'ὃ λέγει ὁ ἄνθρωπος · ὁ νοῦς', es:'palabra, razón, discurso, sentido', nt:330, rad:'lógica, diálogo, -logía (teología, biología…)'},
    pros:{gr:'πρός (+ acus.)', def:'πρὸς τὸν θεόν = ➝ θεός', es:'hacia; junto a, con', nt:696, rad:'prosélito, prosodia'},
    ariston:{gr:'Ἀρίστων, -ωνος ὁ', def:'ἀνὴρ Κορίνθιος, γραμματεύς', es:'Aristón («el mejor»)', pic:'grammateus', rad:'aristocracia'},
    chloe:{gr:'Χλόη, -ης ἡ', def:'γυνὴ Κορινθία', es:'Cloe («brote verde»)', pic:'gyne', nt:1, rad:'clorofila, cloro'},
    dion:{gr:'Δίων, -ωνος ὁ', def:'υἱὸς Ἀρίστωνος', es:'Dion', pic:'huios'},
    helene:{gr:'Ἑλένη, -ης ἡ', def:'θυγάτηρ Ἀρίστωνος', es:'Helena', pic:'thygater'},
    argos:{gr:'Ἄργος, -ου ὁ', def:'ὁ κύων τοῦ οἴκου', es:'Argos (el perro de Ulises en la Odisea se llamaba así)', pic:'kyon'},
    philologos:{gr:'Φιλόλογος, -ου ὁ', def:'ὁ διδάσκαλος · φιλεῖ τὸν λόγον', es:'Filólogo («amigo de la palabra»)', pic:'didaskalos', nt:1, rad:'filología, filósofo, filántropo'}
  };

  /* forma (minúsculas, sin acentos ni espíritus, ς → σ) → clave */
  const FORMS = {
    ο:'ho', η:'ho', το:'ho', τη:'ho', τον:'ho', την:'ho', του:'ho', οι:'ho', αι:'ho', τα:'ho', τω:'ho',
    ιδου:'idou', κορινθοσ:'korinthos', κορινθω:'korinthos', πολισ:'polis', μεγαλη:'megas', μεγασ:'megas', μικρα:'mikros', μικρον:'mikros', μικροσ:'mikros',
    εν:'en', ελλαδι:'hellas', θαλασσα:'thalassa', θαλασση:'thalassa', ου:'ou', ουκ:'ou', ουχ:'ou', ουχι:'ouchi', ναι:'nai',
    ανηρ:'aner', κορινθιοσ:'korinthios', κορινθιοι:'korinthios', γραμματευσ:'grammateus', εστιν:'eimi', εισιν:'eimi', ειμι:'eimi', ει:'eimi', ην:'eimi',
    γραφει:'grapho', βιβλια:'biblion', βιβλιον:'biblion', γυνη:'gyne', υιοσ:'huios', θυγατηρ:'thygater', και:'kai', τεκνα:'teknon',
    που:'pou', οδω:'hodos', οδοσ:'hodos', τισ:'tis', τι:'tis', ανθρωποσ:'anthropos', κυων:'kyon', εγω:'ego', συ:'su',
    αλεξανδρευσ:'alexandreus', διδασκαλοσ:'didaskalos', διδασκαλε:'didaskalos', μαθητησ:'mathetes', ιερον:'hieros', ακουετε:'akouo',
    αρχη:'arche', εποιησεν:'poieo', θεοσ:'theos', θεον:'theos', ουρανον:'ouranos', γην:'ge', τελοσ:'telos', αλφα:'alpha', ω:'omega',
    χαιρε:'chaire', ερρωσο:'errwso', καλωσ:'kalos', λογοσ:'logos', προσ:'pros',
    αριστων:'ariston', χλοη:'chloe', διων:'dion', ελενη:'helene', αργοσ:'argos', φιλολογοσ:'philologos'
  };

  /* El alfabeto. [mayúscula, minúscula, nombre, nombre en español, transliteración, sonido erasmiano, sonido koiné, «ya la conoces», falso amigo] */
  const LETTERS = [
    ['Α','α','ἄλφα','alfa','a','a','a','α: los ángulos en geometría'],
    ['Β','β','βῆτα','beta','b','b','v suave','β: la versión beta de una app'],
    ['Γ','γ','γάμμα','gamma','g','g de «gato»; γγ = ng','g suave de «agua»','γ: los rayos gamma'],
    ['Δ','δ','δέλτα','delta','d','d','d suave, como en «nada»','Δ: el incremento en física'],
    ['Ε','ε','ἒ ψιλόν','épsilon','e','e breve','e abierta','ε: «sea ε > 0» en cálculo'],
    ['Ζ','ζ','ζῆτα','dseta','z','ds','z sonora (zumbido)'],
    ['Η','η','ἦτα','eta','ē','e larga','e cerrada', '', 'parece una n, pero es una e larga'],
    ['Θ','θ','θῆτα','zeta (theta)','th','z de «zapato»','th (como z castellana)','θ: el ángulo theta'],
    ['Ι','ι','ἰῶτα','iota','i','i','i'],
    ['Κ','κ','κάππα','kappa','k','k','k'],
    ['Λ','λ','λάμβδα','lambda','l','l','l','λ: la longitud de onda'],
    ['Μ','μ','μῦ','mi','m','m','m','μ: micro (μm)'],
    ['Ν','ν','νῦ','ni','n','n','n','','parece una v, pero es una n'],
    ['Ξ','ξ','ξῖ','xi','x','ks','ks'],
    ['Ο','ο','ὂ μικρόν','ómicron','o','o breve','o'],
    ['Π','π','πῖ','pi','p','p','p','π: 3,1416…'],
    ['Ρ','ρ','ῥῶ','ro','r (rh)','r','r','','parece una p, pero es una r'],
    ['Σ','σ ς','σίγμα','sigma','s','s','s','Σ: la sumatoria'],
    ['Τ','τ','ταῦ','tau','t','t','t'],
    ['Υ','υ','ὖ ψιλόν','ípsilon','y (u)','ü francesa','ü francesa','','parece una u o una v, pero es una ü'],
    ['Φ','φ','φῖ','fi','ph','f','f','φ: el número áureo'],
    ['Χ','χ','χῖ','ji','ch','j de «jamón»','j suave','','parece una x, pero es una j'],
    ['Ψ','ψ','ψῖ','psi','ps','ps','ps','ψ: psicología'],
    ['Ω','ω','ὦ μέγα','omega','ō','o larga','o','Ω: el ohmio', 'parece una w, pero es una o larga']
  ];

  /* Pasos del ciclo: 0 Ἀνάγνωθι, 1 Σύνες, 2 Εὑρέ, 3 Γύμναζε, 4 Λάλει, 5 Μνημόνευε, 6 Φρόνει */
  const ALPHA = [
    {t:'abc', step:0, note:['Ya conoces la mitad','El hispanohablante de colegio ya usa una docena de letras griegas en matemáticas y física (π, Σ, Δ, θ, λ, μ, Ω…). Partir de lo conocido baja la ansiedad y da una primera victoria (Ausubel: aprendizaje significativo). Toca cada letra para oír su nombre.']},
    {t:'mc', step:1, item:'abc', big:'ρ', kick:'Σύνες · falsos amigos', q:'¿Qué sonido tiene esta letra?', o:['r','p','b'], a:0, ex:'ρ (ῥῶ) es una r. Parece nuestra p, pero la p griega es π. Es el falso amigo más famoso del alfabeto.', note:['Falsos amigos del alfabeto','Cinco letras se parecen a letras latinas que suenan distinto: ρ (r), η (ē), ν (n), χ (j) y ω (ō). Enseñarlas juntas, como «trampas», previene el error más común del principiante.']},
    {t:'mc', step:1, item:'abc', big:'η', kick:'Σύνες · falsos amigos', q:'¿Y esta?', o:['e larga','n','u'], a:0, ex:'η (ἦτα) es una e larga. La n griega es ν… que a su vez parece una v. ¡Qué broma!', note:['Contraste mínimo','Presentar los pares que se confunden (η / ν / n) hace consciente la diferencia, en lugar de esperar a que el error aparezca.']},
    {t:'mc', step:1, item:'abc', big:'ν', kick:'Σύνες · falsos amigos', q:'¿Qué sonido tiene?', o:['n','v','u'], a:0, ex:'ν (νῦ) es una n. Truco: la ν tiene la punta abajo y es una n; la υ es redondita y es una ü.', note:['Mnemotecnia','Un truco visual por letra difícil. La palabra mnemotecnia viene del griego μνήμη, memoria.']},
    {t:'mc', step:1, item:'abc', big:'χ', kick:'Σύνες · falsos amigos', q:'¿Qué sonido tiene?', o:['j (como en «jamón»)','x (como en «examen»)','k'], a:0, ex:'χ (χῖ) suena como nuestra j: χαῖρε se lee «jáire». La x griega es ξ (ks).', note:['Ventaja del hispanohablante','El español tiene el sonido de χ (nuestra j) y el de θ (la z castellana). Un angloparlante debe aprenderlos; tú ya los tienes.']},
    {t:'mc', step:1, item:'abc', big:'ω', kick:'Σύνες · falsos amigos', q:'¿Qué sonido tiene?', o:['o larga','w','u'], a:0, ex:'ω (ὦ μέγα, «o grande») es una o larga; ο (ὂ μικρόν, «o pequeña») es la breve. ¡Ahí está el origen de los nombres omega y ómicron!', note:['Etimología de las letras','Μέγα y μικρόν ya los usas: megáfono, microscopio. Las letras mismas enseñan vocabulario.']},
    {t:'mc', step:3, item:'read', big:'ΦΙΛΟΣΟΦΙΑ', say:'φιλοσοφία', kick:'Γύμναζε · descifra', q:'Lee letra por letra. ¿Qué palabra es?', o:['filosofía','física','filología'], a:0, ex:'Φ-Ι-Λ-Ο-Σ-Ο-Φ-Ι-Α: philosophía, «amor (φιλία) a la sabiduría (σοφία)».', note:['Descifrar palabras transparentes','Leer palabras griegas que ya existen en español automatiza el alfabeto con éxito inmediato y revela cuánto griego hay en el español académico.']},
    {t:'mc', step:3, item:'read', big:'ΘΕΟΛΟΓΙΑ', say:'θεολογία', kick:'Γύμναζε · descifra', q:'¿Y esta?', o:['teología','geología','tecnología'], a:0, ex:'Θ es th (nuestra z): theología, «discurso (λόγος) sobre Dios (θεός)». La geología empieza por Γ (γῆ, tierra).', note:['De la letra al concepto','Cada palabra descifrada abre una familia: θεός da teología, ateo, entusiasmo; λόγος da lógica, diálogo, y todas las -logías.']},
    {t:'mc', step:3, item:'read', big:'ΔΗΜΟΚΡΑΤΙΑ', say:'δημοκρατία', kick:'Γύμναζε · descifra', q:'Una palabra griega en la Constitución de Colombia:', o:['democracia','demografía','demagogia'], a:0, ex:'δῆμος (pueblo) + κράτος (poder). El artículo 1 de la Constitución de 1991 define a Colombia como una república «democrática, participativa y pluralista».', note:['Puente con ciudadanía','El griego no es una lengua muerta en la vida pública: democracia, política, crisis, autonomía. La ruta Δίκαιον profundiza en este vínculo.']},
    {t:'mc', step:3, item:'read', big:'ΚΡΙΣΙΣ', say:'κρίσις', kick:'Γύμναζε · descifra', q:'¿Qué significa κρίσις en el Nuevo Testamento?', o:['juicio, decisión','pánico','enfermedad'], a:0, ex:'κρίσις viene de κρίνω, separar, decidir, juzgar. En Juan 5,22 es el «juicio». Una crisis es el momento en que hay que decidir: criterio y crítica son de la misma familia.', note:['Del significado antiguo al moderno','Comparar el sentido bíblico con el actual educa la conciencia histórica de las palabras: la semántica también cambia.']},
    {t:'build', step:3, item:'write', join:'', q:'Escribe con mayúsculas griegas: LOGOS («palabra»).', say:'λόγος', words:['Λ','Ο','Γ','Ο','Σ','Π','Ρ','Ν'], ans:['Λ','Ο','Γ','Ο','Σ'], ex:'Λ-Ο-Γ-Ο-Σ. Γ es la g; la Ρ es la r y la Ν es la n: no te dejes engañar.', note:['Escribir para fijar','La Polis Method sigue el orden escuchar, hablar, leer y por último escribir. Construir la palabra con fichas es una escritura con andamio.']},
    {t:'info', step:2, kick:'Εὑρέ · minúsculas y signos', note:['Espíritus, acentos y la sigma final','Los textos bíblicos se editan en griego politónico: con espíritus (῾ ᾿) y tres acentos (´ ` ˜). Al principio basta saber que el espíritu áspero suena como h y que el acento marca la sílaba tónica.'], title:'Los signos del griego', rows:[['signo','ejemplo','qué indica'],['῾ espíritu áspero','ὁδός','una h al comienzo: hodós'],['᾿ espíritu suave','ἀρχή','nada: arjé'],['´ ` ˜ acentos','λόγος','la sílaba tónica: lógos'],['ι suscrita','τῇ','una iota que ya no se pronunciaba'],['ς sigma final','λόγος','σ al final de palabra se escribe ς'],[';  ·','τίς;','; es nuestro ¿?; · es nuestro punto y coma']], es:['Todas las vocales y la ρ inicial llevan espíritu cuando empiezan palabra.','Los acentos los añadieron los filólogos alejandrinos hacia el siglo II a. C. (la tradición lo atribuye a Aristófanes de Bizancio): los papiros del siglo I casi nunca los escriben.','Los nombres propios y el comienzo de párrafo van con mayúscula; lo demás, en minúscula.'], say:['ὁδός','ἀρχή','λόγος','τίς']},
    {t:'mc', step:2, item:'signs', big:'μέθοδος', say:'μέθοδος', kick:'Εὑρέ · el espíritu escondido', q:'μέθοδος viene de μετά (más allá) + ὁδός (camino). ¿Por qué la τ de μετά se volvió θ?', o:['Por la h del espíritu áspero de ὁδός: t + h = th.','Por un error de los copistas.','Porque θ es más elegante.'], a:0, ex:'μετ᾿ + ὁδός → μεθ-οδος: la aspiración de ὁδός contagió a la τ. Método es «el camino que va más allá»: ¡la metodología de la investigación tiene etimología griega!', note:['Filología para profesores de metodología','Este fenómeno (aspiración por contacto) explica también ἐφ᾿ ὅ, καθ᾿ ἡμέραν. Ver el espíritu áspero «actuar» lo vuelve significativo.']},
    {t:'acro', step:6, note:['Ἰχθύς: un acróstico de los primeros siglos','El pez fue un símbolo cristiano antiguo: está en las catacumbas romanas y en la inscripción de Abercio (siglo II). Las letras de ΙΧΘΥΣ forman un acróstico; los Oráculos sibilinos (VIII, 217–250) y san Agustín (La ciudad de Dios XVIII, 23) lo comentan.']},
    {t:'mc', step:6, item:'ichthys', big:'ΙΧΘΥΣ', say:'ἰχθύς', kick:'Φρόνει · piensa', q:'¿Por qué los primeros cristianos usaron el pez como símbolo?', o:['Sus letras son las iniciales de «Jesús, Cristo, de Dios, Hijo, Salvador».','Porque Jesús nació junto al mar.','Porque el pez era el escudo de Corinto.'], a:0, ex:'Ἰησοῦς Χριστὸς Θεοῦ Υἱὸς Σωτήρ: I-Ch-Th-Y-S. Una profesión de fe entera escondida en una palabra cotidiana.', note:['Pensamiento crítico','El acróstico permite hablar de criptografía, de persecución religiosa y de la libertad de cultos (artículo 19 de la Constitución) desde una sola palabra.']},
    {t:'cando', step:6, cando:['Ya leo las 24 letras griegas, mayúsculas y minúsculas.','Ya distingo los falsos amigos: ρ, η, ν, χ, ω.','Ya sé qué hace el espíritu áspero (῾).','Ya descifro palabras griegas que existen en español.'], note:['Autoevaluación','Los enunciados «Ya puedo…» hacen visible el logro. Al docente le dicen qué reforzar antes del Capítulo I.']}
  ];

  const LESSON = [
    {t:'story', step:0, note:['Lectura con inducción contextual','El episodio está escrito solo en griego. El significado sale del dibujo, del contexto y de glosas en griego como «μεγάλη ↔ μικρά», a la manera del método natural de Ørberg y de Λόγος (Carbonell). La traducción existe, pero hay que pedirla: así el cerebro intenta comprender antes de apoyarse en el español (input comprensible, Krashen).']},
    {t:'mc', step:1, item:'loc', kick:'Σύνες · responde en griego', q:'Ποῦ ἐστιν ἡ Κόρινθος;', o:['Ἐν τῇ Ἑλλάδι.','Ἐν τῇ ὁδῷ.','Ἐν τῇ θαλάσσῃ.'], a:0, ex:'«Ἡ Κόρινθος ἐν τῇ Ἑλλάδι ἐστίν.» En el año 51, Corinto era la capital de la provincia romana de Acaya.', note:['Comprensión antes que análisis','Las preguntas van en griego, como en el método natural. Primero se comprueba que el sentido llegó; la gramática viene después.']},
    {t:'mc', step:1, item:'adj', listen:1, kick:'Σύνες · escucha', q:'Ἡ θάλασσα μικρά ἐστιν;', o:['Οὐχί· ἡ θάλασσα μεγάλη ἐστίν.','Ναί, ἡ θάλασσα μικρά ἐστιν.'], a:0, ex:'«Ἡ θάλασσα οὐ μικρά ἐστιν· ἡ θάλασσα μεγάλη ἐστίν.» Οὐχί niega con fuerza; ναί afirma.', note:['Escucha activa','La pregunta se oye antes de leerse. En griego, una afirmación se vuelve pregunta con la entonación y con el signo «;».']},
    {t:'mc', step:1, item:'voc', kick:'Σύνες', q:'Τίς γράφει βιβλία;', o:['Ἀρίστων','Δίων','ὁ Ἄργος'], a:0, ex:'«Ἀρίστων γραμματεύς ἐστιν· γράφει βιβλία.» Un escriba copiaba documentos, cartas y libros: así viajaron las cartas de Pablo a los corintios.', note:['Vocabulario en contexto','γραμματεύς no se tradujo: se dedujo de la escena (un hombre que escribe un rollo). Cada palabra nueva vuelve varias veces en el capítulo.']},
    {t:'mc', step:1, item:'voc', kick:'Σύνες', q:'Τίς ἐστιν ὁ Ἄργος;', o:['Κύων ἐστίν.','Υἱός ἐστιν.','Διδάσκαλός ἐστιν.'], a:0, ex:'«Ὁ Ἄργος κύων ἐστίν.» Argos se llamaba también el perro de Ulises, el único que lo reconoció al volver (Odisea XVII).', note:['Puente con el griego clásico','Un nombre basta para abrir la puerta a Homero. El koiné nació del ático: el curso tiende puentes constantes con la literatura clásica.']},
    {t:'grammar', step:2, item:'num', kick:'Εὑρέ · descubre la regla', q:'Mira las partes resaltadas. ¿Qué cambia cuando hablamos de más de uno?', ex2:[['Ἀρίστων Κορίνθι<b>ός</b> <b>ἐστιν</b>.','Ἀρίστων καὶ Χλόη Κορίνθι<b>οί</b> <b>εἰσιν</b>.'],['Δίων υἱός <b>ἐστιν</b>.','Δίων καὶ Ἑλένη τέκν<b>α</b> <b>εἰσίν</b>.']], o:['El verbo pasa de ἐστίν a εἰσίν y la terminación -ος pasa a -οι.','Solo cambia el verbo.','El griego no distingue el plural.'], a:0, ex:'Exacto: la terminación lleva la información. -ος es singular y -οι plural; ἐστίν es «es» y εἰσίν es «son». Si sabes latín: -us/-ī, est/sunt. ¡Es la misma lógica!', note:['Enfoque en la forma, por descubrimiento','La regla no se da: se descubre comparando frases que el estudiante ya entendió (Long, focus on form). La Polis Method también hace explícita la gramática solo después de interiorizarla.']},
    {t:'grammar', step:2, item:'art', kick:'Εὑρέ · el artículo', q:'Compara. ¿Qué indican ὁ, ἡ y τό?', ex2:[['<b>ὁ</b> λόγος, <b>ὁ</b> κύων','<b>ἡ</b> ἀρχή, <b>ἡ</b> θάλασσα'],['<b>τὸ</b> βιβλίον','<b>ἡ</b> ὁδός (¡aunque termine en -ος!)']], o:['El género: masculino, femenino y neutro, como «el, la, lo».','Si la palabra es importante.','El número de sílabas.'], a:0, ex:'El griego tiene artículo, como el español, y tres géneros. Fíjate en ἡ ὁδός: el artículo te avisa que es femenino aunque termine en -ος.', note:['Ventaja del hispanohablante','El latín no tiene artículo; el griego sí, y se usa casi como en español. Es una de las razones por las que el griego del NT resulta amable a quien habla español.']},
    {t:'rule', step:2, note:['Contraste con el español','Los errores típicos del hispanohablante: buscar un artículo indefinido (no existe: βιβλίον es «un libro»), leer ; como punto y coma, y creer que toda palabra en -ος es masculina.']},
    {t:'cloze', step:3, item:'est', kick:'Γύμναζε · formas', text:'Δίων καὶ Ἑλένη τέκνα ___.', o:['εἰσίν','ἐστίν'], a:0, ex:'Dion y Helena son dos: εἰσίν.', note:['Práctica de recuperación','Elegir obliga a recuperar la regla de memoria, lo que fortalece el recuerdo más que releerla (Roediger y Karpicke, 2006).']},
    {t:'cloze', step:3, item:'est', kick:'Γύμναζε · formas', text:'Ἑλένη θυγάτηρ ___.', o:['ἐστίν','εἰσίν'], a:0, ex:'Helena es una sola persona: ἐστίν.', note:['Concordancia','Sujeto singular, verbo singular; sujeto compuesto (Δίων καὶ Ἑλένη), verbo plural. Igual que en español.']},
    {t:'cloze', step:3, item:'num', kick:'Γύμναζε · terminaciones', text:'Ἀρίστων καὶ Χλόη Κορίνθι___ εἰσιν.', o:['οι','ος','α'], a:0, ex:'Dos personas: Κορίνθι-οι.', note:['Ejercicio de terminaciones','Completar solo la terminación centra la atención en la morfología, el corazón del griego.']},
    {t:'cloze', step:3, item:'art', kick:'Γύμναζε · artículo', text:'___ θάλασσα μεγάλη ἐστίν.', o:['Ἡ','Ὁ','Τὸ'], a:0, ex:'θάλασσα es femenino: ἡ θάλασσα. Y el adjetivo concuerda: μεγάλη.', note:['Pistas redundantes','El artículo, la terminación del sustantivo y la del adjetivo dicen lo mismo tres veces: la redundancia ayuda a leer.']},
    {t:'cloze', step:3, item:'art', kick:'Γύμναζε · artículo', text:'___ βιβλίον μικρόν ἐστιν.', o:['Τὸ','Ἡ','Ὁ'], a:0, ex:'βιβλίον es neutro: τὸ βιβλίον. El neutro en -ον tiene adjetivo en -ον: μικρόν.', note:['El neutro','El español perdió el neutro en los sustantivos (solo quedan «lo bueno», «esto»). El griego lo conserva vivo.']},
    {t:'pairs', step:3, item:'voc', kick:'Γύμναζε · λέξεις', q:'Une cada palabra con su contrario.', pairs:[['μεγάλη','μικρά'],['ἀνήρ','γυνή'],['υἱός','θυγάτηρ'],['ἀρχή','τέλος'],['ναί','οὐχί']], done:'μεγάλη ↔ μικρά, ἀνήρ ↔ γυνή, υἱός ↔ θυγάτηρ, ἀρχή ↔ τέλος, ναί ↔ οὐχί.', note:['Antónimos en lugar de traducción','Definir una palabra por su contrario organiza el vocabulario en griego, sin pasar por el español.']},
    {t:'mc', step:3, item:'voc', kick:'Γύμναζε · λέξεις', pic:'biblion', q:'Τί ἐστιν;', o:['Βιβλίον ἐστίν.','Πλοῖόν ἐστιν.','Κύων ἐστίν.'], a:0, ex:'Un rollo de papiro: βιβλίον. Los libros del siglo I eran rollos; el códice (libro con páginas) lo popularizaron, precisamente, los cristianos.', note:['Imagen y palabra','Asociar la palabra con la imagen, sin español de por medio, imita la inducción del texto ilustrado (Comenio, Orbis pictus, 1658).']},
    {t:'build', step:3, item:'ord', kick:'Γύμναζε · respuestas', q:'Τίς ἐστιν Δίων;', words:['Δίων','υἱός','ἐστιν','θυγάτηρ','εἰσιν'], ans:['Δίων','υἱός','ἐστιν'], ex:'Δίων υἱός ἐστιν. El verbo εἰμί suele ir al final… pero el orden griego es libre: el énfasis va adelante.', note:['Responder en griego','Ordenar palabras obliga a producir una oración completa, con un andamio que evita la frustración.']},
    {t:'build', step:3, item:'ord', kick:'Γύμναζε · respuestas', q:'Ποῦ ἐστιν ὁ Ἄργος;', words:['Ὁ','Ἄργος','ἐν','τῇ','ὁδῷ','ἐστιν','θαλάσσῃ','εἰσιν'], ans:['Ὁ','Ἄργος','ἐν','τῇ','ὁδῷ','ἐστιν'], ex:'Ὁ Ἄργος ἐν τῇ ὁδῷ ἐστιν. La iota suscrita de τῇ ὁδῷ es la marca del dativo: la verás en el Capítulo III.', note:['Andamiaje','Las palabras distractoras (θαλάσσῃ, εἰσιν) obligan a pensar en el sentido y en el número, no solo en el orden.']},
    {t:'talk', step:4, note:['Griego vivo','La Polis Method enseña el koiné como lengua hablada, con inmersión y TPR (Rico; Cortes y Rico, Teaching Classical Languages 13.1). Hablar, aunque sea poco, fija la pronunciación y el acento. La grabación queda solo en tu dispositivo.'], turns:[
      {c:'Χαῖρε. Ἐγὼ Φιλόλογός εἰμι.', es:'¡Hola! Yo soy Filólogo.', o:['Χαῖρε, διδάσκαλε.','Ἔρρωσο, διδάσκαλε.'], a:0, ex:'Χαῖρε saluda al llegar; ἔρρωσο despide. Διδάσκαλε es el vocativo: así llamaban a Jesús sus discípulos (Marcos 4,38).'},
      {c:'Τίς εἶ σύ;', es:'¿Quién eres tú?', o:['Ἐγὼ μαθητής εἰμι.','Ἐγὼ κύων εἰμί.'], a:0, ex:'μαθητής, discípulo: aparece 262 veces en el NT. Y no, no eres un perro.'},
      {c:'Ποῦ ἐστιν ἡ Κόρινθος;', es:'¿Dónde está Corinto?', o:['Ἐν τῇ Ἑλλάδι ἐστίν.','Ἐν τῇ ὁδῷ ἐστιν.'], a:0, ex:'Corinto está en Grecia; el que está en la calle es Argos.'},
      {c:'Καλῶς. Ἔρρωσο.', es:'¡Bien! Adiós.', o:['Ἔρρωσο, διδάσκαλε.'], a:0, ex:'Ἔρρωσθε (plural) cierra la carta del Concilio de Jerusalén (Hechos 15,29).'}
    ]},
    {t:'pics', step:5, kick:'Μνημόνευε · ψηφῖδες', note:['Repaso espaciado','Cada palabra dominada copia una palabra del rollo de Juan en la pantalla de inicio. Las que fallas vuelven antes; las que aciertas, más tarde (Cepeda et al., 2006).'], items:[['kyon',['kyon','huios','aner']],['biblion',['biblion','hodos','polis']],['thygater',['thygater','gyne','huios']],['thalassa',['thalassa','hodos','biblion']]]},
    {t:'mc', step:6, item:'rad', kick:'Φρόνει · ῥίζαι', q:'«Biblia» viene de τὰ βιβλία. ¿Qué nos dice ese origen?', o:['Que la Biblia es una biblioteca: muchos libros reunidos.','Que los griegos no tenían singular.','Que es un nombre propio latino.'], a:0, ex:'τὰ βιβλία es neutro plural: «los libros». El latín medieval tomó biblia y terminó usándolo como femenino singular. La palabra misma recuerda que la Biblia es una colección.', note:['Del griego al español','Las raíces griegas dan sentido inmediato al estudio: la ruta Ῥίζαι conecta con Lengua Castellana y con el vocabulario científico.']},
    {t:'mc', step:6, item:'rad', kick:'Φρόνει · ῥίζαι', q:'¿Qué palabra española NO viene de γράφω, «escribir»?', o:['agrario','ortografía','gramática'], a:0, ex:'Agrario viene del latín ager, campo. Gramática viene de γράμμα (letra), y γράμμα de γράφω; ortografía es «escritura correcta» (ὀρθός + γράφω).', note:['Rigor etimológico','Distinguir raíces que suenan parecido (gra-) pero tienen otro origen es la primera lección de la etimología científica.']},
    {t:'sent', step:6, note:['Ῥῆσις ἀρχαία','Cada capítulo cierra con un texto auténtico que ya se puede leer en parte. Juan 1,1 imita a propósito el comienzo del Génesis en la Septuaginta (Ἐν ἀρχῇ…) y usa λόγος, palabra clave de la filosofía griega desde Heráclito: es un puente natural con la clase de Filosofía.']},
    {t:'cando', step:6, cando:['Ya digo qué es algo o alguien en griego (Ἀρίστων γραμματεύς ἐστιν).','Ya distingo el singular del plural (ἐστίν / εἰσίν, -ος / -οι).','Ya reconozco el artículo ὁ, ἡ, τό y el género.','Ya pregunto y respondo con ποῦ; y τίς;','Ya leo Juan 1,1 y Génesis 1,1 en griego, con ayuda.'], note:['Autoevaluación','Los enunciados «Ya puedo…» hacen visible el logro y ayudan a regular el propio aprendizaje. Al docente le dicen qué reforzar.']}
  ];

  const RULE = {
    title:'El artículo y el número',
    rows:[['','singular','plural'],['masculino','ὁ Κορίνθιος','οἱ Κορίνθιοι'],['femenino','ἡ ἀρχή, ἡ θάλασσα','αἱ ἀρχαί'],['neutro','τὸ βιβλίον','τὰ βιβλία'],['verbo εἰμί','ἐστίν (es)','εἰσίν (son)']],
    es:['El griego tiene artículo (ὁ, ἡ, τό), pero no artículo indefinido: βιβλίον es «un libro».','La palabra termina en -ος y aun así puede ser femenina: ἡ ὁδός, ἡ Κόρινθος. El artículo manda.','«;» es el signo de pregunta y «·» equivale a nuestro punto y coma.','ἐστίν a veces pierde el acento (es enclítica): Κορίνθιός ἐστιν. Las reglas, en el capítulo de acentos.']
  };
  const SENT = {gr:'Ἐν ἀρχῇ ἦν ὁ λόγος, καὶ ὁ λόγος ἦν πρὸς τὸν θεόν, καὶ θεὸς ἦν ὁ λόγος.', es:'En el principio era la Palabra, y la Palabra estaba junto a Dios, y la Palabra era Dios.', src:'Evangelio de Juan 1,1 · texto SBLGNT (CC BY 4.0)', ask:'Ya reconoces ἐν, ἀρχῇ, ὁ, καί, θεός y πρός; ἦν es «era» (de εἰμί). Juan empieza igual que el Génesis y elige λόγος, la palabra con que Heráclito nombraba la razón que ordena el mundo. ¿Qué quería decir a un lector griego y a un lector judío al mismo tiempo?'};
  /* Ἰχθύς: acróstico */
  const ACRO = [['Ι','Ἰησοῦς','Jesús'],['Χ','Χριστός','Cristo (el Ungido, como el hebreo Mesías)'],['Θ','Θεοῦ','de Dios'],['Υ','Υἱός','Hijo'],['Σ','Σωτήρ','Salvador']];
  /* El rollo de inicio: las palabras dominadas copian Juan 1,1 palabra por palabra */
  const SCROLL = SENT.gr.split(' ');
  const MOSAIC = ['idou','polis','megas','mikros','en','thalassa','ou','aner','grammateus','eimi','grapho','biblion','gyne','huios','thygater','kai','teknon','pou','hodos','tis','anthropos','kyon','ego','didaskalos','akouo','arche','theos','ouranos','ge','telos'];
  const ROUTES = [['Ῥίζαι','Raíces griegas del español y de la ciencia: en cada capítulo, en la glosa de cada palabra (λόγος → lógica, ἀγορά → agorafobia).'],['Φιλοσοφία','Del λόγος de Heráclito al de Juan: Sócrates en el capítulo VI, Pablo en el Areópago (Hch 17) y la Apología de Platón en ático.'],['Θεολογία','Septuaginta y Nuevo Testamento: Génesis, Éxodo 3, Salmo 22, Isaías 53, el himno de Filipenses y Romanos 8.'],['Δίκαιον','Derecho en el mundo bíblico: Galión y el juicio de Corinto (cap. VIII), Pablo ciudadano romano (Hch 22) y su eco en la Constitución de 1991.']];

  /* Capítulos. El I vive aquí; los demás llegan en capitulos/*.js con ARJE.addChapter(). */
  LESSON.forEach(it => { if (it.t === 'rule') it.rule = 'c1'; if (it.t === 'sent') it.sent = 'c1'; });
  const CHAPTERS = [{key:'c1', n:1, grade:1, title:'Κεφάλαιον Α´ · Ἐν Κορίνθῳ', es:'Capítulo I · En Corinto', small:'Βαθμὸς Α´ · el verbo «ser» y el artículo',
    desc:'Una ciudad, el mar, una familia de escribas, un perro y un maestro de Alejandría que lee el Génesis.',
    end:['Ya lees la Biblia en griego', 'Leíste 18 líneas en koiné sin diccionario, más Génesis 1,1 y Juan 1,1.'],
    story:STORY, lesson:LESSON, rules:{c1:RULE}, sents:{c1:SENT}, mosaic:MOSAIC}];
  const PICS = {}, EXACT = {};
  const addChapter = ch => {
    CHAPTERS.push(ch);
    Object.assign(VOCAB, ch.vocab || {});
    /* las claves de forms se escriben a mano: se unifica la sigma final (ς → σ) como hace plain() */
    Object.entries(ch.forms || {}).forEach(([k, v]) => { FORMS[k.replace(/ς/g, 'σ')] = v; });
    Object.assign(PEOPLE, ch.people || {}); Object.assign(PICS, ch.pics || {}); Object.assign(EXACT, ch.exact || {});
  };
  const addWords = w => { Object.assign(VOCAB, w.vocab || {}); Object.assign(FORMS, w.forms || {}); Object.assign(EXACT, w.exact || {}); };
  root.ARJE = {PEOPLE, STORY, VOCAB, FORMS, LETTERS, ALPHA, LESSON, RULE, SENT, ACRO, SCROLL, MOSAIC, ROUTES, CHAPTERS, PICS, EXACT, addChapter, addWords};
})(window);
