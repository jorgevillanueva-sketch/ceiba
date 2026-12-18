/* Lucerna · Capitulum XL «Vergilius». Lectura: Eneida VI 124-131 (Treebank). Métrica: hexámetro. Cōgitā: art. 22. */
LUCERNA.addChapter({
  key:'c40', n:40, grade:4, lectio:'vergilius1',
  title:'Capitulum XL · Vergilius', es:'Fácil es el descenso', small:'Gradus IV · épica: Virgilio',
  desc:'Un antiguo compañero de la legión llega a Emerita herido y sin rumbo. Tito lo recibe en el hospital y, por la noche, lee los versos de la Sibila: bajar es fácil; volver, el verdadero trabajo.',
  sents:{c40:{la:"Audentēs fortūna iuvat.", es:"La fortuna ayuda a los audaces.", src:"Virgilio, Eneida X 284", ask:"¿Audacia o imprudencia? ¿Dónde está la frontera? Relaciónalo con el término medio de Aristóteles: el valor está entre la temeridad y la cobardía."}},
  people:{},
  end:['Ya lees a Virgilio', 'Has leído la respuesta de la Sibila a Eneas en hexámetros y reconoces formas poéticas (dīvom, potuēre).'],
  culture:['Virgilio, poeta de Roma y de Europa', 'Publio Virgilio Marón (70-19 a. C.) dejó tres obras: las Bucólicas, las Geórgicas y la Eneida, que no llegó a terminar y pidió quemar al morir; Augusto lo impidió. La Eneida fue el libro de texto de las escuelas romanas, y en la Edad Media Virgilio pasó por sabio y profeta: Dante lo eligió como guía en el Infierno, siguiendo precisamente el libro VI, el viaje de Eneas al mundo de los muertos.'],
  vocab:{
    iuvo:{la:'iuvō, -āre, iūvī, iūtum', def:'iuvat: adiuvat; dēlectat', es:'ayudar; agradar', rad:'(ayudar < adiūtāre)'},
    vergilius:{la:'Vergilius, -iī m.', def:'Pūblius Vergilius Marō, poēta', es:'Virgilio', nolex:1},
    avernus:{la:'Avernus, -ī m.', def:'lacus prope Cūmās; aditus ad īnferōs', es:'Averno', nolex:1},
    gigno:{la:'gignō, -ere, genuī, genitum', def:'gignit: parit, prōcreat', es:'engendrar; (genitus) nacido', rad:'génesis, genital, progenitor'},
    vates:{la:'vātēs, -is m./f.', def:'vātēs: quī futūra dīcit; poēta', es:'profeta, adivino; poeta', rad:'vate, vaticinio'},
    descensus:{la:'dēscēnsus, -ūs m.', def:'dēscēnsus: via deorsum', es:'descenso', rad:'descenso'},
    ater:{la:'āter, ātra, ātrum', def:'āter: niger, obscūrus', es:'negro, sombrío'},
    evado:{la:'ēvādō, -ere, ēvāsī, ēvāsum', def:'ēvādit: exit, effugit', es:'salir, escapar', rad:'evadir, evasión'},
    aura:{la:'aura, -ae f.', def:'aura: ventus lēnis; āēr', es:'brisa, aire', rad:'aura'},
  },
  pre:[
    {t:'mc', step:0, kick:'Ante lēctiōnem · contextus', q:'Eneas pide a la Sibila bajar al mundo de los muertos para ver a su padre. ¿Qué responderá la profetisa?', o:['Que bajar es fácil, pero volver es muy difícil.','Que es imposible bajar.','Que su padre vendrá a verlo.'], a:0, ex:'Facilis dēscēnsus Avernō… sed revocāre gradum… hoc opus, hic labor est.', note:['Anticipar','La lógica del viaje.']},
    {t:'pairs', step:0, kick:'Ante lēctiōnem · verba', note:['Vocabulario previo','Palabras del pasaje.'], pairs:[['vātēs','profetisa'],['dēscēnsus','descenso'],['iānua','puerta'],['gradus','paso'],['ēvādō','salir']]}
  ],
  extra:[
    {t:'mc', step:1, kick:'Intellege · argūmentum', q:'¿Quiénes lograron volver, según la Sibila?', o:['Pocos: los amados por Júpiter o los elevados al cielo por su virtud, hijos de dioses.','Todos los que lo intentan.','Nadie nunca.'], a:0, ex:'Paucī, quōs aequus amāvit Iuppiter, aut ārdēns ēvexit ad aethera virtūs, dīs genitī potuēre.', note:['Comprensión','La excepción.']},
    {t:'meter', step:2, title:'El hexámetro de Virgilio', text:['Los espondeos (— —) hacen el verso lento y grave; los dáctilos (— ∪ ∪), rápido. Escucha cómo dēscēnsus frena el verso.'], lines:[
      ['Trōs Anchīsiadē, facilis dēscēnsus Avernō;','Trōs An | chī-si-a | dē fa-ci | lis dē | scēn-sus A | ver-nō  ·  — — | — ∪ ∪ | — ∪ ∪ | — — | — ∪ ∪ | — ×'],
      ['noctēs atque diēs patet ātrī iānua Dītis;','noc-tēs | at-que di | ēs pa-te | t‿ā-trī | iā-nu-a | Dī-tis  ·  — — | — ∪ ∪ | — ∪ ∪ | — — | — ∪ ∪ | — ×']]},
    {t:'mc', step:2, kick:'Invenī · fōrmae', q:'potuēre es una forma poética de…', o:['potuērunt (perfecto, 3.ª plural): «pudieron».','potuerant.','posse.'], a:0, ex:'La terminación -ēre por -ērunt es frecuente en poesía y en historiadores como Salustio y Tácito.', note:['Formas poéticas','-ēre = -ērunt.']},
    {t:'cloze', step:3, kick:'Exercē · sententia', text:'Hoc opus, hic lab___ est.', o:['or','ōrem','ōris'], a:0, ex:'Nominativo: labor.', note:['Memorizar','Una frase para toda la vida.']},
    {t:'mc', step:6, kick:'Cōgitā · iūs', q:'La Constitución de Colombia dice que la paz es…', o:['Un derecho y un deber de obligatorio cumplimiento (art. 22).','Solo un deseo del Gobierno.','Un asunto exclusivo del ejército.'], a:0, ex:'Art. 22. Los procesos de reincorporación de excombatientes muestran que «volver» a la vida civil es, como dice la Sibila, hoc opus, hic labor.', note:['Paz','Volver es el trabajo.']}
  ],
  mosaic:['vates','descensus','ianua','ater','gradus','evado','aura','paucus','labor']
});
