# Lucerna · latín clásico

App instalable (PWA) para aprender latín clásico con el método natural, hermana de Saray.
Contenido original inspirado en el método de H. H. Ørberg (*Lingua Latina per se illustrata*), sin reproducir su obra.

## El curso
32 capítulos y 4 *Probātiōnēs* (pruebas de nivel), en cuatro niveles (*gradūs*):

| Nivel | Rango | Capítulos | Hilo |
|---|---|---|---|
| I · Fundamenta | aedīlis | I–VIII | La casa de Lucio, fabricante de lámparas, en Emerita Augusta |
| II · Urbs | praetor | IX–XVI | Un tío soldado, el mercado y las fábulas |
| III · Prōvincia | cōnsul | XVII–XXIV | Tito viaja a Tarraco cuando llega Adriano |
| IV · Auctōrēs | cēnsor | XXV–XXXII | Cicerón, Virgilio, Ovidio, Horacio, Séneca, Agustín y Tomás de Aquino |

Cada capítulo tiene tres tramos cortos: *Lege* (leer y oír la historia), *Exercē* (descubrir la regla y practicar) y *Loquere* (otra lectura, dictado, conversación, escritura y reflexión). Los errores vuelven al final del tramo.
Las lecturas de autores son textos auténticos de dominio público, a veces abreviados; cada una indica su fuente.

**Rutae transversales** (`rutae.js`): 37 tarjetas que se abren con los capítulos.
- *Iūs*: brocardos y principios del derecho, con la norma colombiana correspondiente (Constitución de 1991, Código Civil, Código General del Proceso, Ley 906 de 2004).
- *Philosophia*: sentencias de los filósofos.
- *Latīnitās Christiāna*: Vulgata, liturgia y tradición.

## Archivos
- `index.html`, `estilo.css`, `app.js`: la app. `app.js` lleva las cinco pantallas (Via, Verba, Lūdī, Bibliothēca, Ego), los tramos, los juegos y el avance (`lucerna-v2` en el almacenamiento del celular: no cambiar esa clave).
- `data.js`: el motor de datos (fichas, formas, niveles).
- `capitula/`: un archivo por capítulo (`c1.js` … `c32.js`) y por prueba (`p1.js` … `p4.js`).
- `plus.js`: palabras previas, segunda lectura y conversación de cada capítulo. `scribe.js`: ejercicios de escritura. `verba.js`: vocabulario por temas. `aenigmata.js`: enigmas del día.
- `bibliotheca.js`: once textos de autores, palabra por palabra. Se genera con `herramientas/bibliotheca/hacer.js`; no se edita a mano.
- `rutae.js`: las tarjetas de las tres rutas.
- `notae.js`: registro del estudiante, envío de cada avance a la hoja de notas y panel del profe (`#docente`).
- `paisajes.js`: paisajes de la ruta y dibujo de los mosaicos.
- `cine/`: las 36 escenas en 3D (three.js, licencia MIT). `kit.js` piezas, `gente.js` personajes y gestos, `escenas.js` lugares y reparto, `cine.js` cámara y subtítulos, `carteles/` imágenes de la cartelera.
- `audio/` y `audio.js`: voz sintética en las dos pronunciaciones.
- `fontes/`: letras Alegreya, Alegreya Sans y Cinzel (licencia OFL).
- `sw.js`, `manifest.webmanifest`, `icons/`: instalación y uso sin conexión.
- `herramientas/`: scripts para revisar, probar y regenerar.

## Notas
El estudiante que se registra (apellidos y nombres, grado, grupo y autorización) envía cada avance a la misma hoja de Google de las apps de filosofía, por el cartero del repo PRESOCRATICOS (`apps-script/Code.gs`), con el código de app `lucerna`. La hoja crea sola las pestañas «LUCERNA – Eventos», «– Resumen» y «– Notas» y calcula la nota de 1,0 a 5,0 según «Notas – Configuración». La nota va aparte de Filosofía, en el centro de interés Formación Vital.

| tipo | item | cuenta para la nota |
|---|---|---|
| `reto` | tramo terminado por primera vez: `c1-1` … `c32-3`, `p1-1` … `p4-1` (100; 25 por gradus) | estaciones |
| `respuesta` | capítulo; solo el primer intento de cada pregunta | aciertos |
| `reflexion` | capítulo o `biblio-…`, desde 20 letras | reflexiones |
| `juego` | `examen`, con el porcentaje de la Probātiō | examen |
| `repaso`, `escritura`, `tiempo`, `registro`, `perfil` | | no suman |

En «Notas – Configuración» la fila de lucerna lleva 25 estaciones (un gradus por periodo), examen `examen`, 8 reflexiones y pesos 50/30/10/10. Las fechas salen de los periodos que el profe escribe en los Ajustes del modo clase; sin ellas cuenta todo lo hecho.

Sin internet los registros esperan en el aparato y se borran de la cola solo cuando la hoja confirma. Quien no se registra no envía nada. Solo el sitio publicado envía: las pruebas y vistas previas no pueden tocar la hoja real.

## Instalar en el celular
Dirección: `https://jorgevillanueva-sketch.github.io/ceiba/lucerna/`.
Android: Chrome › menú ⋮ › Instalar aplicación. iPhone: Safari › Compartir › Agregar a pantalla de inicio.

## Revisar y probar tras un cambio
Desde la carpeta `lucerna/`, con un servidor local en la raíz del repo (`python3 -m http.server 8123`):
```
node herramientas/revisar.js                 # contenido completo, fichas, audio y lista de archivos
node herramientas/prueba.js 390 dia          # un robot juega la app entera (también 320 y 1366, nox); 1/4 … 4/4 la reparte
node herramientas/choques.mjs                # cine: nadie atraviesa muebles, ropa ni a otra persona (debe dar 0)
node herramientas/carteles.js                # cine: rehace los carteles si cambió el aspecto
node herramientas/prueba-notas.js RUTA/Code.gs  # notas de punta a punta, con la hoja simulada
python3 herramientas/sw.py .                 # actualiza sw.js: siempre lo último
```

## Audio
Toda la app tiene voz en dos pronunciaciones, restituta (clásica) y eclesiástica, leída por una voz neuronal
femenina (Kokoro-82M, licencia Apache 2.0, voz italiana «Sara»). espeak-ng convierte el latín en fonemas (respeta los macrones y el acento
latino) y Kokoro los lee; para la eclesiástica, `audio.py` ajusta los fonemas según una tabla de pronunciación eclesiástica (romana) que entregó el profesor: e y o abiertas, ex- = «egz», r simple entre vocales, s final tras sonora = z, eu en dos sílabas en medio de palabra.
En las dos pronunciaciones, *ecce* se dice «étche» y la c ante e, i, ae, oe suena «ch» (Cicerō = «Chíchero»; en la clásica es una indicación del profesor, aunque la pronunciación restituida diga «k»). Los macrones se revisaron con los datos libres de Collatinus y el Lewis & Short.
Los personajes hombres adultos tienen además una voz masculina (Kokoro «Nicola») en las historias y conversaciones; en Ajustes se puede dejar solo la femenina.
Los clips van en paquetes MP3; `audio.js` dice dónde empieza cada uno. Si falta un clip, el celular lo lee con su voz italiana, si la tiene.
La voz se guarda en el celular al escucharla; en Ajustes hay un botón para descargarla toda.

## Regenerar audio
```
sudo apt-get install espeak-ng ffmpeg
pip install kokoro-onnx soundfile
# kokoro-v1.0.onnx y voices-v1.0.bin: github.com/thewh1teagle/kokoro-onnx/releases (model-files-v1.0)
python3 herramientas/audio.py . CARPETA_DEL_MODELO   # lo graba todo (más de una hora)
python3 herramientas/audio.py . CARPETA_DEL_MODELO --nova   # solo lo que falte
python3 herramientas/sw.py .                          # actualiza sw.js
```
