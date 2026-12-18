/* Lucerna · Capitulum XXXIII «Sī…». Las oraciones condicionales: reales (sī + indicativo), potenciales (sī + presente o
   perfecto de subjuntivo), irreales de presente (imperfecto de subjuntivo) y de pasado (pluscuamperfecto); nisi.
   Datos: los espōnsālia (compromiso) y el matrimonio romano exigían el consentimiento de los novios (y del pater familiās);
   Ulpiano: «Nūptiās nōn concubitus sed cōnsēnsus facit» (Digesto 50.17.30; cf. 35.1.15). El derecho romano permitía
   casar a las niñas desde los 12 años; en Colombia la Ley 2447 de 2025 prohibió el matrimonio y las uniones de menores
   de 18 años. Código Civil colombiano, art. 113: el matrimonio es un contrato solemne. */
LUCERNA.addChapter({
  key:'c33', n:33, grade:3,
  title:'Capitulum XXXIII · Sī…', es:'Si Tulia quiere', small:'Gradus III · oraciones condicionales',
  desc:'Tito vuelve a casa con permiso. Mārcus, su antiguo compañero de escuela, quiere casarse con Tulia. Pero en Roma, sin consentimiento, no hay matrimonio.',
  people:{},
  end:['Ya expresas condiciones', 'Usas las condicionales reales (sī venit, gaudeō), potenciales (sī veniat, gaudeam), irreales de presente (sī venīret, gaudērem) y de pasado (sī vēnisset, gāvīsus essem), y nisi.'],
  culture:['El matrimonio romano', 'En Roma el matrimonio no necesitaba sacerdote ni registro: bastaba la voluntad de vivir como esposos (affectiō marītālis). Antes se celebraban los spōnsālia, el compromiso, con un anillo (ānulus) que la novia llevaba en el dedo anular: de ahí nuestra costumbre. Ulpiano lo resume: «el matrimonio lo hace el consentimiento» (Digesto 50.17.30). Pero el derecho romano permitía casar a las niñas desde los doce años y el padre tenía mucho poder sobre la decisión. Hoy, en Colombia, la Ley 2447 de 2025 prohíbe el matrimonio y las uniones de menores de 18 años: el consentimiento solo vale si es libre y adulto.'],
  story:[
    {w:'N', la:'Titus, commeātū acceptō, Ēmeritam rediit. Domī omnēs eum amplexī sunt.', es:'Tito, recibido un permiso, volvió a Emerita. En casa todos lo abrazaron.', pic:'familia', gl:['commeātus: tempus quō mīles domum īre potest']},
    {w:'L', la:'Tite, rem magnam tibi nārrābō. Mārcus, amīcus tuus, Tulliam in mātrimōnium dūcere vult.', es:'Tito, te contaré algo importante. Marco, tu amigo, quiere casarse con Tulia.', pic:'vir', gl:['in mātrimōnium dūcere: uxōrem facere']},
    {w:'T', la:'Mārcus? Sī Mārcus Tulliam amat, gaudeō! Bonus est.', es:'¿Marco? Si Marco ama a Tulia, ¡me alegro! Es bueno.', pic:'puer', gl:['sī + indicātīvus: condiciō rēālis']},
    {w:'F', la:'Sed quid Tullia ipsa vult? Sī nōlit, nūptiae nōn fīant.', es:'Pero ¿qué quiere la propia Tulia? Si no quisiera, que no haya boda.', pic:'femina', gl:['sī nōlit…: condiciō possibilis (subiūnctīvus praesentis)']},
    {w:'P', la:'Ō tempora! Sī ego hodiē puella essem, pater meus nōn rogāret quid vellem.', es:'¡Qué tiempos! Si yo fuera hoy una muchacha, mi padre no me preguntaría qué quería.', pic:'femina', gl:['sī essem… nōn rogāret: condiciō irreālis (praesēns)']},
    {w:'N', la:'Tullia in ātrium intrāvit. Rubēbat, sed rīdēbat.', es:'Tulia entró en el atrio. Se sonrojaba, pero sonreía.', pic:'puella', gl:['rubēbat: rubra fīēbat']},
    {w:'U', la:'Volō. Mārcum amō. Sed nisi Mārcus mē ut sociam habēbit, nōn nūbam.', es:'Quiero. Amo a Marco. Pero si Marco no me tiene como compañera, no me casaré.', pic:'puella', gl:['nisi: sī nōn', 'nūbere (+ dat.): uxor fierī']},
    {w:'L', la:'Bene dīcis, fīlia. Nūptiās enim nōn pompa, sed cōnsēnsus facit.', es:'Dices bien, hija. Porque la boda no la hace el cortejo, sino el consentimiento.', pic:'vir', gl:['cōnsēnsus: cum ambō idem volunt']},
    {w:'N', la:'Postrīdiē Mārcus vēnit cum ānulō. Spōnsālia facta sunt.', es:'Al día siguiente vino Marco con un anillo. Se celebró el compromiso.', pic:'familia', gl:['spōnsālia: prōmissiō futūrārum nūptiārum']},
    {w:'K', la:'Tite, sī tū in Asturiā nōn fuissēs, tē testem rogāvissem! Sed nūptiīs aderis, nōnne?', es:'Tito, si no hubieras estado en Asturia, ¡te habría pedido que fueras testigo! Pero estarás en la boda, ¿verdad?', pic:'vir', gl:['sī fuissēs… rogāvissem: condiciō irreālis (praeteritum)']},
    {w:'T', la:'Sī tribūnus mihi commeātum dabit, aderō. Nisi dabit, epistulam longam scrībam!', es:'Si el tribuno me da permiso, estaré. Si no me lo da, ¡escribiré una carta larga!', pic:'puer', gl:['sī dabit… aderō: rēālis (futūrum)']}
  ],
  vocab:{
    commeatus:{la:'commeātus, -ūs m.', def:'commeātus: tempus quō mīles domum īre potest; cibus exercitūs', es:'permiso (militar); provisiones'},
    matrimonium:{la:'mātrimōnium, -iī n.', def:'mātrimōnium: vīta coniugum', es:'matrimonio', rad:'matrimonio (māter)'},
    nuptiae:{la:'nūptiae, -ārum f. pl.', def:'nūptiae: diēs festus quō vir et fēmina coniugēs fīunt', es:'boda', rad:'nupcias, nupcial'},
    nubo:{la:'nūbō, -ere, nūpsī, nūptum', def:'nūbit (+ dat.): uxor fit', es:'casarse (la mujer)', rad:'núbil, connubio'},
    rubeo:{la:'rubeō, -ēre, rubuī', def:'rubet: ruber est aut fit', es:'estar rojo, sonrojarse', rad:'rubor, ruborizarse'},
    socia:{la:'socia, -ae f.', def:'socia: quae cum aliō vītam aut opus partītur', es:'compañera, socia', rad:'socio, social, sociedad'},
    pompa:{la:'pompa, -ae f.', def:'pompa: agmen sollemne', es:'cortejo, procesión', rad:'pompa, pomposo'},
    consensus:{la:'cōnsēnsus, -ūs m.', def:'cōnsēnsus: cum omnēs idem sentiunt', es:'consentimiento, acuerdo', rad:'consenso, consentimiento'},
    anulus:{la:'ānulus, -ī m.', def:'ānulus: circulus aureus in digitō', es:'anillo', rad:'anillo, anular'},
    sponsalia:{la:'spōnsālia, -ium n. pl.', def:'spōnsālia: prōmissiō futūrārum nūptiārum', es:'esponsales, compromiso', nogen:1, f:[['spōnsālia','nominativo/acusativo plural']], rad:'esposo (spōnsus), esponsales'},
    concubitus:{la:'concubitus, -ūs m.', def:'concubitus: vīta commūnis corporis', es:'unión carnal'},
  },
  rules:{c33:{title:'Las oraciones condicionales',
    intro:'La condición (prótasis) va con sī o nisi («si no»); la consecuencia (apódosis) es la oración principal. El modo y el tiempo indican qué tan real piensa el hablante que es la condición.',
    rows:[['tipo','latín','español'],['real','Sī Mārcus Tulliam amat, gaudeō.','Si Marco ama a Tulia, me alegro.'],['real de futuro','Sī commeātum dabit, aderō.','Si me da permiso, asistiré.'],['potencial (posible)','Sī nōlit, nūptiae nōn fīant.','Si no quisiera, no habría boda.'],['irreal de presente','Sī puella essem, nōn rogāret.','Si yo fuera muchacha, no preguntaría.'],['irreal de pasado','Sī nōn fuissēs, rogāvissem.','Si no hubieras estado, habría pedido.']],
    more:[{c:'Resumen de tiempos', r:[['tipo','sī…','apódosis'],['real','indicativo','indicativo / imperativo'],['potencial','presente o perfecto de subjuntivo','presente o perfecto de subjuntivo'],['irreal presente','imperfecto de subjuntivo','imperfecto de subjuntivo'],['irreal pasado','pluscuamperfecto de subjuntivo','pluscuamperfecto de subjuntivo']]}],
    es:['El español calca bien el irreal de pasado: «si hubieras venido, te habría visto» (sī vēnissēs, tē vīdissem).','El latín usa el futuro (o futuro perfecto) en la prótasis cuando la condición es futura: sī dabit = si da (mañana). El español usa presente.','nisi = «si no», «a menos que»; sī nōn niega una sola palabra.']}},
  sents:{c33:{la:'Nūptiās nōn concubitus, sed cōnsēnsus facit.', es:'El matrimonio no lo hace la unión carnal, sino el consentimiento.', src:'Ulpiano, Digesto 50.17.30 (s. III d. C.)', ask:'Esta regla del derecho romano pasó al derecho canónico y a los códigos civiles: el Código Civil colombiano (art. 113) define el matrimonio como un contrato y exige el consentimiento libre de los contrayentes. ¿Por qué el consentimiento solo es libre si la persona es adulta? Relaciona la regla con la Ley 2447 de 2025.'}},
  lesson:[
    {t:'story', step:0, note:['Una boda en Emerita','Condiciones reales, posibles e imposibles alrededor de una decisión: la de Tulia.']},
    {t:'mc', step:1, kick:'Intellege · responde en latín', q:'Quis Tulliam in mātrimōnium dūcere vult?', o:['Mārcus, amīcus Titī.','Tribūnus.','Medicus.'], a:0, ex:'Mārcus, amīcus tuus, Tulliam in mātrimōnium dūcere vult.', note:['Comprensión','El pretendiente.']},
    {t:'mc', step:1, listen:1, w:'F', kick:'Intellege · escucha', q:'Quid Flāvia rogat?', o:['Quid Tullia ipsa velit.','Quantum pecūniae Mārcus habeat.','Ubi nūptiae fīant.'], a:0, ex:'Sed quid Tullia ipsa vult?', note:['El consentimiento','La pregunta de Flavia.']},
    {t:'mc', step:1, kick:'Intellege', q:'Quid nūptiās facit, ut Lūcius dīcit?', o:['Cōnsēnsus.','Pompa.','Pecūnia.'], a:0, ex:'Nūptiās enim nōn pompa, sed cōnsēnsus facit.', note:['Derecho','Ulpiano en boca de Lucio.']},
    {t:'grammar', step:2, kick:'Invenī · descubre la regla', q:'¿Por qué cambian los modos en estas dos condiciones?', ex2:[['Sī Mārcus Tulliam <b>amat</b>, gaudeō.','Si Marco ama a Tulia, me alegro.'],['Sī ego puella <b>essem</b>, pater nōn <b>rogāret</b>.','Si yo fuera muchacha, mi padre no preguntaría.']], o:['La primera es real (indicativo); la segunda, irreal (subjuntivo imperfecto: Pomponia ya no es muchacha).','Porque cambia el sujeto.','Es lo mismo: son sinónimos.'], a:0, ex:'El modo señala la actitud del hablante ante la condición.', note:['Descubrimiento','Real e irreal.']},
    {t:'rule', step:2, rule:'c33', note:['Condicionales','Cinco tipos, una lógica.']},
    {t:'cloze', step:3, kick:'Exercē · condiciōnēs', text:'Sī tribūnus commeātum dabit, ad___.', o:['erō','essem','sum'], a:0, ex:'Real de futuro: aderō.', note:['Real','Futuro en ambas partes.']},
    {t:'cloze', step:3, kick:'Exercē · condiciōnēs', text:'Sī ego puella ess___, pater nōn rogāret.', o:['em','im','ō'], a:0, ex:'Irreal de presente: imperfecto de subjuntivo.', note:['Irreal presente','essem.']},
    {t:'cloze', step:3, kick:'Exercē · condiciōnēs', text:'Sī tū nōn fu___, tē testem rogāvissem.', o:['issēs','istī','eris'], a:0, ex:'Irreal de pasado: pluscuamperfecto de subjuntivo.', note:['Irreal pasado','fuissēs.']},
    {t:'cloze', step:3, kick:'Exercē · condiciōnēs', text:'___ Mārcus mē ut sociam habēbit, nōn nūbam.', o:['Nisi','Sī','Cum'], a:0, ex:'nisi = sī nōn.', note:['nisi','La condición negativa.']},
    {t:'mc', step:3, kick:'Exercē · interpretātiō', q:'«Sī hoc dīcās, errēs.» significa…', o:['Si dijeras esto, te equivocarías (posible).','Si dijeras esto, te habrías equivocado.','Dices esto y te equivocas.'], a:0, ex:'Potencial: presente de subjuntivo en ambas partes.', note:['Potencial','Lo posible.']},
    {t:'pairs', step:3, kick:'Exercē · condiciōnēs', note:['Tipos','Une cada condición con su tipo.'], pairs:[['sī venit, gaudeō','real'],['sī veniat, gaudeam','potencial'],['sī venīret, gaudērem','irreal de presente'],['sī vēnisset, gāvīsus essem','irreal de pasado']]},
    {t:'build', step:3, kick:'Exercē · condiciōnēs', q:'Di en latín: «Si Tulia no quiere, no se casará».', words:['Nisi','Tullia','vult','nōn','nūbet','nūbit'], ans:['Nisi','Tullia','vult','nōn','nūbet'], ex:'Nisi Tullia vult, nōn nūbet.', note:['Producción','nisi + real.']},
    {t:'build', step:3, kick:'Exercē · respōnsa', q:'Quid nūptiās facit?', words:['Cōnsēnsus','nūptiās','facit','pompa'], ans:['Cōnsēnsus','nūptiās','facit'], ex:'Cōnsēnsus nūptiās facit.', note:['Respuesta','Ulpiano.']},
    {t:'talk', step:4, note:['Loquere · hipótesis','Mārcus te hace preguntas condicionales. Responde. Después, juego en parejas: «Sī imperātor essem…», y cada uno completa la frase.'], turns:[
      {w:'K', c:'Sī tū imperātor essēs, quid facerēs?', es:'Si tú fueras emperador, ¿qué harías?', o:['Viās et scholās aedificārem.','Viās et scholās aedificābō.'], a:0, ex:'Irreal de presente: imperfecto de subjuntivo.'},
      {w:'K', c:'Sī Tullia mē nōn amāret, quid facerem?', es:'Si Tulia no me amara, ¿qué haría yo?', o:['Aliam sociam quaererēs.','Aliam sociam quaerēs.'], a:0, ex:'Irreal: quaererēs.'},
      {w:'K', c:'Nūptiīs aderisne?', es:'¿Estarás en la boda?', o:['Sī commeātum accipiam, aderō.','Sī commeātum accēpissem, adsum.'], a:0, ex:'Real/futuro: aderō.'},
      {w:'K', c:'Bene! Tū frāter meus eris.', es:'¡Bien! Serás mi hermano.', o:['Et tū meus!'], a:0, ex:'¡Cuñados!'}
    ]},
    {t:'pics', step:5, kick:'Repete · tesserae', note:['Repaso espaciado','Palabras anteriores.'], items:[['familia',['familia','castra','navis']],['miliarium',['miliarium','via','pons']],['medicus2',['medicus2','miles','servus']],['lucerna',['lucerna','rosa','gladius']]]},
    {t:'mc', step:6, kick:'Cōgitā · iūs', q:'¿Desde qué edad se pueden casar las personas en Colombia hoy?', o:['Desde los 18 años: la Ley 2447 de 2025 prohibió el matrimonio y las uniones de menores.','Desde los 12, como en Roma.','Desde los 14 con permiso de los padres, sin excepción.'], a:0, ex:'Antes el Código Civil permitía casarse desde los 14 años con permiso de los padres. La Ley 2447 de 2025 eliminó esa posibilidad: el consentimiento matrimonial solo vale si la persona es mayor de edad.', note:['Derecho de familia','De Ulpiano a la Ley 2447.']},
    {t:'mc', step:6, kick:'Cōgitā · rādīcēs', q:'¿Por qué el anillo de bodas va en el dedo «anular»?', o:['Porque anular viene de ānulus, anillo: es «el dedo del anillo».','Porque anula los compromisos anteriores.','Por casualidad.'], a:0, ex:'Aulo Gelio (Noches áticas X 10) cuenta que griegos y romanos ponían el anillo en ese dedo porque creían que de él partía un nervio al corazón. Es una creencia antigua, no un dato de anatomía.', note:['Etimología','Costumbres que duran dos mil años.']},
    {t:'sent', step:6, sent:'c33', note:['Sententia iūris','El consentimiento hace el matrimonio.']},
    {t:'cando', step:6, cando:['Ya distingo condicional real, potencial e irreal.','Ya uso nisi.','Ya formo «si hubiera… habría…» en latín.','Ya conozco el papel del consentimiento en el matrimonio romano y hoy.'], note:['Autoevaluación','Sī imperātor essem…']}
  ],
  mosaic:['commeatus','matrimonium','nuptiae','nubo','rubeo','socia','pompa','consensus','anulus','sponsalia','testis','adsum','nisi']
});
