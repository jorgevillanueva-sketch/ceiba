/* Lucerna · Capitulum XXXVIII «Catullus». Lectura: Catulo 5 y 85 (análisis propio). Métrica: endecasílabo falecio y
   dístico elegíaco (escansión revisada a mano, con elisiones). */
LUCERNA.addChapter({
  key:'c38', n:38, grade:4, lectio:'catullus1',
  title:'Capitulum XXXVIII · Catullus', es:'Mil besos', small:'Gradus IV · lírica: Catulo',
  desc:'Marco le cuenta a Tito que en Roma los jóvenes recitan los versos de un poeta de Verona que murió hace casi doscientos años. Tulia ya se los sabe de memoria.',
  sents:{c38:{la:"Miser Catulle, dēsinās ineptīre, et quod vidēs perīsse perditum dūcās.", es:"Pobre Catulo, deja de hacer tonterías, y lo que ves que se ha perdido, dalo por perdido.", src:"Catulo, Poemas 8, 1-2", ask:"Catulo se habla a sí mismo en segunda persona. ¿Ayuda hablarse así para aceptar una pérdida? ¿Qué le diría un estoico como Séneca?"}},
  people:{},
  end:['Ya lees a Catulo', 'Has leído dos poemas de Catulo en latín y escandido un endecasílabo y un dístico elegíaco.'],
  culture:['La métrica latina', 'La poesía latina no se basa en la rima ni en el número de sílabas, sino en la cantidad: la alternancia de sílabas largas (—) y breves (∪). Una sílaba es larga si tiene vocal larga o diptongo, o si su vocal va seguida de dos consonantes («larga por posición»). Cuando una palabra termina en vocal (o en -m) y la siguiente empieza por vocal, la primera se pierde: es la elisión (Lesbi(a) atque). Leer en voz alta con el ritmo es la mejor manera de sentirlo.'],
  vocab:{
    desino:{la:'dēsinō, -ere, dēsiī, dēsitum', def:'dēsinit: facere cessat', es:'dejar de, cesar', rad:'desinencia'},
    ineptio:{la:'ineptiō, -īre, -īvī, -ītum', def:'ineptit: stultē agit', es:'hacer tonterías', rad:'inepto, ineptitud'},
    perdo:{la:'perdō, -ere, perdidī, perditum', def:'perdit: āmittit', es:'perder, arruinar', rad:'perder, perdición'},
    lesbia:{la:'Lesbia, -ae f.', def:'puella quam Catullus amat', es:'Lesbia', nolex:1},
    catullus:{la:'Catullus, -ī m.', def:'poēta Vērōnēnsis', es:'Catulo', nolex:1},
    simul:{la:'simul', def:'simul: eōdem tempore', es:'al mismo tiempo', nogen:1, rad:'simultáneo'},
    basium:{la:'bāsium, -iī n.', def:'bāsium: ōsculum', es:'beso', rad:'beso, besar'},
    rumor:{la:'rūmor, -ōris m.', def:'rūmor: quod hominēs dē aliīs dīcunt', es:'rumor, habladuría', rad:'rumor'},
    severus:{la:'sevērus, -a, -um', def:'sevērus: dūrus, gravis', es:'severo', rad:'severo, severidad'},
    occido2:{la:'occidō, -ere, occidī, occāsum', def:'occidit: cadit; (sōl) sub terram it', es:'caer; ponerse (el sol)', rad:'occidente, ocaso'},
    semel:{la:'semel', def:'semel: ūnā vice', es:'una vez', nogen:1},
    perpetuus:{la:'perpetuus, -a, -um', def:'perpetuus: sine fīne', es:'perpetuo', rad:'perpetuo, perpetuar'},
    odi:{la:'ōdī, ōdisse', def:'ōdī ↔ amō', es:'odio (verbo defectivo)', nogen:1, f:[['ōdī','1.ª persona singular (perfecto con valor de presente)'],['ōdit','3.ª persona singular'],['ōdisse','infinitivo']], rad:'odio, odioso'},
    excrucio:{la:'excruciō, -āre, -āvī, -ātum', def:'excruciat: magnō dolōre afficit (ex crux)', es:'torturar, atormentar', rad:'crucial, cruz'}
  },
  pre:[
    {t:'mc', step:0, kick:'Ante lēctiōnem · praevidē', q:'Catulo le dice a Lesbia: «Vīvāmus atque amēmus». ¿Qué modo verbal usa?', o:['Subjuntivo exhortativo: «vivamos y amemos».','Indicativo: «vivimos y amamos».','Imperativo.'], a:0, ex:'1.ª persona del plural del presente de subjuntivo: invitación (capítulo XXV).', note:['Modo','La invitación.']},
    {t:'pairs', step:0, kick:'Ante lēctiōnem · verba', note:['Vocabulario previo','Palabras del poema.'], pairs:[['bāsium','beso'],['rūmor','habladuría'],['occidō','ponerse (el sol)'],['ōdī','odio'],['excrucior','me torturo']]}
  ],
  extra:[
    {t:'mc', step:1, kick:'Intellege · argūmentum', q:'¿Por qué Catulo quiere «confundir» la cuenta de los besos?', o:['Para no saber el número y para que ningún envidioso pueda echarles el mal de ojo.','Porque no sabe contar.','Porque Lesbia se lo pidió.'], a:0, ex:'conturbābimus illa, nē sciāmus, aut nē quis malus invidēre possit.', note:['Superstición','Contar lo bueno atraía la envidia.']},
    {t:'meter', step:2, title:'Endecasílabo falecio', text:['Once sílabas: dos largas, un dáctilo y luego alternancia de largas y breves. La primera fila es el verso; la segunda, su esquema. Las letras entre paréntesis no se pronuncian (elisión).'], lines:[
      ['Vīvāmus, mea Lesbia, atque amēmus,','Vī-vā | mus me-a | Les-bi(a) | at-qu(e) a | mē-mus  ·  — — | — ∪ ∪ | — ∪ | — ∪ | — ×'],
      ['sōlēs occidere et redīre possunt:','sō-lēs | oc-ci-de | r(e) et re | dī-re | pos-sunt  ·  — — | — ∪ ∪ | — ∪ | — ∪ | — ×']]},
    {t:'meter', step:2, title:'Dístico elegíaco', text:['Un hexámetro (seis pies) y un pentámetro (dos mitades de dos pies y medio). Fíjate en las elisiones: ōd(ī) et, quār(ē) id, senti(ō) et.'], lines:[
      ['Ōdī et amō. quārē id faciam, fortasse requīris.','Ōd(ī) et a | mō quā | r(ē) id fa-ci | am for | tas-se re | quī-ris  ·  — ∪ ∪ | — — | — ∪ ∪ | — — | — ∪ ∪ | — ×'],
      ['nesciō, sed fierī sentiō et excrucior.','nes-ci-ō | sed fi-e | rī ‖ sen-ti(ō) et | ex-cru-ci | or  ·  — ∪ ∪ | — ∪ ∪ | — ‖ — ∪ ∪ | — ∪ ∪ | ×']]},
    {t:'mc', step:2, kick:'Invenī · figūrae', q:'«Ōdī et amō»: dos verbos opuestos unidos. ¿Qué figura es?', o:['Antítesis (oposición de ideas), con asíndeton en el resto del poema.','Anáfora.','Hipérbaton.'], a:0, ex:'Antítesis: odiar y amar a la vez. El poema no explica; solo constata: nesciō.', note:['Figuras','Antítesis.']},
    {t:'cloze', step:3, kick:'Exercē · coniūnctīvus', text:'Rūmōrēs senum omnēs ūnius aestim___ assis.', o:['ēmus','āmus','ābimus'], a:0, ex:'aestimō (1.ª conj.): subjuntivo aestimēmus.', note:['Exhortativo','-ēmus en la 1.ª conjugación.']},
    {t:'mc', step:6, kick:'Cōgitā · rādīcēs', q:'«Crucial» y «excrucior» vienen de crux. ¿Qué relación hay?', o:['Lo «crucial» es el punto de cruce decisivo; excruciāre es «atormentar en la cruz». Ambos salen de crux, cruz.','Ninguna.','Ambos vienen del griego.'], a:0, ex:'crux, crucis: cruz, tormento. De ahí cruce, crucero, crucigrama, cruzada, crucial.', note:['Etimología','Una raíz dura.']}
  ],
  mosaic:['basium','rumor','severus','occido2','semel','perpetuus','odi','excrucio']
});
