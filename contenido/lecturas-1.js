/* Saray · Biblioteca: lecturas graduadas A1 y A2. Textos originales. preguntas: pregunta | correcta | otra | otra | porqué. */
(C => {
C.lee('A1', 'My little room', 'Descripción', 'V', `
Hi! I'm Valentina and this is my room. It's small, but I love it.

My bed is next to the window. In the morning I can see the mountains. There is a desk opposite the bed. My books and my laptop are on the desk.

The walls are yellow and there are a lot of photos. My favourite photo is of my grandparents on their farm. There is also a big map of the world. I've got a red pin on Colombia and a green pin on Ghana, because my friend Ama is from Ghana.

Coco, our dog, sleeps under my bed. He's very noisy at night!`, {
gl: 'pin=chinche, marcador; noisy=ruidoso',
q: `Where is Valentina's bed?|Next to the window.|Opposite the door.|Under the map.|"My bed is next to the window."
What colour are the walls?|Yellow.|Red.|Green.|"The walls are yellow."
Why is there a green pin on Ghana?|Because Ama is from Ghana.|Because Valentina lives there.|Because it's her favourite colour.|"because my friend Ama is from Ghana".
Who sleeps under the bed?|The dog.|Her brother.|Ama.|Coco es el perro.`,
talk: ['What is there in your room?', 'What is your favourite thing in your room? Why?']});
C.lee('A1', 'Breakfast around the world', 'Artículo corto', 'N', `
What do you eat in the morning?

In Bogotá, a lot of people have hot chocolate with bread and cheese. They put the cheese in the chocolate! In Medellín, people often eat arepas with eggs.

In Ghana, many families eat a hot corn drink called koko. It is spicy and very good on a cold morning.

In England, some people have tea and toast. At the weekend, they sometimes have a big breakfast with eggs, beans and tomatoes.

In Japan, a traditional breakfast is rice, fish and soup. It looks like lunch, but it is very healthy.

So, are you hungry now?`, {
gl: 'toast=tostada; spicy=condimentado, picante; healthy=saludable',
q: `What do people in Bogotá put in their chocolate?|Cheese.|Eggs.|Beans.|"They put the cheese in the chocolate!"
What is koko?|A hot corn drink.|A kind of bread.|A cold soup.|"a hot corn drink called koko".
When do some English people have a big breakfast?|At the weekend.|Every day.|On Mondays.|"At the weekend, they sometimes have a big breakfast".
Which breakfast looks like lunch?|The Japanese breakfast.|The English breakfast.|The breakfast in Medellín.|"It looks like lunch" habla de Japón.`,
talk: ['What do you usually have for breakfast?', 'Which breakfast in the text would you like to try?']});
C.lee('A1', 'A day with Don Fabio', 'Relato', 'F', `
My name is Fabio and I'm a bus driver. I get up at three thirty in the morning. Yes, three thirty!

I have a cup of coffee and I check my bus. The first passengers get on at five o'clock. They are always tired. The students arrive at six and they are never quiet.

I like my job because I know everybody. I know the nurse, the teachers and the woman with the flowers. On Fridays she gives me a flower for my wife.

I finish work at two in the afternoon. I have lunch at home and then I sleep for an hour. In the evening I play the guitar with my neighbours.

I go to bed at eight. Good night!`, {
gl: 'passenger=pasajero; check=revisar; get on=subirse',
q: `What time does Fabio get up?|At half past three.|At five o'clock.|At six o'clock.|"three thirty in the morning".
How are the first passengers?|Tired.|Noisy.|Happy.|"They are always tired."
Why does Fabio like his job?|He knows everybody.|He starts late.|He gets a lot of money.|"because I know everybody".
Who gets the flower?|His wife.|The nurse.|A student.|"a flower for my wife".
What does he do in the evening?|He plays the guitar.|He drives the bus.|He sells flowers.|"I play the guitar with my neighbours."`,
talk: ['What time do you get up and go to bed?', 'Do you know people on your bus or in your street?']});
C.lee('A1', 'Notices at school', 'Avisos', 'A', `
LIBRARY. Open from seven to three. Please be quiet. No food or drinks.

LOST! A small black cat with a white nose. His name is Tango. Please call Sara on 3 4 5, 6 7 8 9.

FOOTBALL TEAM. We need two new players. Can you run fast? Come to the field on Tuesday at two o'clock. Bring your sports shoes.

ENGLISH CLUB. Do you like songs, games and films? Come and speak English with us every Thursday in Room 12. It's free!

FOR SALE. Blue bike, two years old, very good condition. A hundred and fifty thousand pesos. Speak to Andrés in Year Ten.`, {
gl: 'notice=aviso; lost=perdido; for sale=se vende; free=gratis',
q: `What can't you do in the library?|Eat.|Read.|Study.|"No food or drinks."
What is Tango?|A cat.|A dance class.|A football player.|"A small black cat... His name is Tango."
When is the English club?|On Thursday.|On Tuesday.|At the weekend.|"every Thursday".
How much is the English club?|Nothing.|150,000 pesos.|Twelve thousand pesos.|"It's free!" significa que es gratis.
What do football players need?|Sports shoes.|A bike.|A phone.|"Bring your sports shoes."`,
talk: ['Is there a club at your school? When is it?', 'Write a notice for something you lost.']});
C.lee('A1', 'The red kite', 'Cuento', 'M', `
It is August and it is very windy. Mateo has got a red kite. It's a present from his grandfather.

Every afternoon Mateo goes to the hill and flies his kite. Today a small girl is sitting on the grass. She is looking at the sky. She looks sad.

"Hi," says Mateo. "Have you got a kite?"

"No," says the girl. "My kite is in that tree. It's broken."

Mateo looks at the tree. It's very high. He looks at his red kite. Then he gives it to the girl.

"Let's fly this one together," he says.

The kite goes up and up. It is a little red point in the blue sky. Now the girl is laughing, and Mateo has got a new friend.`, {
gl: 'kite=cometa; hill=colina, loma; broken=roto; point=punto',
q: `Who is the kite from?|Mateo's grandfather.|The small girl.|A shop.|"It's a present from his grandfather."
Why is the girl sad?|Her kite is broken.|She is cold.|She can't see the sky.|"My kite is in that tree. It's broken."
What does Mateo do?|He shares his kite.|He climbs the tree.|He goes home.|"Let's fly this one together."
How does the girl feel at the end?|Happy.|Angry.|Tired.|"Now the girl is laughing."`,
talk: ['Do you fly kites in August?', 'What do you share with your friends?']});
C.lee('A1', 'Hummingbirds', 'Artículo corto', 'N', `
Look! What is that small green bird? It's a hummingbird.

Hummingbirds are very small, but they are very strong. They can fly up, down and backwards! Other birds can't do that.

They drink nectar from flowers. They need a lot of food because their hearts beat very fast.

Hummingbirds only live in the Americas. There are more than one hundred and fifty kinds in Colombia. Some live in hot forests and some live high in the cold mountains.

Do you want to see one? Put red flowers in your garden or near your window. Then wait and be quiet.`, {
gl: 'hummingbird=colibrí; backwards=hacia atrás; heart=corazón; beat=latir',
q: `What can hummingbirds do?|Fly backwards.|Swim.|Sing in English.|"They can fly up, down and backwards!"
What do they drink?|Nectar.|Milk.|Coffee.|"They drink nectar from flowers."
Where do hummingbirds live?|Only in the Americas.|In all countries.|Only in Colombia.|"only live in the Americas".
What colour flowers can you use?|Red.|White.|Black.|"Put red flowers in your garden."`,
talk: ['What birds can you see near your house?', 'What is your favourite animal? What can it do?']});
C.lee('A2', 'Lost in the market', 'Relato', 'S', `
Last Saturday I went to the market with my grandmother. She wanted to buy fruit for a big family lunch. There were hundreds of people and everybody was shouting.

I stopped for a moment to look at some old records. When I looked up, my grandmother wasn't there. I felt nervous, because my phone was in her bag!

I walked past the fruit, the fish and the flowers, but I couldn't see her. Then I had an idea. My grandmother never leaves the market without a cup of coffee.

I ran to the little café near the entrance. There she was, with two cups of coffee on the table.

"You're late," she said, and smiled. "Yours is getting cold."

I asked her, "Were you worried?"

"No," she said. "When you get lost, don't run in circles. Go to the place where people know you."

I still remember those words.`, {
gl: 'record=disco de vinilo; shout=gritar; get lost=perderse; entrance=entrada',
q: `Why did they go to the market?|To buy fruit.|To buy records.|To meet the family.|"She wanted to buy fruit."
Why couldn't he call his grandmother?|She had his phone.|He forgot her number.|There was too much noise.|"my phone was in her bag".
Where did he find her?|In the café.|Next to the fish.|At home.|"There she was, with two cups of coffee."
What did his grandmother expect?|That he would come to the café.|That he would go home.|That he would call the police.|Tenía dos tazas servidas: lo estaba esperando.
What is her advice?|Go to a place where people know you.|Always run quickly.|Never go to markets.|"Go to the place where people know you."`,
talk: ['Have you ever got lost? What did you do?', 'What advice do your grandparents give you?']});
C.lee('A2', 'An email from Accra', 'Correo', 'A', `
Hi Valentina,

How are you? I'm back in Accra for the holidays. It's thirty-two degrees and I'm writing this under a mango tree.

Yesterday we went to my uncle's wedding. There were three hundred guests! In Ghana, weddings are very colourful. The women wore bright dresses and everybody danced until midnight. My feet still hurt.

I showed your photos of Salento to my cousins. They couldn't believe that the palm trees were so tall. My aunt wants to know how to make arepas, so please send me your recipe.

Next week I'm going to visit Cape Coast with my school friends. There's an old castle there with a very sad history. Thousands of people were kept there before ships took them across the Atlantic. My teacher says that we must remember it, so I want to see it.

What are you doing in the holidays? Write soon!

Love,
Ama`, {
gl: 'wedding=boda; guest=invitado; recipe=receta; castle=castillo; were kept=fueron retenidas',
q: `Where is Ama when she writes?|Under a tree.|At a wedding.|On a plane.|"I'm writing this under a mango tree."
What surprised her cousins?|The height of the palm trees.|The price of arepas.|The number of guests.|"They couldn't believe that the palm trees were so tall."
What does her aunt want?|A recipe.|A photo.|A dress.|"My aunt wants to know how to make arepas."
Why does Ama want to go to Cape Coast?|To learn about its history.|To swim with friends.|To go to another wedding.|"we must remember it, so I want to see it".
What does Ama ask Valentina to do?|Write soon.|Visit Ghana.|Call her uncle.|"Write soon!"`,
talk: ['What do people wear and eat at weddings in your region?', 'Write a short reply to Ama.']});
C.lee('A2', 'The river of five colours', 'Artículo', 'N', `
Some people call it the most beautiful river in the world. Its name is Caño Cristales, and it is in La Macarena, in the department of Meta.

For most of the year it looks like a normal river. But between June and November something amazing happens. The water becomes red, yellow, green, blue and black.

The secret is a small plant that lives under the water. Its colour changes with the sun and with the level of the river. When there is enough light, it becomes bright red. The yellow is the sand, and the black is the shadow of the rocks.

The plant is delicate, so visitors must follow some rules. You can't use sun cream or insect spray before you swim, because the chemicals can damage the plant. You have to go with a local guide, and the number of visitors every day is limited.

It is easier to visit now than it was thirty years ago, but it is still a wild place. The best thing to take with you is respect.`, {
gl: 'shadow=sombra; sand=arena; level=nivel; delicate=delicado; damage=dañar',
q: `When can you see the colours?|From June to November.|All year.|Only in January.|"between June and November".
What makes the river red?|A plant.|The rocks.|The sand.|"a small plant that lives under the water".
Why can't you use sun cream?|It can damage the plant.|It's too expensive.|The sun isn't strong.|"the chemicals can damage the plant".
Who must you go with?|A local guide.|Your family.|A scientist.|"You have to go with a local guide."
What does the writer think is most important?|To respect the place.|To take photos.|To go quickly.|"The best thing to take with you is respect."`,
talk: ['What natural place in Colombia would you like to visit?', 'What rules should visitors follow in a natural park?']});
C.lee('A2', 'Anansi and the pot of wisdom', 'Cuento tradicional de Ghana', 'A', `
Long ago, Anansi the spider had all the wisdom in the world. He kept it in a big pot, because he didn't want to share it with anybody.

"I'm going to hide it at the top of a tall tree," he thought.

He tied the pot in front of his stomach and started to climb. But the pot was too big. His legs couldn't reach the tree, and he fell again and again.

His young son was watching him.

"Father," he said, "why don't you tie the pot to your back? Then you can use all your legs."

Anansi tried it, and it was much easier. He reached the top quickly. But then he became angry.

"I have all the wisdom in the world," he thought, "and a small child knew something that I didn't know!"

He threw the pot down and it broke. A strong rain took the wisdom to the river, the river took it to the sea, and the sea took it to every country.

That is why nobody has all the wisdom, but everybody has a little.`, {
gl: 'spider=araña; wisdom=sabiduría; pot=olla, vasija; tie=amarrar; reach=alcanzar; throw=lanzar',
q: `Why did Anansi hide the pot?|He didn't want to share.|He was afraid of the rain.|His son broke it.|"he didn't want to share it with anybody".
Why did he fall?|The pot was in front of him.|The tree was wet.|His son pushed him.|"His legs couldn't reach the tree."
What did his son suggest?|To put the pot on his back.|To ask for help.|To leave the pot at home.|"why don't you tie the pot to your back?"
Why was Anansi angry?|A child knew more than him.|The pot was empty.|It started to rain.|"a small child knew something that I didn't know!"
What does the story teach?|Everyone knows something.|Children shouldn't speak.|Trees are dangerous.|"nobody has all the wisdom, but everybody has a little".`,
talk: ['Do you know a traditional story from your region?', 'What have you learned from someone younger than you?']});
C.lee('A2', 'How to stay safe on a bike', 'Instrucciones', 'S', `
Cycling is cheap, healthy and fun. It is also safer when you follow some simple rules.

First, check your bike. Are the tyres hard? Do the brakes work? You should do this every week.

Second, be visible. Wear bright clothes and use lights at night: a white light in front and a red light behind.

Third, wear a helmet and close it well. An open helmet doesn't protect you.

Fourth, behave like a vehicle. You must stop at red lights, and you mustn't ride on the pavement when there are people walking. Use your arm to show where you are going to turn.

Fifth, keep both ears free. If you listen to music, you won't hear the cars.

Finally, look at the drivers' eyes. If a driver doesn't look at you, he probably hasn't seen you. Slow down and wait. It is better to arrive five minutes late than never to arrive.`, {
gl: 'tyre=llanta; brake=freno; behind=detrás; pavement=andén, acera; slow down=reducir la velocidad',
q: `How often should you check your bike?|Once a week.|Once a year.|Every night.|"You should do this every week."
What colour is the light behind?|Red.|White.|Yellow.|"a red light behind".
Why shouldn't you listen to music?|You can't hear the cars.|It's bad for your ears.|It uses the battery.|"you won't hear the cars".
What does "behave like a vehicle" mean here?|Follow the traffic rules.|Go very fast.|Make a lot of noise.|Sigue el ejemplo: parar en rojo, no ir por el andén.
What should you do if a driver doesn't look at you?|Slow down and wait.|Shout.|Go first.|"Slow down and wait."`,
talk: ['Is it safe to cycle in your town?', 'Write three rules for motorcyclists.']});
C.lee('A2', 'The girl who fixed radios', 'Relato', 'K', `
When Diana was nine, her grandfather's radio stopped working. He was sad, because he listened to the news every morning at five.

"Throw it away," said her brother. "It's older than you."

But Diana took it to her room and opened it with a kitchen knife. Inside there were wires, dust and one dead insect. She cleaned everything carefully, moved a wire that was loose and turned it on. Nothing happened. She tried again the next day, and the next.

On the fourth day the radio said, "Good morning, Boyacá!" Her grandfather cried.

Soon the neighbours began to bring her their radios, fans and clocks. She didn't always know how to repair them, so she borrowed books from the school library. She never asked for money, but people gave her eggs, cheese and, once, a small dog.

Today Diana is an engineer. She works with satellites. On her desk, next to two big computers, there is an old brown radio. It still works.`, {
gl: 'throw away=botar; wire=cable; dust=polvo; loose=suelto; fan=ventilador; borrow=pedir prestado',
q: `Why was the grandfather sad?|His radio didn't work.|His dog was ill.|Diana was away.|"her grandfather's radio stopped working".
How long did it take to repair the radio?|Four days.|One hour.|A year.|"On the fourth day the radio said..."
How did she learn more?|With library books.|With her brother.|At university only.|"she borrowed books from the school library".
What did people give her?|Food and a dog.|A lot of money.|Computers.|"eggs, cheese and, once, a small dog".
What does the radio on her desk show?|She remembers where she started.|She can't use computers.|She sells radios.|Conserva el radio que arregló de niña.`,
talk: ['Can you repair anything?', 'What did you like doing when you were nine?']});
C.lee('A2', 'Two reviews of a restaurant', 'Reseñas', 'P', `
LA ABUELA RESTAURANT

Review one, by Camila. Five stars. We went for my mother's birthday and we loved it. The soup was the best I've ever eaten, and the waiters sang for my mum! It isn't the cheapest place in town, but the plates are enormous. We took half of the food home. Book a table, because it gets very busy on Sundays.

Review two, by Andrés. Two stars. The food was good, but we waited an hour and ten minutes for it. The music was too loud, so we couldn't talk. When I asked for the bill, they forgot me twice. I think there weren't enough waiters. Perhaps it is better during the week. I'd like to give it another chance, but not on a Sunday.

Reply from the restaurant. Thank you both! Andrés, we are very sorry. We now have two new waiters and quieter music. Your next coffee is free.`, {
gl: 'waiter=mesero; enormous=enorme; book=reservar; bill=cuenta; chance=oportunidad',
q: `Why did Camila go to the restaurant?|To celebrate a birthday.|To eat alone.|To listen to music.|"for my mother's birthday".
What do both people like?|The food.|The music.|The service.|A los dos les gustó la comida.
What was Andrés's main problem?|The slow service.|The price.|The soup.|"we waited an hour and ten minutes".
What advice do both reviews give, more or less?|Be careful with Sundays.|Never go there.|Take your own food.|Camila: lleno los domingos. Andrés: no volvería un domingo.
What did the restaurant change?|It has more waiters.|It has lower prices.|It closes on Sundays.|"We now have two new waiters".`,
talk: ['Write a review of a place where you have eaten.', 'What is more important for you: the food, the price or the service?']});
})(window.CEIBA);
