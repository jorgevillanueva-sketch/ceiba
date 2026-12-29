/* Lucerna · Probātiō II «Canis in ponte» · cierre del Gradus II.
   Relato original de repaso + fábula auténtica: Fedro, Fábulas I 4 (texto de la edición Perseus, phi0975.phi001). */
(function (L) {
  const STORY = [
    {w:'N', la:'Diēs fēstus erat. Lūcius in macellō carnem ēmerat et Ferōcī frustum dederat.', es:'Era día de fiesta. Lucio había comprado carne en el mercado y le había dado un trozo a Ferox.', pic:'mercatus', gl:['ēmerat, dederat: plūsquamperfectum', 'frustum: pars parva carnis']},
    {w:'N', la:'Ferōx, frustum ōre tenēns, cum Titō et Nīciā per pontem longum ambulābat.', es:'Ferox, sosteniendo el trozo con la boca, caminaba con Tito y Nicias por el puente largo.', pic:'pons', gl:['tenēns: participium praesentis', 'ōs, ōris: 👄']},
    {w:'N', la:'Subitō in aquā alterum canem vīdit, quī frustum maius ferre vidēbātur.', es:'De repente vio en el agua a otro perro, que parecía llevar un trozo más grande.', pic:'fluvius', gl:['quī = canis', 'maius ↔ minus', 'vidēbātur: parecía']},
    {w:'T', la:'Ecce, Nīcia! Ferōx aliquid in flūmine spectat!', es:'¡Mira, Nicias! ¡Ferox está mirando algo en el río!', pic:'puer', gl:['spectat: oculīs attentē videt']},
    {w:'N', la:'Ferōx, praedam alterīus cupiēns, ōs aperuit et lātrāvit.', es:'Ferox, deseando la presa del otro, abrió la boca y ladró.', pic:'canis', gl:['cupiēns: participium', 'praeda: quod capitur', 'lātrāvit: perfectum']},
    {w:'N', la:'Statim frustum, quod ōre tenuerat, in flūmen cecidit et ab aquā raptum est.', es:'Al instante el trozo que había tenido en la boca cayó al río y fue arrastrado por el agua.', pic:'fluvius', gl:['quod = frustum', 'raptum est: passīvum']},
    {w:'T', la:'Ō Ferōx stulte! Nūllus alter canis erat: imāgō tua erat!', es:'¡Ay, Ferox tonto! No había ningún otro perro: ¡era tu imagen!', pic:'puer', gl:['stulte: vocātīvus', 'imāgō: 🪞']},
    {w:'N', la:'Ferōx trīstis in rīpā stābat; frustum numquam iterum vīsum est.', es:'Ferox se quedó triste en la orilla; el trozo nunca más se volvió a ver.', pic:'canis', gl:['rīpa: margō flūminis', 'vīsum est: passīvum']},
    {w:'C', la:'Rīdē, Tite, sed audī: Phaedrus hanc ipsam fābulam ante multōs annōs scrīpsit.', es:'Ríete, Tito, pero escucha: Fedro escribió esta misma fábula hace muchos años.', pic:'paed', gl:['ante multōs annōs: hace muchos años']},
    {w:'C', la:'Quī aliēna cupit, sua saepe āmittit.', es:'Quien desea lo ajeno, a menudo pierde lo suyo.', pic:'paed', gl:['aliēna ↔ sua']},
    {w:'T', la:'Crās Ferōx sapientior erit!', es:'¡Mañana Ferox será más sabio!', pic:'puer', gl:['sapientior: comparātīvus', 'erit: futūrum']},
    {w:'C', la:'Fortasse. Sed multī hominēs, quī fābulam lēgērunt, nōn sapientiōrēs factī sunt.', es:'Tal vez. Pero muchos hombres que leyeron la fábula no se volvieron más sabios.', pic:'paed', gl:['factī sunt: ā fīō']}
  ];

  const VOCAB = {
    festus:{la:'fēstus, -a, -um', def:'diēs fēstus: diēs sine labōre', es:'festivo, de fiesta', rad:'fiesta, festivo, festejar'},
    frustum:{la:'frustum, -ī n.', def:'pars parva cibī', es:'trozo, pedazo',},
    os_oris:{la:'ōs, ōris n.', def:'👄 per ōs edimus et loquimur', es:'boca', f:'os oris ori ore ora', rad:'oral, oración, orificio'},
    fero:{la:'ferō, ferre, tulī, lātum', def:'portat', es:'llevar, soportar', f:'fero fers fert ferimus fertis ferunt ferebam ferebas ferebat ferebamus ferebant feram feres feret feremus ferent tuli tulisti tulit tulimus tulerunt tuleram tulerat ferre ferri fertur feruntur ferebatur ferens ferentis ferentem ferret latus lata latum laturus', rad:'fértil, transferir, ofrenda'},
    alter:{la:'alter, altera, alterum (gen. alterīus)', def:'alius ex duōbus', es:'el otro (de dos)', f:'alter altera alterum alterius alteri alteram altero altera alteri alterae alteros', rad:'alterar, alternativa, altruismo'},
    specto:{la:'spectō, spectāre, spectāvī, spectātum', def:'oculīs attentē videt', es:'mirar, contemplar', rad:'espectáculo, espectador'},
    praeda:{la:'praeda, -ae f.', def:'quod lupus aut canis capit', es:'presa, botín', rad:'presa, depredador, predador'},
    cupio:{la:'cupiō, cupere, cupīvī, cupītum', def:'valdē vult', es:'desear', rad:'codicia, concupiscencia, Cupido'},
    aperio:{la:'aperiō, aperīre, aperuī, apertum', def:'aperit ↔ claudit', es:'abrir', rad:'abrir, apertura, aperitivo'},
    rapio:{la:'rapiō, rapere, rapuī, raptum', def:'vī et celeriter capit', es:'arrebatar, arrastrar', rad:'rapto, rapaz, rapiña'},
    stultus:{la:'stultus, -a, -um', def:'stultus ↔ sapiēns', es:'tonto, necio', rad:'(cf. estulticia, culto)'},
    ripa:{la:'rīpa, -ae f.', def:'margō flūminis', es:'orilla, ribera', pic:'fluvius', rad:'ribera, riba, arribar'},
    nato:{la:'natō, natāre, natāvī, natātum', def:'in aquā sē movet sine nāve', es:'nadar', rad:'natación, nadar'},
    lympha:{la:'lympha, -ae f.', def:'aqua pūra (verbum poēticum)', es:'agua clara', rad:'linfa'},
    speculum:{la:'speculum, -ī n.', def:'🪞 in quō imāginem suam vidēmus', es:'espejo', rad:'especular, espejo'},
    simulacrum:{la:'simulācrum, -ī n.', def:'imāgō, figūra similis', es:'imagen, reflejo', rad:'simulacro, simular'},
    aviditas:{la:'aviditās, aviditātis f.', def:'nimia cupiditās', es:'avidez, codicia', rad:'avidez, ávido'},
    decipio:{la:'dēcipiō, dēcipere, dēcēpī, dēceptum', def:'fallit', es:'engañar, burlar', rad:'decepción, decepcionar'},
    dimitto:{la:'dīmittō, dīmittere, dīmīsī, dīmissum', def:'ā sē abīre sinit', es:'soltar, dejar ir', rad:'dimitir, dimisión'},
    peto:{la:'petō, petere, petīvī, petītum', def:'quaerit, ad aliquid it', es:'buscar, pedir, dirigirse a', rad:'petición, competir, apetito'},
    adpeto:{la:'appetō (adpetō), appetere, appetīvī, appetītum', def:'cupit et petit', es:'codiciar, apetecer', f:'appeto appetit adpeto adpetit appetunt adpetunt', rad:'apetecer, apetito'},
    attingo:{la:'attingō (adtingō), attingere, attigī, attāctum', def:'tangit, ad aliquid pervenit', es:'alcanzar, tocar', f:'attingo attingit attingere adtingo adtingit adtingere attigit'},
    proprius:{la:'proprius, -a, -um', def:'quod meum est, nōn aliēnum', es:'propio', rad:'propio, propiedad, propietario'},
    merito:{la:'meritō', def:'iūre, ut dignum est', es:'con razón, merecidamente', rad:'mérito, meritorio'},
    o_interi:{la:'ō (interiectiō)', def:'vōx admīrantis aut dolentis', es:'¡oh!, ¡ay!', f:'o'},
    adeo:{la:'adeō', def:'tam, ita', es:'hasta tal punto; tampoco (con nec)'}
  };

  const LESSON = [
    {t:'story', step:0, note:['Probātiō: lectura nueva','Un texto que no se ha visto antes y que usa todo el Gradus II: tercera declinación, los seis tiempos, el relativo, la pasiva, la comparación y los participios. En la Probātiō cuenta solo el primer acierto, y se aprueba con 60 %.']},
    {t:'mc', step:1, lat:1, kick:'Probātiō · intellege', q:'Quis Ferōcī frustum dederat?', o:['Lūcius.','Lanius.','Titus.'], a:0, ex:'«Lūcius in macellō carnem ēmerat et Ferōcī frustum dederat.» Ferōcī es dativo: a quién se lo dio.', note:['Comprensión literal','Dativo y pluscuamperfecto.']},
    {t:'mc', step:1, lat:1, kick:'Probātiō · intellege', q:'Quid Ferōx in aquā vīdit?', o:['Imāginem suam, nōn alterum canem.','Piscem magnum sub ponte natantem.','Fūrem cum saccō in rīpā stantem.'], a:0, ex:'Ferox creyó ver otro perro, pero Tito lo aclara: «imāgō tua erat!»', note:['Inferencia','El narrador dice lo que Ferox creía; Tito dice lo que era.']},
    {t:'mc', step:1, lat:1, kick:'Probātiō · intellege', q:'Cūr frustum in flūmen cecidit?', o:['Quia Ferōx ōs aperuit et lātrāvit.','Quia Titus frustum cēpit et iēcit.','Quia alter canis frustum rapuit.'], a:0, ex:'Para ladrar tuvo que abrir la boca, y el trozo cayó.', note:['Causa y efecto','Hay que unir dos frases del texto.']},
    {t:'mc', step:1, kick:'Probātiō · intellege', q:'¿Qué significa «quī frustum maius ferre vidēbātur»?', o:['que parecía llevar un trozo más grande','que veía un trozo más grande','que llevaba el trozo más grande de todos'], a:0, ex:'Vidēbātur, pasiva de videō, significa «parecía». Maius es comparativo («más grande»), no superlativo.', note:['Pasiva con sentido especial','Videor = parecer; es un uso muy frecuente.']},
    {t:'mc', step:1, lat:1, kick:'Probātiō · intellege', q:'Quid Nīciās dē Phaedrō dīcit?', o:['Hanc ipsam fābulam ante multōs annōs scrīpsit.','Canem suum in eōdem flūmine āmīsit.','Fābulās sōlum prō puerīs scrīpsit.'], a:0, ex:'«Phaedrus hanc ipsam fābulam ante multōs annōs scrīpsit.»', note:['Comprensión literal','El paso del relato a la fábula auténtica.']},
    {t:'reading', step:1, title:'Canis per fluvium carnem ferens', src:'Fedro, Fábulas I 4 (s. I d. C.) · texto latino auténtico', intro:'Ahora el original de Fedro, en senarios yámbicos. Es la misma historia de Ferox, contada hace dos mil años. Lee primero en latín.', lines:[
      {la:'Āmittit meritō proprium quī aliēnum adpetit.', es:'Pierde con razón lo propio quien codicia lo ajeno.'},
      {la:'Canis per flūmen carnem cum ferret natāns,', es:'Un perro, mientras cruzaba un río a nado llevando carne,'},
      {la:'lymphārum in speculō vīdit simulācrum suum,', es:'vio en el espejo de las aguas su propia imagen,'},
      {la:'aliamque praedam ab alterō ferrī putāns', es:'y, creyendo que otro llevaba otra presa,'},
      {la:'ēripere voluit; vērum dēcepta aviditās', es:'quiso arrebatársela; pero su codicia quedó burlada:'},
      {la:'et quem tenēbat ōre dīmīsit cibum,', es:'soltó el bocado que tenía en la boca'},
      {la:'nec quem petēbat potuit adeō attingere.', es:'y tampoco pudo alcanzar el que buscaba.'}
    ], an:'Fedro pone la moraleja al principio (es el «promitio» de la fábula). Busca lo que ya sabes: dos relativos (quī, quem… quem), un participio de presente (natāns, putāns), uno de perfecto (dēcepta), un infinitivo pasivo (ferrī) y tres perfectos (vīdit, voluit, dīmīsit). Cum ferret es cum con subjuntivo: se estudia en el Gradus III.'},
    {t:'mc', step:1, kick:'Probātiō · Phaedrus', q:'En Fedro, ¿dónde ve el perro su imagen?', o:['En el «espejo de las aguas» (lymphārum in speculō), según el poema.','En un espejo de bronce (in speculō aēneō) que estaba en la orilla.','En los ojos del otro perro (in oculīs canis), cuando se acerca.'], a:0, ex:'Lympha es una palabra poética para el agua clara; speculum es «espejo».', note:['Lenguaje poético','Fedro embellece la escena con una metáfora.']},
    {t:'mc', step:1, kick:'Probātiō · Phaedrus', q:'¿A qué se refiere quem en «quem tenēbat ōre… cibum»?', o:['A cibum: el bocado que tenía en la boca.','A canis: el perro que tenía hambre.','A speculum: el espejo que tenía delante.'], a:0, ex:'El relativo va delante y su antecedente, cibum, aparece después: es un orden propio de la poesía.', note:['Relativo en poesía','Capítulo XII. En verso el antecedente puede ir detrás.']},
    {t:'cloze', step:3, kick:'Probātiō · formae', text:'Ferōx alterum can___ vīdit.', o:['em','is','ī'], a:0, ex:'Lo que vio: acusativo de canis, 3.ª declinación → canem.', note:['Tercera declinación','Capítulo IX.']},
    {t:'cloze', step:3, kick:'Probātiō · formae', text:'Ferōx per pontem ambulā___.', o:['bat','vit','bit'], a:0, ex:'Acción en curso en el pasado: imperfecto ambulābat.', note:['Imperfecto','Capítulo X.']},
    {t:'cloze', step:3, kick:'Probātiō · formae', text:'Crās Ferōx sapientior ___!', o:['erit','erat','fuit'], a:0, ex:'Crās (mañana) pide futuro: erit.', note:['Futuro','Capítulo X.']},
    {t:'cloze', step:3, kick:'Probātiō · formae', text:'Ferōx ōs aperuit et lātrā___.', o:['vit','bat','bit'], a:0, ex:'Acción puntual y terminada: perfecto lātrāvit.', note:['Perfecto','Capítulo XI.']},
    {t:'cloze', step:3, kick:'Probātiō · formae', text:'Frustum, ___ ōre tenuerat, in flūmen cecidit.', o:['quod','quī','quae'], a:0, ex:'Frustum es neutro singular: el relativo es quod.', note:['Relativo','Capítulo XII.']},
    {t:'cloze', step:3, kick:'Probātiō · formae', text:'Di___ fēstus erat.', o:['ēs','us','em'], a:0, ex:'Diēs, diēī es de la 5.ª declinación; el nominativo singular es diēs.', note:['Quinta declinación','Capítulo XII.']},
    {t:'cloze', step:3, kick:'Probātiō · formae', text:'Lūcius carnem ēm___ et Ferōcī dederat.', o:['erat','it','et'], a:0, ex:'Había comprado antes de dárselo: pluscuamperfecto ēmerat, como dederat.', note:['Pluscuamperfecto','Capítulo XIII.']},
    {t:'cloze', step:3, kick:'Probātiō · formae', text:'Frustum ab aquā rapt___ est.', o:['um','us','a'], a:0, ex:'Perfecto pasivo: el participio concuerda con frustum (neutro): raptum est.', note:['Voz pasiva','Capítulo XIV.']},
    {t:'cloze', step:3, kick:'Probātiō · formae', text:'Alter canis frustum mai___ ferre vidēbātur.', o:['us','or','ōrem'], a:0, ex:'Comparativo neutro singular: maius (concuerda con frustum).', note:['Comparación','Capítulo XV.']},
    {t:'cloze', step:3, kick:'Probātiō · formae', text:'Ferōx, frustum ōre tene___, ambulābat.', o:['ns','ntem','tus'], a:0, ex:'Participio de presente en nominativo, porque concuerda con Ferōx: tenēns.', note:['Participios','Capítulo XVI.']},
    {t:'pairs', step:3, kick:'Probātiō · tempora', q:'Une cada forma del texto con su tiempo.', pairs:[['ambulābat','imperfecto'],['lātrāvit','perfecto'],['dederat','pluscuamperfecto'],['erit','futuro'],['raptum est','perfecto pasivo']], note:['Reconocer tiempos','Síntesis del Gradus II.']},
    {t:'mc', step:6, kick:'Probātiō · rādīcēs', q:'¿Qué palabra española viene de ōs, ōris, «boca»?', o:['oral','oso','oro (el metal)'], a:0, ex:'Ōrālis › oral («dicho con la boca»); también orificio. Oso viene de ursus y oro de aurum.', note:['Falsos parientes','Hay que conocer el genitivo: ōs, ōris.']},
    {t:'mc', step:6, kick:'Cōgitā · iūs', q:'El Código Penal colombiano define el hurto como apoderarse de una «cosa mueble ajena». ¿De qué palabra latina viene «ajena»?', o:['De aliēnus, «de otro»: la palabra que también está en la moraleja de Fedro.','De agō, «hacer»: ajeno es lo que otro hizo con su propio trabajo y esfuerzo.','De ager, «campo»: ajeno es el terreno que queda fuera de la propia finca.'], a:0, ex:'Aliēnus › ajeno. Lo contrario es proprius › propio. La moraleja de Fedro opone exactamente lo propio y lo ajeno (art. 239 de la Ley 599 de 2000).', note:['Ruta del derecho','Aliēnus y proprius están en la base del derecho de propiedad.']}
  ];

  L.addChapter({key:'p2', kind:'probatio', order:16.5, gradus:2, n:'P', title:'Canis in ponte', desc:'Ferox cruza el puente con un trozo de carne… y Fedro ya lo había contado. Demuestra todo lo del Gradus II.',
    story:STORY, vocab:VOCAB, lesson:LESSON, rules:[], mosaic:['frustum','os_oris','praeda','ripa','speculum','proprius','cupio','alter'],
    end:'Terminaste el Gradus II. En el Gradus III llega a Hispania un visitante muy importante: el emperador Adriano. Aprenderás a decir lo que alguien quiere, teme o piensa.'});
})(window.LUCERNA);
