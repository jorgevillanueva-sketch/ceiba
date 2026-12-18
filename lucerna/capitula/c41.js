/* Lucerna · Capitulum XLI «Horātius». Lectura: Odas I 11 (análisis propio). Métrica: asclepiadeo mayor. */
LUCERNA.addChapter({
  key:'c41', n:41, grade:4, lectio:'horatius1',
  title:'Capitulum XLI · Horātius', es:'Carpe diem', small:'Gradus IV · lírica: Horacio',
  desc:'Un adivino de paso por Emerita ofrece a Flavia leerle el futuro en las estrellas. Nicias, ya muy anciano, sonríe y le recita a Tito una oda de Horacio.',
  sents:{c41:{la:"Aequam mementō rēbus in arduīs servāre mentem.", es:"Acuérdate de conservar el ánimo sereno en los momentos difíciles.", src:"Horacio, Odas II 3, 1-2", ask:"¿Qué te ayuda a mantener la calma antes de un examen o en un problema familiar? ¿Se puede entrenar la serenidad?"}},
  people:{},
  end:['Ya lees a Horacio', 'Has leído la oda del carpe diem y escandido un asclepiadeo mayor. Distingues prohibición (nē quaesieris), exhortación (sapiās) y mandato (carpe).'],
  culture:['Horacio y el epicureísmo', 'Horacio fue amigo de Virgilio y protegido de Mecenas, el consejero de Augusto. Su filosofía de vida toma ideas de Epicuro: el placer verdadero es la serenidad (ataraxia), no el exceso; hay que vivir el presente con moderación (aurea mediocritās, «la dorada medianía», Odas II 10). Su Arte poética fue durante siglos el manual de los escritores, y frases suyas siguen vivas: carpe diem, aurea mediocritās, sapere aude («atrévete a saber», Epístolas I 2,40), lema que Kant hizo divisa de la Ilustración.'],
  vocab:{
    arduus:{la:'arduus, -a, -um', def:'arduus: altus, difficilis', es:'empinado; difícil', rad:'arduo'},
    horatius:{la:'Horātius, -iī m.', def:'Quīntus Horātius Flaccus, poēta', es:'Horacio', nolex:1},
    leuconoe:{la:'Leuconoē, -ēs f.', def:'puella ad quam Horātius scrībit', es:'Leucónoe', nolex:1, nogen:1, f:[['Leuconoē','nominativo y vocativo'],['Leuconoēn','acusativo (griego)']]},
    inquit:{la:'inquit', def:'inquit: dīcit (verba ipsa referēns)', es:'dice, dijo', nogen:1, f:[['inquit','3.ª persona singular (verbo defectivo)'],['inquam','1.ª persona singular']]},
    nefas:{la:'nefās n. (indecl.)', def:'nefās: quod deī vetant', es:'cosa prohibida, sacrilegio', nogen:1, rad:'nefasto'},
    carpo:{la:'carpō, -ere, carpsī, carptum', def:'carpit: dēcerpit (flōrem, frūctum)', es:'arrancar, cosechar; aprovechar', rad:'carpe diem'},
    invidus:{la:'invidus, -a, -um', def:'invidus: quī invidet', es:'envidioso', rad:'envidioso, envidia'},
    credulus:{la:'crēdulus, -a, -um', def:'crēdulus: quī facile crēdit', es:'crédulo, confiado', rad:'crédulo'},
    posterus:{la:'posterus, -a, -um', def:'posterus: sequēns; posterī: hominēs futūrī', es:'siguiente, futuro', rad:'posterior, posteridad'}
  },
  pre:[
    {t:'mc', step:0, kick:'Ante lēctiōnem · contextus', q:'Leucónoe consulta «los números babilonios». ¿Qué hace?', o:['Consulta la astrología para conocer el futuro.','Estudia matemáticas.','Cuenta su dinero.'], a:0, ex:'Los «caldeos» o babilonios eran los astrólogos de Roma. Horacio le dice que no pregunte por el futuro.', note:['Contexto','La astrología en Roma.']},
    {t:'pairs', step:0, kick:'Ante lēctiōnem · verba', note:['Vocabulario previo','Palabras de la oda.'], pairs:[['nefās','cosa prohibida'],['hiems','invierno'],['spēs','esperanza'],['carpō','cosechar'],['crēdulus','confiado']]}
  ],
  extra:[
    {t:'mc', step:1, kick:'Intellege · argūmentum', q:'¿Qué consejo da Horacio a Leucónoe?', o:['No preguntar por el futuro, ser sensata y aprovechar el día.','Consultar a los mejores astrólogos.','Esperar con paciencia muchos inviernos.'], a:0, ex:'Tū nē quaesieris… sapiās… carpe diem, quam minimum crēdula posterō.', note:['Comprensión','El mensaje.']},
    {t:'meter', step:2, title:'Asclepiadeo mayor', text:['Dieciséis sílabas con dos pausas fijas (‖). Horacio lo usa en solo tres odas, y esta es la más famosa.'], lines:[
      ['Tū nē quaesierīs, scīre nefās, quem mihi, quem tibi','Tū nē | quae-si-e-rīs ‖ scī-re ne-fās ‖ quem mi-hi quem | ti-bi  ·  — — | — ∪ ∪ — ‖ — ∪ ∪ — ‖ — ∪ ∪ — | ∪ ×'],
      ['aetās: carpe diem, quam minimum crēdula posterō.','ae-tās | car-pe di-em ‖ quam mi-ni-mum ‖ crē-du-la pos | te-rō  ·  — — | — ∪ ∪ — ‖ — ∪ ∪ — ‖ — ∪ ∪ — | ∪ ×']]},
    {t:'mc', step:2, kick:'Invenī · fōrmae', q:'«Tū nē quaesieris»: nē + perfecto de subjuntivo expresa…', o:['una prohibición: «no preguntes».','una condición.','un deseo pasado.'], a:0, ex:'Prohibición cortés: nē + perfecto de subjuntivo (como nōlī + infinitivo, capítulo XXXIV).', note:['Prohibición','Otra forma de prohibir.']},
    {t:'cloze', step:3, kick:'Exercē · imperātīvus', text:'Carp___ diem!', o:['e','ā','ite'], a:0, ex:'carpō (3.ª conjugación): imperativo carpe.', note:['Imperativo','2.ª persona singular.']},
    {t:'mc', step:6, kick:'Cōgitā · philosophia', q:'¿Qué significa sapere aude, otro verso de Horacio que Kant adoptó?', o:['«Atrévete a saber»: piensa por ti mismo.','«Atrévete a comer».','«Sabe que tienes que atreverte».'], a:0, ex:'Horacio, Epístolas I 2,40. Kant la hizo lema de la Ilustración en ¿Qué es la Ilustración? (1784). sapere: saber, ser sensato; aude: imperativo de audeō.', note:['Filosofía','Horacio en Kant.']}
  ],
  mosaic:['quaero','nefas','hiems','sapio','spes','carpo','invidus','credulus','posterus']
});
