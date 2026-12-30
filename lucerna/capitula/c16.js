/* Lucerna · Capitulum XVI «Fābulae» · Gradus II · contenido original + lectura auténtica.
   Lectura: Fedro, Fábulas I 1 «Lupus et agnus» (texto de PerseusDL, dominio público; cantidades vocálicas añadidas). */
(function (L) {
  const STORY = [
    {w:'N', la:'Vesperī Nīciās in ātriō sedēns librum legit. Līberī accurrentēs eum rogant: «Fābulam nārrā!»', es:'Por la tarde Nicias, sentado en el atrio, lee un libro. Los niños, que llegan corriendo, le piden: «¡Cuéntanos una fábula!»', pic:'paed', gl:['sedēns: dum sedet', 'accurrentēs: dum accurrunt']},
    {w:'C', la:'Hic liber fābulās Phaedrī continet. Phaedrus, servus Thrāx ab Augustō līberātus, fābulās Aesōpī Latīnē scrīpsit.', es:'Este libro contiene las fábulas de Fedro. Fedro, un esclavo tracio liberado por Augusto, escribió en latín las fábulas de Esopo.', pic:'liber', gl:['līberātus: quem Augustus līberāvit', 'Latīnē: linguā Latīnā']},
    {w:'T', la:'Quis erat Aesōpus?', es:'¿Quién era Esopo?', pic:'puer', gl:['erat: imperfectum']},
    {w:'C', la:'Aesōpus erat servus Graecus, sapientissimus. In fābulīs animālia loquentia hominum vitia ostendunt.', es:'Esopo era un esclavo griego, sapientísimo. En las fábulas, animales que hablan muestran los vicios de los hombres.', pic:'paed', gl:['loquentia: quae loquuntur', 'ostendunt: monstrant']},
    {w:'C', la:'Audīte fābulam dē lupō et agnō. Lupus, sitī compulsus, ad rīvum vēnit.', es:'Escuchen la fábula del lobo y el cordero. El lobo, empujado por la sed, llegó al arroyo.', pic:'paed', gl:['compulsus: quem sitis compulit', 'rīvus: parvum flūmen']},
    {w:'U', la:'Et agnus? Agnus quoque aquam bibitūrus aderat?', es:'¿Y el cordero? ¿El cordero también estaba allí para beber agua?', pic:'puella', gl:['bibitūrus: quī bibet', 'aderat: ibi erat']},
    {w:'C', la:'Itā. Lupus agnum timentem accūsāvit, sed agnus vēra dīcēns sē dēfendit.', es:'Sí. El lobo acusó al cordero, que tenía miedo, pero el cordero, diciendo la verdad, se defendió.', pic:'paed', gl:['timentem: quī timet', 'dīcēns: dum dīcit']},
    {w:'T', la:'Et lupus, ā vēritāte victus, quid fēcit?', es:'¿Y el lobo, vencido por la verdad, qué hizo?', pic:'puer', gl:['victus: quem vēritās vīcit']},
    {w:'C', la:'Agnum correptum interfēcit. Fābula hominēs dēscrībit quī fictīs causīs innocentēs opprimunt.', es:'Atrapó al cordero y lo mató. La fábula describe a los hombres que oprimen a los inocentes con pretextos inventados.', pic:'paed', gl:['correptum: quem corripuit', 'fictīs: quae ficta sunt']},
    {w:'U', la:'Iniūsta est haec fābula! Agnus nihil malī fēcerat.', es:'¡Es injusta esta fábula! El cordero no había hecho nada malo.', pic:'puella', gl:['iniūstus ↔ iūstus', 'fēcerat: plūsquamperfectum']},
    {w:'C', la:'Nōn fābula iniūsta est, Tullia, sed mundus. Fābula nōs docet vidēre.', es:'No es injusta la fábula, Tulia, sino el mundo. La fábula nos enseña a ver.', pic:'paed', gl:['mundus: omnia, terra et caelum']}
  ];

  const VOCAB = {
    accurro:{la:'accurrō, accurrere, accurrī, accursum', def:'ad aliquem currit', es:'acudir corriendo', rad:'ocurrir, concurrir (compuestos de currō)'},
    rogo:{la:'rogō, rogāre, rogāvī, rogātum', def:'quaerit, petit', es:'preguntar, pedir', rad:'rogar, interrogar, derogar'},
    narro:{la:'nārrō, nārrāre, nārrāvī, nārrātum', def:'fābulam dīcit', es:'contar, narrar', rad:'narrar, narración'},
    contineo:{la:'contineō, continēre, continuī, contentum', def:'in sē habet', es:'contener', rad:'contener, contenido, continente'},
    phaedrus:{la:'Phaedrus, -ī m.', def:'poēta, lībertus Augustī', es:'Fedro (fabulista, s. I d. C.)', pic:'liber'},
    thrax:{la:'Thrāx, Thrācis m.', def:'ex Thrāciā', es:'tracio (de Tracia, en los Balcanes)'},
    libero:{la:'līberō, līberāre, līberāvī, līberātum', def:'līberum facit', es:'liberar', rad:'liberar, libertad'},
    aesopus:{la:'Aesōpus, -ī m.', def:'servus Graecus, auctor fābulārum', es:'Esopo', pic:'liber'},
    latine:{la:'Latīnē', def:'linguā Latīnā', es:'en latín', rad:'latín (de Latīnum)'},
    sapiens:{la:'sapiēns, sapientis', def:'quī multa scit et bene vīvit', es:'sabio', rad:'sabio, sapiencia, homo sapiens'},
    ostendo:{la:'ostendō, ostendere, ostendī, ostentum', def:'mōnstrat', es:'mostrar', rad:'ostentar, ostensible'},
    lupus:{la:'lupus, -ī m.', def:'🐺', es:'lobo', rad:'lobo, lupino'},
    agnus:{la:'agnus, -ī m.', def:'ovis parva 🐑', es:'cordero', rad:'(Agnus Deī: «Cordero de Dios»)'},
    sitis:{la:'sitis, sitis f.', def:'cupiditās bibendī', es:'sed', f:'siti sitim', rad:'sed'},
    compello:{la:'compellō, compellere, compulī, compulsum', def:'cōgit', es:'empujar, obligar', rad:'compeler, compulsivo'},
    rivus:{la:'rīvus, -ī m.', def:'parvum flūmen', es:'arroyo', rad:'río (de rīvus), rival (los que comparten un arroyo)'},
    accuso:{la:'accūsō, accūsāre, accūsāvī, accūsātum', def:'culpam alicui dat', es:'acusar', rad:'acusar, acusación'},
    verus:{la:'vērus, -a, -um', def:'vērus ↔ falsus', es:'verdadero', rad:'verdadero, veraz, verificar'},
    defendo:{la:'dēfendō, dēfendere, dēfendī, dēfēnsum', def:'ab perīculō servat', es:'defender', rad:'defender, defensa'},
    corripio:{la:'corripiō, corripere, corripuī, correptum', def:'celeriter capit', es:'agarrar, atrapar'},
    interficio:{la:'interficiō, interficere, interfēcī, interfectum', def:'necat', es:'matar'},
    describo:{la:'dēscrībō, dēscrībere, dēscrīpsī, dēscrīptum', def:'verbīs ostendit', es:'describir', rad:'describir, descripción'},
    causa:{la:'causa, -ae f.', def:'cūr? ratiō; rēs in iūdiciō', es:'causa, motivo; pleito', rad:'causa, cosa (de causa), acusar'},
    innocens:{la:'innocēns, innocentis', def:'quī nihil malī fēcit', es:'inocente', rad:'inocente, inocencia'},
    opprimo:{la:'opprimō, opprimere, oppressī, oppressum', def:'vī premit', es:'oprimir, aplastar', rad:'oprimir, opresión'},
    iniustus:{la:'iniūstus, -a, -um', def:'iniūstus ↔ iūstus', es:'injusto', rad:'injusto, injusticia'},
    iustus:{la:'iūstus, -a, -um', def:'quī iūs servat', es:'justo', rad:'justo, justicia'},
    mundus:{la:'mundus, -ī m.', def:'omnia, terra et caelum', es:'mundo', rad:'mundo, mundial'},
    idem:{la:'īdem, eadem, idem', def:'nōn alius', es:'el mismo', f:'idem eadem eundem eandem eiusdem eodem eaedem eosdem', rad:'idéntico, ídem'},
    superior:{la:'superior, superius', def:'magis suprā', es:'superior, más arriba', rad:'superior'},
    longe:{la:'longē', def:'procul', es:'lejos; con mucho', rad:'luengo, longitud'},
    inferior:{la:'īnferior, īnferius', def:'magis īnfrā', es:'inferior, más abajo', rad:'inferior'},
    tunc:{la:'tunc', def:'tum', es:'entonces'},
    faux:{la:'faux, faucis f.', def:'gula, ōs interius', es:'garganta, fauces', rad:'fauces'},
    improbus:{la:'improbus, -a, -um', def:'malus, nōn probus', es:'malvado, insaciable', rad:'ímprobo'},
    latro_n:{la:'latrō, latrōnis m.', def:'quī per vim rapit', es:'ladrón, bandido', f:'latro latronis latronem latrones', rad:'ladrón'},
    incito:{la:'incitō, incitāre, incitāvī, incitātum', def:'movet, īnstīgat', es:'incitar', rad:'incitar'},
    iurgium:{la:'iūrgium, -iī n.', def:'līs, rixa verbōrum', es:'riña, pleito'},
    infero:{la:'īnferō, īnferre, intulī, illātum', def:'in medium fert', es:'introducir; causar', f:'infert intulit inferre', rad:'inferir'},
    inquam:{la:'inquam, inquit', def:'dīcō (in sermōne)', es:'digo, dice', f:'inquit inquiunt inquis'},
    turbulentus:{la:'turbulentus, -a, -um', def:'nōn pūrus, mixtus', es:'turbio', rad:'turbulento, turbio'},
    laniger:{la:'lāniger, lānigera, lānigerum', def:'quī lānam gerit (agnus)', es:'lanudo (el cordero)', rad:'lana'},
    contra:{la:'contrā', def:'ex alterā parte', es:'en contra; a su vez', rad:'contra'},
    quaeso:{la:'quaesō', def:'ōrō, rogō', es:'por favor, te lo ruego'},
    queror:{la:'queror, querī, questus sum', def:'dolōrem verbīs ostendit', es:'quejarse', rad:'querella, querellarse'},
    haustus:{la:'haustus, -ūs m.', def:'quod hauritur, pōtiō', es:'sorbo, trago'},
    liquor:{la:'liquor, liquōris m.', def:'aqua, rēs fluēns', es:'líquido', rad:'licor, líquido'},
    repello:{la:'repellō, repellere, reppulī, repulsum', def:'retrō pellit', es:'rechazar', rad:'repeler, repulsa'},
    vis:{la:'vīs, vīs f. (pl. vīrēs, vīrium)', def:'potestās, rōbur', es:'fuerza; pl. fuerzas', f:'vis vim vi vires virium viribus', rad:'(violencia, de violentus)'},
    mensis:{la:'mēnsis, mēnsis m.', def:'XXX diēs', es:'mes', rad:'mes, mensual'},
    aio:{la:'aiō, ait', def:'dīcit', es:'decir', f:'ait aiunt aiebat'},
    equidem:{la:'equidem', def:'certē (ego)', es:'yo, por cierto'},
    nascor:{la:'nāscor, nāscī, nātus sum', def:'in lūcem venit', es:'nacer', rad:'nacer, nativo, natal, nación'},
    hercle:{la:'hercle', def:'per Herculem!', es:'¡por Hércules!, ¡caramba!'},
    lacero:{la:'lacerō, lacerāre, lacerāvī, lacerātum', def:'in partēs scindit', es:'despedazar', rad:'lacerar, lacerante'},
    nex:{la:'nex, necis f.', def:'mors per vim', es:'muerte violenta', rad:'(necāre › anegar)'},
    propter:{la:'propter + acc.', def:'ob, causā', es:'por, a causa de'},
    liber:{la:'liber, librī m.', def:'📜 volūmen cum litterīs', es:'libro', pic:'liber', rad:'libro, librería, libreto'},
    se:{la:'sē, suī', def:'pronōmen reflexīvum', es:'se, sí mismo', f:'se sui sibi sese', rad:'se, sí'},
    lusitanus:{la:'Lūsitānus, -a, -um', def:'ex Lūsitāniā', es:'lusitano', pic:'map', rad:'lusitano, luso'},
    potens:{la:'potēns, potentis', def:'quī multum potest', es:'poderoso', rad:'potente, potencia'},
    saepe:{la:'saepe', def:'multīs temporibus', es:'a menudo'},
    atque:{la:'atque', def:'et', es:'y, y además'},
    sex:{la:'sex', def:'VI', es:'seis', rad:'seis, sexto'}
  };

  const LESSON = [
    {t:'story', step:0, note:['Esopo y Fedro','Esopo, esclavo griego del siglo VI a. C., es el padre de la fábula. Fedro, esclavo tracio liberado por Augusto, puso sus fábulas en verso latino en el siglo I d. C. Siglos después, Félix María de Samaniego las recreó en español (1781).']},
    {t:'mc', step:1, lat:1, kick:'Intellege · responde en latín', q:'Quis erat Phaedrus?', o:['Servus Thrāx ab Augustō līberātus.','Servus Graecus sapientissimus.','Aurīga Lūsitānus.'], a:0, ex:'Fedro fue liberto de Augusto; Esopo fue el esclavo griego.', note:['No confundir','Esopo (griego) inventa; Fedro (latino) versifica.']},
    {t:'mc', step:1, listen:1, kick:'Intellege · escucha', q:'Cūr lupus ad rīvum vēnit?', o:['Quia sitī compulsus erat.','Quia agnum quaerēbat.','Quia frīgus erat.'], a:0, ex:'Sitī compulsus: empujado por la sed.', note:['Participio con causa','El participio puede explicar por qué.']},
    {t:'mc', step:1, kick:'Intellege', q:'Quid fābula hominēs docet?', o:['Vidēre quōmodo potentēs innocentēs fictīs causīs opprimunt.','Animālia loquentia semper vēra dīcere et hominēs timēre.','Agnōs, sī lupum vident, statim ad rīvum currere.'], a:0, ex:'«Fābula nōs docet vidēre.»', note:['La moraleja','Fedro pone la moraleja al final, en dos versos.']},
    {t:'grammar', step:2, kick:'Invenī · participia', q:'Las palabras en negrita son adjetivos que salen de verbos. ¿Qué tiempo indican?', ex2:[['Nīciās <b>sedēns</b> legit','mientras está sentado (presente, activo)'],['Lupus, sitī <b>compulsus</b>','empujado (pasado, pasivo)'],['Agnus aquam <b>bibitūrus</b>','que va a beber (futuro, activo)']], o:['Presente activo (-ns), perfecto pasivo (-tus) y futuro activo (-tūrus).','Futuro activo (-ns), presente pasivo (-tus) y perfecto activo (-tūrus).','Los tres indican presente: solo cambian de género (-ns, -tus, -tūrus).'], a:0, ex:'Participio = adjetivo verbal. Presente: -ns, -ntis (sedēns, timēns). Perfecto: -tus, -a, -um (compulsus, victus), de la 4.ª forma del enunciado. Futuro: -tūrus, -a, -um (bibitūrus, futūrus).', note:['El participio concuerda','Como cualquier adjetivo: agnum timentem (acusativo), lupus victus (nominativo).']},
    {t:'grammar', step:2, kick:'Invenī · participium et relātīvum', q:'«Lupus, ā vēritāte victus, …» Podríamos decir también «Lupus, quī ā vēritāte victus est, …». ¿Para qué sirve el participio?', ex2:[['agnum timentem','al cordero que tenía miedo'],['agnum correptum interfēcit','lo atrapó y lo mató'],['fictīs causīs','con pretextos inventados']], o:['Para resumir una oración entera (de relativo, temporal o causal) en una sola palabra.','Para cambiar el tiempo de la oración principal y convertirla en una pregunta indirecta.','Para nombrar a un personaje nuevo que todavía no había aparecido en el relato.'], a:0, ex:'El latín ama el participio: condensa. Al traducir, muchas veces hay que deshacerlo en una oración: «que tenía miedo», «mientras leía», «después de atraparlo».', note:['Traducir participios','Prueba varias traducciones: que…, mientras…, después de…, porque…']},
    {t:'rule', r:0, step:2, note:['Los participios','Tres participios con su declinación.']},
    {t:'cloze', step:3, kick:'Exercē · participium praesentis', text:'Nīciās in ātriō sed___ librum legit.', o:['ēns','entem','ēns est'], a:0, ex:'Concuerda con Nīciās (nominativo): sedēns.', note:['Participio de presente','-ns en nominativo singular.']},
    {t:'cloze', step:3, kick:'Exercē · participium praesentis', text:'Lupus agnum tim___ accūsāvit.', o:['entem','ēns','entēs'], a:0, ex:'Concuerda con agnum (acusativo singular): timentem.', note:['Participio en acusativo','-ntem.']},
    {t:'cloze', step:3, kick:'Exercē · participium perfectī', text:'Phaedrus, ab Augustō līberāt___, fābulās scrīpsit.', o:['us','um','a'], a:0, ex:'Concuerda con Phaedrus: līberātus.', note:['Participio perfecto pasivo','-tus, -a, -um.']},
    {t:'cloze', step:3, kick:'Exercē · participium futūrī', text:'Agnus aquam bibit___ aderat.', o:['ūrus','us','ēns'], a:0, ex:'«El que iba a beber»: bibitūrus.', note:['Participio de futuro','-tūrus: intención o inminencia.']},
    {t:'pairs', step:3, kick:'Exercē · participia', q:'Une el participio con su traducción.', pairs:[['legēns','leyendo'],['lēctus','leído'],['lēctūrus','que va a leer'],['victus','vencido']], note:['Tres tiempos','Presente, pasado, futuro.']},
    {t:'mc', step:3, kick:'Exercē · rādīcēs', q:'«Rival» viene de rīvus, arroyo. ¿Por qué?', o:['Los rīvālēs eran vecinos que usaban el mismo arroyo y discutían por el agua.','Porque los rivales nadan.','Porque en latín rīvus también significaba «enemigo», además de «arroyo».'], a:0, ex:'Como el lobo y el cordero: compartir un arroyo es fuente de pleitos. Los juristas romanos ya hablaban de rīvālēs.', note:['Una palabra con historia','El derecho de aguas es tan antiguo como Roma.']},
    {t:'reading', step:6, title:'Lupus et agnus', src:'Fedro, Fábulas I 1 (s. I d. C.) · texto latino auténtico', intro:'El poema original, en senarios yámbicos. Lee despacio: ya conoces casi todas las formas.', lines:[
      {la:'Ad rīvum eundem lupus et agnus vēnerant,', es:'Al mismo arroyo habían llegado el lobo y el cordero,'},
      {la:'sitī compulsī; superior stābat lupus', es:'empujados por la sed; más arriba estaba el lobo'},
      {la:'longēque īnferior agnus. Tunc fauce improbā', es:'y mucho más abajo el cordero. Entonces, con hambre insaciable,'},
      {la:'latrō incitātus iūrgiī causam intulit.', es:'el bandido, incitado, buscó un motivo de pelea.'},
      {la:'«Cūr» inquit «turbulentam fēcistī mihi', es:'«¿Por qué», dijo, «me enturbiaste'},
      {la:'aquam bibentī?» Lāniger contrā timēns:', es:'el agua mientras bebo?» El lanudo, temeroso, a su vez:'},
      {la:'«Quī possum, quaesō, facere quod quereris, lupe?', es:'«¿Cómo puedo, por favor, hacer lo que te quejas, lobo?'},
      {la:'Ā tē dēcurrit ad meōs haustūs liquor.»', es:'De ti baja el agua hasta mis sorbos.»'},
      {la:'Repulsus ille vēritātis vīribus:', es:'Rechazado él por la fuerza de la verdad:'},
      {la:'«Ante hōs sex mēnsēs male» ait «dīxistī mihi.»', es:'«Hace seis meses», dice, «hablaste mal de mí.»'},
      {la:'Respondit agnus: «Equidem nātus nōn eram.»', es:'Respondió el cordero: «Pero si yo no había nacido.»'},
      {la:'«Pater hercle tuus» ille inquit «male dīxit mihi.»', es:'«Tu padre, ¡por Hércules!», dice él, «habló mal de mí.»'},
      {la:'Atque itā correptum lacerat iniūstā nece.', es:'Y así, tras atraparlo, lo despedaza con una muerte injusta.'},
      {la:'Haec propter illōs scrīpta est hominēs fābula', es:'Esta fábula está escrita por aquellos hombres'},
      {la:'quī fictīs causīs innocentēs opprimunt.', es:'que con pretextos inventados oprimen a los inocentes.'}
    ], an:'Cuenta los participios: compulsī, incitātus, bibentī, timēns, repulsus, nātus, correptum, scrīpta, fictīs. Nueve en quince versos.'},
    {t:'talk', w:'C', step:4, note:['Hablar de la fábula','Nicias pregunta; responde con participios.'], turns:[
      {c:'Quōmodo lupus ad rīvum vēnit?', es:'¿Cómo llegó el lobo al arroyo?', o:['Sitī compulsus vēnit.','Sitī compellēns vēnit.'], a:0, ex:'Pasivo: compulsus (empujado).'},
      {c:'Quōmodo agnus respondit?', es:'¿Cómo respondió el cordero?', o:['Timēns respondit.','Timentem respondit.'], a:0, ex:'El participio concuerda con agnus (nominativo): timēns, no timentem.'},
      {c:'Quid lupus fēcit?', es:'¿Qué hizo el lobo?', o:['Agnum correptum lacerāvit.','Agnum corripiēns lacerātus est.'], a:0, ex:'Correptum concuerda con agnum.'},
      {c:'Quid fābula docet?', es:'¿Qué enseña la fábula?', o:['Potentēs saepe fictīs causīs innocentēs opprimunt.','Agnī lupōs opprimunt.'], a:0, ex:'Moraleja de Fedro.'}
    ]},
    {t:'pics', step:5, kick:'Repete · tesserae', note:['Repaso intercalado','Palabras de capítulos anteriores.'], items:[['liber',['liber','gladius','circus']],['circus',['circus','officina','forum']],['lupus',['lupus','canis','equus']],['quadriga',['quadriga','amphora','lucerna']]]},
    {t:'mc', step:6, kick:'Cōgitā · iūs', q:'El lobo inventa acusaciones hasta encontrar una excusa. ¿Qué principio del derecho viola?', o:['El debido proceso: nadie puede ser condenado sin pruebas, por hechos ajenos o con pretextos (art. 29 de la Constitución).','La libertad de cultos: nadie puede ser perseguido por sus creencias ni obligado a revelarlas (art. 19 de la Constitución).','El derecho de petición: toda persona puede presentar solicitudes respetuosas y obtener pronta respuesta (art. 23).'], a:0, ex:'El lobo culpa al cordero por algo que hizo su padre: la responsabilidad penal es personal. Y busca un pretexto para justificar una decisión ya tomada: lo contrario de un juicio justo.', note:['Ruta del derecho','Debido proceso, presunción de inocencia y responsabilidad personal: tres principios en una fábula de quince versos.']},
    {t:'sent', step:6, note:['Sententia antiqua','Scrīpta est es perfecto pasivo; fictīs es participio en ablativo plural.']},
    {t:'cando', step:6, note:['Autoevaluación','Ya reconozco y traduzco los tres participios y leí un poema latino auténtico.']}
  ];

  const RULES = [
    {title:'Participios', rows:[['participio','formación','ejemplo','declinación','traducción'],['presente activo','tema + -ns, -ntis','legēns, timēns, audiēns','3.ª (como ingēns)','leyendo, que lee'],['perfecto pasivo','4.ª forma: -tus, -a, -um','lēctus, victus, captus','1.ª y 2.ª (como bonus)','leído, que fue leído'],['futuro activo','4.ª forma: -tūrus, -a, -um','lēctūrus, futūrus','1.ª y 2.ª','que va a leer']],
      es:['El participio es un adjetivo verbal: concuerda en género, número y caso con su sustantivo.','Expresa tiempo relativo: el presente es simultáneo, el perfecto anterior y el futuro posterior al verbo principal.','Se traduce a menudo con una oración: «que…», «mientras…», «después de…», «porque…», «aunque…».','Los verbos deponentes (loquor, nāscor) tienen participio perfecto con significado activo: locūtus = «que habló».']}
  ];
  const SENT = {la:'Haec propter illōs scrīpta est hominēs fābula, quī fictīs causīs innocentēs opprimunt.', es:'Esta fábula está escrita por aquellos hombres que con pretextos inventados oprimen a los inocentes.', src:'Fedro, Fábulas I 1, 14-15 (s. I d. C.)', know:['hic','propter','ille','scribo','homo','fabula','qui','fingo','causa','innocens','opprimo'], ask:'¿Conoces casos, en la historia o en tu entorno, de «lobos» que inventan acusaciones? ¿Qué protege al «cordero» en un Estado de derecho?'};
  const CANDO = ['Ya reconozco el participio de presente (-ns), de perfecto (-tus) y de futuro (-tūrus).','Ya hago concordar el participio con su sustantivo.','Ya traduzco un participio con una oración en español.','Ya leí la fábula de Fedro en su latín original.'];
  const MOSAIC = ['rogo','narro','contineo','libero','sapiens','ostendo','lupus','agnus','sitis','compello','rivus','accuso','verus','defendo','corripio','interficio','causa','innocens','opprimo','iustus','mundus','idem','queror','nascor','vis'];

  L.addChapter({key:'c16', order:16, gradus:2, n:'XVI', title:'Fābulae', desc:'Nicias lee a los niños la fábula del lobo y el cordero de Fedro, en su latín original. Los participios.',
    story:STORY, vocab:VOCAB, forms:{bibiturus:'bibo', bibitura:'bibo', eundem:'idem', viribus:'vis', fictis:'fingo', ficta:'fingo', scripta:'scribo'}, lesson:LESSON, rules:RULES, sent:SENT, cando:CANDO, mosaic:MOSAIC,
    end:'¡Terminaste los capítulos del Gradus II! Ahora viene la Probātiō II: una fábula de Fedro que leerás tú solo.'});
})(window.LUCERNA);
