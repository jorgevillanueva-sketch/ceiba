/* Arjé · palabras de uso general que aparecen en varios capítulos (glosas compartidas). */
ARJE.addWords({
  vocab:{
    agathos:{gr:'ἀγαθός, -ή, -όν', def:'ἀγαθός ↔ κακός', es:'bueno', lem:'ἀγαθός', rad:'Ágata, Agatón'},
    ekei:{gr:'ἐκεῖ', def:'☞ ἐν ἐκείνῳ τῷ τόπῳ', es:'allí', lem:'ἐκεῖ'},
    eipon:{gr:'εἶπον (aor. de λέγω)', def:'λέγω → εἶπον (χθές)', es:'dije; εἶπεν = dijo', lem:'λέγω'},
    hos2:{gr:'ὅς, ἥ, ὅ', def:'ὃς γράφει = ὁ ἄνθρωπος ὁ γράφων', es:'el que, el cual (relativo); ἅ = lo que', lem:'ὅς'},
    me:{gr:'μή', def:'μή ≈ οὐ (μὴ φοβοῦ!)', es:'no (con imperativo, infinitivo, participio, subjuntivo)', lem:'μή'},
    oude:{gr:'οὐδέ', def:'καὶ οὐ', es:'ni, tampoco', lem:'οὐδέ'},
    oun:{gr:'οὖν', def:'διὰ τοῦτο', es:'pues, entonces, por tanto', lem:'οὖν'},
    pheugo:{gr:'φεύγω', def:'🏃💨 ➝ μακράν', es:'huir', lem:'φεύγω', rad:'fugitivo (latín, misma raíz indoeuropea)'},
    christos:{gr:'Χριστός, -οῦ ὁ', def:'ὁ ἐχρίσθη · מָשִׁיחַ', es:'Cristo, el Ungido (= Mesías)', lem:'Χριστός', rad:'crisma, cristiano'},
    silouanos:{gr:'Σιλουανός, -οῦ ὁ', def:'φίλος τοῦ Παύλου (Σιλᾶς)', es:'Silvano (Silas)', lem:'Σιλουανός'},
    timotheos:{gr:'Τιμόθεος, -ου ὁ', def:'μαθητὴς τοῦ Παύλου · τιμᾷ τὸν θεόν', es:'Timoteo («el que honra a Dios»)', lem:'Τιμόθεος'},
    thessalonikeus:{gr:'Θεσσαλονικεύς, -έως ὁ', def:'ἐκ Θεσσαλονίκης', es:'tesalonicense', lem:'Θεσσαλονικεύς'},
    aspasmos:{gr:'ἀσπασμός, -οῦ ὁ', def:'χαιρετισμός · «χαῖρε»', es:'saludo', lem:'ἀσπασμός'},
    semeion:{gr:'σημεῖον, -ου τό', def:'ὃ δείκνυσιν ☞', es:'señal, signo; milagro (en Juan)', lem:'σημεῖον', rad:'semiótica, semáforo'},
    peri:{gr:'περί', def:'+ gen.: περὶ τοῦ Ἰησοῦ = 💬 Ἰησοῦς', es:'acerca de (+ gen.); alrededor de (+ acus.)', lem:'περί', rad:'perímetro, periferia, período'},
    eimi2:{gr:'ἐστέ · ἐσμέν', def:'ὑμεῖς ἐστε · ἡμεῖς ἐσμεν', es:'ustedes son · nosotros somos', lem:'εἰμί'}
  },
  forms:{
    τησ:'ho',
    αγαθη:'agathos', αγαθοσ:'agathos', αγαθον:'agathos', εκει:'ekei', ειπεν:'eipon', ειπον:'eipon', α:'hos2', οσ:'hos2', μη:'me', ουδε:'oude', ουν:'oun', φευξονται:'pheugo', φευγει:'pheugo', φευγω:'pheugo',
    χριστω:'christos', χριστοσ:'christos', χριστου:'christos', σιλουανοσ:'silouanos', τιμοθεοσ:'timotheos', θεσσαλονικεων:'thessalonikeus', ασπασμοσ:'aspasmos', σημειον:'semeion',
    παση:'pas', περι:'peri', θεω:'theos', θεου:'theos', ιησου:'iesous', πατερα:'pater', οικοσ:'oikos', των:'ho', ταισ:'ho', τασ:'ho', τουσ:'ho', ται:'ho',
    νομον:'nomos', νομου:'nomos', νομω:'nomos', λογου:'logos', λογουσ:'logos', λογον:'logos', λογω:'logos', ονοματων:'onoma', ονοματι:'onoma', ανθρωπου:'anthropos', ανθρωπον:'anthropos', ανθρωπων:'anthropos',
    ιχθυοπωλην:'ichthyopoles', ανθυπατον:'anthypatos', αργω:'argos', θαλασσαν:'thalassa', πωλει:'agorazo', πωλουσιν:'agorazo', ποιουσιν:'poieo2', επιστολασ:'epistole', αδελφοι:'adelphos', αδελφοσ:'adelphos',
    λαλει:'laleo', λαλησει:'laleo', ελαλησεν:'laleo', εσθιει:'esthio', αναγινωσκει:'anaginosko', αναγινωσκω:'anaginosko', μεγαν:'megas', φθαρτη:'phthartos', ποιειν:'poieo2', αδικον:'dikaios', πολεωσ:'polis',
    βλεψω:'blepo', βλεψομεν:'blepo', σκηνη:'skene', δερμα:'derma', αυτω:'autos', πειναι:'peinao', πεινα:'peinao', ερωτα:'erotesis', τινι:'tis', τινασ:'tis', αγαπη:'agape', σκηνοποιοσ:'skenopoios'
  },
  exact:{'ἐστέ':'eimi2'}
});

/* Formas sueltas que faltaban en el glosario */
ARJE.addWords({vocab:{mesembrias:{gr:'μεσημβρίας', def:'sustantivo: genitivo singular', es:'mediodía', lem:'μεσημβρία'},markos1:{gr:'Μᾶρκος', def:'nombre propio', es:'Marcos', lem:'Μᾶρκος'},dososi:{gr:'δώσουσι', def:'futuro, 3.ª plural', es:'darán', lem:'δίδωμι'},didontes:{gr:'διδόντες', def:'participio presente, nominativo plural', es:'dando, los que dan', lem:'δίδωμι'},stello:{gr:'στέλλω', def:'presente, 1.ª singular', es:'envío', lem:'στέλλω'},topou:{gr:'τόπου', def:'sustantivo: genitivo singular', es:'lugar', lem:'τόπος'},taute:{gr:'ταύτῃ', def:'demostrativo: dativo singular femenino', es:'a esta, en esta', lem:'οὗτος'},eros1:{gr:'ἔρως', def:'sustantivo', es:'amor, deseo', lem:'ἔρως'},athlon1:{gr:'ἆθλον', def:'sustantivo neutro', es:'premio', lem:'ἆθλον'},kolombias:{gr:'Κολομβίας', def:'nombre propio: genitivo', es:'de Colombia', lem:'Κολομβία'},kolombia1:{gr:'Κολομβίᾳ', def:'nombre propio: dativo', es:'en Colombia', lem:'Κολομβία'}}, exact:{'μεσημβρίας':'mesembrias','μᾶρκος':'markos1','δώσουσι':'dososi','διδόντες':'didontes','στέλλω':'stello','τόπου':'topou','ταύτῃ':'taute','ἔρως':'eros1','ἆθλον':'athlon1','κολομβίας':'kolombias','κολομβίᾳ':'kolombia1'}});
