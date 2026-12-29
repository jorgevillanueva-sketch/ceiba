/* Lucerna · Capitulum XVIII «Nāvis» · Gradus III.
   Imperfecto de subjuntivo, consecutio temporum y oraciones consecutivas (tam… ut).
   Fuente verificada (PerseusDL): Cicerón, Cato Maior dē senectūte 24. */
(function (L) {
  const STORY = [
    {w:'N', la:'Lucernae parātae erant. Lūcius, Titus et Nīciās Hispalim iērunt, ut ibi nāvem cōnscenderent.', es:'Las lámparas estaban listas. Lucio, Tito y Nicias fueron a Hispalis para subir allí a una nave.', pic:'navis', gl:['Hispalis, -is: urbs ad Baetim flūmen', 'ut cōnscenderent: para embarcar']},
    {w:'N', la:'Nauta eīs dīxit: «Cōnscendite celeriter, nē ventus secundus abeat!»', es:'El marinero les dijo: «¡Suban rápido, para que no se vaya el viento favorable!»', pic:'navis', gl:['ventus secundus: ventus quī nāvem adiuvat']},
    {w:'N', la:'Prīmō mare tam tranquillum erat ut Titus in puppī dormīret.', es:'Al principio el mar estaba tan tranquilo que Tito dormía en la popa.', pic:'navis', gl:['tam… ut: tan… que', 'puppis: pars posterior nāvis']},
    {w:'N', la:'Sed tertiō diē ventus tantus surrēxit ut undae in nāvem intrārent.', es:'Pero al tercer día se levantó un viento tan grande que las olas entraban en la nave.', pic:'navis', gl:['tantus… ut: tan grande… que', 'unda 🌊']},
    {w:'T', la:'Nīcia, timeō! Quid faciēmus?', es:'¡Nicias, tengo miedo! ¿Qué vamos a hacer?', pic:'puer', gl:['timeō: metum habeō']},
    {w:'C', la:'Nōlī timēre, Tite. Nautae perītī sunt.', es:'No tengas miedo, Tito. Los marineros son expertos.', pic:'paed', gl:['nōlī + īnfīnītīvus: no…', 'perītus: quī bene scit']},
    {w:'N', la:'Nauta Lūciō imperāvit ut onera ē nāve ēiceret, nē nāvis mergerētur.', es:'El marinero le ordenó a Lucio que arrojara la carga de la nave, para que la nave no se hundiera.', pic:'navis', gl:['ut ēiceret: que arrojara', 'nē mergerētur: para que no se hundiera']},
    {w:'L', la:'Sed lucernae meae? Eās nōn ēiciam!', es:'¿Pero mis lámparas? ¡No las voy a arrojar!', pic:'lucerna', gl:['eās = lucernās']},
    {w:'N', la:'Lūcius tam fortiter rogāvit ut nauta lucernās servāret et alia onera ēiceret.', es:'Lucio suplicó con tanta fuerza que el marinero conservó las lámparas y arrojó otras cargas.', pic:'navis', gl:['tam fortiter… ut: con tanta fuerza… que']},
    {w:'N', la:'Tandem tempestās cessāvit, et nāvis incolumis in portum Carthāginis Novae intrāvit.', es:'Por fin la tempestad cesó, y la nave entró sana y salva en el puerto de Cartago Nova.', pic:'navis', gl:['incolumis: sine damnō', 'Carthāgō Nova: hodiē Cartagena']},
    {w:'T', la:'Pater, tam laetus sum ut cantāre velim!', es:'¡Padre, estoy tan contento que quisiera cantar!', pic:'puer', gl:['velim: subiūnctīvus ā volō']},
    {w:'L', la:'Cantā, fīlī! Sed nunc nautam rogēmus quandō Tarracōnem nāvigēmus.', es:'¡Canta, hijo! Pero ahora preguntemos al marinero cuándo navegamos a Tarraco.', pic:'vir', gl:['rogēmus: hortātīvus']},
    {w:'N', la:'Post paucōs diēs nāvis Tarracōnem pervēnit.', es:'Pocos días después la nave llegó a Tarraco.', pic:'urbs', gl:['pervēnit: ad fīnem itineris vēnit']}
  ];

  const VOCAB = {
    navis:{la:'nāvis, nāvis f.', def:'⛵ per mare it', es:'nave, barco', pic:'navis', rad:'nave, naval, navegar'},
    hispalis:{la:'Hispalis, Hispalis f. (acc. Hispalim)', def:'urbs Baeticae ad flūmen Baetim', es:'Hispalis (hoy Sevilla)', f:'hispalis hispalim hispali', pic:'urbs', rad:'hispalense'},
    conscendo:{la:'cōnscendō, cōnscendere, cōnscendī, cōnscēnsum', def:'in nāvem ascendit', es:'subir, embarcarse', rad:'(cf. ascender, descender)'},
    nauta:{la:'nauta, -ae m.', def:'quī nāvem regit', es:'marinero', pic:'navis', rad:'náutico, astronauta'},
    secundus:{la:'secundus, -a, -um', def:'quī post prīmum venit; ventus secundus: quī adiuvat', es:'segundo; favorable', rad:'segundo, secundario'},
    tranquillus:{la:'tranquillus, -a, -um', def:'quiētus, sine ventō', es:'tranquilo', rad:'tranquilo, tranquilidad'},
    puppis:{la:'puppis, puppis f. (abl. puppī)', def:'pars posterior nāvis', es:'popa', f:'puppis puppim puppi', rad:'popa'},
    tertius:{la:'tertius, -a, -um', def:'post secundum', es:'tercero', rad:'tercero, terciario'},
    unda:{la:'unda, -ae f.', def:'🌊 aqua maris quae surgit', es:'ola', rad:'onda, ondular, inundar'},
    peritus:{la:'perītus, -a, -um', def:'quī bene scit', es:'experto, hábil', rad:'perito, peritaje'},
    onus:{la:'onus, oneris n.', def:'rēs gravis quae portātur', es:'carga, peso', rad:'oneroso, exonerar'},
    eicio:{la:'ēiciō, ēicere, ēiēcī, ēiectum', def:'forās iacit', es:'arrojar, echar fuera', rad:'eyectar, eyección'},
    mergo:{la:'mergō, mergere, mersī, mersum', def:'sub aquam mittit', es:'hundir, sumergir', rad:'sumergir, emerger'},
    servo:{la:'servō, servāre, servāvī, servātum', def:'tūtum tenet', es:'conservar, salvar', rad:'conservar, observar, reserva'},
    tempestas:{la:'tempestās, tempestātis f.', def:'magnus ventus et pluvia', es:'tempestad', rad:'tempestad, intempestivo'},
    cesso:{la:'cessō, cessāre, cessāvī, cessātum', def:'fīnem facit', es:'cesar, detenerse', rad:'cesar, incesante'},
    incolumis:{la:'incolumis, -e', def:'sine damnō, salvus', es:'sano y salvo, intacto', rad:'incólume'},
    carthago:{la:'Carthāgō Nova, Carthāginis Novae f.', def:'urbs Hispāniae ad mare', es:'Cartago Nova (hoy Cartagena)', f:'carthago carthaginis carthaginem carthagine', rad:'cartaginés'},
    canto:{la:'cantō, cantāre, cantāvī, cantātum', def:'vōce carmen facit', es:'cantar', rad:'cantar, canto, encantar'},
    quando:{la:'quandō?', def:'quō tempore?', es:'¿cuándo?', rad:'cuando'},
    navigo:{la:'nāvigō, nāvigāre, nāvigāvī, nāvigātum', def:'nāve it', es:'navegar', rad:'navegar, navegante'},
    paucus:{la:'paucī, -ae, -a', def:'nōn multī', es:'pocos', f:'pauci paucae pauca paucos paucas paucis paucorum', rad:'poco, apocado'},
    abeo:{la:'abeō, abīre, abiī, abitum', def:'discēdit', es:'irse, marcharse', f:'abeo abis abit abimus abitis abeunt abibat abibit abiit abire abeat abeant abiret'},
    tam:{la:'tam', def:'tantum, ita (ante adiectīvum)', es:'tan'},
    tantus:{la:'tantus, -a, -um', def:'tam magnus', es:'tan grande, tanto', rad:'tanto'},
    quantus:{la:'quantus, -a, -um?', def:'quam magnus?', es:'¿cuán grande?, ¿cuánto?', rad:'cuanto, cantidad'},
    nemo:{la:'nēmō, nēminis m./f.', def:'nūllus homō', es:'nadie', f:'nemo neminis nemini neminem', rad:'(cf. «Nemo», el capitán sin nombre)'},
    fessus:{la:'fessus, -a, -um', def:'quī multum labōrāvit et quiētem cupit', es:'cansado'},
  };

  const LESSON = [
    {t:'story', step:0, note:['Navegar en el mundo romano','Los romanos evitaban navegar en invierno: el escritor Vegecio (s. IV) dice que el mar «se cierra» de mediados de noviembre a marzo. El río Baetis (Guadalquivir) era navegable hasta Hispalis, gran puerto del aceite de la Bética.']},
    {t:'mc', step:1, lat:1, kick:'Intellege · responde en latín', q:'Cūr Hispalim iērunt?', o:['Ut ibi nāvem cōnscenderent.','Ut imperātōrem vidērent.','Nē Tullia sola esset.'], a:0, ex:'«Hispalim iērunt, ut ibi nāvem cōnscenderent.»', note:['Finalidad en pasado','Ahora el subjuntivo es imperfecto: cōnscenderent.']},
    {t:'mc', step:1, listen:1, lat:1, kick:'Intellege · escucha', q:'Quid Titus prīmō faciēbat?', o:['In puppī dormiēbat.','Cum nautīs labōrābat.','Undās magnās timēbat.'], a:0, ex:'El mar estaba tan tranquilo que Tito dormía.', note:['Consecuencia','tam tranquillum… ut dormīret.']},
    {t:'mc', step:1, lat:1, kick:'Intellege', q:'Quid nauta Lūciō imperāvit?', o:['Ut onera ē nāve ēiceret.','Ut cantāret.','Ut in puppī dormīret.'], a:0, ex:'Imperāvit ut ēiceret: mandato indirecto en pasado.', note:['Mandato indirecto','imperō ut + subjuntivo.']},
    {t:'mc', step:1, kick:'Intellege', q:'¿Qué consiguió Lucio con sus ruegos?', o:['Que el marinero conservara las lámparas y arrojara otras cargas.','Que el marinero esperara en el puerto hasta que pasara la tempestad.','Que el marinero volviera a Hispalis para dejar allí las lámparas.'], a:0, ex:'«Tam fortiter rogāvit ut nauta lucernās servāret.»', note:['Inferencia','La consecuencia de su insistencia.']},
    {t:'grammar', step:2, kick:'Invenī · imperfectum coniūnctīvī', q:'Compara estas formas con el infinitivo. ¿Cómo se forma el imperfecto de subjuntivo?', ex2:[['dormīre → dormīre<b>t</b>','durmiera'],['intrāre → intrāre<b>nt</b>','entraran'],['ēicere → ēicere<b>t</b>','arrojara'],['esse → esse<b>m</b>','fuera']], o:['Infinitivo presente + -m, -s, -t, -mus, -tis, -nt.','Raíz del perfecto + -erā- + -m, -s, -t, -mus, -tis, -nt.','Raíz del presente + -bā- + -m, -s, -t, -mus, -tis, -nt.'], a:0, ex:'Es el tiempo más fácil del latín: se toma el infinitivo y se añaden las terminaciones. Hasta los irregulares lo cumplen: esset, posset, īret, vellet, ferret.', note:['El tiempo más regular','Sirve para todos los verbos.']},
    {t:'grammar', step:2, kick:'Invenī · cōnsecūtiō temporum', q:'¿Por qué unas veces aparece abeat y otras ēiceret?', ex2:[['Cōnscendite, nē ventus abeat.','Suban, para que no se vaya el viento.'],['Imperāvit ut onera ēiceret.','Ordenó que arrojara la carga.']], o:['Depende del verbo principal: presente o futuro → subjuntivo presente; pasado → subjuntivo imperfecto.','Depende de la persona: con ego y tū, subjuntivo presente; con las demás, subjuntivo imperfecto.','Depende de la conjunción: con ut, subjuntivo presente; con nē, subjuntivo imperfecto.'], a:0, ex:'Es la «concordancia de tiempos» (cōnsecūtiō temporum). El español hace lo mismo: «pido que venga» / «pedí que viniera».', note:['Concordancia de tiempos','La misma lógica del español.']},
    {t:'grammar', step:2, kick:'Invenī · ut cōnsecūtīvum', q:'«Mare tam tranquillum erat ut Titus dormīret.» ¿Qué expresa este ut?', ex2:[['tam tranquillum… ut dormīret','tan tranquilo… que dormía'],['ventus tantus… ut undae intrārent','un viento tan grande… que las olas entraban'],['tam fortiter… ut servāret','con tanta fuerza… que conservó']], o:['La consecuencia: «tan… que».','La finalidad: «para que».','El tiempo: «cuando».'], a:0, ex:'Las pistas son tam, tantus, ita, adeō en la oración principal. La negación consecutiva es ut nōn; la final es nē.', note:['Consecutivas','Se traducen con indicativo en español.']},
    {t:'rule', r:0, step:2, note:['Imperfecto de subjuntivo','Formación y concordancia de tiempos.']},
    {t:'cloze', step:3, kick:'Exercē · imperfectum coniūnctīvī', text:'Nauta imperāvit ut onera ēicere___.', o:['t','tur','bat'], a:0, ex:'Infinitivo ēicere + -t: ēiceret.', note:['Formación','infinitivo + terminación.']},
    {t:'cloze', step:3, kick:'Exercē · cōnsecūtiō', text:'Rogō ut lucernās serv___.', o:['ēs','ārēs','ās'], a:0, ex:'Rogō es presente: subjuntivo presente servēs.', note:['Presente → presente','Concordancia.']},
    {t:'cloze', step:3, kick:'Exercē · cōnsecūtiō', text:'Rogāvī ut lucernās serv___.', o:['ārēs','ēs','ās'], a:0, ex:'Rogāvī es pasado: subjuntivo imperfecto servārēs.', note:['Pasado → imperfecto','Concordancia.']},
    {t:'cloze', step:3, kick:'Exercē · ut cōnsecūtīvum', text:'Ventus ___ magnus erat ut undae intrārent.', o:['tam','nē','quam'], a:0, ex:'Tam… ut: tan… que.', note:['Pista de la consecutiva','tam, tantus, ita, adeō.']},
    {t:'cloze', step:3, kick:'Exercē · nē et ut nōn', text:'Onera ēiciunt, ___ nāvis mergātur.', o:['nē','ut nōn','tam'], a:0, ex:'Es finalidad negativa («para que no»): nē.', note:['Final negativa','nē (final) / ut nōn (consecutiva).']},
    {t:'pairs', step:3, kick:'Exercē · īnfīnītīvus → coniūnctīvus', q:'Une el infinitivo con su imperfecto de subjuntivo.', pairs:[['esse','esset'],['posse','posset'],['īre','īret'],['velle','vellet'],['ferre','ferret']], note:['Irregulares regulares','Todos siguen la regla.']},
    {t:'build', step:3, kick:'Exercē · cōnsecūtīvum', q:'Ordena: «Tito estaba tan cansado que dormía.»', words:['Titus','tam','fessus','erat','ut','dormīret','dormit','nē'], ans:['Titus','tam','fessus','erat','ut','dormīret'], ex:'Titus tam fessus erat ut dormīret.', note:['Consecutiva','tam… ut + subjuntivo.']},
    {t:'mc', step:3, kick:'Exercē · rādīcēs', q:'¿Qué palabra jurídica viene de onus, oneris, «carga»?', o:['oneroso, como un «contrato oneroso»','honesto, como un «trato honesto»','ondulado, como un «papel ondulado»'], a:0, ex:'Onerōsus › oneroso: el contrato en que ambas partes asumen cargas (art. 1497 del Código Civil). También «exonerar», «quitar la carga». Honesto viene de honōs y onda de unda.', note:['Raíces del derecho','Onus probandī: la carga de la prueba.']},
    {t:'talk', w:'T', step:4, note:['Contar la tormenta','Tulia pregunta por carta. Responde con imperfecto de subjuntivo.'], turns:[
      {c:'Quantus ventus erat?', es:'¿Qué tan grande era el viento?', o:['Tantus ut undae in nāvem intrārent.','Tantus ut undae in nāvem intrent.'], a:0, ex:'Erat es pasado: intrārent.'},
      {c:'Quid nauta patrī imperāvit?', es:'¿Qué le ordenó el marinero a papá?', o:['Ut onera ēiceret.','Ut onera ēicit.'], a:0, ex:'Imperāvit ut + subjuntivo imperfecto.'},
      {c:'Cūr pater nautam rogāvit?', es:'¿Por qué papá le rogó al marinero?', o:['Ut lucernās servāret.','Ut lucernās servat.'], a:0, ex:'Final en pasado: servāret.'},
      {c:'Nunc laetus es?', es:'¿Ahora estás contento?', o:['Tam laetus sum ut cantāre velim!','Tam laetus sum ut cantāre vellem!'], a:0, ex:'Sum es presente: velim (presente).'}
    ]},
    {t:'pics', step:5, kick:'Repete · tesserae', note:['Repaso intercalado','Palabras de capítulos anteriores.'], items:[['navis',['navis','circus','pons']],['fluvius',['fluvius','via','forum']],['lucerna',['lucerna','liber','amphora']],['urbs',['urbs','forum','domus']]]},
    {t:'mc', step:6, kick:'Cōgitā · philosophia', q:'Cicerón observa: «Nadie es tan viejo que no crea que puede vivir un año más.» ¿Qué idea de la condición humana expresa?', o:['Que el ser humano proyecta siempre su vida hacia el futuro y por eso trabaja y planta, aunque no sepa si verá el fruto.','Que los ancianos se engañan por vanidad y por eso deberían dejar el trabajo y los campos en manos de los jóvenes.','Que la vida tiene una duración fija, escrita por los dioses, y que por eso es inútil sembrar o trabajar para el futuro.'], a:0, ex:'En el Catón el Viejo, Cicerón añade que el campesino «planta árboles que servirán a otra generación». Esperanza y responsabilidad con los que vendrán.', note:['Ruta de la filosofía','La esperanza como estructura de la vida humana.']},
    {t:'sent', step:6, note:['Sententia antiqua','Quī… putet es una relativa consecutiva: «tan viejo que no crea».']},
    {t:'cando', step:6, note:['Autoevaluación','Ya formo el imperfecto de subjuntivo, aplico la concordancia de tiempos y distingo finales de consecutivas.']}
  ];

  const RULES = [
    {title:'Imperfecto de subjuntivo', rows:[['infinitivo','imperfecto de subjuntivo','traducción'],['amāre','amāre<b>m</b>, amārē<b>s</b>, amāre<b>t</b>…','amara / amase'],['vidēre','vidēre<b>m</b>, vidērē<b>s</b>, vidēre<b>t</b>…','viera / viese'],['legere','legere<b>m</b>, legerē<b>s</b>, legere<b>t</b>…','leyera / leyese'],['esse · posse · īre · velle · ferre','esse<b>m</b> · posse<b>m</b> · īre<b>m</b> · velle<b>m</b> · ferre<b>m</b>','fuera, pudiera, fuera, quisiera, llevara']],
      es:['Concordancia de tiempos: verbo principal en presente o futuro → subjuntivo presente; en pasado → subjuntivo imperfecto. «Rogō ut veniās» / «Rogāvī ut venīrēs».','Final: ut / nē + subjuntivo (para que / para que no).','Consecutiva: tam, tantus, ita, adeō… ut / ut nōn + subjuntivo (tan… que / tan… que no). En español se traduce con indicativo: «tan tranquilo que dormía».','Relativa consecutiva: «Nēmō est tam senex quī… putet» (tan viejo que crea).']}
  ];
  const SENT = {la:'Nēmō enim est tam senex quī sē annum nōn putet posse vīvere.', es:'Pues nadie es tan viejo que no crea que puede vivir un año más.', src:'Cicerón, Catón el Viejo, sobre la vejez 24 (44 a. C.)', know:['nemo','enim','tam','senex','qui','annus','puto','possum','vivo'], ask:'¿Qué plantarías tú —un árbol, un proyecto, una amistad— aunque no estés seguro de ver el fruto?'};
  const CANDO = ['Ya formo el imperfecto de subjuntivo desde el infinitivo.','Ya aplico la concordancia de tiempos.','Ya distingo una final (nē) de una consecutiva (ut nōn).','Ya entiendo la idea de Cicerón sobre la esperanza.'];
  const MOSAIC = ['navis','hispalis','conscendo','nauta','secundus','tranquillus','puppis','unda','peritus','onus','eicio','mergo','servo','tempestas','cesso','incolumis','carthago','canto','navigo','paucus','senex'];

  L.addChapter({key:'c18', order:18, gradus:3, n:'XVIII', title:'Nāvis', desc:'De Hispalis a Tarraco por mar, con trescientas lámparas a bordo y una tempestad. El imperfecto de subjuntivo.',
    story:STORY, vocab:VOCAB, forms:{velim:'volo', vellet:'volo', posset:'possum', ferret:'fero', ierunt:'eo', iret:'eo'}, lesson:LESSON, rules:RULES, sent:SENT, cando:CANDO, mosaic:MOSAIC,
    end:'Llegaron a Tarraco. En el Capítulo XIX verán por fin al emperador, y Tito no parará de preguntar quién es quién.'});
})(window.LUCERNA);
