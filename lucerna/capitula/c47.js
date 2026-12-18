/* Lucerna · Capitulum XLVII «Verbum». Lectura: Juan 1,1-5 en la Vulgata (análisis propio). Lógos / Verbum. */
LUCERNA.addChapter({
  key:'c47', n:47, grade:4, lectio:'ioannes1',
  title:'Capitulum XLVII · Verbum', es:'En el principio era la Palabra', small:'Gradus IV · Vulgata: Juan',
  desc:'El joven copista de Emerita aprende de su maestro que la palabra latina verbum traduce el griego lógos, y que en una sola palabra caben la palabra, la razón y el sentido.',
  sents:{c47:{la:"Et cognōscētis vēritātem, et vēritās līberābit vōs.", es:"Y conoceréis la verdad, y la verdad os hará libres.", src:"Juan 8, 32 (Vulgata)", ask:"¿En qué sentido conocer la verdad nos hace libres? Relaciónalo con la alegoría de la caverna de Platón."}},
  people:{},
  end:['Ya lees el prólogo de Juan', 'Has leído Juan 1,1-5 en la Vulgata y entiendes cómo una traducción es también una interpretación filosófica.'],
  culture:['Traducir es interpretar', 'El prólogo de Juan dice en griego en archêi ên ho lógos. Lógos tenía una larga historia filosófica: para Heráclito era la razón que ordena el cosmos; para los estoicos, la razón divina presente en todo. Los traductores latinos dudaron: Tertuliano usa sermō y ratiō; la Vulgata fija Verbum. Siglos después, Erasmo propuso sermō, y en el Fausto de Goethe el protagonista ensaya «palabra», «sentido», «fuerza» y «acción». Cada elección cambia el pensamiento.'],
  vocab:{
    cognosco:{la:'cognōscō, -ere, cognōvī, cognitum', def:'cognōscit: discit, scīre incipit', es:'conocer, llegar a saber', rad:'conocer, cognitivo, reconocer'},
    ioannes:{la:'Ioannēs, -is m.', def:'Ioannēs ēvangelista', es:'Juan', nolex:1},
    principium:{la:'prīncipium, -iī n.', def:'prīncipium: initium', es:'principio, comienzo', rad:'principio'},
    tenebrae:{la:'tenebrae, -ārum f. pl.', def:'tenebrae: nox, obscūritās', es:'tinieblas', rad:'tenebroso'},
    comprehendo:{la:'comprehendō, -ere, comprehendī, comprehēnsum', def:'comprehendit: capit; intellegit', es:'abarcar, atrapar; comprender', rad:'comprender, comprensión'},
  },
  pre:[
    {t:'mc', step:0, kick:'Ante lēctiōnem · intertextus', q:'«In prīncipiō» es también el comienzo de otro libro bíblico. ¿Cuál?', o:['El Génesis: In prīncipiō creāvit Deus caelum et terram.','El Apocalipsis.','Los Salmos.'], a:0, ex:'Juan imita a propósito el comienzo del Génesis: la Palabra existía antes de la creación.', note:['Intertextualidad','Un texto que dialoga con otro.']},
    {t:'pairs', step:0, kick:'Ante lēctiōnem · verba', note:['Vocabulario previo','Palabras del prólogo.'], pairs:[['prīncipium','principio'],['verbum','palabra'],['lūx','luz'],['tenebrae','tinieblas'],['comprehendō','abarcar, comprender']]}
  ],
  extra:[
    {t:'mc', step:1, kick:'Intellege · argūmentum', q:'¿Qué dice el texto sobre la luz y las tinieblas?', o:['La luz brilla en las tinieblas y las tinieblas no la comprendieron (o no la vencieron).','Las tinieblas apagaron la luz.','No hay tinieblas.'], a:0, ex:'Lūx in tenebrīs lūcet, et tenebrae eam nōn comprehendērunt.', note:['Comprensión','La imagen final.']},
    {t:'mc', step:2, kick:'Invenī · figūrae', q:'«…erat Verbum, et Verbum erat apud Deum, et Deus erat Verbum»: cada frase retoma la palabra final de la anterior. Es…', o:['anadiplosis (concatenación).','asíndeton.','ironía.'], a:0, ex:'Anadiplosis encadenada: Verbum → Verbum, Deum → Deus; vīta → vīta, lūx → lūx, tenebrīs → tenebrae.', note:['Figuras','La cadena.']},
    {t:'cloze', step:3, kick:'Exercē · participium', text:'Omnia per ipsum fact___ sunt.', o:['a','ae','us'], a:0, ex:'omnia (neutro plural): facta sunt.', note:['Perfecto pasivo','Concordancia.']},
    {t:'mc', step:6, kick:'Cōgitā · philosophia', q:'¿Qué filósofo griego llamó lógos a la razón que gobierna el cosmos?', o:['Heráclito de Éfeso.','Epicuro.','Diógenes.'], a:0, ex:'Heráclito (h. 500 a. C.), fragmento 1: los hombres no comprenden el lógos que siempre existe. Los estoicos desarrollaron la idea.', note:['Filosofía','De Heráclito a Juan.']}
  ],
  mosaic:['principium','apud','lux','tenebrae','luceo','comprehendo','ratio']
});
