/* Saray · visitas de la ceiba. El néctar no se gasta ni se pierde: cada cantidad trae siempre al mismo animal.
   id | néctar | nombre en español | nombre en inglés | dato en inglés | traducción */
window.CEIBA.VISITAS.push(...`
mariposa|150|Mariposa morfo azul|Blue morpho|The blue morpho's wings are blue on one side and brown on the other.|Las alas de la morfo son azules por un lado y cafés por el otro.
rana|400|Rana dorada venenosa|Golden poison frog|This tiny frog lives only on the Pacific coast of Colombia. It's beautiful, but don't touch it!|Esta rana diminuta vive solo en la costa pacífica de Colombia. Es hermosa, ¡pero no la toques!
ardilla|800|Ardilla de cola roja|Red-tailed squirrel|Red-tailed squirrels hide nuts and seeds, so they help new trees to grow.|Las ardillas de cola roja esconden nueces y semillas, así que ayudan a que nazcan árboles nuevos.
iguana|1400|Iguana verde|Green iguana|Green iguanas love lying in the sun on high branches.|A las iguanas verdes les encanta echarse al sol en las ramas altas.
perezoso|2200|Perezoso|Sloth|A sloth comes down from its tree only about once a week.|El perezoso baja de su árbol solo una vez por semana, más o menos.
titi|3500|Tití cabeciblanco|Cotton-top tamarin|Cotton-top tamarins live only in the north of Colombia, and they are in danger of extinction.|Los titíes cabeciblancos viven solo en el norte de Colombia y están en peligro de extinción.
oso|5500|Oso de anteojos|Spectacled bear|The spectacled bear is the only bear that lives in South America.|El oso de anteojos es el único oso que vive en Suramérica.
jaguar|8000|Jaguar|Jaguar|The jaguar, the largest cat in the Americas, is an excellent swimmer.|El jaguar, el felino más grande de América, es un excelente nadador.
`.trim().split('\n').map(l => { const [id, n, es, name, en, tr] = l.split('|'); return {id, n: +n, es, name, en, tr}; }));
