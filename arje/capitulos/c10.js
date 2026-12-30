/* Arjé · Κεφάλαιον Ι´ «Ἐβαπτίσθησαν». Βαθμὸς Β´: el aoristo y el futuro pasivos.
   Base histórica: Hechos 18,24-28 (Apolo, judío de Alejandría, en Éfeso) y 19,1-7 (los discípulos que solo conocían el bautismo de Juan).
   Texto auténtico: Hechos 19,5 (SBLGNT, CC BY 4.0). Lectura de cierre: Marcos 1,1-11. */
ARJE.addChapter({
  key:'c10', n:10, grade:2,
  title:'Κεφάλαιον Ι´ · Ἐβαπτίσθησαν', es:'Capítulo X · Fueron bautizados',
  small:'Βαθμὸς Β´ · la voz pasiva en -θη-',
  desc:'En Éfeso aparece Apolo, un sabio de Alejandría, y unos discípulos que solo conocen el bautismo de Juan. Lo que «fue hecho» por otro se dice con la pasiva en -θη-.',
  people:{U:{name:'Ἀπολλῶς', es:'Apolo', color:'#8a4b0f'}},
  end:['Ya dominas la pasiva', 'Reconoces el aoristo pasivo (ἐβαπτίσθη, ἐγενήθη) y el futuro pasivo (σωθήσεται), y sabes nombrar al agente con ὑπό. Se abre Marcos 1: el bautismo de Jesús en el Jordán.'],
  story:[
    {w:'N', gr:'Ἐν Ἐφέσῳ ἦν ἀνήρ τις, Ἀπολλῶς ὀνόματι, Ἀλεξανδρεὺς τῷ γένει.', es:'En Éfeso había un hombre llamado Apolo, alejandrino de nacimiento.', pic:'aner', gl:['τις: εἷς (οὐ λέγομεν τίς)','γένος: ἡ πατρίς, ἡ οἰκογένεια']},
    {w:'N', gr:'Λόγιος ἦν καὶ δυνατὸς ἐν ταῖς γραφαῖς.', es:'Era elocuente y fuerte en las Escrituras.', pic:'biblion', gl:['λόγιος: καλῶς λαλεῖ','δυνατός: ἰσχυρός']},
    {w:'P', gr:'Ἀλεξανδρεύς; Καὶ ἐγὼ ἐν Ἀλεξανδρείᾳ ἐπαιδεύθην!', es:'¿Alejandrino? ¡Yo también fui educado en Alejandría!', pic:'didaskalos', gl:['ἐπαιδεύθην: ἐμὲ ἐπαίδευσαν (-θη-)']},
    {w:'N', gr:'Ὁ Ἀκύλας καὶ ἡ Πρίσκιλλα ἤκουσαν αὐτοῦ καὶ ἐδίδαξαν αὐτὸν τὴν ὁδὸν τοῦ θεοῦ.', es:'Áquila y Priscila lo escucharon y le enseñaron el camino de Dios.', pic:'skene', gl:['ἐδίδαξαν: διδάσκω (ἅπαξ)'], src:'Hechos 18,26, adaptado'},
    {w:'D', gr:'Ἡ Πρίσκιλλα ἐδίδαξεν τὸν σοφόν; Γυνὴ τὸν διδάσκαλον;', es:'¿Priscila enseñó al sabio? ¿Una mujer al maestro?', pic:'huios', gl:['σοφός: ὁ πολλὰ οἶδεν']},
    {w:'Q', gr:'Ναί, Δίων. Καὶ αὐτὸς ἐδιδάχθη ὑπ’ ἐμοῦ μετὰ χαρᾶς.', es:'Sí, Dión. Y él fue enseñado por mí con alegría.', pic:'gyne', gl:['ἐδιδάχθη: αὐτὸν ἐδίδαξαν (-θη-)','ὑπ’ ἐμοῦ: ἐγὼ ἐδίδαξα']},
    {w:'N', gr:'Ὕστερον ὁ Παῦλος εὗρέν τινας μαθητὰς καὶ εἶπεν· «Εἰ πνεῦμα ἅγιον ἐλάβετε;»', es:'Más tarde Pablo encontró a algunos discípulos y les dijo: «¿Recibieron el Espíritu Santo?».', pic:'paulos', gl:['ὕστερον: μετὰ ταῦτα'], src:'Hechos 19,1-2, adaptado'},
    {w:'N', gr:'Οἱ δὲ εἶπον· «Εἰς τὸ Ἰωάννου βάπτισμα ἐβαπτίσθημεν.»', es:'Ellos dijeron: «Fuimos bautizados con el bautismo de Juan».', pic:'thalassa', gl:['ἐβαπτίσθημεν: ἡμᾶς ἐβάπτισαν']},
    {w:'N', gr:'Ἀκούσαντες δὲ ἐβαπτίσθησαν εἰς τὸ ὄνομα τοῦ κυρίου Ἰησοῦ.', es:'Al oír esto, fueron bautizados en el nombre del Señor Jesús.', pic:'thalassa', gl:['ἀκούσαντες: ὅτε ἤκουσαν'], src:'Hechos 19,5 (SBLGNT)'},
    {w:'T', gr:'Δώδεκα ἄνδρες ἦσαν. Ἐγὼ ἐβαπτίσθην ἐν Λύστροις ὑπὸ τοῦ Παύλου.', es:'Eran doce hombres. Yo fui bautizado en Listra por Pablo.', pic:'aner', gl:['δώδεκα: 12','ὑπὸ τοῦ Παύλου: ὁ Παῦλος ἐβάπτισεν']},
    {w:'D', gr:'Καὶ ἐγὼ βαπτισθήσομαι; Τί γενήσεται;', es:'¿Y yo seré bautizado? ¿Qué pasará?', pic:'huios', gl:['βαπτισθήσομαι: αὔριον (-θη- + σ)']},
    {w:'P', gr:'Μὴ φοβοῦ. Ἡ ἀλήθεια οὐ βιάζεται· ὁ ἐλεύθερος καλεῖται, οὐκ ἀναγκάζεται.', es:'No temas. La verdad no se impone por la fuerza: el libre es llamado, no obligado.', pic:'didaskalos', gl:['καλεῖται: τις καλεῖ αὐτόν','ἀναγκάζεται: ὡς δοῦλος']},
    {w:'N', gr:'Ἐκείνῃ τῇ νυκτὶ ὁ Δίων ἔγραψεν· «Σήμερον πολλὰ ἐδιδάχθην.»', es:'Esa noche Dión escribió: «Hoy aprendí muchas cosas (me fueron enseñadas)».', pic:'lychnos', gl:['ἐδιδάχθην: ἐμὲ ἐδίδαξαν']}
  ],
  lesson:[
    {t:'story', step:0, note:['Apolo y Priscila','Hechos 18,26 nombra a Priscila antes que a su esposo, algo poco usual. Pablo la llama συνεργός, «colaboradora» (Romanos 16,3). Apolo será luego un líder en Corinto (1 Corintios 3,6: «Yo planté, Apolo regó»).']},
    {t:'mc', step:1, kick:'Σύνες · responde', q:'Πόθεν ἦν ὁ Ἀπολλῶς;', o:['Ἐξ Ἀλεξανδρείας.','Ἐκ Κορίνθου.','Ἐκ Λύστρων.'], a:0, ex:'Ἀλεξανδρεὺς τῷ γένει: alejandrino de nacimiento (Hechos 18,24).', note:['Comprensión','τῷ γένει: dativo de relación, «en cuanto al origen».']},
    {t:'mc', step:1, listen:1, kick:'Σύνες · escucha', q:'Ὑπὸ τίνος ἐδιδάχθη ὁ Ἀπολλῶς;', o:['Ὑπὸ τῆς Πρισκίλλης καὶ τοῦ Ἀκύλα.','Ὑπὸ τοῦ Γαλλίωνος.','Ὑπὸ τοῦ Δίωνος.'], a:0, ex:'Fue enseñado por Priscila y Áquila.', note:['ὑπό + genitivo','Con la pasiva, ὑπό + genitivo dice quién hace la acción (el agente).']},
    {t:'mc', step:1, kick:'Σύνες', q:'Εἰς τί ἐβαπτίσθησαν οἱ μαθηταὶ πρῶτον;', o:['Εἰς τὸ Ἰωάννου βάπτισμα.','Εἰς τὴν θάλασσαν.','Εἰς τὸν ναὸν τῆς Ἀρτέμιδος.'], a:0, ex:'Conocían solo el bautismo de Juan (Hechos 19,3).', note:['Historia','Discípulos de Juan el Bautista seguían activos décadas después, incluso fuera de Palestina.']},
    {t:'grammar', step:2, kick:'Εὑρέ · activa y pasiva', q:'Compara las columnas. ¿Qué marca la pasiva?', ex2:[['ἐβάπτισεν (bautizó)','ἐβαπτί<b>σθη</b> (fue bautizado)'],['ἐδίδαξεν (enseñó)','ἐδιδάχ<b>θη</b> (fue enseñado)'],['ἐπαίδευσεν (educó)','ἐπαιδεύ<b>θη</b>ν (fui educado)']], o:['-θη- entre la raíz y la terminación.','Una σ al principio.','El artículo.'], a:0, ex:'Aoristo pasivo: aumento + raíz + θη + -ν, -ς, —, -μεν, -τε, -σαν.', note:['Inducción','La marca -θη- es tan clara que se reconoce a primera vista.']},
    {t:'grammar', step:2, kick:'Εὑρέ · el agente', q:'«Fue enseñado por mí»: ¿cómo se dice «por mí»?', ex2:[['ἐδιδάχθη','<b>ὑπ’ ἐμοῦ</b>'],['ἐβαπτίσθην','<b>ὑπὸ τοῦ Παύλου</b>']], o:['ὑπό + genitivo.','διά + acusativo.','ἐν + dativo.'], a:0, ex:'ὑπό + genitivo = agente personal. (ὑπ’ ante vocal.)', note:['Agente','En español: «por». El instrumento va en dativo: «con agua», ὕδατι.']},
    {t:'rule', step:2, rule:'c10', note:['Pasiva divina','Muchas pasivas del NT no dicen el agente porque es Dios («serán consolados»). Se llama passivum divinum.']},
    {t:'cloze', step:3, kick:'Γύμναζε · pasiva', text:'Οἱ μαθηταὶ ἐβαπτίσ___ εἰς τὸ ὄνομα τοῦ κυρίου.', o:['θησαν','αν','ουσιν'], a:0, ex:'Ellos fueron bautizados: ἐβαπτίσθησαν.', note:['3.ª plural','-θησαν.']},
    {t:'cloze', step:3, kick:'Γύμναζε · pasiva', text:'Ἐγὼ ἐπαιδεύ___ ἐν Ἀλεξανδρείᾳ.', pista:'Yo fui educado en Alejandría.', o:['θην','σα','ω'], a:0, ex:'Yo fui educado: ἐπαιδεύθην.', note:['1.ª singular','-θην.']},
    {t:'cloze', step:3, kick:'Γύμναζε · agente', text:'Ἐδιδάχθη ___ τῆς Πρισκίλλης.', o:['ὑπό','ἐν','εἰς'], a:0, ex:'Agente: ὑπὸ τῆς Πρισκίλλης.', note:['ὑπό + genitivo','Recuerda: la persona que hace la acción.']},
    {t:'cloze', step:3, kick:'Γύμναζε · futuro pasivo', text:'Αὔριον ὁ Δίων βαπτισ___.', o:['θήσεται','θη','ει'], a:0, ex:'Futuro pasivo: -θήσομαι, -θήσῃ, -θήσεται…', note:['Futuro pasivo','θη + σ + terminaciones medias.']},
    {t:'pairs', step:3, kick:'Γύμναζε · ζεύγη', q:'Une la activa con su pasiva.', pairs:[['ἔγραψεν','ἐγράφη'],['ἐκάλεσεν','ἐκλήθη'],['ἔσωσεν','ἐσώθη'],['ἤγειρεν','ἠγέρθη'],['ἀπέστειλεν','ἀπεστάλη']], done:'Πάντα ἐγνώσθη!', note:['Pasivas sin θ','Algunos verbos usan solo -η-: ἐγράφη, ἀπεστάλη (aoristo pasivo segundo).']},
    {t:'build', step:3, kick:'Γύμναζε · ordena', q:'«Jesús fue bautizado por Juan» (Marcos 1,9).', words:['ἐβαπτίσθη','ὑπὸ','Ἰωάννου','ἐβάπτισεν','Ἰωάννης'], ans:['ἐβαπτίσθη','ὑπὸ','Ἰωάννου'], ex:'ἐβαπτίσθη… ὑπὸ Ἰωάννου (Marcos 1,9): lo leerás en la lectura de cierre.', note:['Lectura','Marcos 1,9 es la frase que vas a reconocer en tu próxima lectura.']},
    {t:'talk', step:4, note:['Λάλει con Apolo','Apolo te pregunta por tu historia.'], turns:[
      {w:'U', c:'Ποῦ ἐπαιδεύθης;', es:'¿Dónde fuiste educado?', o:['Ἐν Κορίνθῳ ἐπαιδεύθην.','Ἐν Κορίνθῳ ἐπαίδευσα.'], a:0, ex:'Yo fui educado: ἐπαιδεύθην.'},
      {w:'U', c:'Ὑπὸ τίνος ἐδιδάχθης τὰ γράμματα;', es:'¿Quién te enseñó las letras?', o:['Ὑπὸ τοῦ Φιλολόγου.','Ὁ Φιλόλογος.'], a:0, ex:'ὑπό + genitivo: ὑπὸ τοῦ Φιλολόγου.'},
      {w:'U', c:'Εὖ γε. Σωθήσῃ καὶ σὺ τῇ σοφίᾳ.', es:'Muy bien. También tú serás salvado por la sabiduría.', o:['Ἀμήν. Εὐχαριστῶ.'], a:0, ex:'σωθήσῃ: futuro pasivo, 2.ª persona.'}
    ]},
    {t:'mc', step:5, kick:'Μνημόνευε', q:'ἐγενήθη y ἐγένετο significan casi lo mismo («llegó a ser, sucedió»). ¿Cuál es pasivo en la forma?', o:['ἐγενήθη','ἐγένετο','ninguno'], a:0, ex:'ἐγενήθη tiene -θη-. Algunos verbos deponentes usan formas pasivas con sentido activo.', note:['Deponentes','γίνομαι, πορεύομαι, ἀποκρίνομαι: forma media o pasiva, sentido activo (ἀπεκρίθη = respondió).']},
    {t:'mc', step:6, kick:'Φρόνει · φιλοσοφία', q:'Filólogo dice: «La verdad no se impone por la fuerza». ¿Qué pensador del NT o de la filosofía sostuvo algo parecido?', o:['Sócrates: solo se enseña preguntando, no imponiendo (mayéutica).','Nadie.','Galión.'], a:0, ex:'La mayéutica socrática «ayuda a dar a luz» lo que el otro ya intuye. También la libertad religiosa (art. 19 de la Constitución) prohíbe forzar la fe.', note:['Φιλοσοφία y Δίκαιον','La pasiva «ser llamado» supone otro que llama y uno libre que responde.']},
    {t:'sent', step:6, sent:'c10', note:['Ῥῆσις ἀρχαία','Participio aoristo (ἀκούσαντες) + aoristo pasivo (ἐβαπτίσθησαν).']},
    {t:'cando', step:6, cando:['Ya reconozco el aoristo pasivo por su -θη-.','Ya formo el futuro pasivo (-θήσομαι).','Ya digo quién hace la acción con ὑπό + genitivo.','Ya sé qué es la «pasiva divina».']}
  ],
  rules:{c10:{
    title:'Aoristo y futuro pasivos',
    rows:[['persona','aoristo pasivo','futuro pasivo'],['yo','ἐλύθην · ἐβαπτίσθην','λυθήσομαι'],['tú','ἐλύθης','λυθήσῃ'],['él / ella','ἐλύθη · ἐγράφη','λυθήσεται'],['nosotros','ἐλύθημεν','λυθησόμεθα'],['ustedes','ἐλύθητε','λυθήσεσθε'],['ellos','ἐλύθησαν','λυθήσονται'],['infinitivo','λυθῆναι','λυθήσεσθαι'],['participio','λυθείς, -εῖσα, -έν','—']],
    es:['El aoristo pasivo tiene terminaciones activas (-ν, -ς, —, -μεν, -τε, -σαν) sobre -θη-.','El futuro pasivo tiene terminaciones medias (-ομαι, -ῃ, -εται…) sobre -θησ-.','Consonante + θ: π, β, φ → φθ (ἐγράφθη); κ, γ, χ → χθ (ἐδιδάχθη); τ, δ, θ, ζ → σθ (ἐβαπτίσθη).','Agente personal: ὑπό + genitivo. Instrumento: dativo solo.']
  }},
  sents:{c10:{gr:'ἀκούσαντες δὲ ἐβαπτίσθησαν εἰς τὸ ὄνομα τοῦ κυρίου Ἰησοῦ·', es:'Al oír esto, fueron bautizados en el nombre del Señor Jesús.', src:'Hechos 19,5 (SBLGNT, CC BY 4.0)', ask:'βαπτίζω significa «sumergir». En griego profano se decía de un barco que se hunde o de alguien «ahogado» en deudas. ¿Por qué crees que el cristianismo eligió esa imagen para el comienzo de una vida nueva?'}},
  mosaic:[],
  vocab:{
    apollos:{gr:'Ἀπολλῶς, -ῶ ὁ', def:'Ἀλεξανδρεύς · λόγιος', es:'Apolo (predicador alejandrino)', pic:'aner', lem:'Ἀπολλῶς'},
    logios:{gr:'λόγιος, -α, -ον', def:'καλῶς λαλεῖ · πολλὰ οἶδεν', es:'elocuente, culto', lem:'λόγιος'},
    biazo:{gr:'βιάζομαι', def:'ποιῶ τι διὰ βίας 💪', es:'forzar, usar violencia', lem:'βιάζω'},
    anankazo:{gr:'ἀναγκάζω', def:'ποιῶ τινα ποιεῖν, θέλει οὐ θέλει', es:'obligar', lem:'ἀναγκάζω'}
  },
  forms:{απολλωσ:'apollos', λογιοσ:'logios', βιαζεται:'biazo', αναγκαζεται:'anankazo', πρισκιλλησ:'priskilla'},
  lx:{'ἐδιδάχθη':['διδάσκω', 'verbo: aoristo, pasiva, indicativo, 3.ª singular'], 'Ἐδιδάχθη':['διδάσκω', 'verbo: aoristo, pasiva, indicativo, 3.ª singular'], 'ἐβαπτίσθην':['βαπτίζω', 'verbo: aoristo, pasiva, indicativo, 1.ª singular'], 'ἐδιδάχθης':['διδάσκω', 'verbo: aoristo, pasiva, indicativo, 2.ª singular'], 'Ἀλεξανδρείᾳ':['Ἀλεξάνδρεια','sustantivo: dativo, singular, femenino'], 'Ἀλεξανδρείας':['Ἀλεξάνδρεια','sustantivo: genitivo, singular, femenino'], 'ἐπαιδεύθην':['παιδεύω','verbo: aoristo, pasiva, indicativo, 1.ª singular'], 'ἐπαιδεύθης':['παιδεύω','verbo: aoristo, pasiva, indicativo, 2.ª singular'], 'ἐπαίδευσα':['παιδεύω','verbo: aoristo, activa, indicativo, 1.ª singular'], 'βαπτισθήσομαι':['βαπτίζω','verbo: futuro, pasiva, indicativo, 1.ª singular'], 'βαπτισθήσεται':['βαπτίζω','verbo: futuro, pasiva, indicativo, 3.ª singular'], 'Ἀκύλα':['Ἀκύλας','nombre: genitivo, singular'], 'Φιλολόγου':['Φιλόλογος','nombre: genitivo, singular']},
  pics:{}
});
