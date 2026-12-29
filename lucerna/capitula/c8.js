/* Lucerna · Capitulum VIII «Thermae» · Gradus I · contenido original (método natural). */
(function (L) {
  const STORY = [
    {w:'N', la:'Post labōrem Lūcius et Titus ad thermās eunt.', es:'Después del trabajo Lucio y Tito van a las termas.', pic:'thermae', gl:['labor ↔ ōtium', 'it → eunt (plūrēs)']},
    {w:'N', la:'Lūcius quadrantem dat: id est pretium thermārum.', es:'Lucio paga un cuadrante: ese es el precio de las termas.', pic:'thermae', gl:['quadrāns: parva pecūnia', 'id = hoc']},
    {w:'N', la:'In thermīs sunt apodytērium, tepidārium, caldārium et frīgidārium.', es:'En las termas hay vestuario, sala templada, sala caliente y sala fría.', pic:'thermae', gl:['calidus ↔ frīgidus', 'tepidus: inter calidum et frīgidum']},
    {w:'N', la:'In apodytēriō Lūcius vestīmenta sua dēpōnit. Titus quoque vestīmenta sua dēpōnit.', es:'En el vestuario Lucio se quita su ropa. Tito también se quita su ropa.', pic:'thermae', gl:['vestīmenta 👕', 'suus ☞ is ipse']},
    {w:'T', la:'Pater, ecce Quīntus! Is cum patre suō venit.', es:'Padre, ¡mira a Quinto! Él viene con su padre.', pic:'puer', gl:['is = ille puer']},
    {w:'Q', la:'Salvē, Tite! Hic est pater meus, Sextus.', es:'¡Hola, Tito! Este es mi padre, Sexto.', pic:'puer', gl:['hic ☞ prope mē']},
    {w:'N', la:'Sextus Lūcium salūtat: eī amīcī sunt.', es:'Sexto saluda a Lucio: ellos son amigos.', pic:'vir', gl:['eī = illī virī']},
    {w:'N', la:'Prīmum in tepidāriō sedent, deinde in caldāriō sūdant.', es:'Primero se sientan en la sala templada, luego sudan en la sala caliente.', pic:'thermae', gl:['prīmum → deinde', 'sūdant 💧']},
    {w:'T', la:'Caldārium nimis calidum est! Ego ad frīgidārium eō!', es:'¡La sala caliente está demasiado caliente! ¡Yo me voy a la sala fría!', pic:'puer', gl:['nimis: plūs quam satis', 'eō = ego eō']},
    {w:'N', la:'Titus et Quīntus in aquam frīgidam saliunt. Aqua frīgida eōs dēlectat.', es:'Tito y Quinto saltan al agua fría. El agua fría les encanta.', pic:'thermae', gl:['saliunt ⤴', 'eōs = Titum et Quīntum']},
    {w:'Q', la:'Quot virī in thermīs sunt, Tite? Num centum?', es:'¿Cuántos hombres hay en las termas, Tito? ¿Acaso cien?', pic:'puer', gl:['centum = C', 'num? — nōn']},
    {w:'T', la:'Decem, vīgintī, trīgintā, quadrāgintā, quīnquāgintā… Plūs quam quīnquāgintā sunt, sed nōn centum!', es:'Diez, veinte, treinta, cuarenta, cincuenta… ¡Son más de cincuenta, pero no cien!', pic:'thermae', gl:['X XX XXX XL L', 'plūs ↔ minus']},
    {w:'N', la:'Servus corpus Lūciī strigile pūrgat.', es:'Un esclavo limpia el cuerpo de Lucio con la estrígila.', pic:'thermae', gl:['corpus: caput, manūs, pedēs', 'strigilis: ferrum curvum', 'pūrgat: pūrum facit']},
    {w:'L', la:'Hae thermae optimae sunt! Illae thermae prope forum parvae sunt.', es:'¡Estas termas son excelentes! Aquellas termas, cerca del foro, son pequeñas.', pic:'vir', gl:['hic (prope) ↔ ille (procul)']},
    {w:'N', la:'Tum domum redeunt. Titus laetus est: corpus eius pūrum est.', es:'Luego vuelven a casa. Tito está contento: su cuerpo está limpio.', pic:'via', gl:['redeunt = iterum eunt', 'eius = Titī']}
  ];

  const VOCAB = {
    labor:{la:'labor, labōris m.', def:'labor ↔ ōtium', es:'trabajo, esfuerzo', rad:'labor, laboral, laborioso'},
    otium:{la:'ōtium, -iī n.', def:'ōtium ↔ labor', es:'tiempo libre, descanso', rad:'ocio, ocioso, negocio (nec-ōtium)'},
    thermae:{la:'thermae, -ārum f. pl.', def:'balnea pūblica', es:'termas, baños públicos', pic:'thermae', rad:'termas, termal, térmico'},
    eo:{la:'eō, īre, iī, itum', def:'ambulat, venit ⇨', es:'ir', f:'eo is it imus itis eunt ibam ibas ibat ibamus ibatis ibant ibo ibis ibit ibimus ibitis ibunt ii isti iit iimus istis ierunt ieram ierat ierant iero ierit i ite ire isse iens euntem euntes eundo eundum eam eat eant irem iret', rad:'ir (ire), itinerario, éxito'},
    redeo:{la:'redeō, redīre, rediī, reditum', def:'iterum it, domum it', es:'volver, regresar', f:'redeo redis redit redimus reditis redeunt redibam redibas redibat redibamus redibatis redibant redibo redibis redibit redibimus redibitis redibunt redii rediisti rediit redierunt redieram redierat redi redite redire rediens redeuntem', rad:'rédito'},
    quadrans:{la:'quadrāns, quadrantis m.', def:'parva pecūnia: pars quārta assis', es:'cuadrante (moneda pequeña, la cuarta parte de un as)', rad:'cuadrante'},
    is:{la:'is, ea, id', def:'is = ille, dē quō dīcimus', es:'él, ella, ello; ese, esa, eso', f:'is ea id eius ei eum eam eo ea ii ei eae eorum earum eis iis eos eas', rad:'(cf. «idéntico», de idem)'},
    ille:{la:'ille, illa, illud', def:'ille (procul) ↔ hic (prope)', es:'aquel, aquella; él, ella', f:'ille illa illud illius illi illum illam illo illa illae illorum illarum illis illos illas', rad:'él, ella, lo, la, el (artículo)'},
    suus:{la:'suus, -a, -um', def:'suus ☞ is ipse (subiectum)', es:'su, suyo (del sujeto)', rad:'suyo, su'},
    noster:{la:'noster, nostra, nostrum', def:'noster ☞ nōs', es:'nuestro', rad:'nuestro'},
    vester:{la:'vester, vestra, vestrum', def:'vester ☞ vōs', es:'vuestro, de ustedes', rad:'vuestro'},
    pretium:{la:'pretium, -iī n.', def:'quanta pecūnia?', es:'precio', rad:'precio, aprecio, precioso'},
    apodyterium:{la:'apodytērium, -iī n.', def:'ibi vestīmenta dēpōnimus', es:'vestuario', pic:'thermae'},
    tepidarium:{la:'tepidārium, -iī n.', def:'cella tepida', es:'sala templada', pic:'thermae', rad:'tibio (de tepidus)'},
    caldarium:{la:'caldārium, -iī n.', def:'cella calida', es:'sala caliente', pic:'thermae', rad:'caldera, caldo'},
    frigidarium:{la:'frīgidārium, -iī n.', def:'cella frīgida', es:'sala fría', pic:'thermae', rad:'frigorífico'},
    calidus:{la:'calidus, -a, -um', def:'calidus ↔ frīgidus 🔥', es:'caliente', rad:'cálido, caldo'},
    frigidus:{la:'frīgidus, -a, -um', def:'frīgidus ↔ calidus ❄', es:'frío', rad:'frío, frígido, frigorífico'},
    tepidus:{la:'tepidus, -a, -um', def:'inter calidum et frīgidum', es:'tibio', rad:'tibio, tepidez'},
    vestimentum:{la:'vestīmentum, -ī n.', def:'tunica, toga 👕', es:'vestido, ropa', rad:'vestimenta, vestir'},
    depono:{la:'dēpōnō, dēpōnere, dēposuī, dēpositum', def:'pōnit, ā sē removet', es:'dejar, quitarse', rad:'depositar, depósito, deponer'},
    sextus:{la:'Sextus, -ī m.', def:'pater Quīntī', es:'Sexto', pic:'vir'},
    primum:{la:'prīmum', def:'prīmum → deinde', es:'primero, en primer lugar'},
    deinde:{la:'deinde', def:'prīmum → deinde', es:'después, luego'},
    sudo:{la:'sūdō, sūdāre, sūdāvī, sūdātum', def:'💧 in caldāriō', es:'sudar', rad:'sudar, sudor'},
    nimis:{la:'nimis', def:'plūs quam satis', es:'demasiado'},
    salio:{la:'saliō, salīre, saluī, saltum', def:'⤴', es:'saltar', rad:'salir, salto, saltar'},
    delecto:{la:'dēlectō, dēlectāre, dēlectāvī, dēlectātum', def:'laetum facit', es:'deleitar, encantar', rad:'deleitar, delectación'},
    num:{la:'num?', def:'num? — nōn (respōnsum exspectātum)', es:'¿acaso…? (espera un no)'},
    centum:{la:'centum', def:'C', es:'cien', rad:'cien, centena, céntimo, centenario'},
    viginti:{la:'vīgintī', def:'XX', es:'veinte', rad:'veinte, vigésimo'},
    triginta:{la:'trīgintā', def:'XXX', es:'treinta', rad:'treinta'},
    quadraginta:{la:'quadrāgintā', def:'XL', es:'cuarenta', rad:'cuarenta, cuaresma'},
    quinquaginta:{la:'quīnquāgintā', def:'L', es:'cincuenta', rad:'cincuenta'},
    sexaginta:{la:'sexāgintā', def:'LX', es:'sesenta', rad:'sesenta, sexagenario'},
    ibi:{la:'ibi', def:'ibi ↔ hīc', es:'allí', rad:'(cf. ibídem)'},
    nec:{la:'nec, neque', def:'et nōn', es:'y no, ni', f:'nec neque'},
    plus:{la:'plūs, plūris', def:'plūs ↔ minus', es:'más', rad:'plus, plural'},
    minus:{la:'minus', def:'minus ↔ plūs', es:'menos', rad:'menos, minusválido'},
    corpus:{la:'corpus, corporis n.', def:'caput, manūs, pedēs', es:'cuerpo', rad:'cuerpo, corporal, corpulento'},
    strigilis:{la:'strigilis, strigilis f.', def:'ferrum curvum: corpus pūrgat', es:'estrígila (rascador para el aseo)', pic:'thermae'},
    purgo:{la:'pūrgō, pūrgāre, pūrgāvī, pūrgātum', def:'pūrum facit', es:'limpiar, purgar', rad:'purgar, purga, expurgar'},
    purus:{la:'pūrus, -a, -um', def:'sine sordibus', es:'puro, limpio', rad:'puro, pureza'},
    oro:{la:'ōrō, ōrāre, ōrāvī, ōrātum', def:'deōs rogat', es:'rogar, orar; hablar', rad:'orar, oración, orador'},
    ut:{la:'ut', def:'ut sit: ad hoc ut', es:'que, para que; como'},
    mens:{la:'mēns, mentis f.', def:'animus quī cōgitat', es:'mente', rad:'mente, mental'},
    sanus:{la:'sānus, -a, -um', def:'sānus ↔ aeger', es:'sano', rad:'sano, sanidad, sanar'}
  };

  const LESSON = [
    {t:'story', step:0, note:['Las termas','Las termas eran mucho más que baños: allí se hacía ejercicio, se conversaba y se cerraban negocios. La entrada costaba muy poco (un cuadrante). El recorrido iba del vestuario a las salas templada, caliente y fría.']},
    {t:'mc', step:1, lat:1, kick:'Intellege · responde en latín', q:'Quis cum Quīntō venit?', o:['Pater eius, Sextus.','Frāter eius.','Orbilius magister.'], a:0, ex:'«Hic est pater meus, Sextus.» Eius significa «de él»: pater eius, «el padre de él».', note:['Pronombres en contexto','Eius, eī, eōs: los pronombres se entienden porque los personajes ya se conocen.']},
    {t:'mc', step:1, listen:1, kick:'Intellege · escucha', q:'Cūr Titus ad frīgidārium it?', o:['Quia caldārium nimis calidum est.','Quia frīgidārium calidum est.','Quia Quīntus ibi dormit.'], a:0, ex:'«Caldārium nimis calidum est!» Nimis significa «demasiado».', note:['Causa','La pregunta cūr? exige leer la oración del personaje.']},
    {t:'mc', step:1, kick:'Intellege', q:'Quot virī in thermīs sunt?', o:['Plūs quam quīnquāgintā, sed nōn centum.','Centum virī et multī servī.','Decem virī, sed nūllī puerī.'], a:0, ex:'Tito cuenta de diez en diez: son más de cincuenta, pero no llegan a cien.', note:['Números grandes','Se cuentan de diez en diez, como hace Tito.']},
    {t:'grammar', step:2, kick:'Invenī · prōnōmina', q:'Fíjate en las palabras resaltadas. ¿A quién se refieren?', ex2:[['Ecce Quīntus! <b>Is</b> cum patre venit.','is = Quīntus'],['<b>Eī</b> amīcī sunt.','eī = Lūcius et Sextus'],['Aqua <b>eōs</b> dēlectat.','eōs = Titum et Quīntum'],['Corpus <b>eius</b> pūrum est.','eius = Titī']], o:['Son formas de un mismo pronombre (is, ea, id) que reemplaza a una persona ya nombrada, en distintos casos.','Son formas del verbo sum que cambian según la persona que habla, con distintos tiempos.','Son adverbios de lugar que indican si alguien está cerca o lejos de quien habla.'], a:0, ex:'Is, ea, id es el pronombre de tercera persona: se declina como un adjetivo y cambia de caso según su función (is sujeto, eum objeto, eius «de él», eī «a él»).', note:['Anáfora','Los pronombres evitan repetir nombres. Seguir a quién se refieren es una destreza de lectura básica.']},
    {t:'rule', r:0, step:2, note:['Is, hic, ille','Ille dio en español el artículo el, la, lo y el pronombre él: illum › lo, illa › la.']},
    {t:'grammar', step:2, kick:'Invenī · suus et eius', q:'Compara. ¿Qué diferencia hay entre suus y eius?', ex2:[['Lūcius vestīmenta <b>sua</b> dēpōnit.','(su propia ropa, la de Lucio)'],['Servus corpus <b>eius</b> pūrgat.','(el cuerpo de él, de otro)']], o:['Suus se refiere al sujeto de la oración; eius, a otra persona.','Suus se usa con cosas y eius, solo con personas.','Suus se refiere a varios dueños; eius, a un solo dueño.'], a:0, ex:'Suus es reflexivo: «su propio». Eius no es reflexivo: «de él (de otro)». El español «su» no distingue y a veces resulta ambiguo.', note:['Una precisión que el español no tiene','El latín distingue lo que el español confunde: «Pedro vio a Juan en su casa» (¿de quién?).']},
    {t:'rule', r:1, step:2, note:['Números hasta cien','Las decenas terminan en -gintā. Los romanos usaban cifras con sumas y restas: XL = 50 − 10.']},
    {t:'cloze', step:3, kick:'Exercē · prōnōmina', text:'Ecce Tullia! ___ in hortō est.', o:['Ea','Is','Id'], a:0, ex:'Tullia es femenino: ea.', note:['Género del pronombre','Is (m.), ea (f.), id (n.).']},
    {t:'cloze', step:3, kick:'Exercē · prōnōmina', text:'Ecce Quīntus! Titus ___ salūtat.', o:['eum','is','eius'], a:0, ex:'Quinto recibe el saludo: acusativo eum.', note:['Caso del pronombre','El pronombre cambia de caso igual que un sustantivo.']},
    {t:'cloze', step:3, kick:'Exercē · possessīva', text:'Titus vestīmenta ___ dēpōnit.', o:['sua','eius','mea'], a:0, ex:'Es la ropa del propio Tito (el sujeto): sua.', note:['Reflexivo','Suus se refiere al sujeto.']},
    {t:'cloze', step:3, kick:'Exercē · hic et ille', text:'___ thermae prope sunt, illae procul.', o:['Hae','Hic','Haec'], a:0, ex:'Thermae es femenino plural: hae.', note:['Demostrativos','Hic, haec, hoc (cerca); ille, illa, illud (lejos).']},
    {t:'mc', step:3, kick:'Exercē · numerī', q:'Quot sunt vīgintī et trīgintā?', o:['quīnquāgintā','quadrāgintā','centum'], a:0, ex:'XX + XXX = L, quīnquāgintā.', note:['Cálculo','Recuperar los números operando con ellos.']},
    {t:'pairs', step:3, kick:'Exercē · numerī', q:'Une cada número con su cifra romana.', pairs:[['vīgintī','XX'],['quadrāgintā','XL'],['quīnquāgintā','L'],['centum','C']], note:['Cifras romanas','XL: diez antes de cincuenta.']},
    {t:'build', step:3, kick:'Exercē · respōnsa', q:'Quis est Sextus?', words:['Sextus','pater','Quīntī','est','eius','sunt'], ans:['Sextus','pater','Quīntī','est'], ex:'Sextus pater Quīntī est. También se podría decir: Sextus pater eius est.', note:['Genitivo y pronombre','Quīntī y eius cumplen la misma función.']},
    {t:'build', step:3, kick:'Exercē · respōnsa', q:'Quid Lūcius in apodytēriō facit?', words:['Lūcius','vestīmenta','sua','dēpōnit','eius','dēpōnunt'], ans:['Lūcius','vestīmenta','sua','dēpōnit'], ex:'Lūcius vestīmenta sua dēpōnit.', note:['Suus en producción','Elegir sua y no eius exige pensar en el sujeto.']},
    {t:'talk', w:'Q', step:4, note:['En las termas con Quinto','Quinto pregunta y se responde con pronombres y números.'], turns:[
      {c:'Salvē! Ubi est pater tuus?', es:'¡Hola! ¿Dónde está tu padre?', o:['Pater meus in caldāriō est.','Pater tuus in caldāriō est.'], a:0, ex:'Tuus en la pregunta → meus en la respuesta.'},
      {c:'Estne aqua frīgida?', es:'¿Está fría el agua?', o:['Itā, aqua frīgida est: ea mē dēlectat!','Itā, aqua frīgidus est.'], a:0, ex:'Aqua es femenino: frīgida y ea.'},
      {c:'Quot sunt quīnquāgintā et quīnquāgintā?', es:'¿Cuántos son cincuenta y cincuenta?', o:['Centum sunt.','Sexāgintā sunt.'], a:0, ex:'L + L = C.'},
      {c:'Optimē! Valē!', es:'¡Muy bien! ¡Adiós!', o:['Valē, Quīnte!'], a:0, ex:'Vocativo Quīnte.'}
    ]},
    {t:'pics', step:5, kick:'Repete · tesserae', note:['Repaso del Gradus I','Antes de la Probātiō, vuelven palabras de todo el nivel.'], items:[['thermae',['thermae','theatrum','forum']],['strigilis',['strigilis','stilus','tabula']],['cena',['cena','domus','ludus']],['familia',['familia','avia','miles']]]},
    {t:'mc', step:6, kick:'Cōgitā · rādīcēs', q:'¿De qué palabra latina viene el artículo español «el, la, lo»?', o:['De ille, illa, illud.','De is, ea, id.','De hic, haec, hoc.'], a:0, ex:'El latín no tenía artículos. En el latín hablado, ille («aquel») se usó cada vez más para señalar y se gastó: illum › lo, illa › la, ille › el. Así nacieron los artículos de las lenguas romances.', note:['Gramaticalización','Una palabra con significado propio se vuelve herramienta gramatical. Es un proceso que se ve en todas las lenguas.']},
    {t:'mc', step:6, kick:'Cōgitā · rādīcēs', q:'«Negocio» viene del latín negōtium. ¿Qué significaba literalmente?', o:['nec + ōtium: «negación del ocio»','nec + aurum: «sin oro», «pobreza»','niger + ōtium: «ocio oscuro», «pereza»'], a:0, ex:'Para los romanos lo valioso era el ōtium, el tiempo libre para pensar y estudiar; el negocio era su negación. ¿Qué dice eso de sus valores?', note:['Ocio y negocio','Un buen tema para Filosofía: el tiempo libre como condición del pensamiento.']},
    {t:'sent', step:6, note:['Sententia antiqua','Juvenal dice que hay que pedir «una mente sana en un cuerpo sano». Muchas veces se cita como lema deportivo, pero en la sátira es una crítica: no pidas a los dioses riqueza ni fama, pide salud del cuerpo y del alma.']},
    {t:'cando', step:6, note:['Autoevaluación','Con este capítulo termina el Gradus I. Lo que sigue es la Probātiō: un texto nuevo para demostrar lo aprendido.']}
  ];

  const RULES = [
    {title:'Pronombres demostrativos', rows:[['','masculino','femenino','neutro'],['is, ea, id (él, ese)','is, eum, eius, eī','ea, eam, eius, eī','id, id, eius, eī'],['plural','eī, eōs, eōrum, eīs','eae, eās, eārum, eīs','ea, ea, eōrum, eīs'],['hic, haec, hoc (este)','hic, hunc, huius','haec, hanc, huius','hoc, hoc, huius'],['ille, illa, illud (aquel)','ille, illum, illīus','illa, illam, illīus','illud, illud, illīus']],
      es:['Is reemplaza a alguien ya nombrado; hic señala lo cercano; ille, lo lejano.','El genitivo de todos termina en -īus (eius, huius, illīus) y el dativo en -ī.','Posesivos: meus, tuus, suus, noster, vester. Suus se refiere al sujeto; eius, a otro.']},
    {title:'Numerī X–C', rows:[['cifra','latín','cifra','latín'],['XI','ūndecim','XX','vīgintī'],['XII','duodecim','XXX','trīgintā'],['XIII','tredecim','XL','quadrāgintā'],['XV','quīndecim','L','quīnquāgintā'],['XVIII','duodēvīgintī','LX','sexāgintā'],['XIX','ūndēvīgintī','LXX','septuāgintā'],['','','LXXX','octōgintā'],['','','XC','nōnāgintā'],['','','C','centum']],
      es:['18 y 19 se dicen restando: duo-dē-vīgintī, «dos menos que veinte».','Las decenas terminan en -gintā (salvo vīgintī).','Centum es invariable: centum virī, centum fēminae.']}
  ];
  const SENT = {la:'Ōrandum est ut sit mēns sāna in corpore sānō.', es:'Hay que pedir que haya una mente sana en un cuerpo sano.', src:'Juvenal, Sátiras X, 356 (hacia 120 d. C.)', know:['mens','in','corpus','sanus'], ask:'Juvenal critica a quienes piden a los dioses riqueza, poder o belleza. ¿Qué pedirías tú? ¿Por qué pondría juntos la mente y el cuerpo?'};
  const CANDO = ['Ya sigo a quién se refieren is, ea, id en un texto.','Ya distingo hic (cerca) de ille (lejos).','Ya distingo suus (del sujeto) de eius (de otro).','Ya cuento hasta cien y leo cifras romanas.'];
  const MOSAIC = ['labor','otium','thermae','eo','redeo','is','ille','suus','noster','pretium','calidus','frigidus','tepidus','vestimentum','depono','sudo','nimis','delecto','centum','viginti','plus','minus','corpus','purus','mens','sanus'];

  L.addChapter({key:'c8', order:8, gradus:1, n:'VIII', title:'Thermae', desc:'Tito y Quinto en las termas: calor, agua fría y cuentas hasta cien. Pronombres, posesivos y números.',
    story:STORY, vocab:VOCAB, lesson:LESSON, rules:RULES, sent:SENT, cando:CANDO, mosaic:MOSAIC,
    end:'Terminaste el último capítulo del Gradus I. Ahora viene la Probātiō I: un texto nuevo para demostrar lo que sabes y subir al rango de aedīlis.'});
})(window.LUCERNA);
