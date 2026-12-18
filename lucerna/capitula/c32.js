/* Lucerna · Capitulum XXXII «Via nova». El gerundio (ars mūniendī, ad discendum, docendō) y el gerundivo (via mūnienda
   est; ad viam mūniendam; perifrástica pasiva con dativo agente: nōbīs via mūnienda est).
   Datos: los legionarios construían y reparaban vías; el agrimensor trazaba con la groma; cada mil pasos un miliario
   (mīliārium) indicaba la distancia. El Itinerario de Antonino (s. III) recoge la ruta de Emerita Augusta a Asturica
   Augusta (la actual «Vía de la Plata»). La descripción escolar de las capas (statūmen, rūdus, nūcleus, pavīmentum)
   procede de Vitruvio VII 1, que habla de pavimentos; la arqueología muestra vías muy variadas.
   Derecho: Digesto 8.3.1 pr. (Ulpiano): servidumbres de iter, actus, via; Código Civil colombiano, art. 905
   (servidumbre de tránsito). Sententia: Séneca, Epístolas 7,8. */
LUCERNA.addChapter({
  key:'c32', n:32, grade:3,
  title:'Capitulum XXXII · Via nova', es:'La calzada', small:'Gradus III · gerundio y gerundivo',
  desc:'La legión debe reparar la calzada que une Asturica con Emerita, la ciudad de Tito. Entre piedras, medidas y miliarios, aparecen el gerundio y el gerundivo.',
  people:{},
  pics:{miliarium:`<rect width="120" height="90" fill="#e8e0cf"/><rect x="0" y="66" width="120" height="24" fill="#b9a88a"/><path d="M0 74 H120 M0 82 H120" stroke="#9c8a6c" stroke-width="2"/><rect x="48" y="14" width="24" height="56" rx="10" fill="#d8d0bf" stroke="#8f8577" stroke-width="2"/><g font-family="serif" font-size="7" fill="#5a4a3a" text-anchor="middle"><text x="60" y="30">IMP</text><text x="60" y="40">CAES</text><text x="60" y="50">HADR</text><text x="60" y="62">M·P·XX</text></g>`},
  end:['Ya usas el gerundio y el gerundivo', 'Usas el gerundio (ars mūniendī, ad discendum, docendō) y el gerundivo (ad viam mūniendam; via nōbīs mūnienda est), incluida la perifrástica pasiva de obligación.'],
  culture:['Las calzadas romanas', 'Roma unió su imperio con más de 80 000 km de calzadas. Las construían a menudo los propios legionarios: el agrimensor trazaba la línea recta con la groma (una cruz con plomadas), se cavaba una zanja y se rellenaba con capas de piedra y grava; en las ciudades se pavimentaba con losas. Cada mil pasos (unos 1 480 m) un miliario, columna de piedra, indicaba la distancia y el emperador que había hecho o reparado la vía. La «Vía de la Plata», que unía Emerita Augusta con Asturica Augusta, aparece en el Itinerario de Antonino (s. III) y aún hoy guía carreteras y peregrinos.'],
  story:[
    {w:'N', la:'Vēre, tribūnus legiōnem convocāvit: «Via quae ab Asturicā Ēmeritam dūcit mala est. Nōbīs via reficienda est.»', es:'En primavera, el tribuno convocó a la legión: «La calzada que va de Astúrica a Emerita está en mal estado. Debemos reparar la calzada.»', pic:'via', gl:['nōbīs reficienda est: nōs eam reficere dēbēmus (gerundīvum)']},
    {w:'T', la:'Ēmeritam! Haec via ad domum meam dūcit. Parātus sum ad labōrandum!', es:'¡A Emerita! Esta calzada lleva a mi casa. ¡Estoy listo para trabajar!', pic:'puer', gl:['ad labōrandum: ut labōret (gerundium)']},
    {w:'N', la:'Prīmum mēnsor venit cum grōmā. Ars mētiendī difficilis est: via rēcta esse dēbet.', es:'Primero llega el agrimensor con la groma. El arte de medir es difícil: la calzada debe ser recta.', pic:'via', gl:['ars mētiendī: gerundium in genetīvō', 'grōma: īnstrūmentum mēnsōris']},
    {w:'N', la:'Deinde mīlitēs fossam fodiunt et saxa magna in fundō pōnunt. Saxīs pōnendīs multās hōrās cōnsūmunt.', es:'Luego los soldados cavan una zanja y ponen grandes piedras en el fondo. En poner las piedras gastan muchas horas.', pic:'miles', gl:['saxīs pōnendīs: gerundīvum in ablātīvō']},
    {w:'N', la:'Super saxa glārea et harēna pōnuntur. Postrēmō lapidēs lātī summam viam tegunt.', es:'Sobre las piedras se pone grava y arena. Por último, losas anchas cubren la superficie de la calzada.', pic:'via', gl:['glārea: lapillī parvī', 'summa via: pars superior viae']},
    {w:'T', la:'Quot passūs hodiē mūnīvimus?', es:'¿Cuántos pasos hemos construido hoy?', pic:'puer', gl:['mūnīre viam: viam facere']},
    {w:'A2', la:'Ducentōs. Mīlle passūs in quīnque diēbus perficiēmus. Tum mīliārium pōnendum erit.', es:'Doscientos. Terminaremos mil pasos en cinco días. Entonces habrá que poner un miliario.', pic:'miliarium', gl:['pōnendum erit: necesse erit pōnere']},
    {w:'N', la:'Mīliārium est columna lapidea. In eā scrībitur nōmen imperātōris et numerus mīlium passuum ab urbe.', es:'El miliario es una columna de piedra. En ella se escribe el nombre del emperador y el número de millas desde la ciudad.', pic:'miliarium', gl:['lapideus: ex lapide factus']},
    {w:'N', la:'Titus, quī Latīnē bene scrībit, litterās in mīliāriō īnscrībendās parat:', es:'Tito, que escribe bien latín, prepara las letras que hay que grabar en el miliario:', pic:'miliarium', gl:['īnscrībendās: gerundīvum (quae īnscrībī dēbent)']},
    {w:'T', la:'«Imperātor Caesar Hadriānus Augustus viam vetustāte corruptam restituit. Mīlia passuum vīgintī.»', es:'«El emperador César Adriano Augusto restauró la calzada deteriorada por el tiempo. Veinte millas.»', pic:'miliarium', gl:['In lapide scrībitur: IMP · CAES · HADRIANVS · AVG · VIAM · VETVSTATE · CORRVPTAM · RESTITVIT · M · P · XX', 'vetustāte corruptam: quae propter aetātem mala facta erat']},
    {w:'A2', la:'Bene! Sed cavē: in lapide nūlla littera errandō mūtārī potest!', es:'¡Bien! Pero cuidado: en la piedra no se puede cambiar ninguna letra por equivocarse.', pic:'miliarium', gl:['errandō: gerundium in ablātīvō']},
    {w:'T', la:'Scrībendō discō. Et cōgitandō: haec via patrem et mātrem mihi propiōrēs facit.', es:'Escribiendo aprendo. Y pensando: esta calzada me acerca a mi padre y a mi madre.', pic:'puer', gl:['scrībendō, cōgitandō: gerundia']}
  ],
  vocab:{
    mensor:{la:'mēnsor, -ōris m.', def:'mēnsor: quī agrōs et viās mētītur', es:'agrimensor', rad:''},
    lapis:{la:'lapis, -idis m.', def:'lapis: saxum', es:'piedra', rad:'lápida, lapidario'},
    postremo:{la:'postrēmō', def:'postrēmō: tandem, ad extrēmum', es:'por último', nogen:1},
    propior:{la:'propior, -ius', def:'propior: magis prope', es:'más cercano', nogen:1, f:[['propior','nominativo singular m./f.'],['propiōrēs','nominativo/acusativo plural m./f.'],['propius','neutro singular; adverbio']], rad:'próximo (proximus, superlativo)'},
    addo:{la:'addō, -ere, addidī, additum', def:'addit: adiungit', es:'añadir', rad:'adición, adenda'},
    groma:{la:'grōma, -ae f.', def:'grōma: īnstrūmentum mēnsōris ad līneās rēctās dūcendās', es:'groma (instrumento de agrimensor)', nolex:1},
    metior:{la:'mētior, mētīrī, mēnsus sum', def:'mētītur: quantum aliquid sit cognōscit', es:'medir', rad:'medir, medida (mēnsūra), inmenso'},
    fossa:{la:'fossa, -ae f.', def:'fossa: locus effossus in terrā', es:'zanja, foso', rad:'fosa, foso'},
    fodio:{la:'fodiō, -ere, fōdī, fossum', def:'fodit: terram aperit', es:'cavar', rad:'fosa, fosil'},
    consumo:{la:'cōnsūmō, -ere, cōnsūmpsī, cōnsūmptum', def:'cōnsūmit: ūtendō fīnit', es:'consumir, gastar', rad:'consumir, consumo'},
    glarea:{la:'glārea, -ae f.', def:'glārea: lapillī parvī', es:'grava', rad:''},
    harena:{la:'harēna, -ae f.', def:'harēna: terra minūtissima, ut in lītore', es:'arena', rad:'arena, arenal'},
    latus:{la:'lātus, -a, -um', def:'lātus ↔ angustus', es:'ancho', rad:'lato, latitud'},
    tego:{la:'tegō, -ere, tēxī, tēctum', def:'tegit: operit', es:'cubrir', rad:'techo (tēctum), teja (tēgula), proteger'},
    munio:{la:'mūniō, -īre, -īvī, -ītum', def:'mūnit: firmat; viam mūnīre: viam facere', es:'fortificar; construir (una vía)', rad:'munición, muralla (moenia)'},
    miliarium:{la:'mīliārium, -iī n.', def:'mīliārium: columna quae mīlia passuum indicat', es:'miliario', pic:'miliarium', rad:'milla, miliario'},
    lapideus:{la:'lapideus, -a, -um', def:'lapideus: ex lapide factus', es:'de piedra', rad:'lapidario'},
    inscribo:{la:'īnscrībō, -ere, īnscrīpsī, īnscrīptum', def:'īnscrībit: in lapide aut tabulā scrībit', es:'inscribir, grabar', rad:'inscripción'},
    restituo:{la:'restituō, -ere, restituī, restitūtum', def:'restituit: iterum statuit; reddit', es:'restaurar; devolver', rad:'restituir, restitución'},
    muto:{la:'mūtō, -āre, -āvī, -ātum', def:'mūtat: aliud facit', es:'cambiar', rad:'mutar, mutación'},
    servitus:{la:'servitūs, -ūtis f.', def:'servitūs: condiciō servī; ius in fundō aliēnō', es:'esclavitud; servidumbre', rad:'servidumbre'},
    iter2:{la:'iter, itineris n.', def:'iter (in iūre): iūs eundī per fundum aliēnum', es:'camino; derecho de paso', nolex:1, nogen:1, f:[['iter','nominativo/acusativo singular'],['itineris','genitivo singular']]},
    actus:{la:'actus, -ūs m.', def:'actus (in iūre): iūs agendī iūmenta per fundum aliēnum', es:'derecho de paso con ganado', rad:'acto'},
  },
  rules:{c32:{title:'El gerundio y el gerundivo',
    intro:'El gerundio es un sustantivo verbal activo («el medir»): sirve de declinación al infinitivo. Gen. mūniendī, dat. mūniendō, acus. (ad) mūniendum, abl. mūniendō. El gerundivo es un adjetivo verbal pasivo en -ndus, -a, -um («que debe ser hecho»): via mūnienda = una vía que hay que construir.',
    rows:[['caso','gerundio','ejemplo','traducción'],['genitivo','-ndī','ars mētiendī','el arte de medir'],['dativo','-ndō','operam dat scrībendō','se dedica a escribir'],['acusativo','ad -ndum','parātus ad labōrandum','listo para trabajar'],['ablativo','-ndō','scrībendō discō','escribiendo aprendo']],
    more:[{c:'El gerundivo en lugar del gerundio con objeto', r:[['gerundio + objeto (raro)','gerundivo (preferido)','traducción'],['ad mūniendum viam','ad viam mūniendam','para construir la vía'],['saxa pōnendō','saxīs pōnendīs','poniendo las piedras']]},{c:'Perifrástica pasiva: obligación', r:[['latín','traducción'],['Via mūnienda est.','La vía debe ser construida; hay que construir la vía.'],['Nōbīs via mūnienda est.','Nosotros debemos construir la vía (dativo agente).'],['Mīliārium pōnendum erit.','Habrá que poner un miliario.']]}],
    es:['El español conserva el ablativo del gerundio: «escribiendo» viene de scrībendō. Y conserva gerundivos convertidos en sustantivos o adjetivos: agenda («cosas que hay que hacer»), memorando, dividendo, sumando, examinando, educando, Amanda («que debe ser amada»).','Con la perifrástica pasiva el agente va en dativo, no con ab: mihi legendum est = tengo que leer.','Para distinguirlos: el gerundio es neutro singular y nunca concuerda; el gerundivo concuerda con un sustantivo.']}},
  sents:{c32:{la:'Hominēs dum docent discunt.', es:'Los hombres, mientras enseñan, aprenden.', src:'Séneca, Epístolas a Lucilio 7,8 (h. 63 d. C.); de aquí el proverbio posterior Docendō discimus', ask:'El proverbio Docendō discimus («enseñando aprendemos») resume la frase de Séneca con un gerundio. ¿Te ha pasado que entiendes algo de verdad solo cuando se lo explicas a otro? Propuesta: explícale a un compañero la diferencia entre gerundio y gerundivo.'}},
  lesson:[
    {t:'story', step:0, note:['La calzada','La construcción de una vía, paso a paso, con un miliario al final.']},
    {t:'mc', step:1, kick:'Intellege · responde en latín', q:'Cūr legiō viam reficere dēbet?', o:['Quia via mala est.','Quia imperātor venit.','Quia nūlla via est.'], a:0, ex:'Via quae ab Asturicā Ēmeritam dūcit mala est.', note:['Comprensión','La misión.']},
    {t:'mc', step:1, listen:1, w:'N', kick:'Intellege · escucha', q:'Quid mēnsor sēcum fert?', o:['Grōmam.','Gladium.','Lucernam.'], a:0, ex:'Prīmum mēnsor venit cum grōmā.', note:['Agrimensura','La groma.']},
    {t:'mc', step:1, kick:'Intellege', q:'Quid in mīliāriō scrībitur?', o:['Nōmen imperātōris et numerus mīlium passuum.','Nōmen mīlitis.','Pretium viae.'], a:0, ex:'In eā scrībitur nōmen imperātōris et numerus mīlium passuum ab urbe.', note:['Epigrafía','Los miliarios como documentos.']},
    {t:'grammar', step:2, kick:'Invenī · descubre la regla', q:'¿Qué diferencia hay entre las dos formas marcadas?', ex2:[['Ars <b>mētiendī</b> difficilis est.','el arte de medir'],['Nōbīs via <b>reficienda</b> est.','la vía debe ser reparada por nosotros']], o:['La primera es un sustantivo verbal (gerundio); la segunda, un adjetivo verbal pasivo que concuerda con via (gerundivo).','Las dos son infinitivos.','Las dos son participios de presente.'], a:0, ex:'mētiendī no concuerda con nada; reficienda concuerda con via (femenino).', note:['Descubrimiento','Gerundio y gerundivo.']},
    {t:'rule', step:2, rule:'c32', note:['-nd-','La sílaba que forma la agenda, el memorando y el dividendo.']},
    {t:'cloze', step:3, kick:'Exercē · gerundium', text:'Ars mēti___ difficilis est.', o:['endī','endō','ēns'], a:0, ex:'Genitivo del gerundio: mētiendī.', note:['Genitivo','El arte de…']},
    {t:'cloze', step:3, kick:'Exercē · gerundium', text:'Parātus sum ad labōr___.', o:['andum','andī','āre'], a:0, ex:'ad + acusativo del gerundio: finalidad.', note:['Finalidad','ad + -ndum.']},
    {t:'cloze', step:3, kick:'Exercē · gerundīvum', text:'Nōbīs via reficiend___ est.', o:['a','um','us'], a:0, ex:'Concuerda con via (fem. sg.).', note:['Concordancia','El gerundivo concuerda.']},
    {t:'cloze', step:3, kick:'Exercē · gerundīvum', text:'Mīliārium pōnend___ erit.', o:['um','a','us'], a:0, ex:'mīliārium es neutro: pōnendum.', note:['Neutro','Perifrástica pasiva.']},
    {t:'mc', step:3, kick:'Exercē · interpretātiō', q:'«Mihi legendum est.» significa…', o:['Tengo que leer.','Leo para mí.','Me leen.'], a:0, ex:'Perifrástica pasiva impersonal con dativo agente.', note:['Obligación','Dativo agente.']},
    {t:'pairs', step:3, kick:'Exercē · rādīcēs', note:['Gerundivos en español','Une cada palabra con su sentido latino.'], pairs:[['agenda','agenda: cosas que hay que hacer'],['legenda','leyenda: cosas que hay que leer'],['dīvidendum','dividendo: lo que hay que dividir'],['addendum','adenda: lo que hay que añadir']]},
    {t:'build', step:3, kick:'Exercē · gerundium', q:'Di en latín: «Escribiendo aprendo».', words:['Scrībendō','discō','scrībere','discendō'], ans:['Scrībendō','discō'], ex:'Scrībendō discō.', note:['Producción','Ablativo del gerundio.']},
    {t:'build', step:3, kick:'Exercē · gerundīvum', q:'Di en latín: «Debemos reparar la vía» (nosotros, en dativo).', words:['Nōbīs','via','reficienda','est','nōs','reficiendum'], ans:['Nōbīs','via','reficienda','est'], ex:'Nōbīs via reficienda est.', note:['Producción','Perifrástica pasiva.']},
    {t:'talk', step:4, note:['Loquere · en la obra','El tribuno revisa el trabajo. Responde con gerundios y gerundivos. Luego, con un compañero, hagan en latín la «agenda» de la semana: Lūnae diē… faciendum est.'], turns:[
      {w:'A2', c:'Quid nunc faciendum est?', es:'¿Qué hay que hacer ahora?', o:['Saxa pōnenda sunt.','Saxa pōnendum sunt.'], a:0, ex:'saxa (neutro plural) → pōnenda.'},
      {w:'A2', c:'Cūr hūc vēnistī, Tite?', es:'¿Por qué viniste aquí, Tito?', o:['Ad labōrandum.','Ad labōrāre.'], a:0, ex:'ad + gerundio en acusativo.'},
      {w:'A2', c:'Quōmodo Latīnē tam bene scrībere didicistī?', es:'¿Cómo aprendiste a escribir latín tan bien?', o:['Legendō et scrībendō.','Legere et scrībere.'], a:0, ex:'Ablativo del gerundio: modo.'},
      {w:'A2', c:'Optimē. Mīliārium tuum multōs annōs stābit.', es:'Excelente. Tu miliario estará en pie muchos años.', o:['Grātiās, tribūne!'], a:0, ex:'¡Gracias!'}
    ]},
    {t:'pics', step:5, kick:'Repete · tesserae', note:['Repaso espaciado','Palabras nuevas y anteriores.'], items:[['miliarium',['miliarium','castra','navis']],['via',['via','pons','fluvius']],['medicus2',['medicus2','miles','servus']],['metallum',['metallum','hortus','mare']]]},
    {t:'mc', step:6, kick:'Cōgitā · iūs', q:'En el derecho romano, iter, actus y via eran…', o:['Servidumbres de paso: derechos de pasar por el fundo ajeno a pie, con ganado o con carros.','Nombres de calzadas públicas.','Impuestos de tránsito.'], a:0, ex:'Digesto 8.3.1 pr. (Ulpiano): iter es el derecho de ir y andar a pie; actus, el de conducir ganado o vehículo; via, el de ir, conducir y andar, más amplio. En Colombia, el Código Civil (art. 905) regula la servidumbre de tránsito para el predio sin salida a la vía pública.', note:['Servidumbres','Del Digesto al Código Civil.']},
    {t:'mc', step:6, kick:'Cōgitā · rādīcēs', q:'¿Por qué decimos «milla»?', o:['Viene de mīlia (passuum): mil pasos, unos 1 480 m.','Viene del inglés.','Por el nombre de un emperador.'], a:0, ex:'La milla romana medía unos 1 480 m; la inglesa (1 609 m) es posterior pero conserva el nombre latino.', note:['Medidas','El sistema romano en nuestras palabras.']},
    {t:'sent', step:6, sent:'c32', note:['Sententia antīqua','Enseñar es la mejor manera de aprender.']},
    {t:'cando', step:6, cando:['Ya declino el gerundio (-ndī, -ndō, ad -ndum, -ndō).','Ya distingo gerundio y gerundivo.','Ya expreso obligación con la perifrástica pasiva y el dativo agente.','Ya leo un miliario romano.'], note:['Autoevaluación','Tu agenda en latín.']}
  ],
  mosaic:['convoco','reficio','mensor','groma','metior','rectus','fossa','fodio','consumo','glarea','harena','latus','tego','munio','perficio','miliarium','columna','lapideus','inscribo','vetustas','corrumpo','restituo','caveo','erro','muto','servitus','actus']
});
