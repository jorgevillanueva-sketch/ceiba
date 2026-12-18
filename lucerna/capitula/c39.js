/* Lucerna · Capitulum XXXIX «Ovidius». Lectura: Metamorfosis I 452-559 (selección, Treebank). Métrica: hexámetro
   dactílico (escansión revisada a mano). Cōgitā: Ley 1257 de 2008. */
LUCERNA.addChapter({
  key:'c39', n:39, grade:4, lectio:'ovidius1',
  title:'Capitulum XXXIX · Ovidius', es:'Apolo y Dafne', small:'Gradus IV · épica mitológica: Ovidio',
  desc:'En el jardín de la casa de Emerita crece un laurel. Pomponia le cuenta a su bisnieto recién nacido, el hijo de Tulia y Marco, de dónde viene ese árbol; Tito lee la historia en el original de Ovidio.',
  sents:{c39:{la:"Gutta cavat lapidem, cōnsūmitur ānulus ūsū.", es:"La gota horada la piedra; el anillo se gasta con el uso.", src:"Ovidio, Cartas desde el Ponto IV 10, 5", ask:"¿Qué cosa que hoy te parece imposible podrías lograr con un poco de esfuerzo diario? (Piensa en el repaso espaciado del Lexicon.)"}},
  people:{},
  end:['Ya lees a Ovidio', 'Has leído la historia de Apolo y Dafne en hexámetros y sabes escandir un hexámetro dactílico.'],
  culture:['Las Metamorfosis en el arte', 'Ninguna obra antigua ha inspirado tanto a pintores y escultores como las Metamorfosis. La escultura «Apolo y Dafne» de Gian Lorenzo Bernini (1622-1625, Galería Borghese, Roma) congela el instante en que los dedos de Dafne se vuelven hojas. Garcilaso de la Vega rehízo la escena en un soneto («A Dafne ya los brazos le crecían»), y Ovidio sigue presente en la pintura, la ópera y el cine.'],
  vocab:{
    ovidius:{la:'Ovidius, -ī m.', def:'Pūblius Ovidius Nāsō, poēta quī Metamorphōsēs scrīpsit', es:'Ovidio', nolex:1},
    gutta:{la:'gutta, -ae f.', def:'gutta: parva pars aquae cadentis', es:'gota', rad:'gota, gotear'},
    cavo:{la:'cavō, -āre, -āvī, -ātum', def:'cavat: cavum facit', es:'excavar, horadar', rad:'cavar, cueva, excavar'},
    protinus:{la:'prōtinus', def:'prōtinus: statim', es:'al instante', nogen:1},
    apollo:{la:'Apollō, -inis m.', def:'deus lūcis, artis medicae et carminum (Phoebus)', es:'Apolo', nolex:1},
    daphne:{la:'Daphnē, -ēs f.', def:'nympha, fīlia Pēnēī', es:'Dafne', nolex:1, nogen:1, f:[['Daphnē','nominativo (declinación griega)'],['Daphnēs','genitivo']]},
    amor:{la:'amor, -ōris m.', def:'amor: quod amāns sentit', es:'amor', rad:'amor, amoroso'},
    sagitta:{la:'sagitta, -ae f.', def:'sagitta: tēlum quod arcū mittitur', es:'flecha', rad:'sagitario'},
    nympha:{la:'nympha, -ae f.', def:'nympha: dea silvārum aut fluviōrum', es:'ninfa', rad:'ninfa'},
    fugo:{la:'fugō, -āre, -āvī, -ātum', def:'fugat: fugere facit', es:'ahuyentar', rad:'(fugaz, fuga)'},
    ramus:{la:'rāmus, -ī m.', def:'rāmus: pars arboris', es:'rama', rad:'rama, ramo, ramificar'},
    radix:{la:'rādīx, -īcis f.', def:'rādīx: pars arboris sub terrā', es:'raíz', rad:'raíz, radical, erradicar'},
    cortex:{la:'cortex, -icis m.', def:'cortex: pellis arboris', es:'corteza', rad:'corteza, córtex'},
    osculum:{la:'ōsculum, -ī n.', def:'ōsculum: bāsium', es:'beso', rad:'ósculo'}
  },
  pre:[
    {t:'mc', step:0, kick:'Ante lēctiōnem · praevidē', q:'El título es «Apolo y Dafne» y Dafne en griego significa «laurel». ¿Qué crees que pasará?', o:['Dafne se convertirá en laurel.','Apolo se convertirá en laurel.','Se casarán bajo un laurel.'], a:0, ex:'Las Metamorfosis son historias de transformaciones: el título ya anuncia el final. Lo interesante es cómo lo cuenta Ovidio.', note:['Estrategia','Anticipar.']},
    {t:'pairs', step:0, kick:'Ante lēctiōnem · verba', note:['Vocabulario previo','Partes del árbol y del cuerpo.'], pairs:[['rāmus','rama'],['rādīx','raíz'],['cortex','corteza'],['bracchium','brazo'],['crīnis','cabello']]}
  ],
  extra:[
    {t:'mc', step:1, kick:'Intellege · argūmentum', q:'¿Qué diferencia hay entre las dos flechas de Cupido?', o:['La de oro provoca el amor; la de plomo lo ahuyenta.','Las dos provocan amor.','La de plomo es más rápida.'], a:0, ex:'Quod facit, aurātum est…; quod fugat, obtūsum est et habet sub harundine plumbum.', note:['Comprensión','Oro y plomo.']},
    {t:'mc', step:1, kick:'Intellege · argūmentum', q:'¿Qué pide Dafne a su padre, el río Peneo?', o:['Que destruya su figura transformándola.','Que mate a Apolo.','Que la esconda en el agua.'], a:0, ex:'Quā nimium placuī, mūtandō perde figūram!', note:['Comprensión','La súplica.']},
    {t:'meter', step:2, title:'El hexámetro dactílico', text:['Seis pies: dáctilos (— ∪ ∪) o espondeos (— —); el quinto casi siempre dáctilo; el sexto de dos sílabas. La pausa en medio del tercer pie es la cesura.'], lines:[
      ['Prīmus amor Phoebī Daphnē Pēnēia, quem nōn','Prī-mu-s‿a | mor Phoe | bī Daph | nē Pē | nē-i-a | quem nōn  ·  — ∪ ∪ | — — | — — | — — | — ∪ ∪ | — —'],
      ['fors ignāra dedit, sed saeva Cupīdinis īra.','fors ig | nā-ra de | dit sed | sae-va Cu | pī-di-nis | ī-ra  ·  — — | — ∪ ∪ | — — | — ∪ ∪ | — ∪ ∪ | — ×'],
      ['Prōtinus alter amat, fugit altera nōmen amantis','Prō-ti-nu | s‿al-te-ra | mat fu-git | al-te-ra | nō-me-n‿a | man-tis  ·  — ∪ ∪ | — ∪ ∪ | — ∪ ∪ | — ∪ ∪ | — ∪ ∪ | — ×']]},
    {t:'mc', step:2, kick:'Invenī · figūrae', q:'«Prōtinus alter amat, fugit altera»: ¿qué figura domina?', o:['Antítesis en quiasmo: amar / huir, el uno / la otra.','Anáfora.','Ironía.'], a:0, ex:'alter amat ↔ fugit altera: los términos se cruzan (A B / B A). Es un quiasmo.', note:['Figuras','Quiasmo.']},
    {t:'cloze', step:3, kick:'Exercē · ablātīvus absolūtus', text:'Vīribus absūmpt___ expalluit illa.', o:['īs','ae','a'], a:0, ex:'Ablativo absoluto: vīribus absūmptīs (agotadas las fuerzas).', note:['Capítulo XXX','En la poesía también.']},
    {t:'mc', step:6, kick:'Cōgitā · rādīcēs', q:'¿Por qué el título de «bachiller» se relaciona a veces con el laurel?', o:['Por una etimología popular: bacca laureāta, «baya de laurel», aunque la palabra viene probablemente del latín medieval baccalārius.','Porque los bachilleres plantaban laureles.','Es seguro que viene de laurel.'], a:0, ex:'La palabra «bachiller» viene de baccalārius (joven aspirante). La relación con bacca laureāta es una etimología popular, no la verdadera; pero «laureado» sí viene de laurus.', note:['Rigor','Distinguir etimología real y popular.']}
  ],
  mosaic:['amor','sagitta','nympha','fugo','ramus','radix','cortex','laurus','osculum']
});
