/* Saray · Biblioteca: gramática que completa la ruta, niveles B2 y C1. Mismo formato que gramatica-1.js. */
(C => {
C.gram('B2', 'Futuro perfecto y futuro continuo', {
q: '¿Cómo se dice "para diciembre ya habré terminado"?',
ideas: [['Mirar atrás desde el futuro', '**will have + participio**: algo estará terminado antes de un momento. Suele ir con **by**.', ['**By** December I **will have finished**.']],
['En pleno desarrollo', '**will be + -ing**: algo estará pasando en ese momento.', ['This time tomorrow I**\'ll be flying** to Quito.']],
['Cuánto llevará', '**will have been + -ing** con for.', ['By June she**\'ll have been working** here **for** ten years.']]],
tip: '"Para el viernes" con sentido de plazo es **by Friday**. **until Friday** significa "hasta el viernes" y pide algo que dura.',
elige: `By next year, they ___ the bridge.|will have finished|will finishing|have finish|Estará terminado antes de ese momento.
This time tomorrow we ___ on the beach.|'ll be lying|'ll have lied|lie|En pleno desarrollo.
Don't call at eight. I ___ dinner.|'ll be having|'ll have had|had|Estará en curso a las ocho.
I need the report ___ Friday at the latest.|by|until|in|Plazo: by.
By the time you arrive, everyone ___.|will have left|will be leave|has leaving|Antes de tu llegada.
In May, I'll have ___ teaching for twenty years.|been|be|being|Will have been + -ing.`,
escribe: `By 2050, scientists will have ___ a cure. (find)|found|Find, found, found.
At ten tomorrow I'll be ___ my exam. (take)|taking|Will be + -ing.
She'll have finished the book ___ Sunday.|by|Plazo: by.`,
ordena: `By tonight I will have read it all.|Para esta noche lo habré leído todo.
This time next week we will be travelling.|La próxima semana a esta hora estaremos viajando.`});
C.gram('B2', 'Narrar: los pasados que se combinan', {
q: '¿Cómo hacen los novelistas para mover la cámara en el tiempo?',
ideas: [['Cuatro planos', '**Pasado simple**, la acción avanza. **Continuo**, el fondo. **Perfecto** (had + participio), lo anterior. **Perfecto continuo** (had been + -ing), lo que venía durando.', ['It **was raining**. She **opened** the door. Someone **had left** a letter.', 'Her eyes were red. She **had been crying**.']],
['Duración y huella', 'El perfecto continuo subraya el tiempo o deja una señal visible.', ['They **had been waiting** for two hours when the bus came.']]],
tip: '"Llevaba dos horas esperando" es **had been waiting for two hours**. No traduzcas "llevar" con carry ni con take.',
elige: `The ground was wet. It ___.|had been raining|has rained|rains|Deja una huella visible.
When I arrived, the film ___. I missed ten minutes.|had started|was start|has started|Ocurrió antes.
She ___ for an hour when the doctor called her.|had been waiting|has waited|waits|Duración antes de otro pasado.
He opened the letter and ___ to laugh.|began|had begun|was beginning|La acción avanza: pasado simple.
We ___ along the beach when we saw a whale.|were walking|had walked|walked been|Es el fondo.
I was exhausted because I ___ all day.|had been working|have been working|am working|Duración antes del cansancio.`,
escribe: `They were tired because they had been ___. (run)|running|Had been + -ing.
I realised I had ___ my keys at home. (leave)|left|Had + participio.
How long had you ___ waiting?|been|Had been + -ing.`,
ordena: `She had been studying for hours.|Llevaba horas estudiando.
When we arrived, the train had left.|Cuando llegamos, el tren ya había salido.`});
C.gram('B2', 'have something done: lo hace otro por ti', {
q: '¿"Me corté el pelo" significa que tú mismo usaste las tijeras?',
ideas: [['Encargar un servicio', '**have + cosa + participio**. Más informal: **get**.', ['I **had my hair cut** yesterday.', 'We\'re **getting the roof repaired**.']],
['Lo que nos ocurre', 'También sirve para algo que nos hicieron sin querer.', ['She **had her phone stolen**.']]],
tip: 'El español no distingue: "me corté el pelo". En inglés **I cut my hair** quiere decir que lo hiciste tú. Si fuiste a la peluquería: **I had my hair cut**.',
elige: `I'm going to have my car ___.|repaired|repair|repairing|Cosa + participio.
She ___ her bag stolen on the bus.|had|was|did|Le ocurrió: had her bag stolen.
Where do you have your hair ___?|cut|cutting|to cut|Cut es participio también.
We had the house ___ last year.|painted|paint|to paint|Lo pintó otra persona.
You should get your eyes ___.|tested|test|testing|Get + cosa + participio.
"I cut my own hair" means ___.|I did it myself|a hairdresser did it|nobody did it|Own hair: yo mismo.`,
escribe: `I had my teeth ___ this morning. (check)|checked|Participio: checked.
We're ___ a new kitchen put in. (have)|having|Presente continuo: having.
He got his bike ___ for free. (fix)|fixed|Get + cosa + participio.`,
ordena: `I had my hair cut on Saturday.|Me corté el pelo el sábado, en la peluquería.
They are having their house painted.|Están mandando a pintar la casa.`});
C.gram('B2', 'La voz pasiva en todos los tiempos', {
q: '¿Por qué las noticias dicen "se ha encontrado" y no quién lo encontró?',
ideas: [['El verbo be lleva el tiempo', 'is made, **is being** made, was made, **has been** made, **will be** made, **can be** made.', ['The road **is being repaired**.', 'Two paintings **have been stolen**.', 'It **must be finished** today.']],
['Cuándo conviene', 'Si no importa, no se sabe o no se quiere decir quién lo hizo. El autor, si aparece, va con **by**.', ['The novel **was written by** a nurse.']]],
tip: 'El "se" del español suele pasar a pasiva: "**se habla** inglés" es **English is spoken**, "**se venden** casas" es **houses are sold**.',
elige: `The bridge ___ at the moment.|is being repaired|is repairing|has repaired|At the moment: is being + participio.
Three people ___ since Monday.|have been arrested|were arrested|are arresting|Since pide perfecto.
The results ___ tomorrow.|will be published|will publish|are publish|Futuro pasivo.
This form must ___ in black ink.|be completed|complete|been completed|Tras un modal: be + participio.
"Cien años de soledad" was written ___ García Márquez.|by|for|from|El autor lleva by.
English ___ in Jamaica.|is spoken|speaks|is speaking|"Se habla": pasiva.`,
escribe: `My bike has been ___! (steal)|stolen|Steal, stole, stolen.
The house was ___ in 1890. (build)|built|Build, built, built.
Lunch is ___ served now.|being|Presente continuo pasivo.`,
ordena: `The match has been cancelled.|El partido ha sido cancelado.
A new hospital is being built here.|Aquí se está construyendo un hospital nuevo.`});
C.gram('B2', 'Relativas con coma: el dato extra', {
q: '¿Qué cambia una coma en "My brother, who lives in Cali"?',
ideas: [['Sin coma: para identificar', 'Dice de cuál hablamos.', ['My brother **who lives in Cali** is a cook. (tengo varios)']],
['Con comas: información extra', 'Se puede quitar sin perder la idea. Aquí **nunca** va that.', ['My brother, **who lives in Cali**, is a cook. (tengo uno)']],
['which comenta toda la frase', 'Aquí **which** equivale a "lo cual".', ['She passed, **which surprised everyone**.']]],
tip: '"Lo cual" es **which**, no "what": "Llovió, **lo cual** arruinó la fiesta" es **It rained, which ruined the party**.',
elige: `Bogotá, ___ is 2,600 metres above sea level, is cool all year.|which|that|what|Con comas no va that.
He arrived late, ___ annoyed the teacher.|which|what|that|Comenta toda la frase.
My mother, ___ is seventy, still runs.|who|that|which|Persona, con comas.
The students ___ failed can repeat the test.|who|, who|which|Identifica a cuáles: sin comas.
Dr Ruiz, ___ book I'm reading, is my neighbour.|whose|who|which|Posesión: whose.
The house ___ I grew up in is now a school.|that|, that|what|Identifica: that sin comas.`,
escribe: `Ama, ___ is from Ghana, speaks three languages.|who|Persona, dato extra.
It rained all day, ___ ruined the picnic. (lo cual)|which|Comentario sobre toda la frase.
Leticia, ___ we spent a week, is on the Amazon. (donde)|where|Lugar: where.`,
ordena: `My sister, who is a nurse, works nights.|Mi hermana, que es enfermera, trabaja de noche.
He apologised, which was a surprise.|Se disculpó, lo cual fue una sorpresa.`});
C.gram('B2', 'needn\'t have, didn\'t need to', {
q: '"No tenías que traer comida". ¿La trajo o no?',
ideas: [['Lo hizo sin necesidad', '**needn\'t have + participio**.', ['You **needn\'t have brought** food. There\'s plenty!']],
['No era necesario', '**didn\'t need to / didn\'t have to**: lo más normal es que no lo hiciera.', ['It was Sunday, so I **didn\'t need to get up** early.']],
['Prohibición y ausencia de obligación', '**mustn\'t** prohíbe; **don\'t have to** libera.', ['You **mustn\'t** touch it. / You **don\'t have to** come.']]],
tip: '"No tienes que venir" puede sonar a prohibición en español. En inglés son dos frases distintas: **you don\'t have to come** (es opcional) y **you mustn\'t come** (prohibido).',
elige: `You ___ have cooked. We've already eaten.|needn't|mustn't|don't need|Lo hizo sin necesidad.
It was a holiday, so I ___ go to school.|didn't need to|needn't have|mustn't|No fue necesario.
You ___ wear a tie. It's optional.|don't have to|mustn't|can't|Es opcional.
You ___ feed the animals. It's forbidden.|mustn't|don't have to|needn't|Prohibido: mustn't.
Thanks for the flowers! You needn't have ___.|bothered|bother|bothering|Tras have, participio.
We had plenty of time. We needn't ___.|have hurried|hurried|had hurry|Needn't have + participio.`,
escribe: `You needn't have ___ a taxi. I could drive you. (take)|taken|Take, took, taken.
She didn't ___ to pay. It was free. (need)|need|Tras didn't, verbo base.
You ___ have to finish it today. (not)|don't / do not|Ausencia de obligación.`,
ordena: `You needn't have waited for me.|No tenías que haberme esperado.
We didn't need to buy any food.|No fue necesario comprar comida.`});
C.gram('B2', 'Artículos: los casos finos', {
q: '¿Por qué "go to school" pero "go to the bank"?',
ideas: [['Sin artículo: la institución y su función', '**at school, in hospital, in prison, at university, in bed, at work**.', ['She\'s **in hospital**. (es paciente)', 'He works at **the hospital** near here.']],
['Geografía', 'Con the: ríos, mares, cordilleras y países en plural. Sin the: ciudades, casi todos los países, montañas solas y lagos.', ['**the** Magdalena, **the** Andes, **the** Netherlands', 'Peru, Mount Everest, Lake Titicaca']],
['Ideas generales', 'Sin the.', ['**Life** is short.', '**Freedom** matters.']]],
tip: 'Nosotros decimos "**la** vida es corta" y "**la** libertad importa". En inglés, lo general va sin artículo: **Life is short**.',
elige: `___ life is full of surprises.|–|The|A|Idea general: sin artículo.
We sailed down ___ Amazon.|the|–|an|Los ríos llevan the.
He's in ___ prison for theft.|–|the|a|Es preso: sin artículo.
They climbed ___ Mount Kilimanjaro.|–|the|a|Montaña sola: sin artículo.
She studied in ___ United States.|the|–|an|País en plural.
___ people I met there were lovely.|The|–|A|Personas concretas: the.`,
escribe: `___ Andes cross seven countries.|the|Cordillera: the.
I go to ___ by bus. (al colegio, a estudiar)|school|Sin artículo: go to school.
He plays ___ piano beautifully.|the|Los instrumentos suelen llevar the.`,
ordena: `Freedom is more important than money.|La libertad es más importante que el dinero.
The Magdalena is the longest river here.|El Magdalena es el río más largo de aquí.`});
C.gram('C1', 'Más allá de will: be to, be about to, be due to', {
q: '¿Cómo anuncia un periódico un hecho futuro sin usar will?',
ideas: [['Inminente', '**be about to**, **be on the point of + -ing**.', ['The play **is about to** start.']],
['Previsto en un horario', '**be due to**.', ['The train **is due to** arrive at six.']],
['Oficial o inevitable', '**be to** en noticias e instrucciones; **be bound to**, casi seguro.', ['The president **is to** visit Lima.', 'He**\'s bound to** notice.']],
['Futuro visto desde el pasado', '**was going to, was about to, would**.', ['I **was about to** call you.']]],
tip: '"Estaba a punto de" es **was about to**. "Seguro que" al predecir es **be bound to**: "seguro que llueve" es **it\'s bound to rain**.',
elige: `Quick! The film ___ start.|is about to|is due|bounds to|Inminente.
The flight is ___ to land at 6:40.|due|about|point|Previsto en horario.
With that attitude, he's ___ to fail.|bound|about of|due of|Casi inevitable.
The minister ___ to meet the students on Monday.|is|will|does|Be to: anuncio oficial.
I was ___ to leave when you rang.|about|bound|due for|A punto de.
She was on the point of ___.|resigning|resign|to resign|Tras of, -ing.`,
escribe: `You're ___ to love it! (seguro que)|bound / sure / certain|Casi seguro: bound to.
The new law is ___ to come into force in May. (previsto)|due|Previsto: due to.
We were about ___ order. Join us!|to|Be about to.`,
ordena: `The meeting is about to begin.|La reunión está a punto de comenzar.
It is bound to rain this afternoon.|Seguro que llueve esta tarde.`});
C.gram('C1', 'Poner el énfasis: do, all, what y el orden', {
q: '¿Cómo se dice "sí que me gusta" en inglés?',
ideas: [['do enfático', 'En frases afirmativas, **do / does / did** da fuerza.', ['I **do** like it.', 'She **did** warn you.']],
['Dejar lo importante para el final', '**What** I need is..., **All** I want is..., **The reason why** ... is that...', ['**All I want is** some peace.', '**What matters is** the effort.']],
['Adelantar', 'Llevar un elemento al principio cambia el foco.', ['**That** I don\'t understand.']]],
tip: 'Nuestro "sí" enfático ("yo **sí** lo leí") se traduce con **did**: **I did read it**, no "I yes read it".',
elige: `But I ___ understand you!|do|am|yes|Énfasis en presente.
She ___ tell you. You weren't listening.|did|does told|was|Énfasis en pasado.
___ I need is a good night's sleep.|What|That|Which|Hendida con what.
___ he does is complain.|All|Everything what|That|"Lo único que hace".
What annoys me ___ the noise.|is|are|does|What... is.
The reason ___ I left is that I was bored.|why|because|how|The reason why.`,
escribe: `He does ___ hard, I admit it. (work)|work|Tras does, verbo base.
___ matters is that you're safe. (lo que)|what|Lo que: what.
I ___ lock the door. I'm sure of it! (énfasis, pasado)|did|Énfasis en pasado.`,
ordena: `What I need is a long holiday.|Lo que necesito son unas vacaciones largas.
All he wants is to be heard.|Lo único que quiere es que lo escuchen.`});
C.gram('C1', 'No repetir: elipsis y sustitución', {
q: '¿"I hope yes" o "I hope so"?',
ideas: [['so y not reemplazan una frase', '**I think so, I hope so, I hope not, I\'m afraid so, If so, If not**.', ['Will it rain? I **hope not**.']],
['do so, one, ones', '**do so** reemplaza una acción; **one** y **ones**, una cosa ya nombrada.', ['He promised to help and he **did so**.', 'The red **ones** are better.']],
['Cortar después del auxiliar o de to', 'Lo que sigue se entiende y no hace falta decirlo.', ['I can\'t come, but I\'d **love to**.', 'She\'s finished and I **have too**.']],
['Coincidir', '**So do I** (yo también), **Neither do I** (yo tampoco).', ['I love jazz. **So do I**.']]],
tip: '"Espero que sí" es **I hope so**; "creo que no", **I don\'t think so**; pero "espero que no" es **I hope not**. "Me neither" es coloquial; en un texto formal, **Neither do I**.',
elige: `Is she coming? I hope ___.|so|yes|it|"Espero que sí".
Will we be late? I hope ___.|not|no|don't|"Espero que no".
I don't eat meat. ___ do I.|Neither|So|Either|Yo tampoco.
I've been to Peru. So ___ I.|have|do|am|Se repite have.
Which shoes? The black ___.|ones|one|them|Plural: ones.
You don't have to stay if you don't want ___.|to|it|so|Se corta después de to.`,
escribe: `She loves opera and so ___ I.|do|Presente simple: do.
Are you busy? If ___, I'll come back later. (si es así)|so|If so.
I asked him to apologise, but he didn't want ___.|to|Se omite apologise.`,
ordena: `I would love to come but I can't.|Me encantaría ir, pero no puedo.
Neither of us had read the book.|Ninguno de los dos había leído el libro.`});
C.gram('C1', 'Nominalizar: el estilo académico', {
q: '¿Qué frase suena a artículo: "people moved a lot" o "the rapid growth of migration"?',
ideas: [['De verbo a sustantivo', 'Los textos académicos convierten acciones en sustantivos: decide, **decision**; fail, **failure**; grow, **growth**; analyse, **analysis**.', ['They **failed** to act. → Their **failure** to act...']],
['Para qué sirve', 'Permite resumir lo anterior y avanzar: **this increase, this view, such a claim**.', ['Prices rose by 10 %. **This increase** affected families.']],
['Con medida', 'Demasiados sustantivos oscurecen el texto. Alterna.', []]],
tip: 'En español también lo hacemos ("el crecimiento de"). Cuida la preposición: **an increase in** prices, **a lack of** time, **the reason for** the delay, **the impact on** children.',
elige: `There has been a sharp increase ___ prices.|in|of the|on|Increase in.
The ___ of the bridge took two years.|construction|construct|constructing|Sustantivo de construct.
His ___ to answer surprised us.|refusal|refuse|refusing of|Sustantivo de refuse.
The film had a great impact ___ me.|on|in|to|Impact on.
Sales fell. This ___ worried investors.|decline|declined|declining|Sustantivo que resume.
A lack ___ sleep affects memory.|of|in|for|Lack of.`,
escribe: `The ___ of the results took months. (analyse)|analysis|Sustantivo: analysis.
The ___ of the city has been rapid. (grow)|growth|Sustantivo: growth.
The reason ___ the delay is unknown.|for|Reason for.`,
ordena: `There was a sudden drop in temperature.|Hubo un descenso repentino de la temperatura.
Their failure to act was a mistake.|No haber actuado fue un error de su parte.`});
C.gram('C1', 'Lenguaje vago y marcadores al conversar', {
q: '¿Por qué un hablante fluido dice "sort of" y "you know"?',
ideas: [['Vaguedad útil', 'Ser impreciso a propósito suena natural: **sort of, kind of, or so, -ish, and so on, stuff like that**.', ['It\'s **sort of** blue.', 'Come at **sevenish**.', 'twenty **or so** people']],
['Ganar tiempo y organizar', '**Well, Let me see, As I was saying, Anyway, Mind you**.', ['**Mind you**, it wasn\'t cheap.']],
['Matizar el desacuerdo', '**I take your point, but... / With all due respect... / Up to a point**.', ['**I take your point, but** I still disagree.']]],
tip: 'Son como nuestros "pues", "como que", "o sea". No los uses en un ensayo formal: allí **approximately** reemplaza a "or so".',
elige: `There were fifty people ___.|or so|so or|and so|Aproximación.
It's ___ of difficult to explain.|sort|short|type|Sort of: "como que".
___, as I was saying, we need a plan.|Anyway|However that|Instead|Retoma el hilo.
I take your ___, but I don't agree.|point|view of|reason|I take your point.
We sell pens, paper and ___ like that.|stuff|a thing|staff|Stuff like that.
Let's meet at ___.|eightish|eighty|so eight|Hacia las ocho.`,
escribe: `___ you, it was raining, so nobody came. (eso sí)|mind|Mind you.
He's kind ___ shy.|of|Kind of.
I agree with you up to a ___.|point|Up to a point: hasta cierto punto.`,
ordena: `I take your point but I disagree.|Entiendo tu argumento, pero no estoy de acuerdo.
There were about thirty people or so.|Había unas treinta personas, más o menos.`});
C.gram('C1', 'Subjuntivo e hipótesis formales', {
q: '¿Existe el subjuntivo en inglés?',
ideas: [['Sí, y casi no se nota', 'Tras **suggest, insist, recommend, demand, it is essential that** va el verbo base, aunque sea he o she.', ['I suggest **he see** a doctor.', 'It is vital that she **be** informed.']],
['Alternativa con should', 'Es más frecuente en inglés británico.', ['I suggest he **should see** a doctor.']],
['Fórmulas e hipótesis', '**if need be, as it were, If I were you, Were it not for..., Suppose, What if**.', ['**Were it not for** you, I\'d be lost.']]],
tip: '"Le sugiero que vaya" no lleva to: **I suggest (that) he go**, nunca "I suggest him to go". Es uno de los errores más resistentes del nivel avanzado.',
elige: `I suggest that he ___ a lawyer.|consult|to consult|consults to|Verbo base.
It is essential that everyone ___ on time.|be|to be|being|Subjuntivo de be: be.
If I ___ you, I'd apologise.|were|am|be|Hipótesis: were.
She insisted that he ___ the truth.|tell|to tell|telling|Verbo base.
___ it not for the rain, we'd be outside.|Were|Was|If|Inversión formal.
I recommend ___ the original version.|reading|to read|you to reading|Recommend + -ing.`,
escribe: `The doctor recommended that she ___ in bed. (stay)|stay / should stay|Verbo base.
I wish I ___ taller. (be)|were / was|Hipótesis: were.
We can stay longer if need ___.|be|Fórmula fija: if need be.`,
ordena: `I suggest that he see a doctor.|Sugiero que vaya al médico.
If I were you, I would accept.|Si yo fuera tú, aceptaría.`});
})(window.CEIBA);
