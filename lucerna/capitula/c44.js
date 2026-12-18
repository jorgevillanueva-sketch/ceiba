/* Lucerna · Capitulum XLIV «Augustus». Lectura: Res gestae divi Augusti, título, 1 y 34-35 (Treebank). */
LUCERNA.addChapter({
  key:'c44', n:44, grade:4, lectio:'resgestae1',
  title:'Capitulum XLIV · Augustus', es:'Lo que hizo Augusto', small:'Gradus IV · epigrafía y política: Res gestae',
  desc:'En el foro de Emerita, una inscripción recuerda a Augusto, fundador de la colonia. Tito lleva allí a sus sobrinos y les lee el testamento político del primer emperador.',
  sents:{c44:{la:"Urbem latericiam accēpī, marmoream relīquī.", es:"Recibí una ciudad de ladrillo y la dejé de mármol.", src:"Paráfrasis tradicional de Suetonio, Vida de Augusto 28, 3 («marmoream se relinquere, quam latericiam accepisset»)", ask:"¿Qué dejarías mejor de lo que lo encontraste: tu colegio, tu barrio? ¿Qué obras públicas cambian de verdad la vida de una ciudad?"}},
  people:{},
  end:['Ya lees las Res gestae', 'Has leído el balance político de Augusto y distingues auctōritās y potestās, propaganda e historia.'],
  culture:['Emerita, ciudad de Augusto', 'Augusto fundó Emerita Augusta en el 25 a. C. para los soldados licenciados (ēmeritī) de las guerras cántabras: por eso Tito, en el primer capítulo, vivía en una ciudad que llevaba el nombre del emperador. Las Res gestae se conocen sobre todo por la copia del templo de Roma y Augusto en Ancira (Ankara), que el viajero Ogier Ghislain de Busbecq dio a conocer en 1555; Mommsen la llamó «la reina de las inscripciones».'],
  vocab:{
    latericius:{la:'latericius, -a, -um', def:'latericius: ex lateribus (laterculīs) factus', es:'de ladrillo', rad:'(ladrillo < laterculus)'},
    marmoreus:{la:'marmoreus, -a, -um', def:'marmoreus: ex marmore factus', es:'de mármol', rad:'marmóreo'},
    praesto:{la:'praestō, -āre, praestitī, praestitum', def:'praestat: melior est; dat', es:'aventajar; ofrecer, prestar', rad:'prestar, préstamo'},
    amplius:{la:'amplius', def:'amplius: magis, plūs', es:'más', nogen:1, rad:'ampliar, amplio'},
    nihilum:{la:'nihilum, -ī n.', def:'nihilum = nihil; nihilō amplius: nōn plūs', es:'nada', nogen:1, f:[['nihilō','ablativo (nihilō amplius: nada más)']]},
    privatus:{la:'prīvātus, -a, -um', def:'prīvātus ↔ pūblicus', es:'privado, particular', rad:'privado'},
    libertas:{la:'lībertās, -ātis f.', def:'lībertās: condiciō līberī', es:'libertad', rad:'libertad'},
    potestas:{la:'potestās, -ātis f.', def:'potestās: iūs imperandī ā lēge datum', es:'potestad, poder legal', rad:'potestad'},
    auctoritas:{la:'auctōritās, -ātis f.', def:'auctōritās: vīs eius cui omnēs crēdunt et pārent', es:'autoridad, prestigio', rad:'autoridad'},
    arbitrium:{la:'arbitrium, -iī n.', def:'arbitrium: voluntās, iūdicium', es:'arbitrio, decisión', rad:'arbitrio, árbitro'},
    clementia:{la:'clēmentia, -ae f.', def:'clēmentia: lēnitās in eōs quī peccāvērunt', es:'clemencia', rad:'clemencia'},
    collega:{la:'collēga, -ae m.', def:'collēga: quī eundem magistrātum gerit', es:'colega', rad:'colega'},
    magistratus:{la:'magistrātus, -ūs m.', def:'magistrātus: mūnus pūblicum (cōnsul, praetor…)', es:'magistratura; magistrado', rad:'magistrado'}
  },
  pre:[
    {t:'mc', step:0, kick:'Ante lēctiōnem · genus', q:'¿Qué tipo de texto son las Res gestae?', o:['Una autobiografía política grabada en piedra y bronce: propaganda en primera persona.','Una novela.','Un tratado de filosofía.'], a:0, ex:'Augusto redactó el texto para que se expusiera ante su mausoleo tras su muerte.', note:['Género','Inscripción monumental.']},
    {t:'pairs', step:0, kick:'Ante lēctiōnem · verba', note:['Vocabulario previo','Vocabulario político.'], pairs:[['auctōritās','prestigio'],['potestās','poder legal'],['arbitrium','decisión'],['magistrātus','magistratura'],['collēga','colega']]}
  ],
  extra:[
    {t:'mc', step:1, kick:'Intellege · argūmentum', q:'¿En qué dice Augusto que superó a todos, y en qué no?', o:['En autoridad (auctōritās), pero no en poder legal (potestās).','En riqueza, pero no en valor.','En poder, pero no en autoridad.'], a:0, ex:'Auctōritāte omnibus praestitī, potestātis autem nihilō amplius habuī quam cēterī.', note:['La clave','Auctōritās vs. potestās.']},
    {t:'mc', step:2, kick:'Invenī · historia', q:'¿Qué «facción» oprimía la república según Augusto, sin nombrarla?', o:['La de Marco Antonio y los asesinos de César, sus rivales en las guerras civiles.','Los galos.','El Senado.'], a:0, ex:'Augusto evita nombrar a sus enemigos romanos: habla de factiō y de «los que mataron a mi padre». Callar también es una estrategia de propaganda.', note:['Lectura crítica','Lo que no se dice.']},
    {t:'cloze', step:3, kick:'Exercē · ablātīvus absolūtus', text:'Bellīs cīvīlibus exstīnct___, rem pūblicam trānstulī.', o:['īs','a','ōrum'], a:0, ex:'Ablativo absoluto: bellīs cīvīlibus exstīnctīs.', note:['Capítulo XXX','Ablativo absoluto.']},
    {t:'mc', step:6, kick:'Cōgitā · iūs', q:'¿Qué principio de la Constitución de Colombia impide que un gobernante concentre todo el poder, como Augusto?', o:['La separación de poderes: legislativo, ejecutivo y judicial, con órganos autónomos de control (art. 113).','La monarquía constitucional.','La reelección indefinida.'], a:0, ex:'Art. 113. Además, el Acto Legislativo 2 de 2015 prohibió la reelección presidencial (art. 197). La Corte Constitucional (C-141 de 2010) impidió una segunda reelección por sustituir la Constitución.', note:['Pesos y contrapesos','Contra el principado.']}
  ],
  mosaic:['exercitus','privatus','libertas','potestas','auctoritas','arbitrium','clementia','collega','magistratus']
});
