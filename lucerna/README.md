# Lucerna · latín clásico (Capitulum I)

App instalable (PWA) para aprender latín clásico con el método natural, hermana de Ceiba.
Contenido original inspirado en el método de H. H. Ørberg (*Lingua Latina per se illustrata*), sin reproducir su obra.

- `index.html`: la app (funciona igual en claude.ai y en GitHub Pages).
- `data.js`: el capítulo (episodio, vocabulario, ejercicios, regla, sentencia).
- `audio/` y `audio.js`: voz sintética en pronunciación restituida (espeak-ng + MBROLA la1) y eclesiástica (espeak-ng it).
- `sw.js`, `manifest.webmanifest`, `icons/`: instalación y uso sin conexión.
- `herramientas/`: scripts para regenerar el audio, los íconos y el service worker.

## Instalar en el celular
Cuando GitHub Pages esté activo, la dirección será `https://jorgevillanueva-sketch.github.io/ceiba/lucerna/`.
Android: Chrome › menú ⋮ › Instalar aplicación. iPhone: Safari › Compartir › Agregar a pantalla de inicio.

## Regenerar audio tras editar `data.js`
```
sudo apt-get install espeak-ng mbrola mbrola-la1 ffmpeg
python3 herramientas/audio.py .   # crea audio/ y audio.js
python3 herramientas/sw.py .      # actualiza sw.js
```
