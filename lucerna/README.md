# Lucerna · latín clásico

App instalable (PWA) para aprender latín clásico con el método natural, hermana de Ceiba (inglés) y Arjé (griego).
Contenido original inspirado en el método de H. H. Ørberg (*Lingua Latina per se illustrata*), sin reproducir su obra,
sus textos, sus personajes ni sus ilustraciones. La familia de Lucio, alfarero de Emerita Augusta hacia el 120 d. C., es
invención de Lucerna; los datos históricos y las citas antiguas llevan su fuente.

## Contenido

| Gradus | Capítulos | Tema | Lectura auténtica |
|---|---|---|---|
| I · Fundāmenta | I–XII | los casos, el presente, adjetivos, pronombres, números | — |
| II · Urbs | XIII–XXIV | tiempos del pasado y del futuro, pasiva, relativo, comparación, participios | Fedro I 1 |
| III · Prōvincia | XXV–XXXVI | subjuntivo, ut/nē/cum, acusativo con infinitivo, interrogativas indirectas, ablativo absoluto, deponentes, gerundio y gerundivo, condicionales, volō/nōlō/mālō/fīō | César, *Guerra de las Galias* I 1; Apocalipsis 21 (Vulgata) |
| IV · Auctōrēs | XXXVII–XLVIII | textos originales, métrica y retórica | Cicerón, Catulo, Ovidio, Virgilio, Horacio, Séneca, Salustio, *Res gestae*, Tácito, Agustín, Juan 1 (Vulgata), Justiniano |

Los 48 capítulos y las 12 probātiōnēs están completos. Hay además dos lēctiōnēs additae (lecturas añadidas, opcionales):
Fedro I 7 y I 13 (la zorra y la máscara; la zorra y el cuervo), tras el capítulo XXIV, y Cornelio Nepote, *Aníbal* 2, 3-5
(el juramento de Aníbal), tras el XXXVI.

Vocabulario: unas 1.220 palabras en los capítulos (500 al final del Gradus I, 880 del II, 1.100 del III) más 831
*verba frequentiōra* (`verba.js`): los lemas más frecuentes de los autores que no salen en los capítulos, repartidos
entre los capítulos XXI y XLVIII. Al terminar cada capítulo entran en el Lexicon, el repaso espaciado. En total, unas
500 / 900 / 1.400 / 2.050 palabras al final de cada gradus. Las de los capítulos se leen en contexto; las frecuentes se
aprenden sobre todo en el Lexicon, con su glosa y su frecuencia en el corpus.

Cada capítulo sigue el ciclo Lege (lee) · Intellege (comprende) · Invenī (descubre la regla) · Exercē (practica) ·
Loquere (habla) · Repete (repasa) · Cōgitā (reflexiona). Cada cuatro capítulos hay una Probātiō (evaluación con un
texto inédito de 150 a 190 palabras, escrito solo con el vocabulario ya estudiado; se aprueba con 60 %). Las lecturas
auténticas también terminan con Loquere (recitar un verso con el modelo y la propia grabación), Repete y una sententia.

En el paso Repete de cada capítulo narrativo (I–XXIII y XXV–XXXIV) hay una *lēctiō altera*: un texto original de repaso
(de 290 a 800 palabras) escrito solo con el vocabulario ya enseñado. Con ella, cada palabra nueva del capítulo aparece
al menos siete veces en el capítulo, como pide el método de Ørberg (962 de 962 palabras; se comprueba con
`node herramientas/alterae/repete.js .`).

Herramientas: Lexicon (repaso espaciado de Leitner), Certāmen (90 segundos, también por equipos con proyector),
Grammatica (27 secciones de consulta, de la pronunciación a la métrica), Viae (52 tarjetas en las rutas Rādīcēs, Iūs, Philosophia y
Latīnitās Christiāna) y Tabulārium (insignias, cuaderno y notas de las probātiōnēs).

## Privacidad (Ley 1581 de 2012)

El progreso se guarda en el navegador del dispositivo (localStorage). Lucerna no envía nada a ningún servidor, salvo
que el estudiante se una al curso de su profesor (seguimiento docente, abajo): entonces se envían a una hoja de Google
de la cuenta del docente su nombre con la inicial del apellido, su curso y sus resultados, con aviso y consentimiento
previos (Ley 1581 de 2012). En Ajustes puede salir del curso y pedir que se borren sus datos de la hoja; el botón
«Reiniciar» borra el progreso del dispositivo.

## Archivos

- `index.html` (generado desde `index.template.html`): la página y los estilos.
- `morph.js`: generador de la morfología latina; a partir del enunciado del diccionario (amō, -āre, -āvī, -ātum)
  produce todas las formas con su análisis en español, para que cada palabra de los textos se pueda tocar.
- `data.js`: personajes, dibujos y el Capítulo I. `capitula/`: los demás capítulos (`c00-communia.js` es el
  vocabulario común: pronombres, preposiciones, números y verbos frecuentes).
- `probationes.js`, `grammatica.js`, `rutae.js`: evaluaciones, gramática de consulta y rutas.
- `lectiones.js` y `lexicon.js` (generados por `herramientas/lectiones/hacer.py`): las 15 lecturas auténticas con el
  análisis de cada palabra, y el léxico de frecuencias (glosas en español de unos 3700 lemas).
- `additae.js`: las lecturas añadidas (opcionales). `verba.js`: el vocabulario de frecuencia por capítulo.
- `alterae.js` (generado por `herramientas/alterae/hacer.py` desde `herramientas/alterae/cNN.txt`): las lēctiōnēs alterae.
- `app.js`: el motor (lecciones, audio, Lexicon, Certāmen, Tabulārium, ajustes).
- `config.js`, `docente.js`, `docente/Code.gs` y `docente/guia.html`: seguimiento docente con Google Sheets.
- `audio/` y `audio.js`: voz sintética en paquetes MP3 (uno por capítulo y pronunciación).
- `sw.js`, `manifest.webmanifest`, `icons/`: instalación y uso sin conexión.

## Herramientas para quien mantenga la app

```
python3 herramientas/build.py .     # arma index.html con todos los scripts
node herramientas/lint.js .          # revisa que cada palabra latina se reconozca y que no falten dibujos ni reglas
sudo apt-get install espeak-ng mbrola mbrola-la1 ffmpeg
python3 herramientas/audio.py .     # regenera audio/ y audio.js (restituida: MBROLA la1; eclesiástica: espeak-ng it)
python3 herramientas/alterae/hacer.py .   # regenera alterae.js desde herramientas/alterae/cNN.txt
node herramientas/alterae/repete.js .     # comprueba las 7 apariciones y que no haya palabras aún no enseñadas
python3 herramientas/sw.py .        # actualiza sw.js
python3 herramientas/lectiones/hacer.py           # regenera lectiones.js y lexicon.js
python3 herramientas/lectiones/hacer.py --faltan  # lista los lemas de las lecturas que no tienen glosa
```

## Instalar en el celular

Dirección (GitHub Pages): `https://jorgevillanueva-sketch.github.io/ceiba/lucerna/`.
Android: Chrome › menú ⋮ › Instalar aplicación. iPhone: Safari › Compartir › Agregar a pantalla de inicio.

## Fuentes

- Gramática: J. H. Allen y J. B. Greenough, *New Latin Grammar* (1903, dominio público); W. S. Allen, *Vox Latina* (pronunciación).
- Lecturas auténticas: análisis morfológico del *Latin Dependency Treebank* 2.1 (Perseus Digital Library, CC BY-SA 3.0;
  Fedro, Cicerón, Ovidio, Virgilio, Salustio, *Res gestae*, Tácito, Apocalipsis) o análisis propio sobre
  ediciones de dominio público (César I 1, Catulo, Horacio, Séneca, Agustín, Juan, Justiniano). Traducciones, notas y
  escansiones: originales de Lucerna. Cada lectura indica su edición y licencia.
- Citas latinas: indicadas en cada sentencia con autor, obra y pasaje.
- Referencia orientativa: *Standards for Classical Language Learning* (ACL/SCS, 2017).

## Guía breve para el docente

- **Ritmo sugerido**: un capítulo por semana (unas tres sesiones de 50 minutos) da el curso completo en dos años
  escolares; en una electiva intensiva, dos capítulos por semana. Cada Gradus cierra con una lectura auténtica.
- **Modo docente**: en Ajustes, «Modo docente: abrir todos los capítulos» desbloquea todo para proyectar en clase.
- **Certāmen por equipos**: se proyecta y cada equipo responde por turnos; sirve de repaso al inicio de la clase.
- **Cōgitā**: las preguntas finales (filosofía, derecho colombiano, etimología) están pensadas para debate o escritura
  en el cuaderno; las respuestas quedan solo en el dispositivo del estudiante.
- **Evaluación**: las probātiōnēs (cada 4 capítulos) usan un texto nuevo y se aprueban con 60 %. Con el seguimiento
  docente las notas llegan solas a la hoja; sin él, el docente puede pedir una captura del Tabulārium.
- **Seguimiento docente** (como en Ceiba): el docente copia `docente/Code.gs` en una hoja de Google (Extensiones ›
  Apps Script), cambia la clave de la línea 12, la publica como aplicación web y pega la dirección /exec en `config.js`
  (`hoja`) o la comparte con el enlace `?hoja=`. Los estudiantes se unen desde Ajustes (alias, curso y aviso de la Ley
  1581). El panel (botón «Panel docente» o `#docente`) muestra capítulos, aciertos, notas de las probātiōnēs, quién
  necesita ayuda y lo que más le cuesta a cada uno, y exporta CSV. Paso a paso en `docente/guia.html`.
- **Pronunciación**: restituida (clásica) por defecto; la eclesiástica se elige en Ajustes, útil para la Vulgata y Agustín.
