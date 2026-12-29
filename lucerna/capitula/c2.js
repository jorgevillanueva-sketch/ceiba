/* Lucerna · Capitulum II «Familia» · Gradus I · contenido original (método natural). */
(function (L) {
  const STORY = [
    {w:'N', la:'Ecce familia Lūciī!', es:'¡Mira la familia de Lucio!', pic:'familia', gl:['familia = pater + māter + līberī']},
    {w:'N', la:'Lūcius pater est; Flāvia māter est.', es:'Lucio es el padre; Flavia es la madre.', pic:'familia', gl:['pater ↔ māter']},
    {w:'N', la:'Titus fīlius Lūciī est. Tullia fīlia Lūciī est.', es:'Tito es hijo de Lucio. Tulia es hija de Lucio.', pic:'puer', gl:['fīlius ↔ fīlia', 'Lūcius → fīlius Lūciī']},
    {w:'N', la:'Titus frāter Tulliae est, et Tullia soror Titī est.', es:'Tito es hermano de Tulia, y Tulia es hermana de Tito.', pic:'familia', gl:['frāter ↔ soror', 'Tullia → frāter Tulliae']},
    {w:'N', la:'Pompōnia avia est: Pompōnia māter Flāviae est.', es:'Pomponia es la abuela: Pomponia es la madre de Flavia.', pic:'avia', gl:['avia = māter mātris', 'avus ↔ avia']},
    {w:'A', la:'Ego avia Titī et Tulliae sum. Titus nepōs meus est, Tullia neptis mea est.', es:'Yo soy la abuela de Tito y de Tulia. Tito es mi nieto, Tulia es mi nieta.', pic:'avia', gl:['nepōs ↔ neptis', 'meus, mea: ☞ ego']},
    {w:'N', la:'Mārcus frāter Lūciī est. Mārcus patruus līberōrum est.', es:'Marco es hermano de Lucio. Marco es el tío paterno de los niños.', pic:'miles', gl:['patruus = frāter patris', 'līberī → patruus līberōrum']},
    {w:'N', la:'Mārcus nōn in Ēmeritā est: Mārcus mīles Rōmānus est.', es:'Marco no está en Emerita: Marco es un soldado romano.', pic:'miles', gl:['mīles ⚔']},
    {w:'N', la:'In familiā Rōmānā sunt quoque servī et ancillae.', es:'En una familia romana hay también esclavos y esclavas.', pic:'domus', gl:['servus ↔ dominus', 'ancilla ↔ domina']},
    {w:'S', la:'Ego Syra sum, ancilla Flāviae. Flāvia domina mea est.', es:'Yo soy Sira, esclava de Flavia. Flavia es mi señora.', pic:'femina', gl:['domina: Flāvia', 'mea: ☞ ego (Syra)']},
    {w:'N', la:'Ecce taberna Lūciī! In tabernā multae lucernae sunt.', es:'¡Mira la tienda de Lucio! En la tienda hay muchas lámparas.', pic:'lucerna', gl:['taberna: ibi lucernae Lūciī sunt']},
    {w:'U', la:'Quot lucernae sunt?', es:'¿Cuántas lámparas hay?', pic:'lucerna', gl:['quot? — ūna, duae, trēs…']},
    {w:'T', la:'Ūna, duae, trēs, quattuor, quīnque, sex, septem, octō, novem, decem! Decem lucernae sunt.', es:'¡Una, dos, tres, cuatro, cinco, seis, siete, ocho, nueve, diez! Hay diez lámparas.', pic:'lucerna', gl:['I II III IV V VI VII VIII IX X']},
    {w:'C', la:'Cuius lucernae sunt?', es:'¿De quién son las lámparas?', pic:'paed', gl:['cuius? — Lūciī, Flāviae']},
    {w:'L', la:'Lucernae meae sunt: ego figulus sum. Sed ūna lucerna Tulliae est.', es:'Las lámparas son mías: yo soy el alfarero. Pero una lámpara es de Tulia.', pic:'vir', gl:['sed ≈ «at»']},
    {w:'U', la:'Mea lucerna! Lucerna mea parva et pulchra est.', es:'¡Mi lámpara! Mi lámpara es pequeña y bonita.', pic:'lucerna', gl:['pulcher, pulchra ≈ bella']}
  ];

  const VOCAB = {
    familia:{la:'familia, -ae f.', def:'pater, māter, līberī, servī', es:'familia (con los esclavos de la casa)', pic:'familia', rad:'familia, familiar'},
    pater:{la:'pater, patris m.', def:'pater ↔ māter', es:'padre', pic:'vir', rad:'padre, paterno, patria, patrimonio'},
    mater:{la:'māter, mātris f.', def:'māter ↔ pater', es:'madre', pic:'femina', rad:'madre, materno, matriz, matrimonio'},
    filius:{la:'fīlius, -iī m.', def:'fīlius ↔ fīlia', es:'hijo', pic:'puer', rad:'hijo, filial, filiación'},
    filia:{la:'fīlia, -ae f.', def:'fīlia ↔ fīlius', es:'hija', pic:'puella', rad:'hija'},
    frater:{la:'frāter, frātris m.', def:'frāter ↔ soror', es:'hermano', pic:'puer', rad:'fraterno, fraternidad, fraile'},
    soror:{la:'soror, sorōris f.', def:'soror ↔ frāter', es:'hermana', pic:'puella', rad:'sororidad, sor (monja)'},
    avia:{la:'avia, -ae f.', def:'māter mātris aut patris', es:'abuela', pic:'avia', rad:'abuela (de *aviola)'},
    avus:{la:'avus, -ī m.', def:'avus ↔ avia', es:'abuelo', pic:'vir', rad:'abuelo (de *aviolus), atavismo'},
    nepos:{la:'nepōs, nepōtis m.', def:'fīlius fīliī aut fīliae', es:'nieto', pic:'puer', rad:'nieto, nepotismo'},
    neptis:{la:'neptis, neptis f.', def:'nepōs ↔ neptis', es:'nieta', pic:'puella', rad:'nieta'},
    meus:{la:'meus, -a, -um', def:'meus ☞ ego', es:'mío, mi', f:'mi', rad:'mío, mi'},
    tuus:{la:'tuus, -a, -um', def:'tuus ☞ tū', es:'tuyo, tu', rad:'tuyo, tu'},
    marcus:{la:'Mārcus, -ī m.', def:'frāter Lūciī, mīles', es:'Marco', pic:'miles'},
    patruus:{la:'patruus, -ī m.', def:'frāter patris', es:'tío (hermano del padre)', pic:'miles', rad:'patrón (por cruce con patronus)'},
    miles:{la:'mīles, mīlitis m.', def:'Mārcus mīles est ⚔', es:'soldado', pic:'miles', rad:'militar, milicia'},
    servus:{la:'servus, -ī m.', def:'servus ↔ dominus', es:'esclavo', pic:'vir', rad:'siervo, servir, servil'},
    ancilla:{la:'ancilla, -ae f.', def:'Syra ancilla est', es:'esclava, sirvienta', pic:'femina', rad:'ancilar'},
    dominus:{la:'dominus, -ī m.', def:'dominus ↔ servus', es:'señor, amo', pic:'vir', rad:'dueño, don, dominio, domingo'},
    domina:{la:'domina, -ae f.', def:'Flāvia domina Syrae est', es:'señora, ama', pic:'femina', rad:'dueña, doña'},
    syra:{la:'Syra, -ae f.', def:'ancilla Flāviae', es:'Sira (nombre de la esclava)', pic:'femina'},
    pomponia:{la:'Pompōnia, -ae f.', def:'avia Titī et Tulliae', es:'Pomponia', pic:'avia'},
    taberna:{la:'taberna, -ae f.', def:'ibi lucernae Lūciī sunt', es:'tienda, taller', pic:'lucerna', rad:'taberna'},
    quot:{la:'quot?', def:'quot? — ūnus, duo, trēs…', es:'¿cuántos?', rad:'cuota, cotidiano'},
    cuius:{la:'cuius?', def:'cuius? — Lūciī, Flāviae', es:'¿de quién?'},
    unus:{la:'ūnus, -a, -um', def:'I', es:'uno', f:'unius uni', rad:'uno, unidad, unión'},
    duo:{la:'duo, duae, duo', def:'II', es:'dos', f:'duo duae duorum duarum duobus duabus duos duas', rad:'dos, dúo, dual'},
    tres:{la:'trēs, tria', def:'III', es:'tres', f:'tres tria trium tribus', rad:'tres, trío, trinidad'},
    quattuor:{la:'quattuor', def:'IV', es:'cuatro', rad:'cuatro, cuarteto'},
    quinque:{la:'quīnque', def:'V', es:'cinco', rad:'cinco, quinquenio'},
    sex:{la:'sex', def:'VI', es:'seis', rad:'seis, sexto, sexenio'},
    septem:{la:'septem', def:'VII', es:'siete', rad:'siete, septiembre'},
    octo:{la:'octō', def:'VIII', es:'ocho', rad:'ocho, octubre, octavo'},
    novem:{la:'novem', def:'IX', es:'nueve', rad:'nueve, noviembre, novena'},
    decem:{la:'decem', def:'X', es:'diez', rad:'diez, diciembre, década, decimal'},
    cum:{la:'cum (+ abl.)', def:'Titus cum Ferōce: Titus et Ferōx', es:'con', rad:'con'},
    sed:{la:'sed', def:'nōn parvus sed magnus', es:'pero, sino'},
    quoque:{la:'quoque', def:'Titus puer est; Mārcus quoque vir est', es:'también'},
    pulcher:{la:'pulcher, pulchra, pulchrum', def:'pulcher ≈ bellus', es:'hermoso, bonito', pic:'lucerna', rad:'pulcro, pulcritud'},
    germanus:{la:'germānus, -a, -um', def:'frāter germānus: eōdem patre, eādem mātre', es:'hermano carnal (de padre y madre)', rad:'hermano, hermana'},
    historia:{la:'historia, -ae f.', def:'rēs gestae et narrātae', es:'historia', rad:'historia, historiador'},
    testis:{la:'testis, testis m./f.', def:'quī vīdit et dīcit', es:'testigo', rad:'testigo, testimonio, testificar'},
    tempus:{la:'tempus, temporis n.', def:'hōra, diēs, annus', es:'tiempo', rad:'tiempo, temporal, contemporáneo'},
    lux:{la:'lūx, lūcis f.', def:'lūx ↔ nox', es:'luz', pic:'lucerna', rad:'luz, lucir, lúcido'},
    veritas:{la:'vēritās, vēritātis f.', def:'quod vērum est', es:'verdad', rad:'verdad, veracidad'},
    vita:{la:'vīta, -ae f.', def:'vīta ↔ mors', es:'vida', rad:'vida, vital, vitamina'},
    memoria:{la:'memoria, -ae f.', def:'memoria rēs praeteritās tenet', es:'memoria, recuerdo', rad:'memoria, memorizar'},
    magistra:{la:'magistra, -ae f.', def:'magister ↔ magistra', es:'maestra', pic:'femina', rad:'maestra, magistral'},
    nuntia:{la:'nūntia, -ae f.', def:'quae nūntiat', es:'mensajera', rad:'nuncio, anunciar'},
    vetustas:{la:'vetustās, vetustātis f.', def:'tempus antīquum', es:'antigüedad', rad:'vetusto'},
    vero:{la:'vērō', def:'certē', es:'en verdad, por cierto'}
  };

  const LESSON = [
    {t:'story', step:0, note:['Un árbol familiar en latín','El episodio presenta a la familia completa de Lucio. El genitivo aparece muchas veces antes de explicarse (fīlius Lūciī, frāter Tulliae): el oído se acostumbra primero y la regla llega después.']},
    {t:'mc', step:1, kick:'Intellege · responde en latín', q:'Quis est Pompōnia?', o:['Pompōnia avia Titī et Tulliae est.','Pompōnia soror Titī est.','Pompōnia ancilla Flāviae est.'], a:0, ex:'«Pompōnia avia est: Pompōnia māter Flāviae est.» Es la madre de la madre: la abuela.', note:['Preguntas en latín','La respuesta correcta repite estructuras del texto. Al elegirla, el estudiante vuelve a leer en latín con un propósito.']},
    {t:'mc', step:1, listen:1, kick:'Intellege · escucha', q:'Estne Syra fīlia Flāviae?', o:['Minimē! Syra ancilla Flāviae est.','Itā, Syra fīlia Flāviae est.'], a:0, ex:'Syra dice: «Ego Syra sum, ancilla Flāviae.» La hija de Flavia es Tullia.', note:['La familia romana','La familia romana incluía a los esclavos de la casa: la palabra famulus significaba «esclavo doméstico». Es un buen momento para hablar de la dignidad humana y de cómo cambió el derecho.']},
    {t:'mc', step:1, kick:'Intellege', q:'Quot līberī in familiā Lūciī sunt?', o:['Duo līberī: Titus et Tullia.','Trēs līberī: Titus, Tullia et Syra.','Quattuor līberī: Titus, Tullia, Mārcus, Nīciās.'], a:0, ex:'Titus y Tullia son dos: duo. Las diez son las lámparas de la tienda.', note:['Números en contexto','Los números se aprenden contando cosas del relato, no en una lista suelta.']},
    {t:'mc', step:1, kick:'Intellege', q:'Ubi est Mārcus?', o:['Mārcus nōn in Ēmeritā est: mīles est.','Mārcus in tabernā est.','Mārcus in viā cum Ferōce est.'], a:0, ex:'«Mārcus nōn in Ēmeritā est: Mārcus mīles Rōmānus est.» Lo volveremos a ver en el Capítulo IX, en la Legio VII Gemina.', note:['Anticipar la trama','Marco, el tío soldado, reaparece en el Gradus II. Presentarlo ahora crea curiosidad narrativa.']},
    {t:'grammar', step:2, kick:'Invenī · descubre la regla', q:'Compara las columnas. ¿Qué indica la nueva terminación?', ex2:[['Tulli<b>a</b> puella est.','Titus frāter Tulli<b>ae</b> est.'],['Lūci<b>us</b> figulus est.','Titus fīlius Lūci<b>ī</b> est.'],['līber<b>ī</b> sunt.','Mārcus patruus līber<b>ōrum</b> est.']], o:['Indica de quién es algo: «de Tulia», «de Lucio», «de los niños».','Indica dónde está alguien: «en Tulia», «en Lucio», «en los niños».','Indica que hay más de uno: «las Tulias», «los Lucios», «los niños».'], a:0, ex:'Es el genitivo: el caso del «de» que expresa pertenencia o relación. El español usa la preposición «de»; el latín cambia la terminación.', note:['Descubrir un caso','Este es el primer caso nuevo después del nominativo. Lo importante es la función (pertenencia), no el nombre técnico, que se da al final.']},
    {t:'rule', r:0, step:2, note:['El genitivo','Nombrar el caso después de entender su función evita que la gramática se vuelva una lista de etiquetas vacías.']},
    {t:'cloze', step:3, kick:'Exercē · terminaciones', text:'Titus fīlius Flāvi___ est.', o:['ae','a','ī'], a:0, ex:'Flāvia, Flāvi-ae: «hijo de Flavia».', note:['Primera declinación','Las palabras en -a (Flāvia, Tullia, fīlia) hacen el genitivo en -ae, que suena «ai».']},
    {t:'cloze', step:3, kick:'Exercē · terminaciones', text:'Tullia soror Tit___ est.', o:['ī','us','ae'], a:0, ex:'Titus, Tit-ī: «hermana de Tito».', note:['Segunda declinación','Las palabras en -us hacen el genitivo en -ī, igual que su plural. El contexto dice cuál es.']},
    {t:'cloze', step:3, kick:'Exercē · terminaciones', text:'Syra ancilla domin___ est.', o:['ae','a','us'], a:0, ex:'Domina, domin-ae: «esclava de la señora».', note:['Leer la frase entera','El sujeto ya está (Syra ancilla); lo que falta es «de quién».']},
    {t:'cloze', step:3, kick:'Exercē · terminaciones', text:'Lūcius pater līber___ est.', o:['ōrum','ī','ārum'], a:0, ex:'Līberī es plural masculino: līber-ōrum, «de los hijos». El femenino sería -ārum: fīli-ārum.', note:['Genitivo plural','-ōrum y -ārum siguen vivos en palabras cultas: «quórum» (de los cuales).']},
    {t:'pairs', step:3, kick:'Exercē · verba', q:'Une cada pariente con su pareja.', pairs:[['pater','māter'],['frāter','soror'],['fīlius','fīlia'],['avus','avia']], note:['Vocabulario en pares','Las parejas de opuestos organizan el léxico familiar en latín.']},
    {t:'pairs', step:3, kick:'Exercē · numerī', q:'Une cada número con su cifra romana.', pairs:[['ūnus','I'],['quattuor','IV'],['septem','VII'],['decem','X']], note:['Numerales romanos','Las cifras romanas siguen vivas en relojes, siglos y capítulos. IV es «uno antes de cinco».']},
    {t:'mc', step:3, kick:'Exercē · numerī', q:'Trēs et quattuor sunt…', lat:1, o:['septem','sex','octō'], a:0, ex:'III + IV = VII, septem. De septem viene septiembre: era el séptimo mes del año romano, que empezaba en marzo.', note:['Cálculo en latín','Usar los números para operar obliga a recuperarlos de memoria.']},
    {t:'build', step:3, kick:'Exercē · respōnsa', q:'Cuius fīlia est Tullia?', words:['Tullia','fīlia','Lūciī','est','Lūcius','sunt'], ans:['Tullia','fīlia','Lūciī','est'], ex:'Tullia fīlia Lūciī est. Lūcius (nominativo) no sirve: hace falta «de Lucio», Lūciī.', note:['Distractor de caso','El distractor Lūcius obliga a elegir el caso correcto, no solo la palabra.']},
    {t:'build', step:3, kick:'Exercē · respōnsa', q:'Quis est Mārcus?', words:['Mārcus','patruus','līberōrum','est','līberī','soror'], ans:['Mārcus','patruus','līberōrum','est'], ex:'Mārcus patruus līberōrum est: «tío de los niños».', note:['Genitivo plural en producción','Producir la forma -ōrum fija mejor que solo reconocerla.']},
    {t:'talk', w:'A', step:4, note:['Conversar con la avia','La abuela Pomponia pregunta por la familia. Responder en voz alta practica el genitivo con sentido.'], turns:[
      {c:'Salvē! Ego Pompōnia sum, avia Titī.', es:'¡Hola! Soy Pomponia, la abuela de Tito.', o:['Salvē, Pompōnia!','Valē, Pompōnia!'], a:0, ex:'Al llegar se dice salvē.'},
      {c:'Cuius fīlia est Tullia?', es:'¿De quién es hija Tulia?', o:['Tullia fīlia Lūciī et Flāviae est.','Tullia soror Pompōniae est.'], a:0, ex:'Tulia es hija de Lucio y de Flavia; Pomponia es su abuela.'},
      {c:'Quot lucernae in tabernā sunt?', es:'¿Cuántas lámparas hay en la tienda?', o:['Decem lucernae sunt.','Ūna lucerna est.'], a:0, ex:'Tito contó diez: decem.'},
      {c:'Optimē! Valē!', es:'¡Muy bien! ¡Adiós!', o:['Valē, Pompōnia!'], a:0, ex:'Valē para despedirse.'}
    ]},
    {t:'pics', step:5, kick:'Repete · tesserae', note:['Repaso con imágenes','Las palabras del capítulo anterior vuelven mezcladas con las nuevas: el repaso intercalado mejora la retención.'], items:[['avia',['avia','puella','neptis']],['familia',['familia','taberna','urbs']],['miles',['miles','vir','puer']],['lucerna',['lucerna','taberna','pons']]]},
    {t:'mc', step:6, kick:'Cōgitā · rādīcēs', q:'«Hermano» no viene de frāter. ¿De qué palabra latina viene?', o:['germānus','frāter','soror'], a:0, ex:'Frāter germānus era el hermano de padre y madre. En la Península el adjetivo se quedó solo y dio «hermano». De frāter salieron cultismos (fraterno) y fraile, a través del occitano fraire.', note:['Historia de las palabras','No toda palabra española sale de la más obvia. La etimología pide pruebas, no parecidos.']},
    {t:'mc', step:6, kick:'Cōgitā · rādīcēs', q:'«Abuelo» viene de avus, pero a través de una forma cariñosa del latín hablado. ¿Cuál?', o:['*aviolus, «abuelito»','avis, «ave»','ovum, «huevo»'], a:0, ex:'El latín hablado prefería diminutivos afectuosos: *aviolus › abuelo, *aviola › abuela. El asterisco marca una forma reconstruida, que no aparece escrita.', note:['Diminutivos del latín vulgar','También auricula (orejita) › oreja y genuculum › hinojo, «rodilla». El asterisco es una convención de la lingüística histórica.']},
    {t:'sent', step:6, note:['Sententia antiqua','Cicerón llama a la historia «maestra de la vida». La frase está llena de genitivos y sirve para preguntar en Filosofía para qué sirve recordar el pasado.']},
    {t:'cando', step:6, note:['Autoevaluación','Los enunciados dicen qué se espera al terminar: si alguno no se cumple, el docente sabe qué repasar.']}
  ];

  const RULES = [
    {title:'El genitivo: «de quién»', rows:[['','nominativo','genitivo','significado'],['1.ª (-a) sg.','Tullia','Tulliae','de Tulia'],['1.ª (-a) pl.','fīliae','fīliārum','de las hijas'],['2.ª (-us) sg.','Lūcius, Titus','Lūciī, Titī','de Lucio, de Tito'],['2.ª (-us) pl.','līberī','līberōrum','de los hijos'],['3.ª','pater, māter','patris, mātris','del padre, de la madre']],
      es:['El genitivo dice de quién es algo o con quién está relacionado: fīlius Lūciī, «hijo de Lucio».','El español usa la preposición «de»; el latín, la terminación.','El genitivo suele ir junto a la palabra que completa, antes o después: Lūciī taberna o taberna Lūciī.','En los diccionarios, cada sustantivo trae su genitivo: pater, patris. Así sabes cómo se declina.']},
    {title:'Numerī I–X', rows:[['cifra','latín','queda en español'],['I','ūnus, ūna, ūnum','uno, unidad'],['II','duo, duae, duo','dos, dúo'],['III','trēs, tria','tres, trío'],['IV','quattuor','cuatro'],['V','quīnque','cinco, quinquenio'],['VI','sex','seis'],['VII','septem','siete, septiembre'],['VIII','octō','ocho, octubre'],['IX','novem','nueve, noviembre'],['X','decem','diez, diciembre']],
      es:['Solo ūnus, duo y trēs cambian de forma; del 4 al 10 no cambian.','Septiembre, octubre, noviembre y diciembre eran los meses 7.º a 10.º cuando el año empezaba en marzo.']}
  ];
  const SENT = {la:'Historia vērō testis temporum, lūx vēritātis, vīta memoriae, magistra vītae, nūntia vetustātis.', es:'La historia es testigo de los tiempos, luz de la verdad, vida de la memoria, maestra de la vida, mensajera de la antigüedad.', src:'Cicerón, De oratore II, 36 (55 a. C.)', know:['historia','lux','magistra'], ask:'Cuenta los genitivos: hay cinco. ¿Por qué Cicerón llama a la historia «maestra de la vida»? ¿Qué te enseña a ti la historia de tu familia?'};
  const CANDO = ['Ya puedo presentar a mi familia en latín (pater, māter, frāter, soror).','Ya uso el genitivo para decir de quién es algo (fīlius Lūciī).','Ya cuento del 1 al 10 y leo cifras romanas.','Ya pregunto cuius? y quot?'];
  const MOSAIC = ['familia','pater','mater','filius','filia','frater','soror','avia','avus','nepos','neptis','meus','patruus','miles','servus','ancilla','dominus','domina','taberna','quot','cuius','unus','duo','tres','decem','pulcher'];

  L.addChapter({key:'c2', order:2, gradus:1, n:'II', title:'Familia', desc:'La familia de Lucio, la abuela Pompōnia y el tío soldado. Genitivo y números del 1 al 10.',
    story:STORY, vocab:VOCAB, lesson:LESSON, rules:RULES, sent:SENT, cando:CANDO, mosaic:MOSAIC,
    end:'Ya sabes decir de quién es cada cosa. En el Capítulo III entrarás en la casa de Lucio y aprenderás el acusativo: Titus Ferōcem videt.'});
})(window.LUCERNA);
