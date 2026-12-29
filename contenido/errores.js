/* Saray · Detector de errores típicos de hispanohablantes. Funciona sin internet y sin inteligencia artificial.
   Cada regla: [expresión sobre el texto en minúsculas y con las contracciones abiertas, forma recomendada, explicación].
   Solo contiene errores seguros: ante la duda, no marca nada. */
(function (C) {
const V = 'go|play|work|live|like|want|have|study|eat|drink|walk|take|need|love|speak|do|get|watch|read|write|think|know|help|come|say|make|use|run|sleep|start|finish|travel|cook|visit';
const BASE = 'go|play|work|live|study|eat|drink|walk|take|speak|get|watch|read|write|think|help|come|make|run|sleep|travel|cook|visit|buy|see|swim|sing|dance|talk|be|stay|learn|call|meet';
C.ERRORES.push(
  ['\\b(i|he|she|we|they|you) (have|has|had) (got )?(\\d+|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen|twenty) years( old)?(?= *([.,!?]|$|and\\b))', "I'm ... (years old)", 'La edad va con el verbo to be: I am sixteen.'],
  ['\\b(have|has) (hungry|thirsty|cold|hot|sleepy|fear|reason|afraid)\\b(?! (water|chocolate|food|drinks?|weather|soup|showers?|coffee|tea|milk|day|days|dogs?|meals?|season))', 'be hungry / cold / right...', 'En inglés estas sensaciones van con to be: I am hungry.'],
  ['\\bi am agree\\b|\\b(we|they|you) are agree\\b|\\b(he|she) is agree\\b', 'I agree', 'Agree ya es un verbo: I agree, sin am.'],
  ['\\bpeople (is|was|has|does|goes|likes|thinks|says|needs|wants|lives)\\b', 'people are / have / like', 'People es plural en inglés: people are.'],
  ['\\bdepends? of\\b', 'depend on', 'Depend lleva la preposición on.'],
  ['\\b(explain|explained|say|said) (me|him|us|them)\\b', 'explain to me / tell me', 'Explain y say necesitan to antes de la persona. También puedes usar tell me.'],
  ['\\b(informations|advices|homeworks|furnitures|knowledges|researches|equipments|luggages|evidences|moneys)\\b', 'information, advice, homework...', 'Es incontable: no lleva plural.'],
  ['\\ban? (information|advice|homework|evidence|luggage|furniture)\\b(?! (book|piece|desk|sheet|bag|shop|store))', 'some information / a piece of advice', 'Es incontable: usa some o a piece of.'],
  ['\\b(childs|mans|womans|peoples|persones|foots|tooths|childrens|mens|womens)\\b(?! \\w*day)', 'children, men, women, people', 'Estos plurales son irregulares.'],
  ['\\bmore (better|worse|big|small|hot|cold|cheap|tall|easy|old|young|fast|happy|nice|bigger|smaller|hotter|colder|cheaper|taller|easier|older|younger|faster|happier|nicer|quieter|warmer)\\b(?=( and \\w+)? than\\b|[.,!?]|$)', 'bigger, better, easier...', 'Adjetivo corto: solo -er. Nunca se junta con more.'],
  ['\\bthe most (big|small|hot|cold|cheap|tall|easy|old|young|fast|biggest|smallest|hottest|best|worst|cheapest|tallest)\\b', 'the biggest, the best...', 'Adjetivo corto: the ... -est, sin most.'],
  ['\\b(bigger|smaller|better|worse|hotter|colder|cheaper|taller|older|younger|quieter|faster|expensive|beautiful|interesting|dangerous|popular) that (?=(me|you|him|her|us|them|the|my|your|his|our|pereira|bogota|medellin|cali|cartagena|here|there)\\b)(?<=(bigger|smaller|better|worse|hotter|colder|cheaper|taller|older|younger|quieter|faster|more \\w+) that )', '... than ...', 'Para comparar se usa than, no that.'],
  ['\\b(he|she|it|my (?:mother|mum|mom|father|dad|brother|sister|friend|teacher|grandmother|grandfather|cousin|aunt|uncle)) (like|want|live|work|play|go|study|eat|drink|need|love|speak|watch|walk)\\b(?<!(?:does|did|do|can|could|will|would|should|must|might|may|let|make|makes|made|help|helps|helped|see|saw|seen|hear|heard|watch|watched|that|and|if|suggest|suggested|recommend) (?:he|she|it|my (?:mother|mum|mom|father|dad|brother|sister|friend|teacher|grandmother|grandfather|cousin|aunt|uncle)) (?:like|want|live|work|play|go|study|eat|drink|need|love|speak|watch|walk))', 'he likes, she goes...', 'Con he, she, it el verbo lleva -s en presente.'],
  ['\\b(he|she|it) do not\\b', "he / she / it doesn't", "Con he, she, it se dice doesn't."],
  ['\\b(i|you|we|they) does not\\b', "I / you / we / they don't", "Con I, you, we, they se dice don't."],
  ['\\b(does|did) (not )?(he|she|it|you|they|we|i) (goes|went|likes|liked|plays|played|wants|wanted|has|had|eats|ate|saw|works|worked|lives|lived|does|did)\\b', 'does / did + verbo base', 'Después de do, does o did el verbo queda en su forma base.'],
  ['\\bdid not (went|liked|played|wanted|had|ate|saw|worked|lived|did|visited|came|bought|made|took|knew|got|was|were|studied)\\b', "didn't + verbo base", "didn't ya lleva el pasado: I didn't go."],
  ['\\bdoes not (goes|likes|plays|wants|has|eats|works|lives|does|studies|drinks|speaks)\\b', "doesn't + verbo base", "doesn't ya lleva la -s: she doesn't like."],
  [`\\b(can|must|should|could|might|will|would) to (${BASE})\\b`, 'can go, must study...', 'Después de can, must, should o will el verbo va sin to.'],
  ['\\b(he|she|it) (cans|musts|shoulds|mights)\\b', 'can, must, should', 'Los modales no llevan -s.'],
  [`\\b(i|you|we|they|he|she) no (${V}|likes|wants|has|goes)\\b`, "don't / doesn't + verbo", 'Para negar necesitas do not o does not.'],
  [`\\b(i|we|they|he|she) not (${V})\\b(?<!(do|did|can|could|will|would|should|must|might|may|why|am|are|is) (i|we|they|he|she) not (${V}))`, "don't / doesn't + verbo", 'Para negar necesitas do not o does not.'],
  [`(^|[.!?] )i (going|studying|working|playing|cooking|watching|listening|living|eating|reading|writing|learning)\\b`, "I'm + -ing", 'Falta el verbo to be: I am studying.'],
  ['\\b(i|he|she|we|they|you) going to\\b(?<!(am|is|are|was|were) (i|he|she|we|they|you) going to)', "I'm going to...", 'Falta el verbo to be: I am going to...'],
  [`\\bi am (${V})\\b(?! (day|club|place|experience|life|and))`, 'I + verbo / I am + -ing', 'No juntes am con el verbo base: I live, o I am living.'],
  ['\\b(want|wants|need|needs|would like) (go|play|eat|travel|study|buy|visit|learn|see|work|live|be|speak|know)\\b(?<!(food|drinks) (go|play|eat|travel|study|buy|visit|learn|see|work|live|be|speak|know))', 'want to go...', 'Falta to: I want to go.'],
  ['\\b(want|wants|wanted) that (i|you|he|she|we|they)\\b', 'want + persona + to', 'Se dice I want you to come, no "want that".'],
  ['\\b(goodmorning|becouse|becaus|wich|beatiful|beutiful|beautifull|diferent|tomorow|confortable|recomend|happend|studing|writting|expirience|posible|importante|familiy|freind|frend|teatcher)\\b', 'revisa la ortografía', 'Esa palabra tiene un error de escritura.'],
  ['(^|[.!?] )(is|was) (very|a|an|the|important|necessary|difficult|easy|beautiful|great|good|hot|cold|raining|possible|fun|near|my) [^?]*[.!](?= |$)', 'It is... / It was...', 'En inglés el sujeto es obligatorio: It is important.'],
  ['\\b(in|on) (home|the home) (?=(yesterday|today|now|all|with)\\b|[.,!?]|$)', 'at home', 'Se dice at home.'],
  ['\\bgo to home\\b|\\bwent to home\\b|\\barrived? to (?!be\\b)', 'go home / arrive in, at', 'Go home va sin to. Arrive lleva in (ciudad, país) o at (un lugar).'],
  ['\\b(married|dreamed|dreamt|dream) with\\b(?! (a|the)? ?(smile|joy))', 'married to / dream about', 'Se dice married to y dream about.'],
  ['\\bgood in (maths?|english|sports?|music|cooking|dancing|singing|football)\\b', 'good at', 'Para habilidades: good at English.'],
  ['\\blisten (music|the|to?my|me|him|her|a|this)\\b(?<!listen to\\w*)', 'listen to', 'Listen necesita to: listen to music.'],
  ['\\b(assisted|assist) (to )?(class|classes|the class|school|the concert|a concert|the party)\\b', 'attend / go to', 'Assist significa ayudar. Para asistir usa attend o go to.'],
  ['\\bmake (a )?(party|homework|my homework|the homework|exercise|sport|sports|a question|photos|a photo)\\b', 'do homework, have a party, take photos, ask a question', 'No todo "hacer" es make.'],
  ['\\bdo (a )?(mistake|mistakes|a decision|decisions|friends)\\b', 'make a mistake, a decision, friends', 'Se dice make a mistake y make friends.'],
  ['\\bsince (two|three|four|five|six|seven|eight|nine|ten|\\d{1,2}|many|a few) (years|months|weeks|days|hours|minutes)\\b(?! (ago|old))', 'for + duración', 'Con una duración se usa for. Since va con el punto de inicio.'],
  ['\\b(i|we|they|you|he|she) (have|has) (been|gone|visited|seen|eaten|met|bought|done|travelled) [^.!?]{0,40}\\b(yesterday|last (week|month|year|night|weekend)|\\d+ (years|days|weeks|months) ago|in (19|20)\\d\\d)\\b', 'past simple', 'Con un momento terminado (yesterday, last week) va el pasado simple.'],
  ['\\bif (i|you|he|she|we|they|it) (would|will) (?!not mind)(have|be|go|study|win|find|know|come|rain|get)\\b(?<!(ask|asked|wonder|know|tell|told|see) if (i|you|he|she|we|they|it) (would|will) (have|be|go|study|win|find|know|come|rain|get))', 'if + presente o pasado', 'Después de if no va will ni would en estas condiciones.'],
  ['\\b(when|as soon as) (i|you|he|she|we|they) will\\b(?<!(know|sure|ask|wonder|tell|asked) (when|as soon as) (i|you|he|she|we|they) will)', 'when + presente', 'Para el futuro, después de when va el presente: when I arrive.'],
  ['\\bdespite of\\b', 'despite / in spite of', 'Despite no lleva of.'],
  ['\\bused to (going|playing|living|eating|studying)\\b(?<!(am|is|are|was|were|be|get|got|getting|not|quite) used to (going|playing|living|eating|studying))', 'used to + verbo base', 'Hábito pasado: I used to play.'],
  ['\\b(suggested|suggest|recommend|recommended) (me|him|her|us|them)\\b(?! \\w*self)', 'suggest that... / suggest + -ing', 'Suggest no lleva a la persona después: She suggested going.'],
  ['\\blook forward to (see|hear|meet|visit|go|work|read|receive)\\b', 'look forward to + -ing', 'Aquí to es preposición: look forward to seeing you.'],
  ['\\bactuality\\b|\\bin the actuality\\b', 'nowadays / currently', 'Actuality no significa actualidad.'],
  ['\\bthe (life|nature|love|education|society|peace) is\\b', 'life is, education is...', 'En general, sin artículo: life is beautiful.'],
  ['\\b(goed|eated|buyed|comed|haved|runned|swimmed|sleeped|writed|readed|speaked|thinked|taked|maked|goodest|gooder|badder|teached|catched|bringed|drinked|knowed|feeled|leaved|gived|sayed|seed the|wons|costed)\\b', 'went, ate, had, bought...', 'Ese verbo es irregular (o el comparativo es better / worse).'],
  ['\\b(he|she|it) have\\b(?<!(does|did|do|can|could|will|would|should|must|might|may|let|had|to) (he|she|it) have)', 'he / she / it has', 'Con he, she, it se usa has.'],
  ['(^|[.!?,] ?|\\band )my (mother|mum|mom|father|dad|brother|sister|friend|teacher|grandmother|grandfather|cousin|aunt|uncle|dog|cat|city|school) (have|are|were)\\b', 'my sister has / is', 'Es una sola persona o cosa: has, is, was.'],
  ['\\b(they|we|you) (was|is|has)\\b(?! (your|the one))', 'they were / are / have', 'Con we, you, they se usa were, are, have.'],
  ['\\bi (is|are|has|does|goes|likes|wants|takes|plays|lives|works|eats|studies|usually takes)\\b(?<!(and|than) i \\w+)', 'I am, I have, I like...', 'Con I el verbo no lleva -s.'],
  ['\\b(yesterday|last (night|week|month|year|weekend)),? (i|we|he|she|they) (go|goes|play|plays|eat|eats|visit|visits|have|has|see|sees|buy|watch|study|travel|walk)\\b|\\b(i|we|they) (go|play|eat|visit|have|see|buy|watch|study|travel|walk) [^.!?]{0,30}\\b(yesterday|last (night|week|month|year|weekend))\\b(?<!(did|did not|do|does|do not|not|to|can|could|would|will) (i|we|they) \\w+ [^.!?]{0,30})', 'went, played, ate...', 'Yesterday y last week piden el verbo en pasado.'],
  ['(^|[.!?] )(there is) (two|three|four|five|six|many|some \\w+s\\b|a lot of \\w+s\\b)', 'there are', 'Con varias cosas se dice there are.'],
  ['\\bthere are (a|an|one) (?!lot|few|couple|number|hundred|thousand|million)', 'there is', 'Con una sola cosa se dice there is.'],
  ['\\bi name is\\b|\\bi from\\b|\\bi am of\\b|\\bshe name is\\b|\\bhe name is\\b', 'My name is... / I am from...', 'Se dice my name is... y I am from...'],
  ['\\b(i|we|they) never been\\b|\\bi been\\b', 'I have never been', 'Falta have: I have never been.'],
  ['\\bused to (?=(eat|live|get|have|go) )(?<=(am|are|is|was|were) used to )', 'be used to + -ing', 'Be used to lleva -ing: I am used to eating.'],
  ['\\bi use to\\b', 'I used to', 'Hábito pasado: I used to. Hábito actual: I usually.'],
  ['\\bdespite (ai|i|he|she|it|they|we|you|the \\w+) (is|are|was|were|has|have|can)\\b', 'although...', 'Despite lleva sustantivo o -ing. Con una oración completa usa although.'],
  ['\\bnever (i|we) have\\b', 'never have I...', 'Si never va al principio, el auxiliar pasa delante: Never have I felt...'],
  ['\\b(will|would) (going|went|stayed|liked|won|visited|played)\\b', 'will / would + verbo base', 'Después de will o would va el verbo base.'],
  ['(^|[.!?,] ?|\\bmaybe |\\bbecause )is (raining|time|easy|difficult|important|good|possible)\\b', 'it is...', 'Falta el sujeto: it is raining.'],
  ['\\b(very|so) (much )?(people|friends|cars|things|problems)\\b(?! \\w*friendly)', 'a lot of / many', 'Con plurales se dice many o a lot of.']
);
/* Minúsculas y contracciones abiertas, conservando la puntuación */
C.expand = s => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[’`´]/g, "'")
  .replace(/\blet's\b/g, 'let us').replace(/'s (got|been|never|already|just)\b/g, ' has $1').replace(/\bwon't\b/g, 'will not').replace(/\bcan't\b/g, 'cannot').replace(/\bdon't\b/g, 'do not').replace(/n't\b/g, ' not')
  .replace(/'ve\b/g, ' have').replace(/'m\b/g, ' am').replace(/'re\b/g, ' are').replace(/\b(he|she|it|that|there|here|what|who|where|how)'s\b/g, '$1 is').replace(/'d\b/g, ' would').replace(/'ll\b/g, ' will').replace(/[ \t]+/g, ' ').trim();
/* Devuelve [{said, better, why}] con un máximo de tres errores distintos */
C.errores = s => {
  const t = C.expand(s), out = [];
  for (const [re, better, why] of C.ERRORES) { const m = new RegExp(re, 'i').exec(t); if (m) out.push({said: m[0].replace(/^[.!?] /, '').trim(), better, why}); if (out.length === 3) break; }
  return out;
};
})(window.CEIBA || require('../data.js'));
