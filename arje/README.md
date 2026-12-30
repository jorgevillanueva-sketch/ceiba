# Arjé · griego bíblico, de cero a filólogo

App instalable (PWA) para aprender griego koiné del Nuevo Testamento y la Septuaginta con el método natural, con puentes al ático de Platón. Hermana de Saray (inglés) y Lucerna (latín).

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

Cada capítulo se recorre en tres sesiones cortas que se pueden dejar a medias y retomar: Ἄκουε (predicción, historia, comprensión y oído), Εὑρέ (la regla, práctica y palabras) y Λάλει (diálogo, dictado, escritura, sentencia y pregunta para pensar).

## Las cinco secciones
- **Viaje**: la próxima parada, el porqué, el plan y la meta semanal del estudiante, el enigma del día y el mapa real de la ruta.
- **Repaso**: palabras propias y ejercicios fallados, con repaso espaciado (1, 2, 4, 8, 16 y 32 días); los 1.125 lemas que aparecen 10 veces o más en el NT (91,9 % de sus palabras); reto de 90 s, relámpago de oído y duelo en un mismo teléfono.
- **Textos**: 24 lecturas y las tablas de gramática.
- **Cine**: 32 escenas en 3D con subtítulos a elección y un modo para actuar un personaje.
- **Tesoro**: un mosaico por capítulo, la melodía del epitafio de Sícilo que se completa con los aciertos, 8 manuscritos, insignias y cuaderno.

Reglas de motivación: nada al azar, nada que se pierda, sin cadenas de días, sin tabla pública de posiciones y con una pausa propuesta a los 25 minutos.

## Registro de la nota (Google Sheets)
La nota va a la misma hoja de las apps de filosofía, con el código `griego` (`arje` es la app de los presocráticos), para el centro de interés Formación Vital.
- `docente.js` guarda cada avance en una cola del aparato y lo envía por lotes: `POST {app, eventos}` como `text/plain`. Un evento sale de la cola solo cuando la hoja responde `ok: true`; la hoja descarta repetidos por `id`.
- Cuentan: `reto` (`c3-2`, travesía; `r-…`, lectura), `respuesta` (primer intento), `reflexion` (una por capítulo y lectura) y `juego` con ítem `examen` (prueba de 15). `registro` y `tiempo` no suman. Repetir, repasar y jugar no cambian la nota.
- Nota = 1 + 4 × (50 % travesías + 30 % aciertos + 10 % reflexiones + 10 % prueba). Metas por periodo en `config.js` y en la hoja «Notas – Configuración»: deben coincidir.
- Identidad: la del Aula (`aula_sesion`) si existe, sin leer su token; si no, un formulario con apellidos primero. Pide confirmar el aviso de privacidad (Ley 1581 de 2012).
- Solo envía el sitio publicado en github.io. En una vista previa no sale nada; en localhost, solo con `?hoja=`.
- Prueba: `node herramientas/prueba-nota.js [ancho]`, con la hoja simulada. No probar nunca contra la hoja real.

## Fuentes y licencias
- Nuevo Testamento: SBLGNT (© 2010 Society of Biblical Literature y Logos Bible Software, CC BY 4.0).
- Lemas, análisis y frecuencias: MorphGNT (J. Tauber, CC BY-SA 3.0).
- Septuaginta: Swete (1909-1930), dominio público, vía eliranwong/LXX-Swete-1930. No se usa Rahlfs-Hanhart.
- Platón: ed. Burnet, Perseus Digital Library (CC BY-SA 4.0).
- Historia, dibujos, ejercicios, glosas y traducciones: originales de Arjé.

## Archivos
- `index.html`, `estilo.css`, `app.js`: la app. `mapa.js` y `viaje.js`: el mapa (costas de Natural Earth, dominio público), los paisajes y la melodía. `contenido/animo.js`: predicciones y enigmas. `fuentes/`: letras incluidas en la app (licencia OFL).
- `cine/`: three.js (licencia MIT), `kit.js` (piezas), `gente.js` (personajes), `escenas.js` (escenarios y plan de tomas), `cine.js` (cámara, luz y subtítulos) y `cartel/` (una foto por escena).
- `config.js`: la dirección de la hoja, los grados y las metas de la nota. `docente.js`: registro del estudiante, cola de envío, nota estimada y entrada del docente. `docente/guia.html`: guía para el docente.
- `data.js`: alfabeto, capítulo I, personajes y dibujos. `capitulos/`: capítulos II-XXXII (`cN.js`), vocabulario común y `zz-formas.js` (glosa de cada forma de los capítulos, generado por `herramientas/formas.py` desde MorphGNT).
- `lecturas.js`, `lexico.js`: generados por `herramientas/lecturas/` (ver su README). `gramatica.js`: tablas de consulta.
- `audio/` y `audio.js`: unos 5.450 textos en dos pronunciaciones, en paquetes MP3 que se descargan solo al oír o desde Ajustes. Voz neuronal Kokoro-82M (Apache 2.0) guiada por fonemas: `herramientas/fonemas.py` convierte el griego politónico a la erasmiana o a la koiné reconstruida según R. Buth, y `herramientas/voces.py` da a cada personaje su voz.
- `sw.js`, `manifest.webmanifest`, `icons/`, `icon.svg`: instalación y uso sin conexión.

## Instalar en el celular
Dirección: `https://jorgevillanueva-sketch.github.io/ceiba/arje/`.
Android: Chrome › menú ⋮ › Instalar aplicación. iPhone: Safari › Compartir › Agregar a pantalla de inicio.

## Después de editar
```
python3 herramientas/formas.py .                        # glosa las formas de los capítulos
python3 herramientas/lecturas/build_readings.py .
node herramientas/lecturas/lint.js "$PWD"
python3 herramientas/grabar.py . MODELOS WAV 0 1        # graba solo lo que falta (kokoro-onnx, sherpa-onnx)
python3 herramientas/grabar.py . MODELOS WAV 0 1 repasar .5   # intenta mejorar las que el reconocedor no entendió
python3 herramientas/empacar.py . WAV                   # une los clips en audio/ y escribe audio.js
node herramientas/choques.mjs                           # si cambió cine/: debe dar 0
node herramientas/carteles.js http://localhost:8123/arje/
node herramientas/robot.js http://localhost:8123/arje/ 390 dia   # juega el curso entero y falla a propósito
node herramientas/sw.mjs                                # lista de archivos y versión de sw.js
```
Los modelos de voz se bajan de las versiones de GitHub de `thewh1teagle/kokoro-onnx` y `k2-fsa/sherpa-onnx`. Si se graba todo de nuevo, cambiar `PRE` en `empacar.py` y `AUDIO` en `sw.js`.
