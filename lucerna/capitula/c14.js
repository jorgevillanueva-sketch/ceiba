/* Lucerna · Capitulum XIV «Officīna» · Gradus II · contenido original (método natural).
   El taller de lucernas de Lucio: así se fabricaba una lámpara de aceite romana.
   Sententia verificada: Séneca, Epistulae ad Lucilium 1, 1. */
(function (L) {
  const STORY = [
    {w:'N', la:'Officīna Lūciī prope portam urbis est. Ibi lucernae ā Lūciō et ā servīs fīunt.', es:'El taller de Lucio está cerca de la puerta de la ciudad. Allí Lucio y sus esclavos hacen las lucernas.', pic:'officina', gl:['ā Lūciō: Lūcius facit', 'fīunt: fīō (Cap. XII)']},
    {w:'T', la:'Pater, quōmodo lucerna fit?', es:'Papá, ¿cómo se hace una lucerna?', pic:'puer', gl:['fit = facta est, efficitur']},
    {w:'L', la:'Prīmum argilla aquā miscētur. Deinde argilla in fōrmam premitur.', es:'Primero la arcilla se mezcla con agua. Luego la arcilla se aprieta en un molde.', pic:'officina', gl:['miscet → miscētur', 'premit → premitur', 'fōrma: imāgō cava']},
    {w:'L', la:'Fōrmae ā nōbīs nōn emuntur; ā mē ipsō fīunt.', es:'Los moldes no los compramos; los hago yo mismo.', pic:'vir', gl:['emit → emitur, emuntur']},
    {w:'U', la:'Quid in lucernā pingitur?', es:'¿Qué se dibuja en la lucerna?', pic:'puella', gl:['pingit → pingitur 🖌']},
    {w:'L', la:'In discō lucernae imāginēs fingī possunt: deī, gladiātōrēs, animālia. In fundō nōmen meum īnscrībitur.', es:'En el disco de la lucerna se pueden modelar imágenes: dioses, gladiadores, animales. En la base se inscribe mi nombre.', pic:'lucerna', gl:['fingere → fingī (passīvum)', 'fundus: pars īma']},
    {w:'L', la:'Tum lucernae in fornāce coquuntur. Ignis magnus esse dēbet.', es:'Después las lucernas se cuecen en el horno. El fuego tiene que ser grande.', pic:'officina', gl:['fornāx 🔥', 'coquit → coquuntur']},
    {w:'T', la:'Et posteā? Quid fit?', es:'¿Y después? ¿Qué pasa?', pic:'puer', gl:['posteā: post']},
    {w:'L', la:'Posteā lucernae ad mercātum portantur et vēnduntur. Multae lucernae etiam in aliās prōvinciās mittentur.', es:'Después las lucernas se llevan al mercado y se venden. Muchas lucernas también se enviarán a otras provincias.', pic:'mercatus', gl:['portant → portantur', 'mittent → mittentur (crās)']},
    {w:'U', la:'Herī lucerna ā Ferōce frācta est! In terrā iacēbat.', es:'¡Ayer Ferox rompió una lucerna! Estaba en el suelo.', pic:'canis', gl:['frācta est = frēgit (passīvum)']},
    {w:'L', la:'Nōn est mīrum. Sed nova lucerna fīet. Sīc vīta est: semper aliquid frangitur, semper aliquid fit.', es:'No es raro. Pero se hará una lucerna nueva. Así es la vida: siempre se rompe algo, siempre se hace algo.', pic:'vir', gl:['frangit → frangitur', 'fit → fiet (crās)']},
    {w:'N', la:'Vesperī Tullia lucernam accendit. Officīna lūmine novō illūminātur.', es:'Por la tarde Tulia enciende una lucerna. El taller se ilumina con una luz nueva.', pic:'lucerna', gl:['accendit 🔥', 'lūmen, lūminis']}
  ];

  const VOCAB = {
    officina:{la:'officīna, -ae f.', def:'locus ubi rēs fīunt', es:'taller', pic:'officina', rad:'oficina'},
    argilla:{la:'argilla, -ae f.', def:'terra mollis ex quā vāsa fīunt', es:'arcilla', pic:'officina', rad:'arcilla'},
    misceo:{la:'misceō, miscēre, miscuī, mixtum', def:'ūnum ex duōbus facit', es:'mezclar', rad:'mezclar, mixto, miscelánea'},
    forma:{la:'fōrma, -ae f.', def:'imāgō cava; figūra', es:'molde; forma, belleza', pic:'officina', rad:'forma, horma (de fōrma), hermoso (de fōrmōsus)'},
    premo:{la:'premō, premere, pressī, pressum', def:'vī tangit ⬇', es:'apretar, oprimir', rad:'presión, imprimir, oprimir, prensa'},
    pingo:{la:'pingō, pingere, pīnxī, pictum', def:'colōribus facit imāginem 🖌', es:'pintar', rad:'pintar, pintura, pictórico'},
    discus:{la:'discus, -ī m.', def:'pars rotunda et plāna', es:'disco', pic:'lucerna', rad:'disco'},
    imago:{la:'imāgō, imāginis f.', def:'figūra, pictūra', es:'imagen', rad:'imagen, imaginar'},
    fingo:{la:'fingō, fingere, fīnxī, fictum', def:'ex argillā fōrmat', es:'modelar; fingir', rad:'fingir, ficción, figura, efigie'},
    possum:{la:'possum, posse, potuī', def:'facere valeō', es:'poder', f:'possum potes potest possumus potestis possunt poteram poterat potero poterit potui potuit posse possim possit', rad:'poder, posible, potente'},
    gladiator:{la:'gladiātor, gladiātōris m.', def:'quī in arēnā pugnat', es:'gladiador', pic:'miles', rad:'gladiador'},
    animal:{la:'animal, animālis n.', def:'canis, equus, avis…', es:'animal', rad:'animal'},
    fundus:{la:'fundus, -ī m.', def:'pars īma', es:'fondo, base; finca', rad:'fondo, fundamento, profundo'},
    inscribo:{la:'īnscrībō, īnscrībere, īnscrīpsī, īnscrīptum', def:'in rē scrībit', es:'inscribir', rad:'inscripción, inscribir'},
    fornax:{la:'fornāx, fornācis f.', def:'🔥 ubi argilla coquitur', es:'horno', pic:'officina', rad:'horno, fornalla'},
    coquo:{la:'coquō, coquere, coxī, coctum', def:'ignī parat', es:'cocer, cocinar', rad:'cocer, cocina, cocinero'},
    ignis:{la:'ignis, ignis m.', def:'🔥', es:'fuego', rad:'ígneo, ignición'},
    postea:{la:'posteā', def:'post id', es:'después'},
    provincia:{la:'prōvincia, -ae f.', def:'terra Rōmānīs subiecta', es:'provincia', pic:'map', rad:'provincia, Provenza'},
    mitto:{la:'mittō, mittere, mīsī, missum', def:'aliō īre iubet ⇨', es:'enviar', rad:'misión, misa, remitir, emitir'},
    frango:{la:'frangō, frangere, frēgī, frāctum', def:'in partēs dīvidit 💥', es:'romper', rad:'fractura, fragmento, frágil'},
    iaceo:{la:'iaceō, iacēre, iacuī', def:'in terrā est', es:'yacer, estar tendido', rad:'yacer, yacimiento, adyacente'},
    mirus:{la:'mīrus, -a, -um', def:'quod mīrāmur', es:'asombroso, raro', rad:'(mīrāculum, mīrābilis)'},
    aliquis:{la:'aliquis, aliquid', def:'nesciō quis', es:'alguien, algo', f:'aliquid alicuius alicui aliquem'},
    accendo:{la:'accendō, accendere, accendī, accēnsum', def:'ignem dat', es:'encender', rad:'encender (de incendere), incendio'},
    lumen:{la:'lūmen, lūminis n.', def:'lūx', es:'luz; lumbre', rad:'lumbre, lumen, luminoso, alumbrar'},
    illumino:{la:'illūminō, illūmināre, illūmināvī, illūminātum', def:'lūmen dat', es:'iluminar', rad:'iluminar, iluminación'},
    porta:{la:'porta, -ae f.', def:'iānua magna urbis', es:'puerta (de la ciudad)', pic:'urbs', rad:'puerta, portal, portero'},
    alius:{la:'alius, alia, aliud', def:'nōn īdem', es:'otro', f:'alia aliud alii aliae alios alias aliis alium aliam', rad:'alias, alienígena'},
    terra:{la:'terra, -ae f.', def:'quod sub pedibus est', es:'tierra, suelo', rad:'tierra, terrestre, territorio'},
    recte:{la:'rēctē', def:'bene, sine errōre', es:'correctamente', rad:'recto, rectitud'},
    quidam:{la:'quīdam, quaedam, quoddam', def:'aliquis, sed nōn dīcimus quis', es:'cierto, alguno', f:'quaedam quoddam quidam cuiusdam quendam quandam'},
    eripio:{la:'ēripiō, ēripere, ēripuī, ēreptum', def:'vī aufert', es:'arrebatar'},
    subduco:{la:'subdūcō, subdūcere, subdūxī, subductum', def:'clam aufert', es:'quitar a escondidas, sustraer'},
    effluo:{la:'effluō, effluere, efflūxī', def:'ēfluit sīcut aqua', es:'escaparse (como el agua)', rad:'efluvio'}
  };

  const LESSON = [
    {t:'story', step:0, note:['El taller de lucernas','Las lucernas se fabricaban en serie con moldes de dos piezas. El taller estampaba su nombre en la base: por eso los arqueólogos saben de dónde viene cada lámpara. En Emerita se han hallado muchas lucernas con escenas en el disco.']},
    {t:'mc', step:1, kick:'Intellege · responde en latín', q:'Quid prīmum fit?', o:['Argilla aquā miscētur.','Lucerna coquitur.','Lucerna vēnditur.'], a:0, ex:'Primero se mezcla la arcilla con agua; después va al molde, al horno y al mercado.', note:['Orden de los hechos','prīmum → deinde → tum → posteā.']},
    {t:'mc', step:1, listen:1, kick:'Intellege · escucha', q:'Quid in fundō lucernae īnscrībitur?', o:['Nōmen Lūciī.','Imāgō deī.','Pretium.'], a:0, ex:'«In fundō nōmen meum īnscrībitur»: la marca del taller.', note:['Marca de taller','Hoy diríamos «marca registrada».']},
    {t:'mc', step:1, kick:'Intellege', q:'Ā quō lucerna herī frācta est?', o:['Ā Ferōce.','Ā Titō.','Ā Syrā.'], a:0, ex:'Ferox, como siempre.', note:['Complemento agente','ā + ablativo: quién hace la acción.']},
    {t:'grammar', step:2, kick:'Invenī · vōx passīva', q:'Compara las dos columnas. ¿Qué cambia cuando el sujeto «sufre» la acción?', ex2:[['Lūcius lucernam facit.','Lucerna <b>ā Lūciō</b> fit.'],['Servī argillam miscent.','Argilla ā servīs miscē<b>tur</b>.'],['Mercātōrēs lucernās portant.','Lucernae portan<b>tur</b>.'],['Lucernam pingit.','Lucerna pingi<b>tur</b>.']], o:['El verbo toma terminaciones en -r (-tur, -ntur) y quien hace la acción va con ā/ab + ablativo.','El verbo pasa siempre al futuro (-bit, -bunt) y quien hace la acción va en genitivo.','El verbo no cambia; solo se cambia el orden y quien hace la acción va en dativo.'], a:0, ex:'Voz pasiva: -or, -ris, -tur, -mur, -minī, -ntur. El que hace la acción (complemento agente) va con ā/ab + ablativo si es una persona; si es una cosa, solo ablativo (aquā miscētur: con agua).', note:['Agente e instrumento','ā Lūciō (persona) ≠ aquā (cosa, sin preposición).']},
    {t:'grammar', step:2, kick:'Invenī · passīvum perfectum', q:'«Lucerna ā Ferōce frācta est.» ¿Cómo se forma el perfecto pasivo?', ex2:[['frangit → frangitur','presente pasivo'],['frēgit → <b>frācta est</b>','perfecto pasivo: participio + sum'],['facta est, missī sunt','se hizo, fueron enviados']], o:['Con el participio (4.ª forma del enunciado) y el verbo sum, como el español «fue rota».','Con el infinitivo (2.ª forma del enunciado) y el verbo habeō, como el español «ha de romper».','Con las terminaciones -tur y -ntur unidas a la raíz de perfecto, como «frēgitur».'], a:0, ex:'El perfecto pasivo usa el participio (frāctus, -a, -um, de frāctum) concordado con el sujeto + sum: lucerna frācta est, lucernae frāctae sunt.', note:['La cuarta forma','frangō, frangere, frēgī, FRĀCTUM: de ella sale el participio.']},
    {t:'rule', r:0, step:2, note:['La voz pasiva','Presente, imperfecto, futuro y perfecto.']},
    {t:'cloze', step:3, kick:'Exercē · passīvum', text:'Argilla aquā misc___.', o:['ētur','et','ēbit'], a:0, ex:'La arcilla «es mezclada»: miscētur.', note:['Presente pasivo','-tur.']},
    {t:'cloze', step:3, kick:'Exercē · passīvum', text:'Lucernae in fornāce coqu___.', o:['untur','unt','itur'], a:0, ex:'Plural: coquuntur.', note:['Presente pasivo plural','-ntur.']},
    {t:'cloze', step:3, kick:'Exercē · passīvum', text:'Lucerna ā Ferōce frāct___ est.', o:['a','us','um'], a:0, ex:'El participio concuerda con lucerna (femenino): frācta.', note:['Concordancia','Participio como adjetivo.']},
    {t:'cloze', step:3, kick:'Exercē · passīvum', text:'Crās multae lucernae in prōvinciās mitt___.', o:['entur','ēbantur','untur'], a:0, ex:'Crās → futuro pasivo de la 3.ª: mittentur.', note:['Futuro pasivo','3.ª: -ar, -ēris, -ētur… -entur.']},
    {t:'cloze', step:3, kick:'Exercē · agēns', text:'Fōrmae ___ Lūciō fīunt.', o:['ā','ad','in'], a:0, ex:'Persona que hace la acción: ā + ablativo.', note:['Complemento agente','ā/ab + ablativo.']},
    {t:'pairs', step:3, kick:'Exercē · vōcēs', q:'Une la activa con su pasiva.', pairs:[['portat','portātur'],['portant','portantur'],['portābat','portābātur'],['portāvit','portātus est']], note:['Activa y pasiva','Mismo significado, distinto punto de vista.']},
    {t:'mc', step:3, kick:'Exercē · rādīcēs', q:'¿Qué palabras españolas vienen de fingere, «modelar en arcilla»?', o:['Figura, ficción, fingir y efigie.','Fin, final, finca y finanza.','Filo, fila, hilo y perfil.'], a:0, ex:'Fingere era modelar barro; de ahí «figura» (lo modelado), «ficción» y «fingir» (inventar algo, modelar la verdad).', note:['De la arcilla a la mentira','El paso de «modelar» a «inventar» es una metáfora antiquísima.']},
    {t:'build', step:3, kick:'Exercē · passīvum', q:'Ā quō lucernae fīunt?', words:['Lucernae','ā','Lūciō','et','ā','servīs','fīunt','Lūcius','facit'], ans:['Lucernae','ā','Lūciō','et','ā','servīs','fīunt'], ex:'Lucernae ā Lūciō et ā servīs fīunt.', note:['Agente','ā + ablativo.']},
    {t:'talk', w:'L', step:4, note:['En el taller','Lucio te pregunta por el proceso. Responde en pasiva.'], turns:[
      {c:'Quid prīmum fit?', es:'¿Qué se hace primero?', o:['Argilla aquā miscētur.','Argillam aquā miscet.'], a:0, ex:'Pasiva: miscētur.'},
      {c:'Ubi lucernae coquuntur?', es:'¿Dónde se cuecen las lucernas?', o:['In fornāce coquuntur.','In fornāce coquunt.'], a:0, ex:'Pasiva plural: coquuntur.'},
      {c:'Ā quō lucerna herī frācta est?', es:'¿Quién rompió ayer la lucerna?', o:['Ā Ferōce frācta est.','Ferōx frācta est.'], a:0, ex:'Agente: ā Ferōce.'},
      {c:'Rēctē! Bonus figulus eris.', es:'¡Correcto! Serás un buen alfarero.', o:['Grātiās, Lūcī!'], a:0, ex:'Vocativo Lūcī.'}
    ]},
    {t:'pics', step:5, kick:'Repete · tesserae', note:['Repaso intercalado','Palabras de capítulos anteriores.'], items:[['officina',['officina','aquaeductus','theatrum']],['lucerna',['lucerna','gladius','amphora']],['fornax',['fornax','castellum','portus']],['forma',['forma','mensa','ianua']]]},
    {t:'mc', step:6, kick:'Cōgitā · philosophia', q:'Séneca escribe: «Quaedam tempora ēripiuntur nōbīs, quaedam subdūcuntur, quaedam effluunt.» ¿Qué quiere decir?', o:['Que perdemos el tiempo de tres maneras: nos lo quitan, nos lo roban sin que lo notemos o se nos escapa por descuido.','Que el tiempo es un regalo de los dioses: ellos lo dan, lo miden y lo quitan cuando quieren, sin que podamos hacer nada.','Que los jóvenes tienen mucho tiempo y los viejos poco: por eso solo los viejos deben cuidarlo y contarlo bien.'], a:0, ex:'Es el comienzo de la primera Carta a Lucilio. Séneca añade que la peor pérdida es la que viene de la negligencia. Fíjate: dos verbos en pasiva (ēripiuntur, subdūcuntur) y uno activo (effluunt).', note:['Gestión del tiempo','Un texto de hace dos mil años sobre el celular y la distracción. Buen tema de debate.']},
    {t:'sent', step:6, note:['Sententia antiqua','Ēripiuntur y subdūcuntur son pasivas: el tiempo «es arrebatado», «es sustraído».']},
    {t:'cando', step:6, note:['Autoevaluación','Ya entiendo y formo la voz pasiva.']}
  ];

  const RULES = [
    {title:'Voz pasiva', rows:[['persona','presente','imperfecto','futuro (1.ª-2.ª)','futuro (3.ª-4.ª)','perfecto'],['ego','portor','portābar','portābor','mittar','portātus sum'],['tū','portāris','portābāris','portāberis','mittēris','portātus es'],['is, ea','portātur','portābātur','portābitur','mittētur','portātus est'],['nōs','portāmur','portābāmur','portābimur','mittēmur','portātī sumus'],['vōs','portāminī','portābāminī','portābiminī','mittēminī','portātī estis'],['eī, eae','portantur','portābantur','portābuntur','mittentur','portātī sunt']],
      es:['Terminaciones pasivas: -or/-r, -ris, -tur, -mur, -minī, -ntur.','Agente (persona): ā/ab + ablativo (ā Lūciō). Instrumento (cosa): ablativo solo (aquā).','Perfecto pasivo: participio (4.ª forma del enunciado) + sum; el participio concuerda con el sujeto (lucerna frācta est).','Infinitivo pasivo: portārī, vidērī, mittī, audīrī.','Fīō sirve de pasiva de faciō: fit = «se hace».']}
  ];
  const SENT = {la:'Quaedam tempora ēripiuntur nōbīs, quaedam subdūcuntur, quaedam effluunt.', es:'Parte del tiempo nos es arrebatada, parte sustraída, parte se nos escapa.', src:'Séneca, Cartas a Lucilio 1, 1 (c. 62-64 d. C.)', know:['quidam','tempus','eripio','subduco','effluo'], ask:'¿En qué se te va el tiempo? Clasifica tus distracciones en las tres categorías de Séneca.'};
  const CANDO = ['Ya paso una frase de activa a pasiva (Lūcius lucernam facit → lucerna ā Lūciō fit).','Ya distingo el agente (ā Lūciō) del instrumento (aquā).','Ya formo el perfecto pasivo con participio y sum.','Ya explico cómo se fabricaba una lucerna romana.'];
  const MOSAIC = ['officina','argilla','misceo','forma','premo','pingo','discus','imago','fingo','possum','gladiator','animal','fundus','inscribo','fornax','coquo','ignis','provincia','mitto','frango','iaceo','accendo','lumen','illumino','quidam'];

  L.addChapter({key:'c14', order:14, gradus:2, n:'XIV', title:'Officīna', desc:'En el taller de Lucio se fabrican lucernas. La voz pasiva.',
    story:STORY, vocab:VOCAB, lesson:LESSON, rules:RULES, sent:SENT, cando:CANDO, mosaic:MOSAIC,
    end:'Ya manejas la voz pasiva. En el Capítulo XV irán al circo y compararás aurigas y caballos: «celerior», «celerrimus».'});
})(window.LUCERNA);
