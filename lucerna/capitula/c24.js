/* Lucerna · Capitulum XXIV «Reditus» · Gradus III.
   Oraciones condicionales y estilo indirecto (ōrātiō oblīqua).
   Fuentes: Vulgata, 1 Corintios 13, 1.2.4.13 (texto auténtico); Séneca, Epístolas 9, 6. */
(function (L) {
  const STORY = [
    {w:'N', la:'Paucīs post diēbus Lūcius et Titus per viam Augustam domum redībant.', es:'Pocos días después, Lucio y Tito volvían a casa por la Vía Augusta.', pic:'via', gl:['via Augusta: via ā Gādibus ad Pyrēnaeōs']},
    {w:'T', la:'Pater, sī imperātor nōs iterum vocet, redeāmusne Tarracōnem?', es:'Padre, si el emperador nos llamara otra vez, ¿volveríamos a Tarraco?', pic:'puer', gl:['sī vocet: fortasse vocābit']},
    {w:'L', la:'Sī vocet, redeāmus. Sed nunc nihil aliud volō nisi mātrem tuam vidēre.', es:'Si nos llamara, volveríamos. Pero ahora no quiero otra cosa que ver a tu madre.', pic:'vir', gl:['nisi: sī nōn; praeter']},
    {w:'N', la:'Tandem Ēmeritam pervēnērunt. Flāvia et Tullia ante iānuam eōs exspectābant.', es:'Por fin llegaron a Emerita. Flavia y Tulia los esperaban ante la puerta.', pic:'domus'},
    {w:'F', la:'Sī scīvissem vōs hodiē ventūrōs esse, magnam cēnam parāvissem!', es:'¡Si hubiera sabido que llegaban hoy, habría preparado una gran cena!', pic:'femina', gl:['sī scīvissem: sed nōn scīvī']},
    {w:'T', la:'Māter, sī tū Tarracōne adfuissēs, imperātōrem vīdissēs!', es:'¡Madre, si hubieras estado en Tarraco, habrías visto al emperador!', pic:'puer'},
    {w:'U', la:'Quid dīxit imperātor? Nārrā!', es:'¿Qué dijo el emperador? ¡Cuéntalo!', pic:'puella'},
    {w:'T', la:'Dīxit lucernās patris pulcherrimās esse; sē numquam meliōrēs vīdisse.', es:'Dijo que las lámparas de papá eran bellísimas; que él nunca había visto otras mejores.', pic:'imperator', gl:['sē: imperātōrem ipsum']},
    {w:'T', la:'Etiam dīxit mercātōrem quendam, quī patrem accūsāverat, nihil probāvisse.', es:'También dijo que cierto comerciante, que había acusado a papá, no había probado nada.', pic:'ius', gl:['quī accūsāverat: in ōrātiōne oblīquā: accūsāvisset']},
    {w:'C', la:'Titus in itinere multa didicit. Sī eum interrogābitis, omnia vōbīs nārrābit.', es:'Tito aprendió muchas cosas en el viaje. Si le preguntan, les contará todo.', pic:'paed'},
    {w:'A', la:'Sī avus tuus vīveret, quantum gaudēret!', es:'¡Si tu abuelo viviera, cuánto se alegraría!', pic:'avia', gl:['sī vīveret: sed nōn vīvit']},
    {w:'F', la:'Nunc intrāte et cēnēmus. Domī optimum est.', es:'Ahora entren y cenemos. En casa se está mejor que en ninguna parte.', pic:'cena'}
  ];

  const VOCAB = {
    nisi:{la:'nisi', def:'sī nōn; praeter', es:'si no; excepto', rad:'(cf. «a no ser que»)'},
    adicio:{la:'adiciō, adicere, adiēcī, adiectum', def:'addit', es:'añadir', rad:'adjetivo, adjuntar'},
    lingua:{la:'lingua, -ae f.', def:'quā loquimur; sermō populī', es:'lengua', rad:'lengua, lingüística, bilingüe'},
    angelus:{la:'angelus, -ī m.', def:'nūntius Deī', es:'ángel', rad:'ángel (del griego ángelos, «mensajero»)'},
    caritas:{la:'cāritās, cāritātis f.', def:'amor', es:'amor, caridad', rad:'caridad, caritativo'},
    velut:{la:'velut', def:'sīcut', es:'como, igual que'},
    aes:{la:'aes, aeris n.', def:'metallum flāvum', es:'bronce', rad:'(cf. «erario», tesoro público)'},
    sono:{la:'sonō, sonāre, sonuī, sonitum', def:'sonum facit', es:'sonar', rad:'sonar, sonido, sonoro'},
    cymbalum:{la:'cymbalum, -ī n.', def:'īnstrūmentum mūsicum ex aere', es:'címbalo, platillo', rad:'címbalo'},
    tinnio:{la:'tinniō, tinnīre, tinnīvī', def:'sonum acūtum facit', es:'tintinear, retiñir', rad:'tintinear'},
    prophetia:{la:'prophētia, -ae f.', def:'dōnum futūra dīcendī', es:'profecía', rad:'profecía, profeta'},
    mysterium:{la:'mystērium, -ī n.', def:'rēs arcāna', es:'misterio', rad:'misterio'},
    mons:{la:'mōns, montis m.', def:'terra altissima', es:'monte, montaña', rad:'monte, montaña'},
    transfero:{la:'trānsferō, trānsferre, trānstulī, trānslātum', def:'aliō fert', es:'trasladar', f:'transfero transfert transferam transferat transferret transtulit translatum', rad:'transferir, traslado'},
    patiens:{la:'patiēns, patientis', def:'quī mala aequō animō fert', es:'paciente', rad:'paciente, paciencia'},
    benignus:{la:'benignus, -a, -um', def:'bonus et mītis', es:'bondadoso, benigno', rad:'benigno'},
    aemulor:{la:'aemulor, aemulārī, aemulātus sum', def:'invidet; imitārī cupit', es:'envidiar; rivalizar', rad:'emular'},
    perperam:{la:'perperam', def:'male, falsō', es:'mal, de forma indebida'},
    inflo:{la:'īnflō, īnflāre, īnflāvī, īnflātum', def:'spīritū implet', es:'inflar; envanecer', rad:'inflar, inflación'}
  };

  const LESSON = [
    {t:'story', step:0, note:['La Vía Augusta','La Vía Augusta recorría Hispania por la costa mediterránea, desde los Pirineos hasta Gades (Cádiz), pasando por Tarraco y por la Bética. Tito vuelve a casa y ahora tiene que contar lo que otros dijeron.']},
    {t:'mc', step:1, lat:1, kick:'Intellege · responde en latín', q:'Quid Lūcius maximē vidēre volēbat?', o:['Uxōrem suam.','Imperātōrem.','Mare.'], a:0, ex:'«Nihil aliud volō nisi mātrem tuam vidēre.»', note:['nisi','«sino, excepto».']},
    {t:'mc', step:1, listen:1, kick:'Intellege · escucha', q:'¿Por qué Flavia no había preparado una gran cena?', o:['Porque no sabía que llegaban ese día.','Porque no había comida en el macellum.','Porque la abuela seguía muy enferma.'], a:0, ex:'«Sī scīvissem… parāvissem»: no lo sabía, por eso no la preparó.', note:['Condición irreal de pasado','lo que no ocurrió.']},
    {t:'mc', step:1, kick:'Intellege', q:'En «Dīxit… sē numquam meliōrēs vīdisse», ¿quién es sē?', o:['El emperador, que es quien habla.','Tito, que es quien cuenta.','Lucio, que hizo las lámparas.'], a:0, ex:'En estilo indirecto, sē y suus remiten a quien dice las palabras: el emperador.', note:['sē en estilo indirecto','remite al que habla.']},
    {t:'grammar', step:2, kick:'Invenī · condiciōnēs', q:'Compara: sī interrogābitis… nārrābit / sī vocet… redeāmus / sī vīveret… gaudēret / sī scīvissem… parāvissem.', ex2:[['sī interrogā<b>bitis</b>, nārrā<b>bit</b>','real: si preguntan, contará'],['sī voc<b>et</b>, rede<b>āmus</b>','posible: si llamara, volveríamos'],['sī vīv<b>eret</b>, gaud<b>ēret</b>','irreal presente: si viviera (pero no vive)'],['sī scī<b>vissem</b>, parā<b>vissem</b>','irreal pasado: si hubiera sabido (pero no supe)']], o:['El modo y el tiempo dicen si la condición es real, posible o imposible.','La persona del verbo dice si la condición depende de mí, de ti o de él.','El orden de las frases dice si la condición es pasada, presente o futura.'], a:0, ex:'Indicativo = real. Subjuntivo presente = posible. Subjuntivo imperfecto = irreal en el presente. Subjuntivo pluscuamperfecto = irreal en el pasado. Nisi = «si no».', note:['Las condicionales','Cuatro grados de realidad.']},
    {t:'grammar', step:2, kick:'Invenī · ōrātiō oblīqua', q:'Adriano dijo: «Lucernae pulcherrimae sunt; numquam meliōrēs vīdī.» Tito lo cuenta: «Dīxit lucernās pulcherrimās esse; sē numquam meliōrēs vīdisse.» ¿Qué cambió?', ex2:[['lucernae … sunt','› lucernās … esse (AcI)'],['vīdī','› sē … vīdisse'],['quī accūsāvit','› quī accūsāvisset (subordinada en subjuntivo)']], o:['Los verbos principales pasan a AcI, las subordinadas a subjuntivo y «yo» pasa a sē.','Los verbos principales pasan a subjuntivo, las subordinadas a infinitivo y «yo» pasa a eum.','Todos los verbos pasan al futuro perfecto y «yo» se conserva como ego en acusativo (mē).'], a:0, ex:'Así escriben César y Tito Livio los discursos: en estilo indirecto. En la conversación de Tito queda una subordinada en indicativo (quī accūsāverat), porque la dice él como un hecho; en estilo indirecto estricto iría en subjuntivo.', note:['Estilo indirecto','AcI + subjuntivo + sē.']},
    {t:'rule', r:0, step:2, note:['Condicionales y estilo indirecto','La tabla de este capítulo.']},
    {t:'cloze', step:3, kick:'Exercē · condiciōnēs', text:'Sī avus vīveret, gaud___!', o:['ēret','et','ēbit'], a:0, ex:'Irreal de presente: imperfecto de subjuntivo en ambas partes.', note:['Irreal presente','imperfecto subjuntivo.']},
    {t:'cloze', step:3, kick:'Exercē · condiciōnēs', text:'Sī scīvissem, cēnam parā___!', o:['vissem','rem','bō'], a:0, ex:'Irreal de pasado: pluscuamperfecto de subjuntivo en ambas partes.', note:['Irreal pasado','pluscuamperfecto subjuntivo.']},
    {t:'cloze', step:3, kick:'Exercē · condiciōnēs', text:'Sī eum interrogābitis, omnia nārrā___.', o:['bit','ret','visset'], a:0, ex:'Condición real referida al futuro: futuro en ambas partes.', note:['Real','indicativo.']},
    {t:'cloze', step:3, kick:'Exercē · ōrātiō oblīqua', text:'Dīxit lucernās pulcherrimās ___.', o:['esse','sunt','erant'], a:0, ex:'Estilo indirecto: el verbo principal pasa a infinitivo (AcI).', note:['AcI','como en el Capítulo XX.']},
    {t:'cloze', step:3, kick:'Exercē · ōrātiō oblīqua', text:'Imperātor dīxit ___ numquam meliōrēs vīdisse.', o:['sē','eum','mē'], a:0, ex:'El sujeto que coincide con quien habla es sē.', note:['sē','reflexivo indirecto.']},
    {t:'build', step:3, kick:'Exercē · nisi', q:'Ordena: «No quiero nada sino verte.»', words:['Nihil','volō','nisi','tē','vidēre','sī'], ans:['Nihil','volō','nisi','tē','vidēre'], ex:'Nihil volō nisi tē vidēre.', note:['nisi','«sino, excepto».']},
    {t:'mc', step:3, kick:'Exercē · rādīcēs', q:'¿Qué palabra viene de angelus, que en griego significa «mensajero»?', o:['evangelio (euangélion, «buena noticia»)','anguila (anguilla, «serpiente pequeña»)','ángulo (angulus, «rincón, esquina»)'], a:0, ex:'Ángel y evangelio comparten la raíz griega de «anunciar». Anguila viene de anguis, «serpiente»; ángulo, de angulus.', note:['Latín cristiano','Muchas palabras griegas entraron así.']},
    {t:'reading', step:4, title:'Dē cāritāte', src:'Vulgata (traducción latina de san Jerónimo, fines del s. IV), 1 Corintios 13, 1.2.4.13 · texto latino auténtico', intro:'Un siglo antes de esta historia, Pablo de Tarso escribió en griego este himno al amor; san Jerónimo lo tradujo al latín. Lectura de latín cristiano, fuera de la historia de Tito. Busca condicionales con sī.', lines:[
      {la:'Sī linguīs hominum loquar et angelōrum, cāritātem autem nōn habeam, factus sum velut aes sonāns aut cymbalum tinniēns.', es:'Si hablara las lenguas de los hombres y de los ángeles, pero no tuviera amor, sería como un bronce que suena o un címbalo que retiñe.'},
      {la:'Et sī habuerō prophētiam et nōverim mystēria omnia et omnem scientiam, et habuerō omnem fidem itā ut montēs trānsferam, cāritātem autem nōn habuerō, nihil sum.', es:'Y si tuviera profecía, y conociera todos los misterios y toda la ciencia, y tuviera toda la fe hasta trasladar montañas, pero no tuviera amor, nada soy.'},
      {la:'Cāritās patiēns est, benigna est; cāritās nōn aemulātur, nōn agit perperam, nōn īnflātur.', es:'El amor es paciente, es bondadoso; el amor no envidia, no obra con soberbia, no se envanece.'},
      {la:'Nunc autem manet fidēs, spēs, cāritās, tria haec; maior autem hīs est cāritās.', es:'Ahora permanecen la fe, la esperanza y el amor, estas tres; pero la mayor de ellas es el amor.'}
    ], an:'Sī loquar… nōn habeam: condición posible (subjuntivo presente). Aemulātur es un deponente (Capítulo XXII). Ut… trānsferam es una consecutiva (Capítulo XVIII). Jerónimo escribe un latín sencillo, cercano al de la gente.'},
    {t:'pics', step:5, kick:'Repete · tesserae', note:['Repaso intercalado','Palabras del viaje.'], items:[['via',['via','pons','fluvius']],['navis',['navis','domus','villa']],['ius',['ius','theatrum','cena']]]},
    {t:'mc', step:6, kick:'Cōgitā · iūs', q:'Un contrato dice: «Si apruebas el año, te regalo una bicicleta.» ¿Cómo llama el Código Civil a esa condición?', o:['Condición suspensiva: mientras no se cumple, suspende el derecho (art. 1536 del Código Civil).','Condición resolutoria: al cumplirse, extingue el derecho (art. 1536 del Código Civil).','Condición imposible: como no puede cumplirse, anula el contrato (art. 1537 del Código Civil).'], a:0, ex:'El art. 1536 distingue la condición suspensiva (suspende la adquisición de un derecho) de la resolutoria (por su cumplimiento se extingue un derecho). Detrás está la sī latina.', note:['Ruta del derecho','Las condiciones en los contratos.']},
    {t:'sent', step:6, note:['Sententia antiqua','Séneca cita aquí al filósofo estoico Hecatón.']},
    {t:'cando', step:6, note:['Autoevaluación','Ya distingo condiciones reales, posibles e irreales, y cuento lo que otro dijo.']}
  ];

  const RULES = [
    {title:'Condicionales y estilo indirecto', rows:[['tipo','prótasis (sī…)','apódosis','ejemplo','traducción'],['real','indicativo','indicativo','sī interrogābitis, nārrābit','si preguntan, contará'],['posible','subj. presente','subj. presente','sī vocet, redeāmus','si llamara, volveríamos'],['irreal presente','subj. imperfecto','subj. imperfecto','sī vīveret, gaudēret','si viviera, se alegraría'],['irreal pasado','subj. pluscuamperfecto','subj. pluscuamperfecto','sī scīvissem, parāvissem','si hubiera sabido, habría preparado'],['estilo indirecto','subordinadas en subjuntivo','principales en AcI','dīxit sē vīdisse','dijo que él había visto']],
      es:['Nisi = «si no». Sī nōn niega una sola palabra; nisi niega toda la condición.','En estilo indirecto, «yo» y «mío» del que habla pasan a sē y suus.','Las órdenes en estilo indirecto van en subjuntivo: «Venīte!» › dīxit ut venīrent.','Los tiempos del subjuntivo siguen la cōnsecūtiō temporum (Capítulo XVIII).']}
  ];
  const SENT = {la:'Sī vīs amārī, amā.', es:'Si quieres ser amado, ama.', src:'Séneca, Epístolas 9, 6 (s. I d. C.), citando al estoico Hecatón', know:['volo','amo'], ask:'¿Se puede exigir que nos quieran? ¿Qué depende de nosotros en una amistad?'};
  const CANDO = ['Ya distingo las condiciones reales, posibles e irreales.','Ya cuento en latín lo que otro dijo (estilo indirecto).','Ya leí un texto de latín cristiano de la Vulgata.','Ya uso nisi.'];
  const MOSAIC = ['nisi','adicio','lingua','angelus','caritas','velut','aes','sono','cymbalum','prophetia','mysterium','mons','transfero','patiens','benignus','aemulor','inflo'];

  L.addChapter({key:'c24', order:24, gradus:3, n:'XXIV', title:'Reditus', desc:'Tito vuelve a Emerita y cuenta lo que dijo el emperador. Condicionales y estilo indirecto.',
    story:STORY, vocab:VOCAB, forms:{augustam:'augustus', adfuisses:'adsum', vocet:'voco', redeamus:'redeo', redibant:'redeo', quendam:'quidam', cenemus:'ceno', noverim:'nosco', tria:'tres', his:'hic', factus:'fio', adiecit:'adicio', avus:'avus'}, lesson:LESSON, rules:RULES, sent:SENT, cando:CANDO, mosaic:MOSAIC,
    end:'Fin del Gradus III. Antes del cuarto nivel, la Probātiō: César describe la Galia.'});
})(window.LUCERNA);
