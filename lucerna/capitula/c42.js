/* Lucerna · Capitulum XLII «Seneca». Lectura: Cartas a Lucilio 1,1-2 (análisis propio). Filosofía estoica del tiempo. */
LUCERNA.addChapter({
  key:'c42', n:42, grade:4, lectio:'seneca1',
  title:'Capitulum XLII · Seneca', es:'Reclámate a ti mismo', small:'Gradus IV · filosofía: Séneca',
  desc:'Nicias muere en paz, muy anciano. Entre sus rollos, Tito encuentra las cartas de Séneca, el filósofo de Córdoba, con una nota del pedagogo: «Lege prīmam epistulam, Tite».',
  sents:{c42:{la:"Hominēs, dum docent, discunt.", es:"Los hombres, mientras enseñan, aprenden.", src:"Séneca, Cartas a Lucilio 7, 8", ask:"¿Has aprendido algo mejor al explicárselo a otra persona? ¿Por qué crees que pasa?"}},
  people:{},
  end:['Ya lees a Séneca', 'Has leído la primera carta a Lucilio y reconoces el estilo sentencioso de Séneca: frases breves, paralelas y llenas de sentido.'],
  culture:['Séneca, el hispano', 'Séneca nació en Córdoba, hijo de un retórico famoso (Séneca el Viejo), y fue en Roma abogado, senador, filósofo estoico y tutor de Nerón. Los estoicos enseñaban que la felicidad depende solo de lo que está en nuestro poder: nuestros juicios y nuestra voluntad. Acusado de conspirar, Nerón le ordenó suicidarse en el 65 d. C. En España se le considera un clásico propio; Quevedo y Gracián lo leyeron con devoción, y «senequismo» designa una actitud serena ante la adversidad.'],
  vocab:{
    lucilius:{la:'Lūcīlius, -iī m.', def:'amīcus Senecae', es:'Lucilio', nolex:1},
    hortor:{la:'hortor, -ārī, hortātus sum', def:'hortātur: monet ut aliquid faciat', es:'exhortar, animar', rad:'exhortar, exhortación'},
    elabor:{la:'ēlābor, ēlābī, ēlāpsus sum', def:'ēlābitur: effugit, lābitur ex', es:'escaparse, deslizarse', rad:'(lapso)'},
    iubeo:{la:'iubeō, -ēre, iussī, iussum', def:'iubet: imperat', es:'mandar, ordenar', rad:'(iussum: orden)'},
    vindico:{la:'vindicō, -āre, -āvī, -ātum', def:'vindicat: suum esse dīcit; līberat', es:'reclamar, reivindicar', rad:'vindicar, reivindicar, vengar'},
    aufero:{la:'auferō, auferre, abstulī, ablātum', def:'aufert: tollit, rapit', es:'llevarse, arrebatar', m:{irr:'ferō', pre:'au'}, rad:'(ablativo: ablātus)'},
    colligo:{la:'colligō, -ere, collēgī, collēctum', def:'colligit: in ūnum legit', es:'recoger, reunir', rad:'colegir, colección'},
    persuadeo:{la:'persuādeō, -ēre, persuāsī, persuāsum', def:'persuādet: facit ut aliquis crēdat', es:'persuadir, convencer', rad:'persuadir'},
    turpis:{la:'turpis, -e', def:'turpis ↔ honestus, pulcher', es:'vergonzoso, feo', rad:'torpe'},
    iactura:{la:'iactūra, -ae f.', def:'iactūra: rēs āmissa', es:'pérdida'},
    neglegentia:{la:'neglegentia, -ae f.', def:'neglegentia: cūra nūlla', es:'descuido, negligencia', rad:'negligencia'},
    fallo:{la:'fallō, -ere, fefellī, falsum', def:'fallit: dēcipit', es:'engañar', rad:'fallar, falso, falaz'},
  },
  pre:[
    {t:'mc', step:0, kick:'Ante lēctiōnem · praevidē', q:'La carta trata de «el bien más valioso y peor administrado». ¿Cuál será?', o:['El tiempo.','El dinero.','La salud.'], a:0, ex:'Séneca: el tiempo es lo único verdaderamente nuestro, y lo dejamos escapar.', note:['Anticipar','Tema de la carta.']},
    {t:'pairs', step:0, kick:'Ante lēctiōnem · verba', note:['Vocabulario previo','Verbos de pérdida.'], pairs:[['auferō','arrebatar'],['subripiō','sustraer'],['excidō','escaparse'],['ēlābor','deslizarse'],['colligō','recoger']]}
  ],
  extra:[
    {t:'mc', step:1, kick:'Intellege · argūmentum', q:'¿Cuál es, según Séneca, la pérdida más vergonzosa?', o:['La que se produce por descuido.','La que nos roban.','La que causa la muerte.'], a:0, ex:'Turpissima tamen est iactūra quae per neglegentiam fit.', note:['Comprensión','La negligencia.']},
    {t:'mc', step:1, kick:'Intellege · argūmentum', q:'¿En qué «nos engañamos», según Séneca?', o:['En creer que la muerte está delante, cuando gran parte de ella ya pasó.','En creer que somos inmortales.','En temer a los dioses.'], a:0, ex:'Quidquid aetātis retrō est mors tenet: el tiempo vivido ya es de la muerte.', note:['Paradoja','Morimos cada día.']},
    {t:'mc', step:2, kick:'Invenī · figūrae', q:'«male agentibus, nihil agentibus, aliud agentibus»: ¿qué recurso es?', o:['Tricolon con repetición final (epífora) y gradación.','Quiasmo.','Hipérbaton.'], a:0, ex:'Tres miembros que terminan igual (agentibus) y aumentan en gravedad.', note:['Estilo','La sententia senequiana.']},
    {t:'cloze', step:3, kick:'Exercē · dēpōnentia', text:'Magna pars vītae ēlāb___ male agentibus.', o:['itur','it','untur'], a:0, ex:'ēlābor (deponente): ēlābitur.', note:['Capítulo XXXI','Deponente.']},
    {t:'mc', step:6, kick:'Cōgitā · philosophia', q:'Para los estoicos, ¿qué está en nuestro poder?', o:['Nuestros juicios, deseos y decisiones; no la fortuna, la fama ni la salud.','Todo lo que nos pasa.','Nada en absoluto.'], a:0, ex:'Epicteto (Manual 1) y Séneca: ser feliz es querer lo que depende de nosotros. Por eso el tiempo, que es nuestro, debe administrarse.', note:['Estoicismo','Lo que depende de mí.']}
  ],
  mosaic:['vindico','aufero','colligo','persuadeo','turpis','iactura','neglegentia','fallo','pretium']
});
