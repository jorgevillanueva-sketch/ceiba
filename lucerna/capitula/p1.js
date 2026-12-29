/* Lucerna · Probātiō I «Fūr in tabernā» · cierre del Gradus I · texto original de repaso. */
(function (L) {
  const STORY = [
    {w:'N', la:'Nox est. Lūcius et familia eius in domō dormiunt.', es:'Es de noche. Lucio y su familia duermen en casa.', pic:'domus', gl:['nox ↔ diēs 🌙']},
    {w:'N', la:'Sed in tabernā Lūciī nōn omnia quiēta sunt: fūr per fenestram intrat!', es:'Pero en la tienda de Lucio no todo está tranquilo: ¡un ladrón entra por la ventana!', pic:'lucerna', gl:['fūr: quī rēs aliēnās capit', 'fenestra ▢', 'quiētus: sine strepitū']},
    {w:'N', la:'Fūr lucernās Lūciī videt et eās in saccum pōnit.', es:'El ladrón ve las lámparas de Lucio y las mete en un saco.', pic:'lucerna', gl:['saccus 🎒', 'eās = lucernās']},
    {w:'N', la:'Subitō Ferōx fūrem audit et lātrat.', es:'De repente Ferox oye al ladrón y ladra.', pic:'canis', gl:['lātrat: «Hau! Hau!»']},
    {w:'L', la:'Quid est? Quis in tabernā est?', es:'¿Qué pasa? ¿Quién está en la tienda?', pic:'vir', gl:['quis? quid?']},
    {w:'N', la:'Lūcius cum Titō et Nīciā ad tabernam currit.', es:'Lucio corre a la tienda con Tito y Nicias.', pic:'via', gl:['cum + abl.', 'ad + acc.']},
    {w:'T', la:'Pater, ecce vir cum saccō!', es:'Padre, ¡mira, un hombre con un saco!', pic:'puer', gl:['Pater! (vocātīvus)']},
    {w:'L', la:'Stā, fūr! Dā mihi lucernās meās!', es:'¡Alto, ladrón! ¡Dame mis lámparas!', pic:'vir', gl:['stā! dā! (imperātīvus)', 'mihi = ad mē']},
    {w:'N', la:'Fūr saccum dēpōnit et per viam fugit, sed Ferōx post eum currit et tunicam eius mordet.', es:'El ladrón suelta el saco y huye por la calle, pero Ferox corre detrás de él y le muerde la túnica.', pic:'canis', gl:['mordet 🦷', 'tunica 👕', 'eum, eius = fūrem, fūris']},
    {w:'N', la:'Mox mīlitēs veniunt et fūrem capiunt.', es:'Pronto llegan unos soldados y atrapan al ladrón.', pic:'miles', gl:['mox: brevī tempore']},
    {w:'C', la:'Quot lucernae in saccō sunt?', es:'¿Cuántas lámparas hay en el saco?', pic:'paed', gl:['quot? — numerā!']},
    {w:'T', la:'Vīgintī quattuor! Omnēs lucernae tuae sunt, pater.', es:'¡Veinticuatro! Todas las lámparas son tuyas, padre.', pic:'lucerna', gl:['XXIV']},
    {w:'L', la:'Ferōx, canis optime! Hodiē tibi nōn pānem, sed piscem dō!', es:'¡Ferox, perro excelente! ¡Hoy no te doy pan, sino pescado!', pic:'canis', gl:['optime: vocātīvus ab optimus', 'tibi = ad tē']},
    {w:'U', la:'Ferōx custōs familiae nostrae est!', es:'¡Ferox es el guardián de nuestra familia!', pic:'canis', gl:['custōs: quī servat et dēfendit']}
  ];

  const VOCAB = {
    nox:{la:'nox, noctis f.', def:'nox ↔ diēs 🌙', es:'noche', rad:'noche, nocturno, anochecer'},
    dies:{la:'diēs, diēī m.', def:'diēs ↔ nox ☀', es:'día', rad:'día, diario, dieta'},
    quietus:{la:'quiētus, -a, -um', def:'sine strepitū, tranquillus', es:'tranquilo, quieto', rad:'quieto, quietud'},
    fur:{la:'fūr, fūris m.', def:'quī rēs aliēnās clam capit', es:'ladrón', rad:'furtivo, hurtar, hurto'},
    fenestra:{la:'fenestra, -ae f.', def:'▢ in mūrō', es:'ventana', rad:'(cf. defenestrar)'},
    saccus:{la:'saccus, -ī m.', def:'🎒', es:'saco, bolsa', rad:'saco, saquear'},
    latro:{la:'lātrō, lātrāre, lātrāvī, lātrātum', def:'canis «Hau! Hau!» facit', es:'ladrar', rad:'ladrar, ladrido'},
    tunica:{la:'tunica, -ae f.', def:'👕 vestīmentum', es:'túnica', rad:'túnica'},
    mordeo:{la:'mordeō, mordēre, momordī, morsum', def:'🦷', es:'morder', rad:'morder, mordisco, remordimiento'},
    aegroto:{la:'aegrōtō, aegrōtāre, aegrōtāvī', def:'nōn sānus est', es:'estar enfermo', rad:'(cf. egrotante, culto)'},
    mox:{la:'mox', def:'brevī tempore', es:'pronto, enseguida'},
    custos:{la:'custōs, custōdis m./f.', def:'quī servat et dēfendit', es:'guardián, custodio', pic:'canis', rad:'custodia, custodio, custodiar'}
  };

  const LESSON = [
    {t:'story', step:0, note:['Probātiō: lectura nueva','Es un texto que no se ha visto antes y que usa todo el Gradus I. Se puede pedir la traducción, pero conviene intentarlo primero en latín. En la Probātiō no hay segundos intentos: cuenta solo el primer acierto, y se aprueba con 60 %.']},
    {t:'mc', step:1, lat:1, kick:'Probātiō · intellege', q:'Quis per fenestram intrat?', o:['Fūr.','Ferōx.','Nīciās.'], a:0, ex:'«Fūr per fenestram intrat!»', note:['Comprensión literal','Localizar un dato del texto.']},
    {t:'mc', step:1, kick:'Probātiō · intellege', q:'Quid fūr in saccum pōnit?', o:['Lucernās Lūciī.','Pānem et piscem.','Tunicam suam.'], a:0, ex:'«Fūr lucernās Lūciī videt et eās in saccum pōnit.» Eās se refiere a lucernās.', note:['Pronombres','Hay que saber a qué se refiere eās.']},
    {t:'mc', step:1, lat:1, kick:'Probātiō · intellege', q:'Quis fūrem prīmus audit?', o:['Ferōx.','Lūcius.','Tullia.'], a:0, ex:'Ferox oye al ladrón y ladra; Lucio se despierta con los ladridos.', note:['Secuencia','Ordenar los hechos del relato.']},
    {t:'mc', step:1, kick:'Probātiō · intellege', q:'Quid Ferōx facit, ubi fūr fugit?', o:['Post eum currit et tunicam eius mordet.','Ad tabernam currit et sub mēnsā dormit.','Cum fūre per viam currit et rīdet.'], a:0, ex:'Ferox lo persigue (post eum) y le muerde la túnica (tunicam eius).', note:['Comprensión con pronombres','Eum y eius remiten al ladrón.']},
    {t:'mc', step:1, kick:'Probātiō · intellege', q:'Quot lucernae in saccō sunt?', o:['Vīgintī quattuor (XXIV).','Quattuordecim (XIV).','Quadrāgintā (XL).'], a:0, ex:'Tito cuenta vīgintī quattuor: XXIV.', note:['Números','Repaso del Capítulo VIII.']},
    {t:'mc', step:1, kick:'Probātiō · intellege', q:'Cūr Lūcius Ferōcī piscem dat?', o:['Quia Ferōx custōs bonus est et fūrem capit.','Quia Ferōx aegrōtat et pānem nōn amat.','Quia piscis malus est et familia eum nōn vult.'], a:0, ex:'Ferox defendió la tienda: es el custōs de la familia.', note:['Inferencia','La causa no está dicha con quia en el texto: hay que deducirla.']},
    {t:'cloze', step:3, kick:'Probātiō · formae', text:'Fūr lucernās Lūci___ videt.', o:['ī','us','um'], a:0, ex:'«Las lámparas de Lucio»: genitivo Lūciī.', note:['Genitivo','Capítulo II.']},
    {t:'cloze', step:3, kick:'Probātiō · formae', text:'Mīlitēs fūr___ capiunt.', o:['em','is','ī'], a:0, ex:'Los soldados atrapan al ladrón: acusativo fūrem.', note:['Acusativo de la 3.ª','Capítulo III.']},
    {t:'cloze', step:3, kick:'Probātiō · formae', text:'Lūcius ad tabern___ currit.', o:['am','ā','ae'], a:0, ex:'Ad pide acusativo: ad tabernam.', note:['Preposiciones','Capítulo IV.']},
    {t:'cloze', step:3, kick:'Probātiō · formae', text:'Stā, fūr! ___ mihi lucernās!', o:['Dā','Dat','Dant'], a:0, ex:'Una orden a una persona: imperativo singular dā.', note:['Imperativo','Capítulo V.']},
    {t:'cloze', step:3, kick:'Probātiō · formae', text:'Fūr per viam fugi___.', o:['t','nt','mus'], a:0, ex:'Un solo ladrón: fugit.', note:['Presente','Capítulo VI (fugiō, fugere: 3.ª mixta).']},
    {t:'cloze', step:3, kick:'Probātiō · formae', text:'Hodiē ___ piscem dō, Ferōx!', o:['tibi','tū','tē'], a:0, ex:'A quién se lo da: dativo tibi.', note:['Dativo','Capítulo VII.']},
    {t:'cloze', step:3, kick:'Probātiō · formae', text:'Ferōx custōs familiae ___ est!', o:['nostrae','noster','nostram'], a:0, ex:'Familiae es genitivo femenino singular; el posesivo concuerda: nostrae.', note:['Concordancia del posesivo','Capítulos VII y VIII.']},
    {t:'pairs', step:3, kick:'Probātiō · casūs', q:'Une cada forma del texto con su caso.', pairs:[['lucernās','acusativo'],['Lūciī','genitivo'],['tibi','dativo'],['cum saccō','ablativo']], note:['Reconocer casos','Síntesis del Gradus I.']},
    {t:'mc', step:6, kick:'Probātiō · rādīcēs', q:'¿Qué palabra española viene de fūr, «ladrón»?', o:['furtivo','furia','fuero'], a:0, ex:'Fūrtīvus es «a escondidas, como un ladrón». Furia viene de furia (locura) y fuero de forum: se parecen, pero no son de la misma familia.', note:['Falsos parientes','La etimología exige comprobar, no adivinar por el sonido.']},
    {t:'mc', step:6, kick:'Probātiō · rādīcēs', q:'¿Qué palabra viene de custōs, custōdis?', o:['custodia','costumbre','costilla'], a:0, ex:'custōdia › custodia. Costumbre viene de cōnsuētūdō, y costilla, de costa.', note:['Raíces del derecho','Custodia es palabra jurídica (custodia de los hijos, cadena de custodia).']}
  ];

  L.addChapter({key:'p1', kind:'probatio', order:8.5, gradus:1, n:'P', title:'Fūr in tabernā', desc:'Un ladrón entra de noche en la tienda de Lucio. Demuestra todo lo del Gradus I.',
    story:STORY, vocab:VOCAB, lesson:LESSON, rules:[], mosaic:['nox','dies','fur','fenestra','saccus','custos','mordeo','mox'],
    end:'Terminaste el Gradus I. En el Gradus II, Urbs, llega el tío Marco de la legión y la historia sale de la casa a toda la ciudad.'});
})(window.LUCERNA);
