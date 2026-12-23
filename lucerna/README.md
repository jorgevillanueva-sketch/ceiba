# Lucerna · latín clásico

App instalable (PWA) para aprender latín clásico con el método natural, hermana de Ceiba.
Contenido original inspirado en el método de H. H. Ørberg (*Lingua Latina per se illustrata*), sin reproducir su obra.

## El curso
32 capítulos y 4 *Probātiōnēs* (pruebas de nivel), en cuatro niveles (*gradūs*):

| Nivel | Rango | Capítulos | Hilo |
|---|---|---|---|
| I · Fundamenta | aedīlis | I–VIII | La casa de Lucio, fabricante de lámparas, en Emerita Augusta |
| II · Urbs | praetor | IX–XVI | Un tío soldado, el mercado y las fábulas |
| III · Prōvincia | cōnsul | XVII–XXIV | Tito viaja a Tarraco cuando llega Adriano |
| IV · Auctōrēs | cēnsor | XXV–XXXII | Cicerón, Virgilio, Ovidio, Horacio, Séneca, Agustín y Tomás de Aquino en su latín original |

Cada capítulo sigue siete pasos (Lege, Intellege, Invenī, Exercē, Loquere, Repete, Cōgitā).
Las lecturas de autores son textos auténticos de dominio público, a veces abreviados; cada una indica su fuente.

**Rutae transversales** (`rutae.js`): 37 tarjetas que se abren con los capítulos.
- *Iūs*: brocardos y principios del derecho, con la norma colombiana correspondiente (Constitución de 1991, Código Civil, Código General del Proceso, Ley 906 de 2004).
- *Philosophia*: sentencias de los filósofos.
- *Latīnitās Christiāna*: Vulgata, liturgia y tradición.

## Archivos
- `index.html`: la app (funciona igual en claude.ai y en GitHub Pages).
- `data.js`: el motor de datos (fichas, formas, niveles).
- `capitula/`: un archivo por capítulo (`c1.js` … `c32.js`) y por prueba (`p1.js` … `p4.js`).
- `rutae.js`: las tarjetas de las tres rutas.
- `audio/` y `audio.js`: voz sintética en pronunciación restituida (espeak-ng + MBROLA la1) y eclesiástica (espeak-ng it).
- `sw.js`, `manifest.webmanifest`, `icons/`: instalación y uso sin conexión.
- `herramientas/`: scripts para revisar, probar y regenerar el audio, los íconos y el service worker.

## Instalar en el celular
Dirección: `https://jorgevillanueva-sketch.github.io/ceiba/lucerna/`.
Android: Chrome › menú ⋮ › Instalar aplicación. iPhone: Safari › Compartir › Agregar a pantalla de inicio.

## Revisar y probar tras editar un capítulo
```
python3 herramientas/capitula.py .   # enlaza los capítulos en index.html
node herramientas/revisar.js          # cada palabra latina tiene ficha; formatos correctos
node herramientas/prueba.js           # recorre todos los capítulos en un navegador simulado (necesita jsdom)
python3 herramientas/sw.py .          # actualiza sw.js
```

## Audio
Toda la app tiene voz en dos pronunciaciones, restituta (clásica) y eclesiástica, leída por una voz neuronal
femenina (Kokoro-82M, licencia Apache 2.0, voz italiana «Sara»). espeak-ng convierte el latín en fonemas (respeta los macrones y el acento
latino) y Kokoro los lee; para la eclesiástica, `audio.py` ajusta los fonemas según una tabla de pronunciación eclesiástica (romana) que entregó el profesor: e y o abiertas, ex- = «egz», r simple entre vocales, s final tras sonora = z, eu en dos sílabas en medio de palabra.
En las dos pronunciaciones, *ecce* se dice «étche» y la c ante e, i, ae, oe suena «ch» (Cicerō = «Chíchero»; en la clásica es una indicación del profesor, aunque la pronunciación restituida diga «k»). Los macrones se revisaron con los datos libres de Collatinus y el Lewis & Short.
Los clips van en 76 paquetes MP3 (uno por capítulo o prueba, otro para las tarjetas de ruta y otro para los lemas,
en cada pronunciación); `audio.js` dice dónde empieza cada clip. Si falta un clip, el celular lo lee con su voz italiana.
La voz se guarda en el celular al escucharla; en Ajustes hay un botón para descargarla toda.

## Regenerar audio
```
sudo apt-get install espeak-ng ffmpeg
pip install kokoro-onnx soundfile
# kokoro-v1.0.onnx y voices-v1.0.bin: github.com/thewh1teagle/kokoro-onnx/releases (model-files-v1.0)
python3 herramientas/audio.py . CARPETA_DEL_MODELO   # crea audio/ y audio.js (cerca de una hora)
python3 herramientas/sw.py .                          # actualiza sw.js
```
