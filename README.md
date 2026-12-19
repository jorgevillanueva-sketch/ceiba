# Ceiba · Inglés de A1 a C1

App web instalable (PWA) para aprender inglés desde principiante (A1) hasta usuario competente (C1),
alineada con el MCER y con la Guía 22 del MEN (meta B1 al terminar grado 11). Se instala desde el
navegador en Android y iPhone, sin tiendas, y funciona sin internet.

**Curso:** 5 niveles × 5 unidades (25 unidades de unos 15 minutos), prueba de ubicación de 20 preguntas
y un reto de nivel de 15 preguntas por nivel (insignia con 70 %). Cada unidad: Escucha → Descubre →
Practica → Habla (misión oral) → Repasa → Reflexiona (Can Do).

| Nivel | Unidades | Formato de práctica | Historia |
|---|---|---|---|
| A1 | to be, familia, rutinas, la ciudad, presente continuo y can | Saber 11 (partes 1 a 3) | Valentina, Tomás y Ama |
| A2 | pasado, mercado, comparativos, planes, normas de tránsito | A2 Key | Pereira y viajes por Colombia |
| B1 | experiencias, futuro, relatos, condicionales, voz pasiva | B1 Preliminary | Sam en el Eje Cafetero |
| B2 | used to, presente perfecto continuo, estilo indirecto, deducción, tercer condicional | B2 First | Intercambio en Toronto |
| C1 | inversión, condicionales mixtos, pasiva de reporte, concesión, mediación | C1 Advanced | Universidad y pódcast |

## Archivos

- `index.html`: la app (motor, pantallas y panel docente).
- `data.js`: registro del curso (niveles, personajes, notas metodológicas y secuencia de cada unidad).
- `contenido/a1.js` … `contenido/c1.js`: las unidades de cada nivel. `contenido/pruebas.js`: ubicación y retos.
- `audio/`: voces integradas (un MP3 por frase; el nombre es la huella de voz + velocidad + texto).
- `config.js`: **el único archivo que se edita** (dirección de la hoja de Google, cursos y, para
  demostraciones, `abrirTodo: true` para abrir todas las unidades).
- `docente/guia.html`: guía para el docente. `docente/Code.gs`: código para Google Sheets.
- `sw.js` y `manifest.webmanifest`: lo que hace que la app se instale y abra sin conexión.
- `lib/qrcode.js`: generador de QR (Kazuhiko Arase, licencia MIT).
- `lucerna/` (latín) y `arje/` (griego) son cursos independientes que viven en este mismo repositorio.

## Herramientas para quien mantenga la app

```
node herramientas/revisar.js .         # revisa respuestas, audios, palabras clave, misiones y fichas sin abrir el navegador
node herramientas/prueba.js movil      # robot: recorre las 25 unidades, la ubicación y los retos (también: pc)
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

Cada unidad es un bloque `C.unit({...})` en el archivo de su nivel. Tras cambiar una frase que se
escucha, hay que generar su audio nuevo con `herramientas/audio.py`; si falta, la app usa la voz del equipo.

Contenido original escrito para este proyecto, sin datos de estudiantes. Las tareas siguen el formato de
los exámenes Cambridge English; Ceiba no está afiliada a Cambridge ni al Ministerio de Educación Nacional.
