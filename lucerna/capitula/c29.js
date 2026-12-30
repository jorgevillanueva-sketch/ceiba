/* Lucerna · Capitulum XXIX «Horātius» · Gradus IV.
   Perfecto de subjuntivo; prohibición con nē + perfecto de subjuntivo; dum + subjuntivo («hasta que»).
   Fuentes verificadas (PerseusDL): Horacio, Odas I 11 (phi0893.phi001) y Epístolas I 2, 40–43 (phi0893.phi005). */
(function (L) {
  const PEOPLE = {P: {name: 'Pūblius', color: '#3b6e8f'}};
  const STORY = [
    {w:'N', la:'Titus iam Rōmae habitābat et apud iūris cōnsultum iūs discēbat.', es:'Tito ya vivía en Roma y estudiaba derecho con un jurisconsulto.', pic:'urbs', gl:['iūris cōnsultus: vir quī iūs docet et dē iūre respondet']},
    {w:'N', la:'Sed Rōma magna et laeta erat: thermae, theātra, circus. Titus librōs semper in crāstinum diem differēbat.', es:'Pero Roma era grande y alegre: termas, teatros, el circo. Tito siempre dejaba los libros para el día siguiente.', pic:'thermae', gl:['crāstinus diēs: diēs quī crās erit', 'differēbat: in posterum tempus pōnēbat']},
    {w:'P', la:'Tite, crās magister nōs dē ēdictō praetōris interrogābit. Nōnne legere dēbēmus?', es:'Tito, mañana el maestro nos preguntará sobre el edicto del pretor. ¿No deberíamos leer?', pic:'puer', gl:['ēdictum: quod praetor prōpōnit dē iūre', 'nōnne: «¿no es verdad que…?» (c. XXV)']},
    {w:'T', la:'Crās legam, Pūblī. Hodiē ad circum eāmus!', es:'Mañana leeré, Publio. ¡Hoy vamos al circo!', pic:'circus', gl:['eāmus: hortātīvus (c. XVII)']},
    {w:'N', la:'Postrīdiē Titus magistrō nihil respondēre potuit. Magister sevērus dīxit: «Nē mihi iterum dīxeris "crās", Tite!»', es:'Al día siguiente Tito no pudo responderle nada al maestro. El maestro, severo, dijo: «¡No me vuelvas a decir "mañana", Tito!»', pic:'schola', gl:['nē dīxeris: nōlī dīcere']},
    {w:'N', la:'Eō ipsō diē epistula ā patre advēnit.', es:'Ese mismo día llegó una carta de su padre.', pic:'tabula'},
    {w:'L', la:'«Lūcius Titō salūtem. Audīvī tē omnia in crāstinum diem differre. Horātius, poēta noster, scrīpsit: "Dīmidium factī quī coepit habet; sapere audē, incipe!"»', es:'«Lucio saluda a Tito. He oído que dejas todo para mañana. Horacio, nuestro poeta, escribió: "Quien ha empezado tiene hecha la mitad; atrévete a saber, ¡empieza!"»', pic:'tabula', gl:['salūtem (dīcit): sīc epistulae incipiunt', 'dīmidium: pars ex duābus']},
    {w:'L', la:'«Nē exspectāveris dum amnis dēfluat: amnis numquam dēfluit. Valē.»', es:'«No esperes a que el río termine de pasar: el río nunca termina de pasar. Adiós.»', pic:'fluvius', gl:['dum dēfluat: usque ad tempus quō dēfluat', 'amnis: flūmen']},
    {w:'T', la:'Pater rēctē dīcit. Hodiē incipiam, nōn crās.', es:'Papá tiene razón. Empezaré hoy, no mañana.', pic:'puer'},
    {w:'P', la:'Bene! Carpe diem, Tite!', es:'¡Bien! ¡Aprovecha el día, Tito!', pic:'puer', gl:['carpe: dēcerpe, cape (ut frūctum ex arbore)']},
    {w:'T', la:'Itā: carpe diem, sed in librīs, nōn in circō!', es:'Sí: aprovecha el día, pero en los libros, ¡no en el circo!', pic:'liber'}
  ];

  const VOCAB = {
    publius:{la:'Pūblius, -ī m.', def:'condiscipulus Titī', es:'Publio', f:'publius publi publio publium'},
    condiscipulus:{la:'condiscipulus, -ī m.', def:'quī cum aliquō discit', es:'compañero de estudios', pic:'schola', rad:'condiscípulo'},
    horatius:{la:'Horātius, -ī m.', def:'Quīntus Horātius Flaccus (65–8 a. Chr.), poēta', es:'Horacio', f:'horatius horati horatio horatium'},
    crastinus:{la:'crāstinus, -a, -um', def:'quī crās erit', es:'de mañana', rad:'procrastinar'},
    edictum:{la:'ēdictum, -ī n.', def:'quod magistrātus palam prōpōnit', es:'edicto', rad:'edicto'},
    praetor:{la:'praetor, praetōris m.', def:'magistrātus quī iūs dīcit', es:'pretor', rad:'pretor, pretorio'},
    severus:{la:'sevērus, -a, -um', def:'dūrus, gravis', es:'severo', rad:'severo, severidad'},
    salus:{la:'salūs, salūtis f.', def:'bona valētūdō; salūtātiō', es:'salud; saludo', rad:'salud, saludar'},
    dimidium:{la:'dīmidium, -ī n.', def:'pars ex duābus', es:'la mitad', rad:'dimidiar'},
    factum_n:{la:'factum, -ī n.', def:'quod factum est', es:'hecho, obra', f:'factum facti facto', rad:'hecho, fáctico'},
    sapio:{la:'sapiō, sapere, sapīvī', def:'sapiēns est; intellegit', es:'saber, tener juicio', f:'sapio sapere sapias sapit', rad:'sabio, sapiencia, saber'},
    audeo:{la:'audeō, audēre, ausus sum', def:'nōn timet facere', es:'atreverse', f:'audeo aude audet audent ausus', rad:'audaz, osado'},
    amnis:{la:'amnis, amnis m.', def:'flūmen', es:'río', f:'amnis amnem amne'},
    defluo:{la:'dēfluō, dēfluere, dēflūxī', def:'dēorsum fluit; fluendō abit', es:'fluir hacia abajo, pasar del todo', f:'defluo defluat defluit'},
    carpo:{la:'carpō, carpere, carpsī, carptum', def:'dēcerpit (ut frūctum ex arbore)', es:'arrancar, cosechar; aprovechar', f:'carpo carpe carpit', rad:'(cf. carpir)'},
    nefas:{la:'nefās n. (indēcl.)', def:'quod contrā fās et deōs est', es:'lo ilícito, lo sacrílego', rad:'nefasto'},
    leuconoe:{la:'Leuconoē, -ēs f.', def:'puella in carmine Horātiī', es:'Leucónoe'},
    babylonius:{la:'Babylōnius, -a, -um', def:'ex Babylōne; astrologicus', es:'babilonio', f:'babylonius babylonios'},
    tempto:{la:'temptō, temptāre, temptāvī, temptātum', def:'experītur', es:'intentar, probar; consultar', f:'tempto temptaris temptat', rad:'tentar, tentativa'},
    quisquis:{la:'quisquis, quidquid', def:'quīcumque', es:'quienquiera; lo que sea', f:'quisquis quidquid quicquid'},
    debilito:{la:'dēbilitō, dēbilitāre, dēbilitāvī', def:'dēbilem facit, frangit', es:'debilitar, quebrar', f:'debilito debilitat', rad:'debilitar'},
    oppono:{la:'oppōnō, oppōnere, opposuī, oppositum', def:'contrā pōnit', es:'oponer', f:'oppono oppositis oppositus', rad:'oponer'},
    pumex:{la:'pūmex, pūmicis m.', def:'saxum asperum ad mare', es:'piedra pómez; roca', f:'pumex pumicibus', rad:'pómez'},
    tyrrhenus:{la:'Tyrrhēnus, -a, -um', def:'quod ad mare inter Italiam et Sardiniam pertinet', es:'tirreno', f:'tyrrhenus tyrrhenum'},
    liquo:{la:'liquō, liquāre, liquāvī', def:'pūrum facit (vīnum per saccum)', es:'filtrar, colar', f:'liquo liques liquat', rad:'licuar'},
    reseco:{la:'resecō, resecāre, resecuī, resectum', def:'abscīdit', es:'recortar', f:'reseco reseces resecat', rad:'resecar'},
    invidus:{la:'invidus, -a, -um', def:'quī invidet', es:'envidioso', f:'invidus invida', rad:'envidia'},
    credulus:{la:'crēdulus, -a, -um', def:'quī facile crēdit', es:'crédulo, que confía', f:'credulus credula', rad:'crédulo'},
    posterus:{la:'posterus, -a, -um', def:'quī posteā venit', es:'siguiente, venidero', f:'posterus postero posteri', rad:'posterior, posteridad'},
    prorogo:{la:'prōrogō, prōrogāre, prōrogāvī', def:'in posterum differt', es:'prorrogar, aplazar', f:'prorogo prorogat', rad:'prorrogar, prórroga'},
    labor_d:{la:'lābor, lābī, lāpsus sum', def:'fluit, cadit', es:'deslizarse, correr', f:'labitur labetur labi lapsus', rad:'lapso, colapso'},
    volubilis:{la:'volūbilis, -e', def:'quī volvitur', es:'que gira, rodando', rad:'voluble'},
    aevum:{la:'aevum, -ī n.', def:'tempus longissimum', es:'tiempo, eternidad', rad:'longevo, medieval'},
    habito:{la:'habitō, habitāre, habitāvī, habitātum', def:'domum habet in aliquō locō', es:'vivir, habitar', f:'habito habitat habitant habitabat habitabant habitare', rad:'habitar, habitante'},
    hora:{la:'hōra, -ae f.', def:'pars diēī (diēs XII hōrās habet)', es:'hora', f:'hora horam horae horis', rad:'hora, horario'},
    seu:{la:'seu (sīve)', def:'vel sī', es:'o si, ya sea', nog:1}
  };

  const LESSON = [
    {t:'story', step:0, note:['Mañana, mañana…','Horacio (65–8 a. C.) fue hijo de un liberto y llegó a ser el poeta más fino de Roma. Su verso «carpe diem» es tal vez la frase latina más citada del mundo, y casi siempre se cita mal.']},
    {t:'mc', step:1, lat:1, kick:'Intellege · responde en latín', q:'Cūr Titus magistrō respondēre nōn potuit?', o:['Quia librōs nōn lēgerat.','Quia Rōmae nōn erat.','Quia magister eum nōn interrogāvit.'], a:0, ex:'El día anterior se fue al circo: «Crās legam.»', note:['Causa','quia + indicativo.']},
    {t:'mc', step:1, listen:1, kick:'Intellege · escucha', q:'¿Qué le manda Lucio a su hijo en la carta?', o:['Unos versos de Horacio: quien empieza ya tiene hecha la mitad.','Un consejo de Séneca: quien estudia de noche aprende el doble.','Una orden de su madre: que vuelva a casa antes del invierno.'], a:0, ex:'«Dīmidium factī quī coepit habet; sapere audē, incipe!»', note:['La carta','Un consejo con autoridad poética.']},
    {t:'mc', step:1, kick:'Intellege · carpe', q:'Carpō se usa para la fruta que se arranca del árbol. ¿Qué significa entonces «carpe diem»?', o:['Cosecha el día como un fruto maduro, en su momento, sin dejarlo pasar.','Gasta el día en placeres, porque nada importa y el fruto se pudre igual.','Guarda el día como una fruta seca, para usarlo cuando seas viejo.'], a:0, ex:'No es una invitación al desenfreno. Es una invitación a la atención: el día de hoy es lo único que de verdad tenemos.', note:['Una imagen agrícola','No es «vive sin pensar».']},
    {t:'grammar', step:2, kick:'Invenī · perfectum coniūnctīvī', q:'«Nē dīxeris.» «Nē exspectāveris.» «Tū nē quaesieris.» ¿Cómo se forma este subjuntivo?', ex2:[['dīx-<b>eris</b>','(no) digas'],['exspectāv-<b>eris</b>','(no) esperes'],['quaesī-<b>eris</b>','(no) preguntes']], o:['Tema de perfecto + -erim, -eris, -erit, -erimus, -eritis, -erint: el perfecto de subjuntivo.','Tema de presente + -am, -ēs, -et, -ēmus, -ētis, -ent: el futuro de la 3.ª conjugación.','Infinitivo + -m, -s, -t, -mus, -tis, -nt: el imperfecto de subjuntivo de siempre.'], a:0, ex:'Se parece casi del todo al futuro perfecto (c. XIII): solo cambia la primera persona, vīderim (subjuntivo) frente a vīderō (futuro perfecto). En la consecutio temporum (c. XVIII) expresa lo anterior a un tiempo presente.', note:['Perfecto de subjuntivo','Tema de perfecto + -erim.']},
    {t:'grammar', step:2, kick:'Invenī · prohibitiō', q:'¿De qué maneras se prohíbe algo en latín?', ex2:[['nōlī dīcere!','¡no digas! (c. XI)'],['nē dīxeris!','¡no digas! (prohibición tajante)'],['nē quaesieris… nec temptāris','no preguntes… ni consultes (Horacio)']], o:['Con nōlī + infinitivo o con nē + perfecto de subjuntivo.','Con nōn + imperativo, o con nihil + infinitivo.','Con nūllus + futuro, o con nēmō + participio.'], a:0, ex:'Nē + perfecto de subjuntivo no habla del pasado: es una prohibición dirigida a ti, ahora. Temptāris es la forma abreviada de temptāveris.', note:['Prohibir','Dos maneras clásicas.']},
    {t:'grammar', step:2, kick:'Invenī · dum', q:'«Dum loquimur…» «Rūsticus exspectat dum dēfluat amnis.» ¿Cambia el sentido de dum?', ex2:[['dum loqui<b>mur</b>','mientras hablamos (indicativo)'],['exspectat dum dēflu<b>at</b>','espera hasta que pase (subjuntivo)'],['nē exspectāveris dum…','no esperes a que…']], o:['Sí: con indicativo es «mientras»; con subjuntivo, «hasta que», con idea de espera.','No: con indicativo o con subjuntivo significa siempre «porque», con idea de causa.','Sí: con indicativo es «aunque»; con subjuntivo, «mientras», con idea de duración.'], a:0, ex:'El campesino de Horacio espera a que el río termine de pasar para cruzarlo… y el río nunca termina. Así le pasa a quien aplaza la vida.', note:['dum','mientras / hasta que.']},
    {t:'rule', r:0, step:2, note:['Perfecto de subjuntivo','Compáralo con el futuro perfecto.']},
    {t:'cloze', step:3, kick:'Exercē · prohibitiō', text:'Nē mihi iterum dīx___ «crās»!', o:['eris','is','ēs'], a:0, ex:'Nē + perfecto de subjuntivo: dīxeris.', note:['nē + perf. subj.','prohibición.']},
    {t:'cloze', step:3, kick:'Exercē · Horātius', text:'Tū nē quaesi___, scīre nefās, quem mihi, quem tibi fīnem dī dederint.', o:['eris','ās','ēs'], a:0, ex:'Quaesieris: perfecto de subjuntivo de quaerō. Dederint es también perfecto de subjuntivo, en pregunta indirecta.', note:['Leer a Horacio','dos subjuntivos perfectos.']},
    {t:'cloze', step:3, kick:'Exercē · dum', text:'Rūsticus exspectat dum ___ amnis.', o:['dēfluat','dēfluit','dēflūxit'], a:0, ex:'Dum «hasta que» lleva subjuntivo: dēfluat.', note:['dum + subj.','hasta que.']},
    {t:'cloze', step:3, kick:'Exercē · futūrum perfectum', text:'Dum loquimur, fūg___ invida aetās.', o:['erit','it','iet'], a:0, ex:'Futuro perfecto (c. XIII): fūgerit, «habrá huido». Mientras hablamos, el tiempo ya se habrá ido.', note:['Repaso','futuro perfecto.']},
    {t:'pairs', step:3, kick:'Exercē · tempus', q:'Une cada palabra con su significado.', pairs:[['crās','mañana'],['hodiē','hoy'],['aetās','tiempo de la vida'],['spēs','esperanza'],['amnis','río']], note:['Vocabulario','del tiempo.']},
    {t:'mc', step:3, kick:'Exercē · rādīcēs', q:'¿Qué palabra española viene de crāstinus, «de mañana»?', o:['Procrastinar: dejar las cosas para mañana.','Crisis: el momento difícil del mañana.','Cristal: lo que deja ver el mañana.'], a:0, ex:'Prō-crāstināre: «echar hacia mañana». Tito, en este capítulo, es un procrastinador de manual.', note:['Crās','mañana.']},
    {t:'reading', step:4, title:'Carpe diem', src:'Horacio, Odas I 11 (23 a. C.) y Epístolas I 2, 40–43 (c. 20 a. C.) · texto latino auténtico', intro:'Primero la oda completa a Leucónoe, que consultaba a los astrólogos para saber cuánto iba a vivir. Después, los versos de la carta que Lucio le copió a Tito. Busca el perfecto de subjuntivo y el futuro perfecto.', lines:[
      {la:'Tū nē quaesieris, scīre nefās, quem mihi, quem tibi', es:'Tú no preguntes (no es lícito saberlo) qué final a mí, qué final a ti'},
      {la:'fīnem dī dederint, Leuconoē, nec Babylōniōs', es:'nos han dado los dioses, Leucónoe, ni consultes los cálculos'},
      {la:'temptāris numerōs. Ut melius, quidquid erit, patī!', es:'babilonios. ¡Cuánto mejor es aceptar lo que venga!'},
      {la:'Seu plūrīs hiemēs seu tribuit Iuppiter ultimam,', es:'Ya te haya concedido Júpiter muchos inviernos, ya sea este el último,'},
      {la:'quae nunc oppositīs dēbilitat pūmicibus mare', es:'este que ahora quiebra el mar Tirreno contra las rocas'},
      {la:'Tyrrhēnum: sapiās, vīna liquēs et spatiō brevī', es:'que se le oponen: sé sensata, filtra el vino y, porque la vida es breve,'},
      {la:'spem longam resecēs. Dum loquimur, fūgerit invida', es:'recorta la esperanza larga. Mientras hablamos, habrá huido el tiempo'},
      {la:'aetās: carpe diem, quam minimum crēdula posterō.', es:'envidioso: aprovecha el día y confía lo menos posible en el mañana.'},
      {la:'Dīmidium factī quī coepit habet; sapere audē,', es:'Quien ha empezado tiene hecha la mitad: atrévete a saber,'},
      {la:'incipe! Quī rēctē vīvendī prōrogat hōram,', es:'¡empieza! Quien aplaza la hora de vivir con rectitud'},
      {la:'rūsticus exspectat dum dēfluat amnis; at ille', es:'es como el campesino que espera a que el río termine de pasar; pero el río'},
      {la:'lābitur et lābētur in omne volūbilis aevum.', es:'corre y correrá, rodando, por todos los siglos.'}
    ], an:'Quaesieris, temptāris (= temptāveris) y dederint son perfectos de subjuntivo; fūgerit es futuro perfecto. Sapiās, liquēs, resecēs son subjuntivos de consejo: una orden amable. En la epístola, fíjate en el contraste de tiempos: lābitur et lābētur, «corre y correrá».'},
    {t:'pics', step:5, kick:'Repete · tesserae', note:['Repaso intercalado','Lugares de Roma.'], items:[['circus',['circus','theatrum','thermae']],['liber',['liber','tabula','villa']],['thermae',['thermae','forum','domus']]]},
    {t:'mc', step:6, kick:'Cōgitā · philosophia', q:'En 1784 Immanuel Kant tomó «Sapere audē» como lema de un ensayo famoso. ¿Cuál?', o:['¿Qué es la Ilustración?: atreverse a servirse del propio entendimiento sin la guía de otro.','El Discurso del método: atreverse a dudar de todo para encontrar una verdad segura.','La república: atreverse a salir de la caverna para mirar la luz del sol.'], a:0, ex:'Para Kant, la Ilustración es la salida del ser humano de su minoría de edad, de la que él mismo es culpable. Horacio lo decía de la vida moral; Kant lo extiende al uso público de la razón.', note:['Sapere audē','De Horacio a Kant.']},
    {t:'mc', step:6, kick:'Cōgitā · iūs', q:'Un brocardo dice: «Vigilantibus, nōn dormientibus, iūra subveniunt.» ¿Qué figura del Código Civil colombiano castiga a quien deja pasar el tiempo sin reclamar?', o:['La prescripción extintiva (artículos 2512 y 2535): las acciones se extinguen si no se ejercen durante el tiempo que fija la ley.','La tradición (artículo 740): el dueño entrega la cosa a otro con intención de transferirle el dominio, y así deja de ser suya.','La lesión enorme (artículo 1947): el contrato se deshace si una parte pagó menos de la mitad del precio justo de la cosa comprada.'], a:0, ex:'El derecho ayuda a los que están despiertos, no a los que duermen. Quien aplaza siempre su reclamo, como Tito sus libros, puede perderlo.', note:['Ruta del derecho','El tiempo también cuenta en el derecho.']},
    {t:'sent', step:6, note:['Sententia antiqua','El final de la oda: no es «haz lo que quieras», es «no le entregues tu vida al mañana».']},
    {t:'cando', step:6, note:['Autoevaluación','Ya reconozco el perfecto de subjuntivo, la prohibición y dum «hasta que».']}
  ];

  const RULES = [
    {title:'Perfecto de subjuntivo', rows:[['persona','perfecto de subjuntivo','futuro perfecto'],['ego','vīder<b>im</b>','vīder<b>ō</b>'],['tū','vīderis','vīderis'],['is, ea','vīderit','vīderit'],['nōs','vīderimus','vīderimus'],['vōs','vīderitis','vīderitis'],['eī, eae','vīderint','vīderint']],
      es:['Tema de perfecto + -erim, -eris, -erit, -erimus, -eritis, -erint.','Prohibición: nē + perfecto de subjuntivo (nē dīxeris) o nōlī + infinitivo (nōlī dīcere).','Dum + indicativo: «mientras». Dum + subjuntivo: «hasta que».']}
  ];
  const SENT = {la:'Carpe diem, quam minimum crēdula posterō.', es:'Aprovecha el día y confía lo menos posible en el mañana.', src:'Horacio, Odas I 11, 8 (23 a. C.)', know:['carpo','dies','credulus','posterus'], ask:'¿Qué cosa importante estás dejando para mañana? ¿Qué sería «cosechar» el día de hoy?'};
  const CANDO = ['Ya formo y reconozco el perfecto de subjuntivo.','Ya distingo dum «mientras» de dum «hasta que».','Ya leí una oda completa de Horacio en su latín original.'];
  const MOSAIC = ['horatius','carpo','dies','cras','hodie','crastinus','differo','sapio','audeo','incipio','dimidium','factum_n','amnis','defluo','aevum','credulus','posterus','spes','aetas','invidus','nefas','tempto','condiscipulus','edictum','praetor'];

  L.addChapter({key:'c29', order:29, gradus:4, n:'XXIX', title:'Horātius', desc:'En Roma, Tito deja los libros para mañana, y una carta de su padre le copia unos versos de Horacio. El perfecto de subjuntivo.',
    story:STORY, vocab:VOCAB, people:PEOPLE, forms:{differebat:'differo', differre:'differo', consultum:'iurisconsultus', iuris:'ius', crastinum:'crastinus', praetoris:'praetor', edicto:'edictum', publi:'publius', eamus:'eo', facti:'factum_n', dixeris:'dico', exspectaveris:'exspecto', quaesieris:'quaero', dederint:'do', ipso:'ipse', ultimam:'ultimus', hiemes:'hiems', pluris:'plus', vina:'vinum', spatio:'spatium', brevi:'brevis', minimum:'parvus', vivendi:'vivo', horam:'hora', labetur:'labor_d', labitur:'labor_d', aude:'audeo', sapere:'sapio', carpe:'carpo', legerat:'lego', potuit:'possum', fugerit:'fugio', melius:'bonus', pati:'patior', di:'deus', coepit:'coepi', saluto:'salus', salutem:'salus'}, lesson:LESSON, rules:RULES, sent:SENT, cando:CANDO, mosaic:MOSAIC,
    end:'En el Capítulo XXX, Tito vuelve a casa por unos días… y su padre toma una decisión sobre Syra, después de leer a Séneca.'});
})(window.LUCERNA);
