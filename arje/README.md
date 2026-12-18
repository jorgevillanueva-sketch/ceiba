# Arjé · griego bíblico, de cero a filólogo

App instalable (PWA) para aprender griego koiné del Nuevo Testamento y la Septuaginta con el método natural, con puentes al ático de Platón. Hermana de Ceiba (inglés) y Lucerna (latín).

## Recorrido: 4 grados, 32 capítulos, 24 lecturas auténticas
| Etapa | Contenido | Lectura auténtica al cerrar el capítulo | Rango |
|---|---|---|---|
| Πρόθυρον | El alfabeto desde cero: 24 letras, falsos amigos, el acróstico ΙΧΘΥΣ | | μαθητής |
| Βαθμὸς Α´ (I-VIII) | Corinto, ~51 d. C.: «ser» y artículo; presente y acusativo; casos y preposiciones; pronombres, contractos y adjetivos; 3.ª declinación y números; imperfecto y aoristo; voz media, infinitivo e imperativo; futuro y participio | (cada capítulo cierra con una cita del NT, la LXX o Platón) | ἀναγνώστης (VIII) |
| Βαθμὸς Β´ (IX-XVI) | Éfeso, Apolo, la oración; Onésimo, Lidia en Filipos, Eutico en Tróade: aoristo 2.º, pasiva en -θη-, imperativo, ordinales y tiempo, perfecto y οἶδα, reflexivos y τις/τίς, participio y genitivo absoluto, aoristo pasivo y relativos | Juan 1, Marcos 1, Padrenuestro, Génesis 1 (LXX), 1 Juan 4, Lucas 15, Marcos 4, Hechos 16 | γραμματεύς (XVI) |
| Βαθμὸς Γ´ (XVII-XXIV) | Atenas, Mileto, Cesarea, Jerusalén: infinitivo y acusativo + infinitivo, subjuntivo, sustantivación y futuro pasivo, infinitivo articular y aspecto, preposición + infinitivo y ὃς ἄν, poesía de la LXX y semitismos, estilo indirecto, perfecto medio-pasivo y pluscuamperfecto, vocabulario jurídico (inscripción del Templo, Lisias, Festo, artículos 12, 13, 29 y 31 de la Constitución de 1991) | Hechos 17, 1 Corintios 13, Mateo 5, Filipenses 2, Gálatas 3, Salmo 22 (LXX), Hechos 22, Hechos 25 | διδάσκαλος (XXIV) |
| Βαθμὸς Δ´ (XXV-XXXII) | Alejandría, el naufragio, Malta, Roma: verbos en -μι (δίδωμι, τίθημι, ἵστημι, ἀφίημι), crítica textual, el período literario, comparativos, condicionales, sintaxis de los casos, optativo, dual y ático, repaso del verbo completo | Éxodo 3 (LXX), Isaías 53 (LXX), Lucas 1,1-4, Hebreos 1, Romanos 8, 1 Corintios 15, Platón (Apología 21d y 38a), Hechos 28 | φιλόλογος (XXXII + las 24 lecturas) |

Cada capítulo sigue el ciclo Ἀνάγνωθι (historia ilustrada con audio), Σύνες (comprensión), Εὑρέ (la regla se descubre), Γύμναζε (huecos, parejas, ordenar), Λάλει (diálogo), Μνημόνευε (sentencia auténtica) y Φρόνει (pregunta para pensar, que va al cuaderno). Las lecturas se abren al terminar su capítulo.

Cada lectura: texto con todas las palabras tocables (lema, glosa, análisis completo, frecuencia en el NT), «lupa» filológica, ejercicios generados (vocabulario, análisis, orden, traducción), pregunta Φρόνει que se guarda en el cuaderno, y autoevaluación.

Herramientas: **Λεξιλόγιον** (repaso espaciado de Leitner sobre los 1.125 lemas que aparecen 10 veces o más en el NT, el 91,9 % de sus palabras; los 309 primeros cubren el 79,8 %), **Ἀγών** (análisis contrarreloj de 90 s), **Γραμματική** (13 secciones de tablas de consulta), **Θησαυρός** (8 manuscritos reales que se desbloquean, 19 insignias y el cuaderno). En Ajustes, el «modo docente» abre todo.

## Seguimiento docente (Google Sheets)
El mismo sistema de Ceiba y Lucerna, en una hoja aparte. El docente crea su hoja con `docente/Code.gs` siguiendo `docente/guia.html` (unos 10 minutos) y pone la dirección `/exec` en `config.js`, o comparte el enlace de invitación del panel.
- El estudiante se une en Ajustes › Mi curso con su nombre y la inicial del apellido, su curso y la autorización de la Ley 1581 de 2012; puede salir y borrar sus datos cuando quiera.
- Al terminar cada capítulo, lectura, Λεξιλόγιον o Ἀγών se envía una línea: aciertos al primer intento, minutos, «Ya puedo…» y los pasos con errores. Sin internet queda en cola. No se envían grabaciones ni el cuaderno.
- Panel docente (Ajustes › Soy docente, o `#docente`): capítulos (de 32), lecturas (de 24), rango, aciertos, alerta ⚑, historial por estudiante, lo que más le cuesta al curso, aviso en la pantalla de inicio, cursos y CSV.
- Sin hoja configurada, Arjé funciona igual y no envía nada.

## Fuentes y licencias
- Nuevo Testamento: SBLGNT (© 2010 Society of Biblical Literature y Logos Bible Software, CC BY 4.0).
- Lemas, análisis y frecuencias: MorphGNT (J. Tauber, CC BY-SA 3.0).
- Septuaginta: Swete (1909-1930), dominio público, vía eliranwong/LXX-Swete-1930. No se usa Rahlfs-Hanhart.
- Platón: ed. Burnet, Perseus Digital Library (CC BY-SA 4.0).
- Historia, dibujos, ejercicios, glosas y traducciones: originales de Arjé.

## Archivos
- `index.html`: la app (funciona igual en claude.ai y en GitHub Pages).
- `config.js`: la dirección de la hoja del docente y los cursos. `docente.js`: registro, envío y panel. `docente/`: código de la hoja y guía.
- `data.js`: alfabeto, capítulo I, personajes y dibujos. `capitulos/`: capítulos II-XXXII (`cN.js`), vocabulario común y `zz-formas.js` (glosa de cada forma de los capítulos, generado por `herramientas/formas.py` desde MorphGNT).
- `lecturas.js`, `lexico.js`: generados por `herramientas/lecturas/` (ver su README). `gramatica.js`: tablas de consulta.
- `audio/` y `audio.js`: 5.397 textos en dos pronunciaciones, empaquetados en 116 MP3 (uno por capítulo, lectura o lista de lemas; unos 57 MB, que se descargan solo al oír o desde Ajustes). Cada personaje tiene su voz (tono y timbre propios). Erasmiana con espeak-ng `grc`; koiné reconstruida según R. Buth con conversor propio + espeak-ng `el`.
- `sw.js`, `manifest.webmanifest`, `icons/`, `icon.svg`: instalación y uso sin conexión.

## Instalar en el celular
Cuando GitHub Pages esté activo, la dirección será `https://jorgevillanueva-sketch.github.io/ceiba/arje/`.
Android: Chrome › menú ⋮ › Instalar aplicación. iPhone: Safari › Compartir › Agregar a pantalla de inicio.

## Regenerar tras editar `data.js`
```
sudo apt-get install espeak-ng ffmpeg
python3 herramientas/formas.py .  # glosa las formas de los capítulos
python3 herramientas/lecturas/build_readings.py .
node herramientas/lecturas/lint.js .
python3 herramientas/audio.py .   # crea los paquetes de audio/ y audio.js
python3 herramientas/sw.py .      # actualiza sw.js
```
Ver la conversión koiné sin generar audio: `python3 herramientas/audio.py . --ver`.
