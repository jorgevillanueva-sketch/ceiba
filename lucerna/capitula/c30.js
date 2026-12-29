/* Lucerna · Capitulum XXX «Seneca» · Gradus IV.
   Verbos impersonales (decet, licet, oportet, placet); subjuntivo de precepto; la corrección retórica con immō.
   Fuente verificada (PerseusDL, Séneca, Epístolas a Lucilio 47, 1; 10; 11). */
(function (L) {
  const STORY = [
    {w:'N', la:'Mēnse Decembrī Titus ad Sāturnālia domum rediit.', es:'En el mes de diciembre Tito volvió a casa para las Saturnales.', pic:'domus', gl:['Sāturnālia: fēriae Sāturnī, ā diē XVII mēnsis Decembris']},
    {w:'N', la:'Sāturnālibus dominī servīs cēnam dant, et servī cum dominīs cēnant.', es:'En las Saturnales los amos les ofrecen la cena a los esclavos, y los esclavos cenan con los amos.', pic:'cena'},
    {w:'S', la:'Domina, nōlī mihi cēnam parāre! Ego ancilla sum.', es:'¡Señora, no me prepares la cena! Yo soy una esclava.', pic:'femina'},
    {w:'F', la:'Hodiē Sāturnālia sunt, Syra. Sedē et cēnā nōbīscum!', es:'Hoy son las Saturnales, Sira. ¡Siéntate y cena con nosotros!', pic:'femina'},
    {w:'T', la:'Rōmae epistulam Senecae dē servīs lēgī. Audī, pater: «Servī sunt. Immō hominēs.»', es:'En Roma leí una carta de Séneca sobre los esclavos. Escucha, papá: «Son esclavos. No: son hombres.»', pic:'liber', gl:['immō: nōn ita, sed potius']},
    {w:'L', la:'Rēctē dīcit Seneca. Syra multōs annōs nōbīscum vīxit et līberōs nostrōs quasi suōs cūrāvit.', es:'Séneca tiene razón. Sira ha vivido muchos años con nosotros y ha cuidado a nuestros hijos como si fueran suyos.', pic:'vir', gl:['quasi: sīcut sī']},
    {w:'F', la:'Lūcī, nōnne decet eam līberam esse?', es:'Lucio, ¿no es justo que sea libre?', pic:'femina', gl:['decet: aequum et pulchrum est']},
    {w:'L', la:'Decet, et licet. Crās apud praesidem prōvinciae Syram manūmittēmus.', es:'Es justo, y la ley lo permite. Mañana, ante el gobernador de la provincia, liberaremos a Sira.', pic:'ius', gl:['manūmittere: servum līberum facere', 'praeses: quī prōvinciam regit']},
    {w:'S', la:'Domina… ego… lībera? Grātiās vōbīs agō!', es:'Señora… ¿yo… libre? ¡Gracias!', pic:'femina'},
    {w:'N', la:'Postrīdiē lictor festūcā Syram tetigit, et praeses dīxit eam līberam esse. Sīc Syra līberta facta est.', es:'Al día siguiente un lictor tocó a Sira con una varita, y el gobernador declaró que era libre. Así Sira se convirtió en liberta.', pic:'ius', gl:['festūca: virga tenuis', 'līberta: quae ex ancillā lībera facta est']},
    {w:'U', la:'Syra, nunc lībera es. Num nōs relinquēs?', es:'Sira, ahora eres libre. ¿No nos irás a dejar?', pic:'puella', gl:['num: «¿acaso…?» (c. XXV)']},
    {w:'S', la:'Numquam! Līberta vestra sum, sed etiam amīca.', es:'¡Nunca! Soy su liberta, pero también su amiga.', pic:'familia'}
  ];

  const VOCAB = {
    seneca:{la:'Seneca, -ae m.', def:'Lūcius Annaeus Seneca (c. 4 a. Chr.–65 p. Chr.), philosophus Stōicus Cordubēnsis', es:'Séneca', f:'seneca senecae senecam'},
    saturnalia:{la:'Sāturnālia, -ium n. pl.', def:'fēriae Sāturnī mēnse Decembrī', es:'las Saturnales', f:'saturnalia saturnalibus saturnalium', rad:'saturnal'},
    december:{la:'December, Decembris (mēnsis)', def:'mēnsis duodecimus', es:'diciembre', f:'december decembri decembris', rad:'diciembre'},
    decet:{la:'decet, decēre, decuit (+ acc.)', def:'aequum et pulchrum est', es:'conviene, es propio de', f:'decet decuit decere', rad:'decente, decoro'},
    oportet:{la:'oportet, oportēre, oportuit', def:'necesse est (officiō)', es:'es necesario, se debe', f:'oportet oportuit'},
    placet:{la:'placet, placēre, placuit (+ dat.)', def:'grātum est; probātur', es:'agrada; parece bien', f:'placet placuit placere', rad:'placer, plácet'},
    liber_adj:{la:'līber, lībera, līberum', def:'nōn servus', es:'libre', f:'libera liberam liberum liberos liberae liberi', rad:'libre, libertad'},
    libertus:{la:'lībertus, -ī m. / līberta, -ae f.', def:'quī (quae) ex servō lībera facta est', es:'liberto, liberta', f:'libertus liberta libertam liberti', rad:'liberto'},
    libertas:{la:'lībertās, lībertātis f.', def:'condiciō hominis līberī', es:'libertad', rad:'libertad'},
    manumitto:{la:'manūmittō, manūmittere, manūmīsī, manūmissum', def:'servum līberum facit', es:'manumitir, liberar a un esclavo', f:'manumitto manumittemus manumisit manumittere', rad:'manumisión'},
    praeses:{la:'praeses, praesidis m.', def:'quī prōvinciam regit', es:'gobernador', f:'praeses praesidem praesidis', rad:'presidente, presidir'},
    lictor:{la:'lictor, lictōris m.', def:'quī magistrātum comitātur cum fascibus', es:'lictor'},
    festuca:{la:'festūca, -ae f.', def:'virga tenuis (in manūmissiōne)', es:'varita'},
    amica:{la:'amīca, -ae f.', def:'fēmina quam amāmus ut amīcum', es:'amiga'},
    quasi:{la:'quasi', def:'sīcut sī', es:'como si, casi', rad:'cuasi'},
    familiariter:{la:'familiāriter', def:'ut in familiā; amīcē', es:'con familiaridad', rad:'familiar'},
    eruditio:{la:'ērudītiō, ērudītiōnis f.', def:'doctrīna', es:'cultura, erudición', f:'eruditio eruditionem', rad:'erudición'},
    contubernalis:{la:'contubernālis, -is m.', def:'quī eādem domō aut tabernāculō ūtitur', es:'compañero de casa, camarada', f:'contubernalis contubernales'},
    conservus:{la:'cōnservus, -ī m.', def:'quī cum aliō servit', es:'compañero de esclavitud', f:'conservus conservi'},
    tantundem:{la:'tantundem', def:'tantum idem', es:'otro tanto, lo mismo'},
    semen:{la:'sēmen, sēminis n.', def:'unde planta nāscitur; orīgō', es:'semilla', f:'semen seminis seminibus', rad:'semen, seminario, sembrar'},
    fruor:{la:'fruor, fruī, frūctus sum (+ abl.)', def:'gaudet rē ūtēns', es:'disfrutar, gozar de', f:'fruor frui fruitur', rad:'fruto, disfrutar'},
    aeque:{la:'aequē', def:'eōdem modō', es:'igualmente', rad:'equitativo'},
    spiro:{la:'spīrō, spīrāre, spīrāvī', def:'animam dūcit', es:'respirar', f:'spiro spirare spirat', rad:'respirar, espíritu'},
    ingenuus:{la:'ingenuus, -a, -um', def:'līber nātus', es:'nacido libre', f:'ingenuus ingenuum', rad:'ingenuo'},
    summa:{la:'summa, -ae f.', def:'quod est praecipuum; tōtum', es:'lo esencial, el resumen', rad:'suma, en suma'},
    quemadmodum:{la:'quemadmodum', def:'quō modō, sīcut', es:'como, del mismo modo que'}
  };

  const LESSON = [
    {t:'story', step:0, note:['Las Saturnales','Del 17 de diciembre en adelante, los romanos celebraban las Saturnales: se intercambiaban regalos, se encendían velas y los amos servían la mesa a los esclavos. Séneca, filósofo estoico nacido en Córdoba, en Hispania, escribió en ese clima su carta 47.']},
    {t:'mc', step:1, lat:1, kick:'Intellege · responde en latín', q:'Quid Titus Rōmae lēgit?', o:['Epistulam Senecae dē servīs.','Ēdictum praetōris dē servīs.','Carmen Ovidiī dē Īcarō.'], a:0, ex:'«Rōmae epistulam Senecae dē servīs lēgī.»', note:['Recordar','La carta que cambia la casa.']},
    {t:'mc', step:1, listen:1, kick:'Intellege · escucha', q:'¿Qué deciden Lucio y Flavia?', o:['Dar la libertad a Sira ante el gobernador de la provincia.','Pagarle a Sira un viaje a Siria para que busque a su familia.','Comprar otra esclava para que Sira trabaje menos en la cocina.'], a:0, ex:'«Crās apud praesidem prōvinciae Syram manūmittēmus.» La manumisión vindictā se hacía ante un magistrado.', note:['La manumisión','Un acto jurídico romano.']},
    {t:'mc', step:1, kick:'Intellege · iūs Rōmānum', q:'Después de la manumisión, ¿qué es Sira?', o:['Una liberta: libre, pero ligada a sus antiguos amos (ahora sus patronos) por deberes de respeto.','Una esclava pública: ya no sirve a la familia, sino a los magistrados de la provincia entera.','Una ciudadana sin ningún vínculo con la familia: no les debe nada ni puede volver a verlos.'], a:0, ex:'Los libertos debían a su patrono obsequium (respeto) y a veces ciertos servicios (operae). Muchos prosperaron: el padre de Horacio era un liberto.', note:['Libertos','Una condición intermedia.']},
    {t:'grammar', step:2, kick:'Invenī · verba impersōnālia', q:'«Decet eam līberam esse.» «Hoc prūdentiam tuam decet.» «Quantum tibi in servum liceat.» ¿Qué tienen de especial decet y licet?', ex2:[['decet + acusativo','conviene a alguien, es propio de alguien'],['licet + dativo','le está permitido a alguien'],['oportet + acusativo e infinitivo','es necesario que…'],['placet + dativo','le parece bien a alguien']], o:['Son impersonales: solo se usan en tercera persona del singular, sin un sujeto personal.','Son deponentes: tienen forma pasiva y significado activo, y se conjugan en todas las personas.','Son defectivos de pasado: solo se usan en perfecto, aunque su significado sea presente.'], a:0, ex:'Como el español «conviene», «hace falta». Por eso decimos «licencia», «lícito», «decente», «plácet» (el visto bueno).', note:['Impersonales','Siempre en tercera persona.']},
    {t:'grammar', step:2, kick:'Invenī · coniūnctīvus praeceptī', q:'«Sīc cum īnferiōre vīvās, quemadmodum tēcum superiōrem velīs vīvere.» ¿Por qué vīvās y no vīve?', ex2:[['vīve!','¡vive! (orden directa)'],['vīvās','vive, procura vivir (consejo general)'],['sapiās','sé sensata (Horacio, c. XXIX)']], o:['Es subjuntivo de precepto: una norma de conducta dicha con suavidad, válida para siempre.','Es imperfecto de subjuntivo: una condición imposible dicha con tristeza, válida solo en el pasado.','Es futuro perfecto: una predicción sobre lo que habrá ocurrido cuando el esclavo sea libre.'], a:0, ex:'Séneca no da órdenes a su amigo: le propone una regla de vida. La regla es una forma de la llamada regla de oro.', note:['Subjuntivo de precepto','Una orden amable.']},
    {t:'grammar', step:2, kick:'Invenī · correctiō', q:'«Servī sunt. Immō hominēs.» ¿Qué hace immō?', ex2:[['servī sunt','(dices que) son esclavos'],['immō hominēs','no: más bien son hombres'],['immō cōnservī','no: más bien compañeros de esclavitud']], o:['Corrige lo dicho y lo sustituye por algo más exacto: es la figura llamada correctiō.','Repite lo dicho con las mismas palabras para que se recuerde: es la figura llamada anaphora.','Compara dos cosas que se parecen para explicarlas mejor: es la figura llamada similitūdō.'], a:0, ex:'Séneca imagina a un interlocutor que repite «son esclavos», y cada vez lo corrige con un grado más de cercanía: hombres, compañeros, amigos humildes, compañeros de servidumbre.', note:['Immō','Corrección retórica.']},
    {t:'rule', r:0, step:2, note:['Verbos impersonales','La tabla de este capítulo.']},
    {t:'cloze', step:3, kick:'Exercē · decet', text:'Decet ___ līberam esse.', o:['eam','ea','eī'], a:0, ex:'Decet + acusativo con infinitivo: eam.', note:['decet','acusativo.']},
    {t:'cloze', step:3, kick:'Exercē · licet', text:'Quantum ___ in servum liceat?', o:['tibi','tē','tuus'], a:0, ex:'Licet + dativo: tibi.', note:['licet','dativo.']},
    {t:'cloze', step:3, kick:'Exercē · praeceptum', text:'Sīc cum īnferiōre ___, quemadmodum tēcum superiōrem velīs vīvere.', o:['vīvās','vīvis','vīvēs'], a:0, ex:'Subjuntivo de precepto: vīvās.', note:['Subjuntivo','de precepto.']},
    {t:'cloze', step:3, kick:'Exercē · immō', text:'Servī sunt. ___ hominēs.', o:['Immō','Etiam','Nōnne'], a:0, ex:'Immō corrige: «no, más bien».', note:['correctiō','immō.']},
    {t:'pairs', step:3, kick:'Exercē · servitūs et lībertās', q:'Une cada palabra con su significado.', pairs:[['servus','esclavo'],['lībertus','liberto'],['ingenuus','nacido libre'],['manūmittō','liberar a un esclavo'],['cōnservus','compañero de esclavitud']], note:['Vocabulario','jurídico.']},
    {t:'mc', step:3, kick:'Exercē · rādīcēs', q:'Manūmittere es «soltar de la mano» (manus + mittō). ¿Qué palabra española conserva esa idea?', o:['Emancipar (y emancipación): de ex + manus + capiō, «sacar de la mano», del poder ajeno.','Manicura (y manicurista): de manus + cūra, «cuidado de las manos», propio de los ricos.','Mantel (y mantelería): de mantēlum, «paño para las manos», que se ponía en la mesa.'], a:0, ex:'En Roma, manus era también el poder del padre o del marido. Emancipar a un hijo era sacarlo de la patria potestad.', note:['Manus','mano y poder.']},
    {t:'reading', step:4, title:'Servī sunt. Immō hominēs.', src:'Séneca, Epístolas a Lucilio 47, 1; 10 y 11 (c. 64 d. C.) · texto latino auténtico (selección)', intro:'Lucilio, amigo de Séneca, trataba con familiaridad a sus esclavos, y algunos se burlaban de él. Séneca le escribe para darle la razón. Busca los verbos impersonales y el subjuntivo de precepto.', lines:[
      {la:'Seneca Lūcīliō suō salūtem.', es:'Séneca saluda a su querido Lucilio.'},
      {la:'Libenter ex īs, quī ā tē veniunt, cognōvī familiāriter tē cum servīs tuīs vīvere.', es:'Con gusto he sabido, por los que vienen de tu parte, que tratas con familiaridad a tus esclavos.'},
      {la:'Hoc prūdentiam tuam, hoc ērudītiōnem decet.', es:'Esto es propio de tu sensatez, de tu cultura.'},
      {la:'Servī sunt. Immō hominēs. Servī sunt. Immō contubernālēs.', es:'«Son esclavos.» No: son hombres. «Son esclavos.» No: son compañeros de casa.'},
      {la:'Servī sunt. Immō humilēs amīcī. Servī sunt. Immō cōnservī,', es:'«Son esclavos.» No: son amigos humildes. «Son esclavos.» No: son compañeros de esclavitud,'},
      {la:'sī cōgitāveris tantundem in utrōsque licēre fortūnae.', es:'si piensas que la fortuna tiene el mismo poder sobre unos y otros.'},
      {la:'Vīs tū cōgitāre istum, quem servum tuum vocās, ex īsdem sēminibus ortum', es:'Piensa, te lo ruego, que ese a quien llamas tu esclavo nació de las mismas semillas,'},
      {la:'eōdem fruī caelō, aequē spīrāre, aequē vīvere, aequē morī!', es:'goza del mismo cielo, respira igual, vive igual, muere igual.'},
      {la:'Tam tū illum vidēre ingenuum potes quam ille tē servum.', es:'Tú puedes verlo a él libre tanto como él puede verte a ti esclavo.'},
      {la:'Haec tamen praeceptī meī summa est: sīc cum īnferiōre vīvās,', es:'Este es, en resumen, mi consejo: trata a tu inferior'},
      {la:'quemadmodum tēcum superiōrem velīs vīvere.', es:'como querrías que tu superior te tratara a ti.'}
    ], an:'Decet y licēre son impersonales; vīvās y velīs, subjuntivos de precepto. «Vīs tū cōgitāre…!» es una fórmula coloquial: literalmente «¿quieres pensar…?», pero significa «¡piensa!». Sī cōgitāveris: futuro perfecto en la condición (c. XIII).'},
    {t:'pics', step:5, kick:'Repete · tesserae', note:['Repaso intercalado','Casa y familia.'], items:[['domus',['domus','villa','officina']],['cena',['cena','forum','navis']],['familia',['familia','miles','imperator']]]},
    {t:'mc', step:6, kick:'Cōgitā · philosophia', q:'Séneca afirma la humanidad común de amos y esclavos, pero no pide abolir la esclavitud. ¿Cómo se entiende eso?', o:['Para el estoicismo, la libertad verdadera es interior y todos los seres humanos comparten la razón; Séneca reforma el trato, pero no cuestiona la institución.','Séneca era abolicionista: presentó al Senado una ley para liberar a todos los esclavos, y Nerón lo condenó por esa razón, según cuenta Tácito.','Para el estoicismo, los esclavos no tienen razón ni alma propia; Séneca solo pide tratarlos bien porque así trabajan más y cuestan menos.'], a:0, ex:'Es una tensión real, y conviene decirlo con honestidad: la idea de dignidad común estaba ahí, pero tardó siglos en convertirse en derecho. ¿Qué injusticias aceptamos hoy porque «siempre han sido así»?', note:['Estoicismo','Dignidad sin abolición.']},
    {t:'mc', step:6, kick:'Cōgitā · iūs', q:'¿Qué dice hoy la Constitución de Colombia sobre la esclavitud?', o:['El artículo 17 prohíbe la esclavitud, la servidumbre y la trata de seres humanos en todas sus formas.','El artículo 17 la permite de manera excepcional cuando una persona no puede pagar sus deudas.','No la menciona, porque la Ley de manumisión de 1851 ya había resuelto el asunto.'], a:0, ex:'En Colombia, la Ley del 21 de mayo de 1851 abolió la esclavitud desde el 1 de enero de 1852. La trata de personas y el trabajo forzoso siguen existiendo en el mundo: por eso la prohibición sigue en la Constitución.', note:['Ruta del derecho','Artículo 17.']},
    {t:'sent', step:6, note:['Sententia antiqua','Dos palabras bastan para corregir una época: immō hominēs.']},
    {t:'cando', step:6, note:['Autoevaluación','Ya uso los verbos impersonales y reconozco el subjuntivo de precepto.']}
  ];

  const RULES = [
    {title:'Verbos impersonales', rows:[['verbo','construcción','ejemplo','traducción'],['decet','acusativo (+ infinitivo)','decet eam līberam esse','conviene que ella sea libre'],['licet','dativo (+ infinitivo)','licet tibi abīre','te está permitido irte'],['oportet','acusativo + infinitivo','oportet nōs discere','es necesario que aprendamos'],['placet','dativo','mihi placet','me parece bien'],['subj. de precepto','2.ª persona','sīc vīvās','vive así (como norma)']],
      es:['Los verbos impersonales se usan en tercera persona del singular y no tienen sujeto personal.','El subjuntivo de precepto expresa una regla de conducta general, más suave que el imperativo.','Immō corrige lo dicho: «no, más bien…».']}
  ];
  const SENT = {la:'Servī sunt. Immō hominēs.', es:'Son esclavos. No: son hombres.', src:'Séneca, Epístolas a Lucilio 47, 1 (c. 64 d. C.)', know:['servus','sum','immo','homo'], ask:'¿A quién tratamos hoy como «solo» algo (solo un empleado, solo un extranjero, solo un estudiante)? ¿Qué cambiaría si dijéramos «immō hominēs»?'};
  const CANDO = ['Ya uso decet, licet, oportet y placet.','Ya reconozco el subjuntivo de precepto.','Ya leí a Séneca en su latín original.'];
  const MOSAIC = ['seneca','saturnalia','servus','ancilla','liber_adj','libertus','libertas','manumitto','praeses','lictor','festuca','decet','licet','oportet','placet','homo','contubernalis','conservus','ingenuus','semen','fruor','spiro','aeque','quemadmodum','summa'];

  L.addChapter({key:'c30', order:30, gradus:4, n:'XXX', title:'Seneca', desc:'En las Saturnales, Tito lee en casa la carta de Séneca sobre los esclavos, y la familia toma una decisión sobre Sira. Verbos impersonales.',
    story:STORY, vocab:VOCAB, forms:{facta:'fio', inferiore:'inferior', superiorem:'superior', istum:'iste', rediit:'redeo', sede:'sedeo', cena:'ceno', manumittemus:'manumitto', tetigit:'tango', vixit:'vivo', curavit:'curo', relinques:'relinquo', is:'is', isdem:'idem', eodem:'idem', ortum:'orior', mori:'morior', velis:'volo', liceat:'licet', licere:'licet', cogitaveris:'cogito', egit:'ago', amicae:'amica', libera:'liber_adj', liberam:'liber_adj'}, lesson:LESSON, rules:RULES, sent:SENT, cando:CANDO, mosaic:MOSAIC,
    end:'En el Capítulo XXXI, muchos siglos después, una lámpara de Lucio llega a manos de un joven inquieto en el norte de África: Agustín.'});
})(window.LUCERNA);
