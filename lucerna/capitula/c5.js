/* Lucerna · Capitulum V «Lūdus» · Gradus I · contenido original (método natural).
   Orbilius: nombre tomado del maestro de Horacio (Hor. Ep. II 1, 70-71), aquí personaje de ficción. */
(function (L) {
  const STORY = [
    {w:'N', la:'Māne Titus et Nīciās ad lūdum ambulant.', es:'Por la mañana Tito y Nicias caminan hacia la escuela.', pic:'schola', gl:['māne: hōra prīma', 'lūdus: ibi puerī legunt et scrībunt']},
    {w:'N', la:'In lūdō sunt multī discipulī et discipulae. Magister Orbilius est.', es:'En la escuela hay muchos alumnos y alumnas. El maestro es Orbilio.', pic:'schola', gl:['discipulus ↔ magister']},
    {w:'O', la:'Salvēte, discipulī!', es:'¡Buenos días, alumnos!', pic:'schola', gl:['salvē (ūnus) → salvēte (plūrēs)']},
    {w:'N', la:'Discipulī respondent: «Salvē, magister!»', es:'Los alumnos responden: «¡Buenos días, maestro!»', pic:'schola', gl:['magister → «magister!»']},
    {w:'O', la:'Tite, ubi est tabula tua?', es:'Tito, ¿dónde está tu tablilla?', pic:'tabula', gl:['Titus → «Tite!»', 'tabula: ▭ cum cērā']},
    {w:'T', la:'Ecce tabula mea et stilus meus, magister!', es:'¡Aquí están mi tablilla y mi punzón, maestro!', pic:'tabula', gl:['stilus ✎', 'meus ↔ tuus']},
    {w:'O', la:'Bene. Sedē, Tite! Audīte, discipulī: hodiē numerāmus et scrībimus.', es:'Bien. ¡Siéntate, Tito! Escuchen, alumnos: hoy contamos y escribimos.', pic:'schola', gl:['sedē! (ūnus) — audīte! (plūrēs)', 'numerāmus = nōs numerāmus']},
    {w:'N', la:'Sed Quīntus, discipulus piger, nōn audit: Quīntus dormit!', es:'Pero Quinto, un alumno perezoso, no escucha: ¡Quinto duerme!', pic:'schola', gl:['piger ↔ dīligēns']},
    {w:'O', la:'Quīnte! Cūr dormīs? Surge!', es:'¡Quinto! ¿Por qué duermes? ¡Levántate!', pic:'schola', gl:['Quīntus → «Quīnte!»', 'cūr? — quia…', 'surge! ⇧']},
    {w:'Q', la:'Nōn dormiō, magister! Cōgitō.', es:'¡No duermo, maestro! Pienso.', pic:'puer', gl:['dormiō = ego dormiō', 'cōgitō 💭']},
    {w:'O', la:'Quid cōgitās, Quīnte?', es:'¿Qué piensas, Quinto?', pic:'schola', gl:['cōgitās = tū cōgitās']},
    {w:'Q', la:'Cōgitō dē numerīs, magister!', es:'¡Pienso en los números, maestro!', pic:'puer', gl:['dē numerīs = dē I, II, III…']},
    {w:'O', la:'Optimē! Ergō respondē: quot sunt quīnque et quīnque?', es:'¡Muy bien! Entonces responde: ¿cuántos son cinco y cinco?', pic:'schola', gl:['ergō = itaque', 'respondē!']},
    {w:'Q', la:'Ehem… decem sunt!', es:'Eh… ¡son diez!', pic:'puer', gl:['V + V = X']},
    {w:'N', la:'Discipulī rīdent. Etiam Orbilius rīdet.', es:'Los alumnos se ríen. Incluso Orbilio se ríe.', pic:'schola', gl:['etiam = quoque']},
    {w:'O', la:'Bene respondēs, Quīnte. Nunc scrībite, discipulī: «Rōma magna est.»', es:'Respondes bien, Quinto. Ahora escriban, alumnos: «Roma es grande».', pic:'tabula', gl:['scrībe! (ūnus) — scrībite! (plūrēs)']}
  ];

  const VOCAB = {
    mane:{la:'māne', def:'hōra prīma, secunda', es:'por la mañana', rad:'mañana (de *maneāna)'},
    ludus:{la:'lūdus, -ī m.', def:'ibi discipulī legunt et scrībunt; etiam: iocus', es:'escuela (de primeras letras); juego', pic:'schola', rad:'lúdico, ludopatía, eludir'},
    discipulus:{la:'discipulus, -ī m.', def:'discipulus discit, magister docet', es:'alumno, discípulo', pic:'schola', rad:'discípulo, disciplina'},
    discipula:{la:'discipula, -ae f.', def:'discipulus ↔ discipula', es:'alumna', pic:'puella'},
    orbilius:{la:'Orbilius, -iī m.', def:'magister lūdī', es:'Orbilio (el maestro)', pic:'schola'},
    tabula:{la:'tabula, -ae f.', def:'▭ cum cērā: in tabulā scrībimus', es:'tablilla (de cera), tabla', pic:'tabula', rad:'tabla, tablero, tabular'},
    stilus:{la:'stilus, -ī m.', def:'✎ in tabulā scrībit', es:'punzón para escribir', pic:'tabula', rad:'estilo, estilográfica'},
    sedeo:{la:'sedeō, sedēre, sēdī, sessum', def:'sedē! ⑁', es:'estar sentado, sentarse', rad:'sede, sesión, sedentario'},
    audio:{la:'audiō, audīre, audīvī, audītum', def:'👂', es:'oír, escuchar', rad:'oír, audio, auditorio, audiencia'},
    scribo:{la:'scrībō, scrībere, scrīpsī, scrīptum', def:'✎ in tabulā', es:'escribir', rad:'escribir, escritura, inscripción'},
    lego:{la:'legō, legere, lēgī, lēctum', def:'📖 «Rōma magna est»', es:'leer; recoger', rad:'leer, lectura, lección, elegir'},
    numero:{la:'numerō, numerāre, numerāvī, numerātum', def:'I, II, III… dīcit', es:'contar, numerar', rad:'numerar, número'},
    numerus:{la:'numerus, -ī m.', def:'I, II, III', es:'número', rad:'número, numeral'},
    quintus:{la:'Quīntus, -ī m.', def:'discipulus piger', es:'Quinto', pic:'puer'},
    piger:{la:'piger, pigra, pigrum', def:'piger ↔ dīligēns', es:'perezoso', rad:'pigricia'},
    diligens:{la:'dīligēns, dīligentis', def:'dīligēns ↔ piger', es:'diligente, cuidadoso', rad:'diligente, diligencia'},
    cur:{la:'cūr?', def:'cūr? — quia…', es:'¿por qué?'},
    quia:{la:'quia', def:'cūr? — quia…', es:'porque'},
    surgo:{la:'surgō, surgere, surrēxī, surrēctum', def:'⇧', es:'levantarse', rad:'surgir, insurgente, resurrección'},
    cogito:{la:'cōgitō, cōgitāre, cōgitāvī, cōgitātum', def:'💭', es:'pensar', rad:'cogitar, cogito (Descartes)'},
    bene:{la:'bene', def:'bene ↔ male', es:'bien', rad:'bien, beneficio, benévolo'},
    male:{la:'male', def:'male ↔ bene', es:'mal', rad:'mal, maleducado'},
    ergo:{la:'ergō', def:'itaque', es:'por lo tanto, entonces', rad:'ergo'},
    ehem:{la:'ehem', def:'🤔', es:'¡eh!, ¡ajá!'},
    etiam:{la:'etiam', def:'quoque', es:'también, incluso'},
    nunc:{la:'nunc', def:'hōc tempore', es:'ahora'},
    tu:{la:'tū', def:'ego ↔ tū', es:'tú', f:'tu te tibi tecum', rad:'tú'},
    nos:{la:'nōs', def:'ego + tū = nōs', es:'nosotros', f:'nos nobis nostri nostrum nobiscum', rad:'nosotros'},
    vos:{la:'vōs', def:'tū + tū = vōs', es:'ustedes, vosotros', f:'vos vobis vestri vestrum vobiscum', rad:'vos, vosotros'},
    hic:{la:'hic, haec, hoc', def:'hic (prope mē) ↔ ille (procul)', es:'este, esta, esto', f:'hic haec hoc huius huic hunc hanc hoc hac hi hae haec horum harum his hos has', rad:'(h)oc: «hoy» de hoc die'},
    omnis:{la:'omnis, -e', def:'omnēs = nēmō nōn', es:'todo, cada', rad:'omnipotente, ómnibus'},
    disco:{la:'discō, discere, didicī', def:'discipulus discit', es:'aprender', rad:'discípulo, disciplina'},
    gaudeo:{la:'gaudeō, gaudēre, gāvīsus sum', def:'😊', es:'alegrarse, gozar', rad:'gozar, gozo, gaudeamus'},
    roma:{la:'Rōma, -ae f.', def:'urbs in Italiā, caput imperiī', es:'Roma', pic:'urbs', rad:'Roma, romano, romería'},
    clamo:{la:'clāmō, clāmāre, clāmāvī, clāmātum', def:'magnā vōce dīcit 📢', es:'gritar, llamar a gritos', rad:'clamar, clamor, reclamar, exclamar'},
    lucilius:{la:'Lūcīlius, -iī m.', def:'amīcus Senecae', es:'Lucilio', pic:'vir'}
  };

  const LESSON = [
    {t:'story', step:0, note:['La escuela romana','El lūdus litterārius enseñaba a leer, escribir y contar a niños de unos 7 a 11 años. Se escribía con un stilus sobre tablillas de cera (tabulae). Horacio recuerda a su maestro Orbilio, que pegaba mucho: de él tomamos el nombre.']},
    {t:'mc', step:1, kick:'Intellege · responde en latín', lat:1, q:'Quis est magister?', o:['Orbilius magister est.','Nīciās magister est.','Quīntus magister est.'], a:0, ex:'«Magister Orbilius est.» Nicias acompaña a Tito, pero es el paedagōgus, no el maestro.', note:['Personajes nuevos','Orbilius y Quintus entran en la historia. Quintus volverá en otros capítulos.']},
    {t:'mc', step:1, listen:1, kick:'Intellege · escucha', q:'Cūr Orbilius «Quīnte!» clāmat?', o:['Quia Quīntus dormit.','Quia Quīntus tabulam nōn habet.','Quia Quīntus rīdet.'], a:0, ex:'Quintus duerme en clase (o dice que piensa…).', note:['Cūr? Quia…','La pregunta por la causa y su respuesta son una estructura básica para argumentar.']},
    {t:'mc', step:1, kick:'Intellege', q:'Quid discipulī hodiē faciunt?', o:['Numerant et scrībunt.','Dormiunt et rīdent.','Ad forum ambulant.'], a:0, ex:'Orbilio dice: «hodiē numerāmus et scrībimus».', note:['Del «nosotros» al «ellos»','El maestro dice numerāmus (nosotros); la pregunta usa numerant (ellos). Es el mismo verbo en otra persona.']},
    {t:'grammar', step:2, kick:'Invenī · el vocativo', q:'Compara cómo se nombra a alguien y cómo se le llama. ¿Qué cambia?', ex2:[['Tit<b>us</b> sedet.','«Sedē, Tit<b>e</b>!»'],['Quīnt<b>us</b> dormit.','«Quīnt<b>e</b>! Cūr dormīs?»'],['Flāvia rīdet.','«Salvē, Flāvia!»'],['Magister docet.','«Salvē, magister!»']], o:['Al llamar a alguien, los nombres en -us cambian a -e; los demás casi no cambian.','Al llamar a alguien, todos los nombres cambian su final a -e, sin excepción.','Al llamar a alguien, los nombres en -a cambian a -am; los demás no cambian.'], a:0, ex:'Es el vocativo, el caso para llamar o dirigirse a alguien. Solo los nombres en -us tienen forma propia: Tite, Quīnte, Mārce. Los nombres en -ius pierden la terminación: Lūcius → Lūcī!', note:['El caso de llamar','Muchos recuerdan el vocativo por la frase de Julio César que cuenta Suetonio, «tú también, hijo» (en griego en la fuente original).']},
    {t:'grammar', step:2, kick:'Invenī · el imperativo', q:'El maestro da órdenes a uno y a varios. ¿Cómo se distinguen?', ex2:[['Sedē, Tite!','Sedēte, discipulī!'],['Audī, Quīnte!','Audīte, discipulī!'],['Scrībe, Tite!','Scrībite, discipulī!']], o:['Para varios se añade -te.','Para varios se añade -nt.','No se distinguen.'], a:0, ex:'Imperativo singular: la raíz del verbo (sedē, audī, scrībe). Plural: con -te (sedēte, audīte, scrībite).', note:['Órdenes','El imperativo es la forma más corta del verbo latino.']},
    {t:'rule', r:0, step:2, note:['Vocativo e imperativo','Los dos aparecen juntos porque sirven para hablarle a alguien.']},
    {t:'grammar', step:2, kick:'Invenī · las personas', q:'Quinto y el maestro hablan de sí mismos y del otro. ¿Qué terminación corresponde a «yo», a «tú» y a «nosotros»?', ex2:[['cōgit<b>ō</b> (ego)','cōgit<b>ās</b> (tū)'],['dormi<b>ō</b> (ego)','dormī<b>s</b> (tū)'],['numerā<b>mus</b> (nōs)','scrībi<b>mus</b> (nōs)']], o:['-ō es «yo», -s es «tú», -mus es «nosotros».','-ō es «tú», -s es «yo», -mus es «ellos».','-ō es «él», -s es «ustedes», -mus es «nosotros».'], a:0, ex:'Ya conocías -t (él) y -nt (ellos). Faltaba -tis (ustedes): audītis, «ustedes oyen». Y el verbo sum es irregular: sum, es, est, sumus, estis, sunt.', note:['Seis personas','Con estas terminaciones el latín no necesita pronombres: dormiō ya dice «yo duermo».']},
    {t:'rule', r:1, step:2, note:['Las seis personas','El español conserva casi las mismas terminaciones: amo, amas, ama, amamos, amáis, aman.']},
    {t:'cloze', step:3, kick:'Exercē · vocātīvus', text:'Salvē, Mārc___!', o:['e','us','um'], a:0, ex:'Mārcus → Mārce! al llamarlo.', note:['Vocativo en -e','Solo los nombres en -us.']},
    {t:'cloze', step:3, kick:'Exercē · imperātīvus', text:'Audī___, discipulī!', o:['te','nt','s'], a:0, ex:'Son varios: audīte.', note:['Imperativo plural','-te para varios.']},
    {t:'cloze', step:3, kick:'Exercē · persōnae', text:'Ego nōn dormi___, magister!', o:['ō','s','t'], a:0, ex:'Ego → dormiō.', note:['Primera persona','-ō = yo.']},
    {t:'cloze', step:3, kick:'Exercē · persōnae', text:'Quid tū cōgitā___?', o:['s','t','mus'], a:0, ex:'Tū → cōgitās.', note:['Segunda persona','-s = tú.']},
    {t:'cloze', step:3, kick:'Exercē · persōnae', text:'Nōs discipulī ___.', o:['sumus','estis','sunt'], a:0, ex:'Nōs → sumus. Vōs estis, eī sunt.', note:['El verbo sum','Irregular, pero muy frecuente: conviene saberlo de memoria.']},
    {t:'pairs', step:3, kick:'Exercē · persōnae', q:'Une cada pronombre con su verbo.', pairs:[['ego','sum'],['tū','es'],['nōs','sumus'],['vōs','estis']], note:['Paradigma de sum','Recitar el paradigma era práctica diaria en la escuela romana.']},
    {t:'build', step:3, kick:'Exercē · iussa', q:'Dic Quīntō: ¡levántate y escucha!', words:['Surge,','Quīnte,','et','audī!','Quīntus','audīte'], ans:['Surge,','Quīnte,','et','audī!'], ex:'Surge, Quīnte, et audī! Vocativo Quīnte e imperativos singulares.', note:['Producir órdenes','Mandar algo en latín pone juntos vocativo e imperativo.']},
    {t:'build', step:3, kick:'Exercē · respōnsa', q:'Quid facitis, discipulī?', words:['Numerāmus','et','scrībimus','numerant','scrībit'], ans:['Numerāmus','et','scrībimus'], ex:'Numerāmus et scrībimus: «contamos y escribimos».', note:['Primera persona del plural','Responder por el grupo exige -mus.']},
    {t:'talk', w:'O', step:4, note:['En clase con Orbilio','El estudiante es ahora un discípulo más. Se practica saludar, responder y obedecer órdenes.'], turns:[
      {c:'Salvē, discipule! Quis es tū?', es:'¡Hola, alumno! ¿Quién eres?', o:['Salvē, magister! Discipulus sum.','Salvē, discipule! Magister es.'], a:0, ex:'Te diriges al maestro: magister (vocativo) y respondes en primera persona: sum.'},
      {c:'Habēsne tabulam et stilum?', es:'¿Tienes tablilla y punzón?', o:['Itā, tabulam et stilum habeō.','Minimē, tabulam habet.'], a:0, ex:'Habēs (tú) → habeō (yo).'},
      {c:'Quot sunt trēs et trēs?', es:'¿Cuántos son tres y tres?', o:['Sex sunt.','Septem sunt.'], a:0, ex:'III + III = VI.'},
      {c:'Bene! Nunc sedē et scrībe!', es:'¡Bien! Ahora siéntate y escribe.', o:['Sedeō et scrībō, magister.'], a:0, ex:'Respondes con la primera persona: sedeō, scrībō.'}
    ]},
    {t:'pics', step:5, kick:'Repete · tesserae', note:['Repaso intercalado','Vuelven palabras de los capítulos I a IV.'], items:[['tabula',['tabula','sporta','statua']],['ludus',['ludus','forum','domus']],['canis',['canis','puer','avia']],['forum',['forum','hortus','pons']]]},
    {t:'mc', step:6, kick:'Cōgitā · rādīcēs', q:'Lūdus significaba «juego» y también «escuela». ¿Qué palabra española conserva el sentido de juego?', o:['lúdico','ludibrio','alud'], a:0, ex:'Lúdico es lo relacionado con el juego, como la gamificación de esta app. Para los romanos, la escuela de primeras letras era un lūdus, y la escuela superior, una schola, palabra griega que significaba «tiempo libre».', note:['Escuela y ocio','Schola viene del griego scholḗ, «ocio»: estudiar era el uso digno del tiempo libre. Buen tema para Filosofía.']},
    {t:'mc', step:6, kick:'Cōgitā · rādīcēs', q:'«Pienso, luego existo» se dice en latín «Cōgitō, ergō sum». ¿Quién lo escribió?', o:['René Descartes, filósofo francés del siglo XVII.','Marco Tulio Cicerón, orador romano del siglo I a. C.','Tomás de Aquino, teólogo italiano del siglo XIII.'], a:0, ex:'Descartes lo escribió en francés en el Discurso del método (1637) y en latín en los Principia philosophiae (1644). Ya puedes analizarlo: cōgitō (yo pienso), ergō (luego), sum (soy, existo).', note:['Latín y filosofía','El latín siguió siendo lengua de la filosofía y la ciencia hasta el siglo XVIII.']},
    {t:'sent', step:6, note:['Sententia antiqua','Séneca, nacido en Córdoba (Hispania), escribe a su amigo Lucilio. Tiene vocativo (mī Lūcīlī) e imperativos (fac, disce).']},
    {t:'cando', step:6, note:['Autoevaluación','Si el vocativo cuesta, practicar llamando a los compañeros por su nombre latino.']}
  ];

  const RULES = [
    {title:'Vocativo e imperativo', rows:[['','forma','ejemplo'],['vocativo -us → -e','Titus → Tite','Sedē, Tite!'],['vocativo -ius → -ī','Lūcius → Lūcī','Salvē, Lūcī!'],['vocativo (otros)','= nominativo','Salvē, Flāvia! Salvē, magister!'],['imperativo sg.','amā, sedē, scrībe, audī','Audī, Quīnte!'],['imperativo pl.','amāte, sedēte, scrībite, audīte','Audīte, discipulī!']],
      es:['El vocativo se usa para llamar o dirigirse a alguien.','El imperativo da órdenes: singular para uno, plural (-te) para varios.','Meus tiene un vocativo especial: mī (mī Lūcīlī, «mi querido Lucilio»).']},
    {title:'Las seis personas del verbo', rows:[['persona','sum (ser)','amō (amar)','audiō (oír)'],['ego','sum','amō','audiō'],['tū','es','amās','audīs'],['is, ea','est','amat','audit'],['nōs','sumus','amāmus','audīmus'],['vōs','estis','amātis','audītis'],['eī, eae','sunt','amant','audiunt']],
      es:['-ō / -m = yo; -s = tú; -t = él; -mus = nosotros; -tis = ustedes; -nt = ellos.','El pronombre solo se usa para insistir: ego nōn dormiō, «yo no duermo».']}
  ];
  const SENT = {la:'Hoc ante omnia fac, mī Lūcīlī: disce gaudēre.', es:'Ante todo haz esto, mi querido Lucilio: aprende a alegrarte.', src:'Séneca, Cartas a Lucilio 23, 3 (hacia el 63 d. C.)', know:['ante','omnis','disco','gaudeo'], ask:'Encuentra el vocativo y los dos imperativos. Séneca dice que la alegría se aprende. ¿Estás de acuerdo? ¿Cómo se aprendería?'};
  const CANDO = ['Ya llamo a alguien en latín con el vocativo (Tite! Lūcī!).','Ya doy órdenes a uno y a varios (sedē, sedēte).','Ya conjugo el presente en las seis personas.','Ya sé cómo era la escuela romana.'];
  const MOSAIC = ['mane','ludus','discipulus','discipula','tabula','stilus','sedeo','audio','scribo','lego','numero','piger','diligens','cur','quia','surgo','cogito','bene','ergo','nunc','tu','nos','vos','disco','gaudeo'];

  L.addChapter({key:'c5', order:5, gradus:1, n:'V', title:'Lūdus', desc:'Tito en la escuela del maestro Orbilio y el perezoso Quinto. Vocativo, imperativo y las seis personas.',
    story:STORY, vocab:VOCAB, lesson:LESSON, rules:RULES, sent:SENT, cando:CANDO, mosaic:MOSAIC,
    end:'Ya hablas con otros en latín. En el Capítulo VI la familia va al teatro de Emerita y verás las cuatro conjugaciones del presente.'});
})(window.LUCERNA);
