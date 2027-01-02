# Saray · Inglés de A1 a C1

App web instalable (PWA) para aprender inglés desde principiante (A1) hasta usuario competente (C1),
alineada con el MCER y con la Guía 22 del MEN (meta B1 al terminar grado 11). Se instala desde el
navegador en Android, iPhone, Linux, Windows y Mac, sin tiendas, y funciona sin internet.

**Curso:** 5 niveles × 5 unidades (25 unidades), prueba de ubicación, un reto por nivel con 15 preguntas
sorteadas de un banco de 25 (insignia con 70 %) y un simulacro de 31 preguntas tipo Saber 11. Cada unidad tiene
tres vuelos cortos: escuchar y descubrir, practicar y pronunciar, hablar y escribir. Lo aprendido pasa al Riego
(repaso espaciado a 1, 3, 7, 16, 35 y 90 días) y cada unidad completa trae un ave de Colombia al árbol.

| Nivel | Unidades | Formato de práctica | Historia |
|---|---|---|---|
| A1 | to be, familia, rutinas, la ciudad, presente continuo y can | Saber 11 (partes 1 a 3) | Valentina, Tomás y Ama |
| A2 | pasado, mercado, comparativos, planes, normas de tránsito | A2 Key | Pereira y viajes por Colombia |
| B1 | experiencias, futuro, relatos, condicionales, voz pasiva | B1 Preliminary | Sam en el Eje Cafetero |
| B2 | used to, presente perfecto continuo, estilo indirecto, deducción, tercer condicional | B2 First | Intercambio en Toronto |
| C1 | inversión, condicionales mixtos, pasiva de reporte, concesión, mediación | C1 Advanced | Universidad y pódcast |

**Biblioteca:** 122 temas de vocabulario (unas 2.500 palabras distintas con las de las unidades), 36 lecciones de gramática,
27 lecturas originales con audio y los 25 episodios actuados en 3D.

**Motivación:** porqué y plan elegidos por el estudiante, meta semanal en lugar de cadena diaria, enigma del día,
Relámpago, duelo y equipo en un celular, reto por enlace, cápsula de voz y predicciones antes de cada episodio.
Sin premios al azar, sin castigos por faltar y sin tablas públicas.

Saray es la nueva versión de Ceiba: conserva el enlace, el QR y el avance guardado (la clave interna sigue siendo `ceiba`).

## Archivos

- `index.html`, `estilo.css` y `app.js`: la app (diseño, motor, pantallas y panel docente). `dibujos.js`: aves, ceiba y Quindi en SVG.
- `fuentes/`: Bricolage Grotesque y Atkinson Hyperlegible (licencia SIL OFL), incluidas para no depender de internet.
- `data.js`: registro del curso (niveles, personajes, notas metodológicas y secuencia de cada unidad).
- `contenido/a1.js` … `contenido/c1.js`: las unidades de cada nivel. `contenido/pruebas.js`: ubicación y retos.
- `contenido/taller-*.js`: palabras, escucha global, descubrimiento, pronunciación y escritura de cada unidad.
  `contenido/aves.js`: el álbum. `contenido/errores.js`: errores típicos de hispanohablantes. `contenido/saber.js`: simulacro.
- `contenido/vocab-*.js`, `gramatica-*.js`, `lecturas-*.js`: la Biblioteca. Las fichas se numeran por orden: agrega temas nuevos solo al final.
- `contenido/enigmas.js`: enigmas y predicciones. `animo.js`: todo lo que invita a volver.
- `cine/`: el cine en 3D. `cine.js` (cámara, controles y subtítulos), `escenas.js` (escenarios), `gente.js` (personajes),
  `kit.js` (piezas), `fotos/` (carteles) y three.js (licencia MIT). Se carga solo al abrir una escena.
- `audio/`: voces integradas (un MP3 por frase; el nombre es la huella de voz + velocidad + texto).
- `registro.js`: registro de notas. Envía cada avance a la hoja de las apps de filosofía (mismo formato de eventos y misma clave)
  y dibuja el Panel del profe. En localhost no envía nada a la hoja real.
- `config.js`: **el único archivo que se edita** (dirección del registro de notas, centro de interés, cursos y, para
  demostraciones, `abrirTodo: true` para abrir todas las unidades).
  Para revisar el curso solo en tu celular, sin cambiar nada para los estudiantes: Ajustes > **Modo docente** > «Todo abierto».
- `docente/guia.html`: guía para el docente. `docente/Code.gs`: seguimiento propio anterior; ya no se usa si `registro` tiene dirección.
- `sw.js` y `manifest.webmanifest`: lo que hace que la app se instale y abra sin conexión.
- `lib/qrcode.js`: generador de QR (Kazuhiko Arase, licencia MIT).
- `lucerna/` (latín) y `arje/` (griego) son cursos independientes que viven en este mismo repositorio.

## Herramientas para quien mantenga la app

```
node herramientas/revisar.js .         # revisa respuestas, audios, palabras clave, misiones y fichas sin abrir el navegador
node herramientas/prueba.js . 390 claro   # robot: juega los 75 vuelos, los retos, el simulacro y el uso sin internet (1366 noche para computador)
node herramientas/prueba-extra.js . 390 claro animo   # y v, g, l o cine: Biblioteca, juegos y cine en 3D
node herramientas/prueba-registro.js . RUTA/A/Code.gs 390 claro   # notas, de punta a punta, con el Code.gs de filosofía en una hoja simulada
node herramientas/choques.mjs             # cine: mide si brazos, cuerpos o pies atraviesan muebles, objetos o personas (debe dar 0)
pip install kokoro-onnx soundfile       # además: ffmpeg y node
# kokoro-v1.0.onnx y voices-v1.0.bin: github.com/thewh1teagle/kokoro-onnx/releases (model-files-v1.0)
python3 herramientas/audio.py . CARPETA_DEL_MODELO   # crea los MP3 que falten y borra los que ya no se usan
```

## Voz

Todo el audio integrado está grabado con voces neuronales naturales (Kokoro-82M, licencia Apache 2.0): la narradora
con la voz femenina «Heart» y cada personaje con su propia voz (campo `kokoro` de `CAST` en `data.js`). Funciona sin
internet y la app lo usa primero; la voz del celular queda como respaldo o si el estudiante la elige en Ajustes.
Si se vuelve a grabar todo con otra voz, hay que cambiar `VOZ` en `data.js` y el nombre de la caja de audio en `sw.js`,
para que los celulares no sigan usando los audios viejos que tenían guardados.

## Para agregar o corregir contenido

Cada unidad es un bloque `C.unit({...})` en el archivo de su nivel, más su `C.extra(...)` en `taller-*.js`. Tras cambiar una frase que se
escucha, hay que generar su audio nuevo con `herramientas/audio.py`; si falta, la app usa la voz del equipo.

Contenido original escrito para este proyecto, sin datos de estudiantes. Las tareas siguen el formato de
los exámenes Cambridge English y del Icfes; Saray no está afiliada a Cambridge, al Icfes ni al Ministerio de Educación Nacional.

## Aviso antes de salir

`salir.js` (la misma copia en la raíz, `lucerna/` y `arje/`) hace que «Atrás» no cierre la app de golpe: cierra la ventanita abierta, pregunta antes de dejar una actividad, vuelve al inicio desde otra sección y, en el inicio, pregunta «¿Quieres salir?». Los botones de cada app van en su etiqueta `<script>` de `index.html`. Si se cambia, copiarlo en las tres carpetas y actualizar los `sw.js`. Prueba: `node herramientas/prueba-salir.js`.
