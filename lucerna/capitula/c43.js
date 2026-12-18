/* Lucerna · Capitulum XLIII «Sallustius». Lectura: Catilina 1,1-4 y 2,8-9 (Treebank). Filosofía antropológica. */
LUCERNA.addChapter({
  key:'c43', n:43, grade:4, lectio:'sallustius1',
  title:'Capitulum XLIII · Sallustius', es:'¿Qué es vivir?', small:'Gradus IV · historia y filosofía: Salustio',
  desc:'Tito, ya médico, da clases de letras a los hijos de Tulia. Les pide que lean el prólogo de Salustio y se pregunten qué nos distingue de los animales.',
  sents:{c43:{la:"Concordiā parvae rēs crēscunt, discordiā maximae dīlābuntur.", es:"Con la concordia crecen las cosas pequeñas; con la discordia se derrumban las más grandes.", src:"Salustio, La guerra de Yugurta 10, 6", ask:"Piensa en tu curso, tu familia o el país: ¿qué ejemplo conoces de algo que creció por la unión o se perdió por la división?"}},
  people:{},
  end:['Ya lees a Salustio', 'Has leído el prólogo de La conjuración de Catilina: alma y cuerpo, gloria y virtud, y la idea de una vida que deja huella.'],
  culture:['El prólogo filosófico', 'Los historiadores antiguos abrían sus obras con un proemio que justificaba por qué escribir. Salustio, que había sido gobernador de África y acusado de enriquecerse allí, se presenta como un hombre que ha abandonado la política corrupta para servir a la república con la pluma. Su visión es pesimista: Roma decae porque la ambición (ambitiō) y la codicia (avāritia) han sustituido a la virtud. Sus prólogos se estudiaron en las escuelas como pequeños tratados de ética.'],
  vocab:{
    concordia:{la:'concordia, -ae f.', def:'concordia: pāx animōrum ↔ discordia', es:'concordia, armonía', rad:'concordia, cordial'},
    discordia:{la:'discordia, -ae f.', def:'discordia ↔ concordia', es:'discordia', rad:'discordia'},
    cresco:{la:'crēscō, -ere, crēvī, crētum', def:'crēscit: māior fit', es:'crecer', rad:'crecer, creciente, incremento'},
    dilabor:{la:'dīlābor, dīlābī, dīlāpsus sum', def:'dīlābitur: in partēs cadit, perit', es:'derrumbarse, deshacerse', rad:'lapso, colapso'},
    sallustius:{la:'Sallustius, -iī m.', def:'Gāius Sallustius Crispus, historicus', es:'Salustio', nolex:1},
    communis:{la:'commūnis, -e', def:'commūnis: multōrum, nōn ūnīus', es:'común', rad:'común, comunidad, comunicar'},
    vis:{la:'vīs, vim, vī; vīrēs, -ium f.', def:'vīs: fortitūdō, potentia; vīrēs: vīs corporis', es:'fuerza, violencia; (pl.) fuerzas', nogen:1, f:[['vim','acusativo singular'],['vī','ablativo singular'],['vīrēs','nominativo/acusativo plural'],['vīrium','genitivo plural'],['vīribus','dativo/ablativo plural']], rad:'violencia, violento'},
    pecus:{la:'pecus, -oris n.', def:'pecus: bovēs, ovēs, caprae', es:'ganado, rebaño', rad:'pecuario, peculio, pecuniario'},
    venter:{la:'venter, ventris m.', def:'venter: pars corporis ubi cibus est', es:'vientre', rad:'vientre, ventral'},
    belua:{la:'bēlua, -ae f.', def:'bēlua: bēstia magna et fera', es:'bestia'},
    ingenium:{la:'ingenium, -iī n.', def:'ingenium: vīs mentis', es:'ingenio, talento', rad:'ingenio, ingeniero'},
    gloria:{la:'glōria, -ae f.', def:'glōria: fāma bona', es:'gloria', rad:'gloria'},
    fruor:{la:'fruor, fruī, frūctus sum (+ abl.)', def:'fruitur: gaudet rē', es:'disfrutar de', rad:'fruición, fruto'},
    fragilis:{la:'fragilis, -e', def:'fragilis: quī facile frangitur', es:'frágil', rad:'frágil'},
    voluptas:{la:'voluptās, -ātis f.', def:'voluptās: gaudium corporis', es:'placer', rad:'voluptuoso'},
    onus:{la:'onus, oneris n.', def:'onus: rēs gravis quae portātur', es:'carga', rad:'oneroso, exonerar'}
  },
  pre:[
    {t:'mc', step:0, kick:'Ante lēctiōnem · quaestiō', q:'Salustio empieza preguntándose qué distingue a los hombres de los animales. ¿Qué crees que responderá?', o:['El alma (animus): con ella compartimos algo con los dioses.','La fuerza física.','La riqueza.'], a:0, ex:'Alterum nōbīs cum dīs, alterum cum bēluīs commūne est: el alma nos acerca a los dioses; el cuerpo, a las bestias.', note:['Anticipar','La tesis.']},
    {t:'pairs', step:0, kick:'Ante lēctiōnem · verba', note:['Vocabulario previo','Parejas opuestas.'], pairs:[['animus','alma'],['corpus','cuerpo'],['ingenium','ingenio'],['vīrēs','fuerza física'],['voluptās','placer']]}
  ],
  extra:[
    {t:'mc', step:1, kick:'Intellege · argūmentum', q:'¿Por qué Salustio prefiere la gloria del ingenio a la de la fuerza o las riquezas?', o:['Porque la gloria de las riquezas y la belleza es pasajera y frágil; la virtud es eterna.','Porque es más fácil.','Porque los dioses lo mandan.'], a:0, ex:'Dīvitiārum et fōrmae glōria fluxa atque fragilis est, virtūs clāra aeternaque habētur.', note:['Comprensión','La tesis.']},
    {t:'mc', step:2, kick:'Invenī · figūrae', q:'«animī imperiō, corporis servitiō magis ūtimur»: ¿qué figura es?', o:['Antítesis con paralelismo (alma/cuerpo, mando/servicio).','Anáfora.','Metáfora del viaje.'], a:0, ex:'Dos pares opuestos, colocados en el mismo orden.', note:['Figuras','Paralelismo antitético.']},
    {t:'mc', step:2, kick:'Invenī · metaphora', q:'«vītam sīcutī peregrīnantēs trānsiēre»: ¿qué imagen usa Salustio?', o:['La vida como un viaje de quien está de paso y no se compromete con nada.','La vida como una guerra.','La vida como un banquete.'], a:0, ex:'peregrīnārī: viajar por tierras ajenas. Los que viven para el vientre y el sueño pasan por la vida sin habitarla.', note:['Metáfora','El peregrino.']},
    {t:'cloze', step:3, kick:'Exercē · ablātīvus', text:'Vīta ipsa, quā fru___, brevis est.', o:['imur','imus','untur'], a:0, ex:'fruor (deponente) + ablativo quā: fruimur.', note:['Régimen','fruor + ablativo.']},
    {t:'mc', step:6, kick:'Cōgitā · philosophia', q:'¿Qué filósofo griego distinguió un alma que manda y un cuerpo que obedece, idea que sigue Salustio?', o:['Platón (y luego Aristóteles, Política I).','Epicuro.','Heráclito.'], a:0, ex:'En el Fedón y la República, Platón concibe el alma como lo que gobierna al cuerpo; Aristóteles (Política I 5) dice que el alma manda al cuerpo como un amo.', note:['Filosofía','Platón en Roma.']}
  ],
  mosaic:['animal','pecus','venter','belua','ingenium','gloria','fruor','fragilis','voluptas','onus']
});
