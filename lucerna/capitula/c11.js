/* Lucerna · Capitulum XI «Ferōx āmissus» · Gradus II · contenido original (método natural).
   Sententia verificada: Suetonio, Divus Iulius 37 («veni · vidi · vici», triunfo póntico). */
(function (L) {
  const STORY = [
    {w:'U', la:'Ubi est Ferōx? Herī vesperī in ātriō dormiēbat, sed hodiē māne nōn adest!', es:'¿Dónde está Ferox? Anoche dormía en el atrio, ¡pero hoy por la mañana no está!', pic:'atrium', gl:['vesper: fīnis diēī', 'adest = ibi est']},
    {w:'S', la:'Iānuam apertam relīquī. Ferōx per iānuam fūgit!', es:'Dejé la puerta abierta. ¡Ferox se escapó por la puerta!', pic:'domus', gl:['relinquō → relīquī', 'fugit (hodiē) → fūgit (iam)']},
    {w:'L', la:'Nōlīte timēre, līberī. Ferōcem quaerēmus et inveniēmus.', es:'No tengan miedo, niños. Buscaremos a Ferox y lo encontraremos.', pic:'vir', gl:['nōlīte timēre = nē timeātis']},
    {w:'N', la:'Tōta familia Ferōcem quaesīvit. Titus ad forum cucurrit, Tullia ad thermās.', es:'Toda la familia buscó a Ferox. Tito corrió al foro, Tulia a las termas.', pic:'familia', gl:['quaerit → quaesīvit', 'currit → cucurrit']},
    {w:'T', la:'In forō Ferōcem nōn vīdī!', es:'¡En el foro no vi a Ferox!', pic:'forum', gl:['videō → vīdī']},
    {w:'U', la:'Ego quoque eum nōn vīdī. Ubīque quaesīvimus!', es:'Yo tampoco lo vi. ¡Buscamos por todas partes!', pic:'puella', gl:['ubīque = in omnī locō', 'quaerimus → quaesīvimus']},
    {w:'N', la:'Subitō Syra clāmāvit: «Audīte! Ferōx lātrat in macellō!»', es:'De repente Sira gritó: «¡Escuchen! ¡Ferox ladra en el mercado de la carne!»', pic:'mercatus', gl:['clāmat → clāmāvit', 'macellum: forum carnis']},
    {w:'N', la:'Omnēs ad macellum cucurrērunt. Ibi Ferōx magnum os tenēbat.', es:'Todos corrieron al mercado. Allí Ferox tenía un hueso grande.', pic:'canis', gl:['currunt → cucurrērunt', 'os, ossis 🦴']},
    {w:'G', la:'Lanius īrātus erat: «Canis vester carnem meam comēdit!»', es:'El carnicero estaba enfadado: «¡Su perro se comió mi carne!»', pic:'vir', gl:['lanius: quī carnem vendit', 'comēdit: tōtam ēdit']},
    {w:'L', la:'Lūcius laniō pecūniam dedit. Lanius rīsit.', es:'Lucio le dio dinero al carnicero. El carnicero se rió.', pic:'vir', gl:['dat → dedit', 'rīdet → rīsit']},
    {w:'T', la:'Ferōcem invēnimus! Vēnimus, vīdimus, vīcimus!', es:'¡Encontramos a Ferox! ¡Vinimos, vimos, vencimos!', pic:'puer', gl:['venīmus (hodiē) → vēnimus (iam)', 'vincō → vīcī']},
    {w:'L', la:'Bene dīxistī, Tite: sīcut Caesar!', es:'Bien dicho, Tito: ¡como César!', pic:'vir', gl:['dīcis → dīxistī']}
  ];

  const VOCAB = {
    amitto:{la:'āmittō, āmittere, āmīsī, āmissum', def:'habēbat, nunc nōn habet', es:'perder', rad:'admitir, omitir, remitir (compuestos de mittō, «enviar»)'},
    vesper:{la:'vesper, vesperī m.', def:'fīnis diēī 🌇', es:'tarde, atardecer', f:'vesperi', rad:'víspera, vespertino'},
    adsum:{la:'adsum, adesse, adfuī', def:'ibi est', es:'estar presente', f:'adsum ades adest adsumus adestis adsunt aderat adfuit', rad:'(«¡Presente!»)'},
    ianua:{la:'iānua, -ae f.', def:'per iānuam in domum intrāmus 🚪', es:'puerta', pic:'domus', rad:'enero (Iānuārius, de Jano, dios de las puertas)'},
    apertus:{la:'apertus, -a, -um', def:'apertus ↔ clausus', es:'abierto', rad:'abierto, apertura'},
    relinquo:{la:'relinquō, relinquere, relīquī, relictum', def:'nōn sēcum fert, abit', es:'dejar, abandonar', rad:'reliquia, relicto'},
    nolo:{la:'nōlō, nōlle, nōluī', def:'nōn vult', es:'no querer', f:'noli nolite nolo nolumus nolunt noluit', rad:'(nōlī: «¡no…!»)'},
    totus:{la:'tōtus, -a, -um', def:'omnis, nōn pars', es:'todo, entero', f:'totius toti', rad:'todo, total'},
    ubique:{la:'ubīque', def:'in omnī locō', es:'en todas partes', rad:'ubicuo, ubicuidad'},
    audio:{la:'audiō, audīre, audīvī, audītum', def:'👂', es:'oír, escuchar', rad:'oír, audio, auditorio, audiencia'},
    macellum:{la:'macellum, -ī n.', def:'forum ubi carō vēnit', es:'mercado de la carne', pic:'mercatus', rad:'macelo (matadero, poco usado)'},
    os:{la:'os, ossis n.', def:'🦴', es:'hueso', rad:'óseo, osamenta, osario'},
    teneo:{la:'teneō, tenēre, tenuī, tentum', def:'manū habet', es:'tener, sostener', rad:'tener, tenaz, retener'},
    lanius:{la:'lanius, -iī m.', def:'quī carnem vendit', es:'carnicero', pic:'vir'},
    iratus:{la:'īrātus, -a, -um', def:'plēnus īrae 😠', es:'enojado, airado', rad:'airado, ira'},
    caro:{la:'carō, carnis f.', def:'cibus ex animālibus 🍖', es:'carne', rad:'carne, carnívoro, encarnación'},
    comedo:{la:'comedō, comedere, comēdī, comēsum', def:'tōtum ēdit', es:'comer (todo)', f:'comedit comedi comederunt', rad:'comer (de comedere), comedor, comestible'},
    rideo:{la:'rīdeō, rīdēre, rīsī, rīsum', def:'😄', es:'reír', rad:'reír, risa, ridículo'},
    vinco:{la:'vincō, vincere, vīcī, victum', def:'in pugnā superat', es:'vencer', rad:'vencer, victoria, invicto, convicción'},
    caesar:{la:'Caesar, Caesaris m.', def:'Gāius Iūlius Caesar, dux Rōmānus', es:'César', pic:'imperator', rad:'césar, zar, káiser, cesárea'},
    dico:{la:'dīcō, dīcere, dīxī, dictum', def:'verba facit 🗣', es:'decir', f:'dic', rad:'decir, dicción, dictado, diccionario'},
    pontus:{la:'Pontus, -ī m.', def:'rēgnum in Asiā, ad Mare Nigrum', es:'el Ponto (reino de Asia Menor)', pic:'map'},
    hostis:{la:'hostis, hostis m.', def:'inimīcus in bellō', es:'enemigo (de guerra)', rad:'hostil, hueste'},
    statim:{la:'statim', def:'sine morā', es:'enseguida', rad:'de stāre, «estar de pie»: «en el sitio», luego «al momento»'},
    titulus:{la:'titulus, -ī m.', def:'tabula cum verbīs', es:'cartel, inscripción, título', rad:'título, tilde (de titulus)'},
    verbum:{la:'verbum, -ī n.', def:'vōx, nōmen', es:'palabra; verbo', rad:'verbo, verbal, proverbio'},
    triumphus:{la:'triumphus, -ī m.', def:'pompa ducis victōris in urbe', es:'triunfo (desfile del vencedor)', pic:'imperator', rad:'triunfo, triunfal'}
  };

  const LESSON = [
    {t:'story', step:0, note:['Un perro en el macellum','El macellum de las ciudades romanas era el mercado de la carne y el pescado. El de Emerita no se ha identificado con seguridad, pero toda ciudad romana importante tenía uno.']},
    {t:'mc', step:1, kick:'Intellege · responde en latín', q:'Quōmodo Ferōx fūgit?', o:['Per iānuam apertam.','Per fenestram.','Per mūrum.'], a:0, ex:'«Iānuam apertam relīquī. Ferōx per iānuam fūgit!»', note:['Comprensión','Sira explica por dónde salió el perro.']},
    {t:'mc', step:1, listen:1, kick:'Intellege · escucha', q:'Ubi familia Ferōcem invēnit?', o:['In macellō.','In forō.','In thermīs.'], a:0, ex:'Ferox estaba en el macellum con un hueso.', note:['Escuchar','Tito y Tulia buscaron en el foro y en las termas, sin éxito.']},
    {t:'mc', step:1, kick:'Intellege', q:'Cūr lanius īrātus erat?', o:['Quia Ferōx carnem eius comēdit.','Quia Lūcius pecūniam nōn dedit.','Quia Titus clāmāvit.'], a:0, ex:'«Canis vester carnem meam comēdit!» Al final Lucio paga y el carnicero se ríe.', note:['Cūr? Quia…','Pregunta por la causa; se responde con quia.']},
    {t:'grammar', step:2, kick:'Invenī · tempus perfectum', q:'Compara el presente con el perfecto. ¿Cómo se forma el tema de perfecto?', ex2:[['clāmat','clāmā<b>v</b>it'],['videt · venit','v<b>ī</b>dit · v<b>ē</b>nit'],['currit · dat','<b>cu</b>curr<b>i</b>t · <b>de</b>dit'],['dīcit · rīdet','dī<b>x</b>it · rī<b>s</b>it']], o:['De varias maneras: -v-, vocal larga, repetición de sílaba o -s-; por eso se aprende el tercer enunciado (vīdī, cucurrī).','De una sola manera: se añade -v- al presente; por eso basta con aprender el primer enunciado (videō, currō).','De dos maneras: con -ba- en la 1.ª y la 2.ª y con -ēba- en la 3.ª y la 4.ª conjugación.'], a:0, ex:'El tema de perfecto es el tercer elemento del enunciado: videō, vidēre, VĪDĪ, vīsum. Una vez conocido, las terminaciones son siempre iguales: -ī, -istī, -it, -imus, -istis, -ērunt.', note:['Por qué el diccionario da cuatro formas','La tercera forma (vīdī) es la llave de todo el pasado.']},
    {t:'grammar', step:2, kick:'Invenī · perfectum et imperfectum', q:'«Ferōx in ātriō dormiēbat» y «Ferōx fūgit». ¿Qué diferencia hay?', ex2:[['dormiēbat','acción en curso, el fondo de la escena'],['fūgit','acción puntual, terminada']], o:['El imperfecto describe el fondo; el perfecto cuenta lo que pasó.','El imperfecto cuenta un hecho único; el perfecto, uno que se repetía.','El imperfecto se usa con personas; el perfecto, con animales.'], a:0, ex:'Igual que en español: «dormía» (imperfecto) y «se escapó» (pretérito). El perfecto latino es el pretérito indefinido español: vēnī › vine, vīdī › vi.', note:['Español y latín','amāvit › amó, cantāvit › cantó: el pretérito español viene del perfecto latino.']},
    {t:'rule', r:0, step:2, note:['El perfecto','Las terminaciones son iguales para todos los verbos. Solo cambia el tema.']},
    {t:'cloze', step:3, kick:'Exercē · perfectum', text:'Herī Titus ad forum cucurr___.', o:['it','ēbat','et'], a:0, ex:'Acción puntual terminada: cucurrit.', note:['Perfecto, 3.ª persona','-it.']},
    {t:'cloze', step:3, kick:'Exercē · perfectum', text:'Nōs Ferōcem invēn___!', o:['imus','iēbāmus','iēmus'], a:0, ex:'Nōs → -imus: invēnimus (con ē larga: perfecto).', note:['Perfecto, 1.ª plural','-imus.']},
    {t:'cloze', step:3, kick:'Exercē · perfectum', text:'Omnēs ad macellum cucurr___.', o:['ērunt','unt','ēbant'], a:0, ex:'Omnēs (ellos) → -ērunt.', note:['Perfecto, 3.ª plural','-ērunt.']},
    {t:'cloze', step:3, kick:'Exercē · perfectum', text:'Tū, Tite, bene dīx___.', o:['istī','is','ist'], a:0, ex:'Tū → -istī: dīxistī.', note:['Perfecto, 2.ª persona','-istī.']},
    {t:'pairs', step:3, kick:'Exercē · tempora', q:'Une cada presente con su perfecto.', pairs:[['videt','vīdit'],['currit','cucurrit'],['dat','dedit'],['vincit','vīcit']], note:['Temas de perfecto','Cada verbo tiene el suyo.']},
    {t:'mc', step:3, kick:'Exercē · rādīcēs', q:'¿Por qué el mes de enero se llama así?', o:['Por Jano (Iānus), dios de las puertas (iānua) y de los inicios del año.','Por un emperador llamado Januario, que reformó el calendario del año.','Por iānitor, «portero»: era el mes en que se pagaba a los porteros.'], a:0, ex:'Iānuārius mēnsis › enero. Jano tenía dos caras: una mira el año que se va y otra el que empieza.', note:['Calendario','Iānuārius, Februārius, Mārtius… casi todos los meses son latinos.']},
    {t:'build', step:3, kick:'Exercē · respōnsa', q:'Quid Lūcius laniō dedit?', words:['Lūcius','laniō','pecūniam','dedit','dat','lanium'], ans:['Lūcius','laniō','pecūniam','dedit'], ex:'Lūcius laniō pecūniam dedit. Dativo laniō: a quién.', note:['Perfecto y dativo','Dedit, perfecto de dō.']},
    {t:'talk', w:'S', step:4, note:['Contar lo que pasó','Sira pregunta; responde en perfecto.'], turns:[
      {c:'Quid herī fēcistī?', es:'¿Qué hiciste ayer?', o:['Ferōcem quaesīvī.','Ferōcem quaerō.'], a:0, ex:'Herī + acción terminada: quaesīvī.'},
      {c:'Ubi eum invēnistis?', es:'¿Dónde lo encontraron?', o:['In macellō eum invēnimus.','In macellō eum inveniēmus.'], a:0, ex:'Perfecto: invēnimus.'},
      {c:'Quid Ferōx fēcit?', es:'¿Qué hizo Ferox?', o:['Carnem laniī comēdit.','Carnem laniī comedet.'], a:0, ex:'Perfecto: comēdit.'},
      {c:'Malus canis! Sed amāmus eum.', es:'¡Perro malo! Pero lo queremos.', o:['Itā, Syra, amāmus eum!'], a:0, ex:'Presente: amāmus.'}
    ]},
    {t:'pics', step:5, kick:'Repete · tesserae', note:['Repaso intercalado','Palabras de capítulos anteriores.'], items:[['macellum',['macellum','theatrum','thermae']],['ianua',['ianua','gladius','epistula']],['canis',['canis','miles','lucerna']],['iter',['iter','cena','forum']]]},
    {t:'reading', step:6, title:'Caesar in Pontō', src:'Adaptado de Suetonio, Vida de César 37', intro:'En el 47 a. C. César venció en Zela, en el Ponto, en muy pocos días. En su triunfo en Roma hizo llevar un cartel con solo tres palabras.', lines:[
      {la:'Caesar in Pontum vēnit.', es:'César llegó al Ponto.'},
      {la:'Hostēs vīdit et statim vīcit.', es:'Vio a los enemigos y venció enseguida.'},
      {la:'In triumphō titulum trium verbōrum portāvit:', es:'En el triunfo llevó un cartel de tres palabras:'},
      {la:'«Vēnī, vīdī, vīcī.»', es:'«Llegué, vi, vencí.»'}
    ], an:'Suetonio escribe que el cartel no contaba las acciones de la guerra, como los demás, sino la rapidez con que terminó: nōn ācta bellī… sed celeriter cōnfectī notam.'},
    {t:'mc', step:6, kick:'Cōgitā · rhētorica', q:'¿Por qué es tan famosa la frase «Vēnī, vīdī, vīcī»?', o:['Tres verbos en perfecto, sin conjunciones y con el mismo sonido inicial: suena tan rápido como la victoria.','Está en futuro: César anuncia lo que hará, y luego lo cumple paso por paso en la batalla.','Rima como un poema: César la escribió en hexámetros para que los soldados la cantaran.'], a:0, ex:'Es un asíndeton (sin «y») con aliteración (v-, v-, v-) y tres palabras de dos sílabas. La forma imita el contenido.', note:['Figuras retóricas','Asíndeton y aliteración: dos nombres para analizar en clase de lengua.']},
    {t:'sent', step:6, note:['Sententia antiqua','Tres perfectos de primera persona: vēnī (veniō), vīdī (videō), vīcī (vincō).']},
    {t:'cando', step:6, note:['Autoevaluación','Ya cuento hechos terminados con el perfecto.']}
  ];

  const RULES = [
    {title:'Pretérito perfecto (voz activa)', rows:[['persona','terminación','amāre','vidēre','currere','venīre'],['ego','-ī','amāvī','vīdī','cucurrī','vēnī'],['tū','-istī','amāvistī','vīdistī','cucurristī','vēnistī'],['is, ea','-it','amāvit','vīdit','cucurrit','vēnit'],['nōs','-imus','amāvimus','vīdimus','cucurrimus','vēnimus'],['vōs','-istis','amāvistis','vīdistis','cucurristis','vēnistis'],['eī, eae','-ērunt','amāvērunt','vīdērunt','cucurrērunt','vēnērunt']],
      es:['El tema de perfecto es la 3.ª forma del enunciado (amō, amāre, AMĀVĪ, amātum).','Tipos de tema: en -v- (amāvī), en -u- (tenuī), en -s- (dīxī = dīc-sī, rīsī), con vocal larga (vīdī, vēnī) y con reduplicación (cucurrī, dedī).','Imperfecto = acción en curso o habitual (dormiēbat); perfecto = acción terminada (fūgit).','Sum: fuī, fuistī, fuit…; eō: iī (īvī), īstī, iit…']}
  ];
  const SENT = {la:'Vēnī, vīdī, vīcī.', es:'Llegué, vi, vencí.', src:'Julio César, según Suetonio, Vida de César 37 (47 a. C.)', know:['venio','video','vinco'], ask:'César resume una guerra en tres palabras. ¿Puedes resumir tu semana, o un hecho histórico, en tres verbos en pasado?'};
  const CANDO = ['Ya cuento hechos terminados con el perfecto (vīdī, vēnit, cucurrērunt).','Ya distingo el imperfecto (dormiēbat) del perfecto (fūgit).','Ya busco el tema de perfecto en el enunciado.','Ya explico la frase de César y sus figuras retóricas.'];
  const MOSAIC = ['amitto','vesper','ianua','apertus','relinquo','totus','ubique','audio','macellum','os','teneo','lanius','iratus','caro','comedo','rideo','vinco','caesar','dico','triumphus'];

  L.addChapter({key:'c11', order:11, gradus:2, n:'XI', title:'Ferōx āmissus', desc:'Ferox se escapa y toda la familia lo busca por la ciudad. El pretérito perfecto.',
    story:STORY, vocab:VOCAB, lesson:LESSON, rules:RULES, sent:SENT, cando:CANDO, mosaic:MOSAIC,
    end:'Ya cuentas lo que pasó. En el Capítulo XII irán al mercado y aprenderás a unir frases con el relativo: «canis quī fūgit».'});
})(window.LUCERNA);
