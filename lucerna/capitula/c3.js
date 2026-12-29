/* Lucerna · Capitulum III «Domus» · Gradus I · contenido original (método natural). */
(function (L) {
  const STORY = [
    {w:'N', la:'Ecce domus Lūciī! Domus nōn magna, sed pulchra est.', es:'¡Mira la casa de Lucio! La casa no es grande, pero es bonita.', pic:'domus', gl:['domus = 🏠']},
    {w:'N', la:'In domō sunt ātrium, cubicula, culīna et hortus.', es:'En la casa hay un atrio, dormitorios, una cocina y un huerto.', pic:'atrium', gl:['ātrium: in mediā domō', 'cubiculum: ibi dormīmus']},
    {w:'N', la:'In ātriō est impluvium: impluvium aquam habet.', es:'En el atrio hay un impluvio: el impluvio tiene agua.', pic:'atrium', gl:['impluvium: aqua ē caelō', 'aqua → aquam']},
    {w:'N', la:'Lūcius ātrium intrat et Flāviam salūtat.', es:'Lucio entra en el atrio y saluda a Flavia.', pic:'atrium', gl:['intrat: ⇨ 🚪', 'salūtat: «Salvē!»']},
    {w:'L', la:'Salvē, Flāvia! Ubi sunt līberī?', es:'¡Hola, Flavia! ¿Dónde están los niños?', pic:'vir', gl:['līberī = Titus + Tullia']},
    {w:'F', la:'Tullia in hortō est: Tullia rosās amat.', es:'Tulia está en el huerto: a Tulia le encantan las rosas.', pic:'puella', gl:['rosa 🌹 → rosās', 'amat ♥']},
    {w:'F', la:'Sed ubi est Titus? Titus in cubiculō nōn est.', es:'Pero ¿dónde está Tito? Tito no está en su dormitorio.', pic:'domus', gl:['cubiculum → in cubiculō']},
    {w:'N', la:'Flāvia Titum vocat, sed Titus nōn respondet.', es:'Flavia llama a Tito, pero Tito no responde.', pic:'femina', gl:['vocat: «Tite!»', 'respondet ↔ rogat']},
    {w:'N', la:'Syra Titum quaerit. Syra culīnam intrat.', es:'Sira busca a Tito. Sira entra en la cocina.', pic:'femina', gl:['quaerit: «Ubi est?»', 'culīna: ibi cibus parātur']},
    {w:'S', la:'Titus in culīnā nōn est! Sed ecce Ferōx: Ferōx pānem habet!', es:'¡Tito no está en la cocina! Pero mira a Ferox: ¡Ferox tiene un pan!', pic:'canis', gl:['pānis 🍞 → pānem']},
    {w:'N', la:'Ferōx Syram videt et fugit.', es:'Ferox ve a Sira y huye.', pic:'canis', gl:['videt 👁', 'fugit ⇨⇨']},
    {w:'N', la:'Tullia Ferōcem in hortō videt. Ferōx Titum quaerit.', es:'Tulia ve a Ferox en el huerto. Ferox busca a Tito.', pic:'puella', gl:['Ferōx → Ferōcem']},
    {w:'U', la:'Ecce! Ferōx Titum invenit!', es:'¡Mira! ¡Ferox encuentra a Tito!', pic:'canis', gl:['invenit ↔ quaerit']},
    {w:'N', la:'Titus in hortō dormit. Ferōx Titum lambit, et Titus rīdet.', es:'Tito duerme en el huerto. Ferox lame a Tito, y Tito se ríe.', pic:'puer', gl:['dormit 💤', 'rīdet 😄']},
    {w:'N', la:'Lūcius et Flāvia rīdent. Līberī canem amant.', es:'Lucio y Flavia se ríen. Los niños quieren al perro.', pic:'familia', gl:['rīdet → rīdent (plūrēs)', 'canis → canem']}
  ];

  const VOCAB = {
    domus:{la:'domus, domūs f.', def:'Lūcius in domō habitat 🏠', es:'casa', pic:'domus', f:'domus domum domo domi domui domos domibus domuum', rad:'doméstico, domicilio, domótica'},
    atrium:{la:'ātrium, -iī n.', def:'in mediā domō', es:'atrio (sala central de la casa)', pic:'atrium', rad:'atrio'},
    cubiculum:{la:'cubiculum, -ī n.', def:'ibi dormīmus', es:'dormitorio', pic:'domus', rad:'cubículo'},
    culina:{la:'culīna, -ae f.', def:'ibi cibus parātur', es:'cocina', pic:'domus', rad:'culinario'},
    hortus:{la:'hortus, -ī m.', def:'rosae et līlia in hortō sunt', es:'huerto, jardín', pic:'villa', rad:'huerto, hortaliza, horticultura'},
    impluvium:{la:'impluvium, -iī n.', def:'aqua ē caelō in impluvium cadit', es:'impluvio (estanque del atrio que recoge la lluvia)', pic:'atrium', rad:'pluvial, lluvia'},
    aqua:{la:'aqua, -ae f.', def:'in fluviō est aqua', es:'agua', pic:'fluvius', rad:'agua, acuático, acueducto'},
    caelum:{la:'caelum, -ī n.', def:'caelum suprā nōs est ☁', es:'cielo', pic:'caelum', rad:'cielo, celeste'},
    habeo:{la:'habeō, habēre, habuī, habitum', def:'Ferōx pānem habet', es:'tener', rad:'haber, hábito, habilidad'},
    intro:{la:'intrō, intrāre, intrāvī, intrātum', def:'⇨ 🚪', es:'entrar', rad:'entrar'},
    saluto:{la:'salūtō, salūtāre, salūtāvī, salūtātum', def:'«Salvē!» dīcit', es:'saludar', rad:'saludar, saludo'},
    rosa:{la:'rosa, -ae f.', def:'🌹', es:'rosa', rad:'rosa, rosal'},
    amo:{la:'amō, amāre, amāvī, amātum', def:'amat ♥', es:'amar, querer', rad:'amar, amor, amable'},
    voco:{la:'vocō, vocāre, vocāvī, vocātum', def:'«Tite! Tite!»', es:'llamar', rad:'vocación, vocativo, convocar'},
    respondeo:{la:'respondeō, respondēre, respondī, respōnsum', def:'rogat ↔ respondet', es:'responder', rad:'responder, respuesta, responsable'},
    quaero:{la:'quaerō, quaerere, quaesīvī, quaesītum', def:'«Ubi est?»', es:'buscar; preguntar', rad:'querer, querella, inquirir, cuestión'},
    video:{la:'videō, vidēre, vīdī, vīsum', def:'👁', es:'ver', rad:'ver, video, visión, evidente'},
    panis:{la:'pānis, pānis m.', def:'🍞', es:'pan', rad:'pan, panadería, compañero'},
    fugio:{la:'fugiō, fugere, fūgī, fugitum', def:'⇨⇨', es:'huir', rad:'huir, fuga, fugitivo, refugio'},
    invenio:{la:'inveniō, invenīre, invēnī, inventum', def:'quaerit ↔ invenit', es:'encontrar, hallar', rad:'inventar, invento, inventario'},
    dormio:{la:'dormiō, dormīre, dormīvī, dormītum', def:'💤', es:'dormir', rad:'dormir, dormitorio'},
    lambo:{la:'lambō, lambere, lambī', def:'canis linguā lambit 👅', es:'lamer', rad:'lamer'},
    rideo:{la:'rīdeō, rīdēre, rīsī, rīsum', def:'😄', es:'reír', rad:'reír, ridículo, risa'},
    fortis:{la:'fortis, -e', def:'fortis ↔ timidus', es:'fuerte, valiente', rad:'fuerte, fortaleza, fortificar'},
    fortuna:{la:'fortūna, -ae f.', def:'bona aut mala sors', es:'fortuna, suerte', rad:'fortuna, afortunado'},
    quid:{la:'quid?', def:'quis? (vir, fēmina) — quid? (rēs)', es:'¿qué?'},
    facio:{la:'faciō, facere, fēcī, factum', def:'figulus lucernās facit', es:'hacer', f:'fac facite', rad:'hacer, hecho, factor, fábrica'},
    donum:{la:'dōnum, -ī n.', def:'quod damus 🎁', es:'regalo, don', rad:'don, donar, donación'},
    adiuvo:{la:'adiuvō, adiuvāre, adiūvī, adiūtum', def:'auxilium dat', es:'ayudar', rad:'ayudar, ayuda, adjutor'}
  };

  const LESSON = [
    {t:'story', step:0, note:['Un recorrido por la casa romana','La casa (domus) se recorre con el relato: el atrio con su impluvio, los cubicula, la cocina y el huerto. El acusativo aparece en cada línea antes de explicarse.']},
    {t:'mc', step:1, kick:'Intellege · responde en latín', lat:1, q:'Quid impluvium habet?', o:['Impluvium aquam habet.','Impluvium pānem habet.','Impluvium rosās habet.'], a:0, ex:'«Impluvium aquam habet.» El impluvio recogía la lluvia que entraba por la abertura del techo (compluvium).', note:['Cultura material','La casa romana miraba hacia dentro: la luz y el agua entraban por el centro del atrio. Las casas coloniales de Mompox y Cartagena heredaron ese patio central.']},
    {t:'mc', step:1, listen:1, kick:'Intellege · escucha', q:'Estne Titus in cubiculō?', o:['Minimē! Titus in hortō dormit.','Itā, Titus in cubiculō est.','Titus in culīnā est.'], a:0, ex:'Tito no está en su dormitorio ni en la cocina: duerme en el huerto.', note:['Seguir el hilo','La pregunta exige recordar toda la búsqueda, no una sola línea.']},
    {t:'mc', step:1, kick:'Intellege', lat:1, q:'Quis Titum invenit?', o:['Ferōx Titum invenit.','Syra Titum invenit.','Flāvia Titum invenit.'], a:0, ex:'«Ferōx Titum invenit!» Sira lo buscó, pero el perro lo encontró.', note:['Quién hace qué','Esta pregunta prepara la regla: Ferōx (quien hace) y Titum (quien recibe).']},
    {t:'grammar', step:2, kick:'Invenī · descubre la regla', q:'Mira a Tito y a Ferox en las dos columnas. ¿Por qué cambia la terminación?', ex2:[['<b>Titus</b> dormit.','Ferōx <b>Titum</b> invenit.'],['<b>Ferōx</b> pānem habet.','Tullia <b>Ferōcem</b> videt.'],['<b>Flāvia</b> rīdet.','Lūcius <b>Flāviam</b> salūtat.']], o:['La palabra termina en -m cuando recibe la acción del verbo (se ve, se busca, se saluda).','La palabra termina en -m cuando nombra el lugar donde ocurre la acción (en casa, en el jardín).','La palabra termina en -m cuando hace la acción del verbo (ve, busca, saluda).'], a:0, ex:'Es el acusativo, el caso del objeto directo. En latín el orden puede cambiar sin que cambie el sentido: Titum Ferōx invenit también significa «Ferox encuentra a Tito».', note:['El caso del objeto','Para un hispanohablante, el acusativo es la clave: el orden de las palabras no dice quién hace la acción; lo dice la terminación.']},
    {t:'rule', r:0, step:2, note:['El acusativo','La -m final del acusativo dejó de pronunciarse en el latín hablado: rosam › rosa, pānem › pan. Por eso los sustantivos españoles vienen del acusativo.']},
    {t:'grammar', step:2, kick:'Invenī · el verbo', q:'Compara los verbos. ¿Qué cambia cuando son varios los que hacen la acción?', ex2:[['Titus rīde<b>t</b>.','Lūcius et Flāvia rīde<b>nt</b>.'],['Tullia rosās ama<b>t</b>.','Līberī canem ama<b>nt</b>.']], o:['El verbo termina en -t para uno y en -nt para varios.','El verbo termina en -s para uno y en -m para varios.','El verbo no cambia: solo cambia el sujeto.'], a:0, ex:'-t es «él / ella» y -nt es «ellos / ellas». El español conserva la n del plural: ríe, ríen.', note:['Persona y número','La terminación del verbo dice quién y cuántos. Por eso el latín puede omitir el sujeto.']},
    {t:'rule', r:1, step:2, note:['Tercera persona','Más adelante vendrán las otras personas (Capítulo V) y las cuatro conjugaciones (Capítulo VI).']},
    {t:'cloze', step:3, kick:'Exercē · terminaciones', text:'Lūcius Flāvi___ salūtat.', o:['am','a','ae'], a:0, ex:'Flavia recibe el saludo: Flāvi-am.', note:['Acusativo de la 1.ª','La -a se vuelve -am.']},
    {t:'cloze', step:3, kick:'Exercē · terminaciones', text:'Syra Tit___ quaerit.', o:['um','us','ī'], a:0, ex:'Tito es buscado: Tit-um.', note:['Acusativo de la 2.ª','La -us se vuelve -um.']},
    {t:'cloze', step:3, kick:'Exercē · terminaciones', text:'Tullia ros___ amat.', o:['ās','ae','a'], a:0, ex:'Le gustan muchas rosas: acusativo plural ros-ās.', note:['Acusativo plural','-ās para la 1.ª, -ōs para la 2.ª, -ēs para la 3.ª. El español conserva esa -s del plural.']},
    {t:'cloze', step:3, kick:'Exercē · verbum', text:'Līberī canem ama___.', o:['nt','t'], a:0, ex:'Līberī son varios: amant.', note:['Concordancia sujeto-verbo','El sujeto plural pide -nt.']},
    {t:'mc', step:3, kick:'Exercē · ōrdō verbōrum', q:'Titum Ferōx invenit. Quis invenit?', lat:1, o:['Ferōx.','Titus.'], a:0, ex:'Titum es acusativo: Tito es el encontrado, aunque vaya primero. La terminación manda, no el orden.', note:['Orden libre','Esta es la prueba más importante del capítulo: leer las terminaciones antes que el orden.']},
    {t:'pairs', step:3, kick:'Exercē · casūs', q:'Une cada nominativo con su acusativo.', pairs:[['Flāvia','Flāviam'],['Titus','Titum'],['pānis','pānem'],['rosae','rosās']], note:['Paradigmas en pares','Ver el par nominativo-acusativo ayuda a reconocer la palabra en cualquier forma.']},
    {t:'build', step:3, kick:'Exercē · respōnsa', q:'Quid Ferōx habet?', words:['Ferōx','pānem','habet','pānis','habent'], ans:['Ferōx','pānem','habet'], ex:'Ferōx pānem habet. Pānis sería sujeto; habent, plural.', note:['Doble distractor','Un distractor de caso y otro de número.']},
    {t:'build', step:3, kick:'Exercē · respōnsa', q:'Quid Lūcius facit in ātriō?', words:['Lūcius','Flāviam','salūtat','Flāvia','salūtant'], ans:['Lūcius','Flāviam','salūtat'], ex:'Lūcius Flāviam salūtat.', note:['Producción guiada','Responder con sujeto, objeto y verbo es la oración transitiva completa.']},
    {t:'talk', w:'S', step:4, note:['Conversar con Sira','Sira busca a Tito por toda la casa. Responder practica el acusativo y los lugares de la domus.'], turns:[
      {c:'Salvē! Ego Titum quaerō. Ubi est Titus?', es:'¡Hola! Busco a Tito. ¿Dónde está?', o:['Titus in hortō dormit.','Titus in culīnā est.'], a:0, ex:'Ferox lo encontró dormido en el huerto.'},
      {c:'Quid Ferōx habet?', es:'¿Qué tiene Ferox?', o:['Ferōx pānem habet.','Ferōx rosās habet.'], a:0, ex:'Ferox tiene el pan de la cocina.'},
      {c:'Quid Tullia amat?', es:'¿Qué le gusta a Tulia?', o:['Tullia rosās amat.','Tullia pānem amat.'], a:0, ex:'Rosās, acusativo plural.'},
      {c:'Optimē! Valē!', es:'¡Muy bien! ¡Adiós!', o:['Valē, Syra!'], a:0, ex:'Despedida.'}
    ]},
    {t:'pics', step:5, kick:'Repete · tesserae', note:['Repaso intercalado','Palabras de los tres capítulos se mezclan para que el repaso no sea predecible.'], items:[['domus',['domus','taberna','pons']],['atrium',['atrium','hortus','via']],['caelum',['caelum','aqua','urbs']],['canis',['canis','puer','avia']]]},
    {t:'mc', step:6, kick:'Cōgitā · rādīcēs', q:'«Doméstico» y «domicilio» vienen de domus. ¿Qué palabra latina, emparentada, dio «dueño» y «doña»?', o:['dominus, domina','dōnum, dōnāre','dormiō, dormīre'], a:0, ex:'Dominus es «el de la casa» (domus): de ahí dueño, don, dominio y domingo (diēs dominicus, «día del Señor»).', note:['Familias de palabras','Una raíz latina abre muchas palabras españolas: domus › doméstico, domicilio; dominus › dueño, domingo.']},
    {t:'mc', step:6, kick:'Cōgitā · rādīcēs', q:'¿De qué forma latina viene «pan»?', o:['Del acusativo pānem, que perdió la -m.','Del nominativo pānis, tal como está.','Del ablativo plural pānibus, que perdió sílabas.'], a:0, ex:'pānem › pane › pan. Por eso decimos que el español hereda el acusativo: rosam › rosa, pontem › puente.', note:['Regla de oro','Este dato conecta con el Capítulo I (pontem › puente) y se volverá a usar en todo el curso.']},
    {t:'sent', step:6, note:['Sententia antiqua','Una frase de comedia que se volvió proverbio. Tiene sujeto, objeto directo en plural y verbo en tercera persona: todo lo de hoy.']},
    {t:'cando', step:6, note:['Autoevaluación','Si el orden libre sigue costando, conviene repetir el ejercicio «Quis invenit?» antes de seguir.']}
  ];

  const RULES = [
    {title:'El acusativo: el objeto directo', rows:[['','nominativo','acusativo sg.','acusativo pl.'],['1.ª (-a)','Flāvia, rosa','Flāviam, rosam','rosās'],['2.ª (-us)','Titus, hortus','Titum, hortum','hortōs'],['2.ª neutro (-um)','ātrium','ātrium','ātria'],['3.ª','pānis, canis, Ferōx','pānem, canem, Ferōcem','pānēs, canēs']],
      es:['El acusativo marca a quien recibe la acción: Ferōx Titum invenit.','El orden es libre: la terminación dice quién hace y quién recibe.','En los neutros el nominativo y el acusativo son iguales (ātrium).','El español hereda sus sustantivos del acusativo, sin la -m: rosam › rosa.']},
    {title:'El verbo en tercera persona', rows:[['','singular (él, ella)','plural (ellos, ellas)'],['1.ª conj. (-āre)','amat, vocat','amant, vocant'],['2.ª conj. (-ēre)','videt, rīdet','vident, rīdent'],['3.ª conj. (-ere)','quaerit','quaerunt'],['4.ª conj. (-īre)','dormit, invenit','dormiunt, inveniunt']],
      es:['-t = él o ella; -nt = ellos o ellas.','El sujeto puede omitirse: rīdent, «se ríen».']}
  ];
  const SENT = {la:'Fortēs fortūna adiuvat.', es:'La fortuna ayuda a los valientes.', src:'Terencio, Phormio, verso 203 (161 a. C.)', know:['fortuna'], ask:'Fortēs es acusativo plural: ¿quiénes reciben la ayuda? ¿Estás de acuerdo con que la suerte favorece a quien se atreve?'};
  const CANDO = ['Ya reconozco el objeto directo por su terminación (-m, -s).','Ya entiendo una frase latina aunque cambie el orden de las palabras.','Ya distingo el verbo en singular y en plural (-t / -nt).','Ya nombro las partes de una casa romana.'];
  const MOSAIC = ['domus','atrium','cubiculum','culina','hortus','impluvium','aqua','habeo','intro','saluto','rosa','amo','voco','quaero','video','panis','fugio','invenio','dormio','rideo','fortis','fortuna'];

  L.addChapter({key:'c3', order:3, gradus:1, n:'III', title:'Domus', desc:'¿Dónde está Tito? Una búsqueda por la casa romana. El acusativo y el verbo en tercera persona.',
    story:STORY, vocab:VOCAB, lesson:LESSON, rules:RULES, sent:SENT, cando:CANDO, mosaic:MOSAIC,
    end:'Ya distingues quién hace y quién recibe la acción. En el Capítulo IV saldrás al foro de Emerita con las preposiciones: ad forum, in forō, ex forō.'});
})(window.LUCERNA);
