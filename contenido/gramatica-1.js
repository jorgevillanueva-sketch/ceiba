/* Saray · Biblioteca: gramática que completa la ruta, niveles A1, A2 y B1 (contrastada con el Core Inventory de British Council y Eaquals).
   ideas: [título, explicación, ejemplos]. elige: frase con ___ | correcta | otra | otra | porqué. escribe: frase con ___ | respuesta / otra válida | porqué. ordena: frase | traducción. */
(C => {
C.gram('A1', 'a, an, the y los plurales', {
q: '¿Por qué "an apple" pero "a banana"?',
ideas: [['Uno cualquiera: a, an', '**a** va antes de sonido de consonante y **an** antes de sonido de vocal. Manda el sonido, no la letra: **a** university (suena "yu"), **an** hour (la h es muda).', ['It\'s **a** dog.', 'It\'s **an** old dog.']],
['Ese que ya conocemos: the', '**the** no cambia nunca: ni por género ni por número. Úsalo cuando los dos saben de cuál se habla.', ['**The** dog is in **the** garden.', '**The** keys are on **the** table.']],
['Plurales', 'Casi siempre **-s**: cat, cats. Tras s, x, ch y sh, **-es**: box, boxes. Consonante + y, **-ies**: city, cities. Aprende de memoria: man, **men**; woman, **women**; child, **children**; foot, **feet**.', ['two box**es**', 'three **children**']]],
tip: 'En español decimos "soy estudiante". En inglés la profesión lleva artículo: **I\'m a student**. Y al hablar en general no lleva: "me gustan los perros" es **I like dogs**, no "I like the dogs".',
elige: `She is ___ engineer.|an|a|the|Engineer empieza con sonido de vocal y las profesiones llevan a o an.
I'm ___ student.|a|–|an|La profesión u ocupación lleva artículo en inglés.
I like ___ cats.|–|the|a|Al hablar de los gatos en general no se usa artículo.
There are two ___ in the photo.|women|womans|womens|El plural de woman es women.
It's ___ university in Cali.|a|an|–|University suena "yu": es sonido de consonante.
Where is ___ dog? He isn't in the garden.|the|a|an|Los dos saben de qué perro se habla.`,
escribe: `She has got three ___. (child)|children|Child es irregular: children.
We are in class for ___ hour.|an / one|La h de hour es muda, por eso an.
There are five ___ in the kitchen. (box)|boxes|Tras x se agrega -es.`,
ordena: `My mother is a teacher.|Mi mamá es profesora.
The children are in the park.|Los niños están en el parque.`});
C.gram('A1', 'me, him, her, them', {
q: '¿Cómo se dice "lo llamo" en inglés?',
ideas: [['El que hace y el que recibe', 'I, he, she, we, they hacen la acción. **me, him, her, us, them** la reciben. You e it no cambian.', ['**She** calls **him**.', '**He** calls **her**.']],
['Siempre después', 'El pronombre va después del verbo o de la preposición, nunca antes.', ['I know **them**.', 'Come with **us**.', 'This is for **me**.']]],
tip: 'En español el pronombre salta adelante: "**lo** quiero", "**me** llama". En inglés se queda atrás: **I love him**, **She calls me**. "She me calls" no existe.',
elige: `That's Tomás. I know ___.|him|he|his|Después del verbo va him.
This present is for ___.|her|she|hers|Después de for va el pronombre de objeto.
My grandparents live near here. I visit ___ on Sundays.|them|they|their|Son varias personas y reciben la acción: them.
Can you help ___? We don't understand.|us|we|our|Nosotros que recibimos la ayuda: us.
___ lives in Pasto.|She|Her|Hers|Aquí ella hace la acción: she.
Look at ___! It's so cute.|it|him|them|Un objeto o animal en singular: it.`,
escribe: `Ama is my friend. I like ___.|her|Ama es mujer y recibe la acción: her.
I love my parents and they love ___.|me|Yo recibo: me.
Where are my keys? I can't find ___.|them|Las llaves son varias: them.`,
ordena: `She calls me every day.|Ella me llama todos los días.
Come to the park with us.|Ven al parque con nosotros.`});
C.gram('A1', 'Preguntar: who, what, where, when, why, how', {
q: '¿Qué hace "do" en "Where do you live?"',
ideas: [['El orden de la pregunta', '**Palabra de pregunta + do o does + persona + verbo**. Do no se traduce: solo avisa que viene una pregunta.', ['**Where do** you live?', '**What time does** she get up?']],
['Con be no hace falta do', 'El verbo **be** se adelanta él solo.', ['**Where are** you from?', '**Who is** she?']],
['Combinaciones con how', '**How old**, edad; **how many**, cuántos; **how much**, cuánto; **how often**, cada cuánto; **how far**, qué tan lejos.', ['**How often** do you play football?']]],
tip: 'La edad se pregunta con be, no con have: **How old are you?** Y con does el otro verbo pierde la -s: **Where does he live?**, no "does he lives".',
elige: `___ do you live? In Neiva.|Where|When|Who|La respuesta es un lugar.
What time ___ she get up?|does|do|is|Con she se usa does.
___ is your birthday? In May.|When|Where|Why|La respuesta es una fecha.
___ old is your sister?|How|What|Which|La edad se pregunta con how old.
Where ___ your parents from?|are|do|does|Con be no se usa do.
___ are you sad? Because I lost my dog.|Why|Who|What|Because responde a why.`,
escribe: `Where does he ___? (live)|live|Con does, el verbo queda en su forma base.
___ is that woman? She's my aunt.|who / who's|Se pregunta por una persona: who.
How ___ brothers have you got?|many|Los hermanos se cuentan: how many.`,
ordena: `What time do you get up?|¿A qué hora te levantas?
Where does your cousin work?|¿Dónde trabaja tu primo?`});
C.gram('A1', 'in, on, at: hablar del tiempo', {
q: '"En" sirve para todo en español. ¿Y en inglés?',
ideas: [['De lo grande a lo pequeño', '**in** para lo largo: meses, años, estaciones, partes del día. **on** para un día. **at** para una hora exacta.', ['**in** March, **in** 2010, **in** the morning', '**on** Monday, **on** 5 May', '**at** eight o\'clock']],
['Los que hay que aprender', '**at** night, **at** the weekend, **at** Christmas.', ['I study **at** night.']]],
tip: 'Decimos "el lunes" sin preposición, pero en inglés va **on Monday**. Y "por la mañana" es **in the morning**, no "for the morning".',
elige: `My birthday is ___ July.|in|on|at|Los meses llevan in.
The film starts ___ seven o'clock.|at|in|on|La hora exacta lleva at.
We play football ___ Saturday.|on|in|at|Los días llevan on.
I do my homework ___ the evening.|in|at|on|Las partes del día llevan in.
The streets are quiet ___ night.|at|in|on|Night es la excepción: at night.
She was born ___ 2011.|in|on|at|Los años llevan in.`,
escribe: `The exam is ___ 14 June.|on|Es un día concreto: on.
School starts ___ half past six.|at|Es una hora: at.
It's very hot ___ summer.|in|Las estaciones llevan in.`,
ordena: `The party is on Friday at eight.|La fiesta es el viernes a las ocho.
It rains a lot in October.|Llueve mucho en octubre.`});
C.gram('A1', 'like, love, hate + -ing', {
q: '¿"I like dance" o "I like dancing"?',
ideas: [['Gustos con cosas', 'La persona va primero y el verbo concuerda con ella.', ['I **like** mangoes.', 'She **loves** music.']],
['Gustos con acciones', 'Después de like, love y hate, el verbo suele ir con **-ing**.', ['I **like swimming**.', 'He **hates getting** up early.']],
['Preguntar y responder', '**Do you like...?** Yes, I do. / No, I don\'t.', ['**Do** you **like** cooking? Yes, I **do**.']]],
tip: 'En español la cosa manda: "me gusta**n** los perros". En inglés mandas tú: **I like dogs**. "Me gusta" nunca es "me like" ni "it likes me".',
elige: `I ___ dogs.|like|likes|am like|Con I, el verbo va sin -s.
My brother loves ___ football.|playing|plays|play|Tras love va el verbo con -ing.
Do you like ___? Yes, I do.|reading|reads|to reading|Tras like, -ing.
She ___ like spiders.|doesn't|don't|isn't|Negación en presente con she: doesn't.
Do you like jazz? No, I ___.|don't|not|am not|La respuesta corta repite do: No, I don't.
He hates ___ up early.|getting|gets|got|Tras hate, -ing.`,
escribe: `I love ___ in the sea. (swim)|swimming / to swim|Dobla la m: swimming.
My mum ___ coffee. (like)|likes|Con my mum, el verbo lleva -s.
We hate ___ in queues. (wait)|waiting / to wait|Tras hate, -ing.`,
ordena: `My sister loves dancing salsa.|A mi hermana le encanta bailar salsa.
Do you like listening to music?|¿Te gusta escuchar música?`});
C.gram('A1', 'Describir: el lugar del adjetivo', {
q: '¿Dónde va el adjetivo en inglés?',
ideas: [['Antes del sustantivo', 'El adjetivo va **antes** de la cosa y **nunca** lleva plural.', ['a **red** car', 'two **red** cars', 'a **big old** house']],
['Después de be', 'También va detrás del verbo be.', ['The house **is old**.']],
['Subir y bajar la intensidad', '**a bit** < **quite** < **very** < **really**.', ['It\'s **quite** cold.', 'She\'s **really** funny.']]],
tip: 'Dos tropiezos típicos: "a car red" y "reds cars". En inglés es **a red car** y **red cars**. Con cama, vida o tiempo pasa igual: **a hard life**.',
elige: `They live in a ___.|big house|house big|big's house|El adjetivo va antes del sustantivo.
I've got two ___ cats.|black|blacks|blackes|El adjetivo no lleva plural.
This exercise ___ very easy.|is|has|does|Con adjetivos se usa be.
It's ___ cold today. Take two jackets!|really|a bit|not|Dos chaquetas indican mucho frío.
She has got ___ hair.|long black|black longs|hair long|Los adjetivos van antes y sin plural.
Pasto is a ___ city.|beautiful|beautifuls|beauty|Hace falta el adjetivo beautiful.`,
escribe: `Those are ___ shoes. (nice)|nice|El adjetivo no cambia en plural.
I ___ hungry. Let's eat!|am / 'm|En inglés "tener hambre" se dice con be.
My grandmother is ___ old: she's ninety-two.|very / really|Un intensificador: very o really.`,
ordena: `She has got a small white dog.|Ella tiene un perro pequeño y blanco.
Your new phone is really good.|Tu teléfono nuevo es muy bueno.`});
C.gram('A2', 'Will: decidir, prometer y predecir', {
q: 'Suena el teléfono y dices "yo contesto". ¿Going to o will?',
ideas: [['Decisiones del momento', 'Si lo decides mientras hablas, usa **will** (\'ll).', ['The phone\'s ringing. **I\'ll** answer it.']],
['Promesas y ofertas', 'También sirve para comprometerte.', ['**I\'ll** help you.', 'I **won\'t** tell anyone.']],
['Predicciones', 'Lo que crees que pasará, a menudo con **I think** o **probably**.', ['I think Colombia **will win**.']]],
tip: 'Si el plan ya existía, usa **going to**: "I\'m going to study medicine". Y no pongas to después de will: **I will go**, no "I will to go".',
elige: `These bags are heavy. I ___ you.|'ll help|help|'m helping|Es una oferta del momento: will.
I promise I ___ be late.|won't|don't|am not|Promesa negativa: won't.
I think it ___ tomorrow.|will rain|rains|is rain|Predicción con I think.
We've got tickets! We ___ see Shakira.|'re going to|will to|won't|Ya hay un plan: going to.
There's no milk. OK, I ___ some.|'ll buy|bought|am buy|Se decide en ese momento.
She'll ___ you tonight.|call|calls|to call|Tras will va el verbo base.`,
escribe: `Don't worry, I ___ tell your secret. (not)|won't / will not|Negación de will: won't.
I think you ___ pass the exam. Good luck!|will / 'll|Predicción: will.
It's cold. I ___ close the window.|will / 'll|Decisión del momento.`,
ordena: `I think she will be a great doctor.|Creo que ella será una gran médica.
I won't forget your birthday again.|No volveré a olvidar tu cumpleaños.`});
C.gram('A2', 'Pasado continuo: qué estaba pasando', {
q: '"Cuando llamaste, yo dormía". ¿Cómo se pinta el fondo de una escena?',
ideas: [['El fondo', '**was / were + -ing** describe algo en desarrollo en el pasado.', ['At eight I **was having** dinner.', 'They **were playing** outside.']],
['La interrupción', 'La acción corta va en pasado simple, con **when**. El fondo, con **while**.', ['I **was sleeping when** you **called**.', '**While** we **were walking**, it **started** to rain.']]],
tip: 'En español tenemos dos formas para el fondo: "dormía" y "estaba durmiendo". Las dos pasan a **was sleeping**.',
elige: `I ___ a shower when the lights went out.|was having|had having|am having|Acción en desarrollo: was + -ing.
What ___ you doing at nine last night?|were|was|did|Con you se usa were.
While we were eating, someone ___ at the door.|knocked|was knock|knocks|La interrupción va en pasado simple.
They ___ listening to the teacher.|weren't|didn't|wasn't|Con they, weren't.
She fell while she ___ down the stairs.|was running|ran running|runs|El fondo va en continuo.
It ___ raining when I got up.|was|were|did|Con it, was.`,
escribe: `When I arrived, Tomás ___ watching TV.|was|Con Tomás, was.
We were ___ football when it started to rain. (play)|playing|was/were + -ing.
I was cooking when the phone ___. (ring)|rang|Ring en pasado es rang.`,
ordena: `I was studying when you called me.|Estaba estudiando cuando me llamaste.
What were you doing at ten?|¿Qué estabas haciendo a las diez?`});
C.gram('A2', '¿Verbo con -ing o con to?', {
q: '¿"I want go", "I want to go" o "I want going"?',
ideas: [['Con to', '**want, need, hope, decide, plan, learn, would like** + to + verbo.', ['I **want to learn** English.', 'We **decided to stay**.']],
['Con -ing', '**enjoy, finish, stop, mind, avoid, suggest** + verbo con -ing. Y también después de una preposición.', ['I **enjoy reading**.', 'Thanks **for helping** me.']],
['El infinitivo de propósito', 'Para decir "para + verbo" se usa **to**, no for.', ['I went to the shop **to buy** bread.']]],
tip: '"Para aprender" es **to learn**, nunca "for learn". Y tras can, must, should y will no va to: **I can swim**.',
elige: `I want ___ a doctor.|to be|be|being|Want pide to.
She enjoys ___ in the mountains.|walking|to walk|walk|Enjoy pide -ing.
We went to the market ___ fruit.|to buy|for buy|buying to|Propósito: to + verbo.
Thank you for ___.|coming|come|to come|Tras preposición, -ing.
He decided ___ at home.|to stay|staying|stay|Decide pide to.
Have you finished ___ your room?|cleaning|to clean|clean|Finish pide -ing.`,
escribe: `I hope ___ you soon. (see)|to see|Hope pide to.
She's good at ___. (draw)|drawing|Tras la preposición at, -ing.
I'm learning ___ the guitar. (play)|to play|Learn pide to.`,
ordena: `I would like to visit Ghana.|Me gustaría visitar Ghana.
He called me to ask a question.|Me llamó para hacer una pregunta.`});
C.gram('A2', 'If: lo que siempre pasa y lo que puede pasar', {
q: '¿Por qué no se dice "If it will rain"?',
ideas: [['Siempre es así', 'Verdades generales: **if + presente, presente**.', ['If you **heat** ice, it **melts**.']],
['Puede que pase', 'Posibilidad real: **if + presente, will + verbo**.', ['If it **rains**, we **will stay** at home.', 'You**\'ll be** tired if you **don\'t sleep**.']],
['Consejos y órdenes', 'La segunda parte puede ser un imperativo.', ['If you see Ama, **tell** her.']]],
tip: 'El español también pone presente tras "si": "si **llueve**". Copia eso. Nunca **will** en la parte del if.',
elige: `If it ___ tomorrow, we'll go to the beach.|is sunny|will be sunny|was sunny|Tras if va presente.
If you ___ water to 100 degrees, it boils.|heat|will heat|heated|Verdad general: presente.
I ___ you if I have time.|'ll help|helped|helping|Posibilidad real: will.
If you don't hurry, you ___ the bus.|'ll miss|missed|are miss|Consecuencia futura: will.
If you see Tomás, ___ him to call me.|tell|will tell|tells|Imperativo.
She won't come if you ___ invite her.|don't|won't|didn't|Tras if, presente negativo.`,
escribe: `If I ___ the lottery, I'll buy a farm. (win)|win|Tras if, presente.
If you eat too much, you ___ feel ill.|will / 'll|Consecuencia: will.
Plants die if they ___ get water. (not)|don't / do not|Verdad general en presente.`,
ordena: `If you study every day, you will pass.|Si estudias todos los días, aprobarás.
We will stay at home if it rains.|Nos quedaremos en casa si llueve.`});
C.gram('A2', 'Have you ever...? Experiencias de vida', {
q: '"¿Has comido hormigas culonas?" ¿Importa cuándo fue?',
ideas: [['La forma', '**have / has + participio**. El participio regular termina en -ed; los irregulares se aprenden: be, **been**; see, **seen**; eat, **eaten**; go, **gone**.', ['I **have seen** a condor.', 'She **has been** to Ghana.']],
['Alguna vez, nunca', '**ever** en preguntas y **never** para decir que no.', ['**Have** you **ever eaten** ants?', 'I\'ve **never seen** snow.']],
['Si dices cuándo, cambia', 'Con fecha o momento terminado se usa pasado simple.', ['I **saw** a condor **last year**.']]],
tip: 'Se parece a "he visto". Cuidado: en Colombia decimos "¿ya comiste?", pero para experiencias sin fecha el inglés pide **have you eaten**.',
elige: `Have you ever ___ to San Andrés?|been|went|be|El participio de be es been.
She ___ never eaten sushi.|has|have|is|Con she, has.
I ___ a whale last year.|saw|have seen|seen|Hay fecha: pasado simple.
Have they ___ this film?|seen|saw|see|Participio de see: seen.
I've ___ ridden a horse. I'm afraid of them.|never|ever|not never|Para decir que no: never.
___ your brother ever lived abroad?|Has|Have|Did|Con your brother, has.`,
escribe: `Have you ever ___ arepa de huevo? (eat)|eaten / tried|Eat, ate, eaten.
We have never ___ a tiger. (see)|seen|See, saw, seen.
He ___ been to Peru twice.|has / 's|Con he, has.`,
ordena: `Have you ever seen a whale?|¿Has visto alguna vez una ballena?
My mother has never been abroad.|Mi mamá nunca ha estado en el extranjero.`});
C.gram('A2', 'Adverbios y orden de la frase', {
q: '¿"She speaks very well English" suena bien?',
ideas: [['De adjetivo a adverbio', 'Agrega **-ly**: slow, **slowly**; careful, **carefully**; easy, **easily**. Irregulares: good, **well**; fast, **fast**; hard, **hard**.', ['He drives **carefully**.', 'She sings **well**.']],
['Primero qué, luego cómo, dónde y cuándo', 'Nada se mete entre el verbo y su objeto.', ['She speaks **English very well**.', 'I read the book **quickly at home yesterday**.']],
['Frecuencia', 'Antes del verbo, pero después de be.', ['I **often go**.', 'He **is often** late.']]],
tip: 'Nosotros decimos "habla muy bien inglés". En inglés el objeto va pegado al verbo: **speaks English very well**.',
elige: `He plays the guitar ___.|well|good|goodly|Well es el adverbio de good.
Please drive ___.|slowly|slow down it|slowness|Cómo manejar: adverbio.
She ___.|speaks French perfectly|speaks perfectly French|perfectly French speaks|El objeto va pegado al verbo.
They work very ___.|hard|hardly|harder|Hard no cambia. Hardly significa "apenas".
I ___ late.|am never|never am|never do|La frecuencia va después de be.
Read the text ___.|carefully|careful|care|Cómo leer: adverbio.`,
escribe: `The children are playing ___. (quiet)|quietly|Quiet + -ly.
She finished the test ___. (easy)|easily|La y pasa a i: easily.
He runs very ___. (fast)|fast|Fast no lleva -ly.`,
ordena: `She speaks Spanish very well.|Ella habla español muy bien.
We usually have lunch at home.|Normalmente almorzamos en casa.`});
C.gram('A2', 'Moverse: into, out of, across, through', {
q: '¿Cómo se dice "cruzó el puente corriendo"?',
ideas: [['Hacia dónde', '**into** adentro, **out of** afuera, **up** arriba, **down** abajo, **across** de un lado al otro, **through** a través por dentro, **along** a lo largo, **past** por delante, **towards** hacia.', ['She went **into** the shop.', 'We walked **through** the forest.']],
['El verbo dice cómo', 'El inglés pone la manera en el verbo y el camino en la preposición.', ['He **ran across** the bridge.', 'The bird **flew out of** the window.']]],
tip: 'En español decimos "entró corriendo". En inglés se invierte: **she ran in**. "Bajó las escaleras" es **went down the stairs**.',
elige: `The cat jumped ___ the box and disappeared.|into|out of|past|Desapareció porque entró.
We walked ___ the river for an hour.|along|into|out of|Siguieron la orilla: along.
Be careful when you go ___ the road.|across|through|up|De un lado al otro: across.
The train went ___ a tunnel.|through|across|up|Por dentro: through.
She ran ___ the stairs to her room upstairs.|up|down|along|El cuarto está arriba.
He took his phone ___ his pocket.|out of|into|past|Sacar: out of.`,
escribe: `Go ___ the church and turn left. (por delante de)|past|Pasar por delante: past.
The dog swam ___ the lake to the other side.|across|Al otro lado: across.
They walked down the hill ___ the village. (hacia)|towards / toward / to|Hacia: towards.`,
ordena: `The children ran out of the school.|Los niños salieron corriendo del colegio.
We drove through the mountains.|Atravesamos las montañas en carro.`});
C.gram('A2', 'too y enough: demasiado y suficiente', {
q: '¿Es lo mismo "very hot" que "too hot"?',
ideas: [['Demasiado', '**too** + adjetivo indica un problema. **too much** con lo que no se cuenta y **too many** con lo que se cuenta.', ['It\'s **too hot** to run.', '**too much** noise, **too many** cars']],
['Suficiente', '**enough** va **después** del adjetivo y **antes** del sustantivo.', ['She\'s **old enough** to vote.', 'We\'ve got **enough food**.']]],
tip: '**very** solo intensifica: "very hot" puede ser agradable. **too hot** es un problema. Y "suficientemente grande" es **big enough**, no "enough big".',
elige: `This soup is ___ hot. I can't eat it.|too|enough|much|Hay un problema: too.
He isn't ___ to drive.|old enough|enough old|too old enough|Enough va después del adjetivo.
There are too ___ people here.|many|much|enough|People se cuenta: many.
Have we got ___ chairs for everyone?|enough|too|too much|Enough va antes del sustantivo.
You eat too ___ sugar.|much|many|enough|Sugar no se cuenta: much.
It's ___ cold to swim.|too|enough|too much|Con adjetivo, too solo.`,
escribe: `The box is ___ heavy. I can't lift it.|too|Problema: too.
Is your English good ___ to work there?|enough|Después del adjetivo: enough.
I made too ___ mistakes.|many|Los errores se cuentan.`,
ordena: `I am too tired to go out.|Estoy demasiado cansado para salir.
She is tall enough to play basketball.|Es lo bastante alta para jugar baloncesto.`});
C.gram('B1', 'who, which, that: unir dos ideas', {
q: '¿Cómo se dice "la mujer que vive al lado"?',
ideas: [['Personas, cosas, lugares', '**who** para personas, **which** para cosas, **that** para las dos, **where** para lugares y **whose** para posesión.', ['the woman **who** lives next door', 'the book **that** changed my life', 'the town **where** I was born']],
['Cuándo se puede quitar', 'Si después viene otra persona que hace la acción, puedes omitirlo.', ['the film (**that**) we saw', 'pero: the film **that** won the prize']]],
tip: 'En español "que" sirve para todo. En inglés **what** no cumple esa función: "the book what I read" es un error. Y no repitas el objeto: "the film that we saw **it**" sobra.',
elige: `The man ___ sold me the car was very polite.|who|which|where|Es una persona.
This is the town ___ my father grew up.|where|which|who|Es el lugar donde.
The phone ___ I bought is already broken.|that|what|who|Es una cosa: that o which.
I met a girl ___ mother is a pilot.|whose|who|which|Posesión: whose.
Is this the photo ___?|you took|you took it|what you took|Se omite that y no se repite it.
People ___ read a lot write better.|who|which|whose|Son personas.`,
escribe: `She's the teacher ___ helped me most.|who / that|Persona: who o that.
That's the restaurant ___ we had lunch.|where|Lugar donde: where.
The songs ___ she writes are beautiful.|that / which|Cosa: that o which.`,
ordena: `The woman who lives next door is a judge.|La mujer que vive al lado es jueza.
This is the book that you gave me.|Este es el libro que me diste.`});
C.gram('B1', '¿Verdad? Las preguntas de cierre', {
q: 'En español basta "¿cierto?". ¿Y en inglés?',
ideas: [['El espejo', 'Si la frase es positiva, el cierre es negativo, y al revés. Se repite el auxiliar.', ['You\'re from Cali, **aren\'t you**?', 'She doesn\'t eat meat, **does she**?']],
['Si no hay auxiliar', 'Se usa do, does o did.', ['You like coffee, **don\'t you**?', 'They won, **didn\'t they**?']],
['La melodía', 'Si la voz sube, preguntas de verdad. Si baja, solo buscas acuerdo.', ['It\'s a lovely day, **isn\'t it**?']]],
tip: 'No existe un "¿cierto?" fijo. "You live here, no?" se entiende, pero suena a traducción. Un caso raro: I am → **aren\'t I?**',
elige: `You live here, ___?|don't you|aren't you|do you|Presente simple positivo: don't you.
She can swim, ___?|can't she|can she|doesn't she|Se repite can en negativo.
It isn't cold, ___?|is it|isn't it|does it|Negativa: cierre positivo.
They went to Lima, ___?|didn't they|weren't they|did they|Pasado sin auxiliar: did.
You've met Ama, ___?|haven't you|didn't you|don't you|Se repite have.
We should go, ___?|shouldn't we|should we|don't we|Se repite should.`,
escribe: `He's a doctor, ___ he?|isn't|Positiva: cierre negativo.
You didn't see her, ___ you?|did|Negativa: cierre positivo.
Your parents speak English, ___ they?|don't|Presente: don't.`,
ordena: `It was a great party, wasn't it?|Fue una gran fiesta, ¿verdad?
You don't like onions, do you?|No te gusta la cebolla, ¿cierto?`});
C.gram('B1', 'Deducir: must, might, can\'t', {
q: '"Debe estar enfermo". ¿Es obligación o suposición?',
ideas: [['Casi seguro que sí', '**must be**: hay señales claras.', ['He\'s coughing. He **must be** ill.']],
['Quizá', '**might, may, could**: es posible.', ['She **might be** at the library.']],
['Casi seguro que no', '**can\'t be**, no "mustn\'t be".', ['You\'ve just eaten. You **can\'t be** hungry!']]],
tip: 'El contrario de "debe ser" es **can\'t be**. **mustn\'t** prohíbe: "you mustn\'t smoke here".',
elige: `She has three jobs. She ___ be tired.|must|can't|mustn't|Hay una señal clara.
That ___ be Tomás. He's in Medellín today.|can't|must|might|Es imposible.
I'm not sure where he is. He ___ be at home.|might|must|can't|No hay seguridad.
You passed every exam! You ___ be happy.|must|can't|mustn't|Deducción lógica.
The lights are off. They ___ be at home.|can't|must|should to|La señal dice que no.
Take a coat. It ___ be cold up there.|could|can't|mustn't|Posibilidad.`,
escribe: `He speaks perfect French. He ___ be from Paris! (casi seguro)|must|Casi seguro que sí: must.
It ___ be true. I don't believe it. (imposible)|can't / cannot|Casi seguro que no: can't.
I ___ go to the party. I haven't decided. (quizá)|might / may|Quizá: might.`,
ordena: `She must be at the hospital.|Ella debe de estar en el hospital.
You can't be serious about this.|No puedes estar hablando en serio.`});
C.gram('B1', 'should have: lo que debió ser', {
q: '¿Cómo se dice "no debiste decir eso"?',
ideas: [['Criticar o lamentar el pasado', '**should have + participio**: era lo correcto y no pasó. **shouldn\'t have**: pasó y no debía.', ['I **should have studied** more.', 'You **shouldn\'t have said** that.']],
['Lo que pudo pasar', '**could have / might have + participio**.', ['We **could have won**.', 'She **might have forgotten**.']]],
tip: 'Al hablar suena "shoulda" o "should\'ve", por eso muchos escriben "should of", que es un error incluso entre nativos. Siempre **should have**.',
elige: `I failed. I ___ more.|should have studied|should study|should had studied|Lamento sobre el pasado.
You ___ have shouted at him. He's only five.|shouldn't|mustn't|don't|Crítica de algo que pasó.
She's late. She ___ have missed the bus.|might|should|can|Posible explicación.
We ___ have won, but we stopped trying.|could|must|can't|Era posible.
He should have ___ us the truth.|told|tell|telling|Tras have, participio.
I should ___ brought an umbrella.|have|of|had|Should have, no should of.`,
escribe: `You should have ___ me! (call)|called|Tras have, participio.
I shouldn't have ___ so much cake. (eat)|eaten|Eat, ate, eaten.
They're not here. They ___ have got lost. (quizá)|might / may / could|Posibilidad en el pasado.`,
ordena: `You should have told me the truth.|Debiste decirme la verdad.
We shouldn't have gone out in the rain.|No debimos salir con la lluvia.`});
C.gram('B1', 'He vivido o viví: presente perfecto y pasado', {
q: '"I live here since 2015" suena natural en español. ¿Por qué falla en inglés?',
ideas: [['¿Sigue abierto o ya cerró?', '**Presente perfecto**: el periodo sigue o importa el resultado hoy. **Pasado simple**: el momento terminó.', ['I**\'ve lived** here **since** 2015.', 'I **lived** in Cali **in** 2015.']],
['Pistas', 'Perfecto: already, yet, just, since, for, so far. Pasado: yesterday, ago, last, in 2019, when.', ['**Have** you **finished yet**?', 'I **finished** an hour **ago**.']]],
tip: 'El español usa presente para lo que sigue: "vivo aquí **desde** 2015". El inglés pide perfecto: **I have lived here since 2015**.',
elige: `I ___ here since I was ten.|have lived|live|lived|Con since, perfecto.
We ___ to Leticia last year.|went|have gone|have been|Last year: pasado simple.
She has ___ left. You can still catch her.|just|yet|ago|Just: hace un instante.
How long ___ you known him?|have|do|did|Dura hasta hoy: perfecto.
Shakespeare ___ many plays.|wrote|has written|writes|Ya murió: tiempo cerrado.
Have you finished your homework ___?|yet|already since|ago|Yet va al final de la pregunta.`,
escribe: `I have known Ama ___ three years.|for|For + duración.
He ___ his arm two days ago. (break)|broke|Ago pide pasado simple.
They ___ been married since 1990.|have / 've|Since pide perfecto.`,
ordena: `I have lived in this house since 2015.|Vivo en esta casa desde 2015.
She has already seen that film.|Ella ya vio esa película.`});
C.gram('B1', 'Preguntar con cortesía: preguntas indirectas', {
q: '¿"Can you tell me where is the bank?" o "where the bank is?"',
ideas: [['Suavizar', '**Could you tell me...? Do you know...? I was wondering...**', ['**Could you tell me** where the bank is?']],
['El orden vuelve a ser normal', 'Dentro de otra pregunta no se invierte ni se usa do.', ['Where **does she live**? → Do you know where **she lives**?']],
['Si la respuesta es sí o no', 'Se usa **if**.', ['Do you know **if** it\'s open?']]],
tip: 'Es la diferencia entre "¿Dónde está el banco?" y "¿Me podría decir dónde está el banco?". Solo se invierte **una** vez, al principio.',
elige: `Could you tell me where ___?|the station is|is the station|does the station|Orden normal dentro de la pregunta.
Do you know what time ___?|it starts|does it start|starts it|No se usa does.
I was wondering ___ you could help me.|if|that|what|Respuesta sí o no: if.
Can you tell me how much ___?|this costs|does this cost|costs this|Orden normal.
Do you know ___ she's coming?|if|do|that if|Sí o no: if.
I'd like to know why ___.|you left|did you leave|you did left|Orden normal.`,
escribe: `Do you know ___ the museum is open today?|if / whether|Sí o no: if o whether.
Could you tell me where he ___? (live)|lives|Sin does, el verbo lleva -s.
I wonder what time it ___. (be)|is|Orden normal: what time it is.`,
ordena: `Could you tell me where the exit is?|¿Me podría decir dónde está la salida?
Do you know if she speaks English?|¿Sabes si ella habla inglés?`});
C.gram('B1', 'Contrastar: although, despite, however', {
q: '"Aunque llovía" y "a pesar de la lluvia". ¿Qué cambia?',
ideas: [['although + frase completa', '**Although / even though** + sujeto + verbo.', ['**Although it was** raining, we went out.']],
['despite + sustantivo o -ing', '**Despite / in spite of** sin frase completa.', ['**Despite the rain**, we went out.', '**In spite of being** tired, she won.']],
['however une dos oraciones', 'Va tras un punto y con coma.', ['It rained. **However**, we went out.']]],
tip: 'No pongas but después de although: "Although it rained, **but** we went" repite la idea. Y no es "despite of": solo **in spite of** lleva of.',
elige: `___ it was late, we kept talking.|Although|Despite|However|Sigue una frase completa.
___ the noise, he slept well.|Despite|Although|However|Sigue un sustantivo.
The hotel was cheap. ___, it was very clean.|However|Although|Despite|Une dos oraciones.
In spite of ___ no money, they were happy.|having|have|they had|Tras in spite of, -ing.
Although she's young, ___ has a lot of experience.|she|but she|however she|Sin but.
We enjoyed it ___ the weather.|in spite of|although|despite of|Con sustantivo: in spite of.`,
escribe: `___ of the cold, they swam in the lake. (dos palabras)|in spite|In spite of + sustantivo.
___ he studied hard, he didn't pass. (aunque)|although / though / even though|Frase completa: although.
Despite ___ tired, she finished. (be)|being|Tras despite, -ing.`,
ordena: `Although it was cold, we went swimming.|Aunque hacía frío, fuimos a nadar.
Despite the traffic, we arrived on time.|A pesar del trancón, llegamos a tiempo.`});
C.gram('B1', 'Contar lo que otro dijo', {
q: '"Estoy cansada", dijo Ama. ¿Cómo lo cuentas mañana?',
ideas: [['Un paso atrás', 'Al reportar, el verbo suele retroceder: am → **was**, do → **did**, will → **would**, can → **could**, have → **had**.', ['"I**\'m** tired." → She said she **was** tired.', '"I**\'ll** call." → He said he **would** call.']],
['say y tell', '**say** algo; **tell** a alguien.', ['She **said** (that) she was ill.', 'She **told me** (that) she was ill.']],
['Órdenes', '**tell / ask + persona + to**.', ['He **asked me to wait**.']]],
tip: '"She said me" es el error más común: es **she told me** o **she said to me**.',
elige: `She ___ me that she was busy.|told|said|says|Hay persona: tell.
He ___ he didn't know.|said|told|told to|Sin persona: say.
"I can swim." She said she ___ swim.|could|can to|would|Can pasa a could.
"I'll help you." He said he ___ help me.|would|will|did|Will pasa a would.
The teacher told us ___ quiet.|to be|be|being|Orden: tell + to.
"I live in Tunja." He said he ___ in Tunja.|lived|living|has live|Presente pasa a pasado.`,
escribe: `My mum ___ me to clean my room. (tell)|told|Tell en pasado: told.
"I'm hungry." Tomás said he ___ hungry.|was|Am pasa a was.
She asked me ___ wait outside.|to|Ask + persona + to.`,
ordena: `She told me that she was tired.|Me dijo que estaba cansada.
He asked us to close the door.|Nos pidió que cerráramos la puerta.`});
C.gram('B1', 'so, such y las causas', {
q: '¿"Es una película tan buena" lleva so o such?',
ideas: [['so + adjetivo', 'Intensifica una cualidad.', ['The film was **so good**.', 'It was **so** cold **that** we went home.']],
['such + (a) + sustantivo', 'Hay una cosa nombrada.', ['It was **such a good film**.', 'They\'re **such nice people**.']],
['Decir por qué', '**because** + frase; **because of** + sustantivo; **so** introduce la consecuencia.', ['**Because of** the rain we stayed.', 'It rained, **so** we stayed.']]],
tip: 'Pregúntate si hay un sustantivo detrás. Si lo hay, **such**. Y "por la lluvia" es **because of the rain**, no "for the rain".',
elige: `It was ___ a beautiful day!|such|so|very|Hay sustantivo: such a.
I'm ___ hungry that I could eat a horse.|so|such|such a|Solo adjetivo: so.
They are ___ good friends.|such|so|such a|Sustantivo plural: such sin a.
The match was cancelled ___ the storm.|because of|because|so|Sigue un sustantivo.
I was tired, ___ I went to bed.|so|because|such|Consecuencia: so.
She was late ___ she missed the bus.|because|because of|so|Sigue una frase.`,
escribe: `Why are you ___ late?|so|Con adjetivo: so.
He's ___ a clever boy.|such|Such a + sustantivo.
We couldn't sleep ___ of the noise.|because|Because of + sustantivo.`,
ordena: `It was such a good film.|Fue una película muy buena.
I was so tired that I fell asleep.|Estaba tan cansado que me dormí.`});
})(window.CEIBA);
