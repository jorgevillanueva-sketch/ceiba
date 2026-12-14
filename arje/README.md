# Arjé · griego bíblico (Πρόθυρον + Capítulo I)

App instalable (PWA) para aprender griego koiné del Nuevo Testamento y la Septuaginta con el método natural, hermana de Ceiba (inglés) y Lucerna (latín).
Historia, dibujos y ejercicios originales. Citas auténticas: Juan 1,1 del SBLGNT (CC BY 4.0) y Génesis 1,1 de la Septuaginta de Swete (dominio público).
Frecuencias del vocabulario: MorphGNT SBLGNT (CC BY-SA 3.0).

- `index.html`: la app (funciona igual en claude.ai y en GitHub Pages).
- `data.js`: alfabeto, episodio «Ἐν Κορίνθῳ», vocabulario con frecuencias del NT, ejercicios, regla, texto auténtico.
- `audio/` y `audio.js`: voz sintética en pronunciación erasmiana (espeak-ng `grc`) y koiné reconstruida según R. Buth (conversor propio + espeak-ng `el`).
- `sw.js`, `manifest.webmanifest`, `icons/`, `icon.svg`: instalación y uso sin conexión.
- `herramientas/`: scripts para regenerar audio, íconos y service worker.

## Instalar en el celular
Cuando GitHub Pages esté activo, la dirección será `https://jorgevillanueva-sketch.github.io/ceiba/arje/`.
Android: Chrome › menú ⋮ › Instalar aplicación. iPhone: Safari › Compartir › Agregar a pantalla de inicio.

## Regenerar tras editar `data.js`
```
sudo apt-get install espeak-ng ffmpeg
python3 herramientas/audio.py .   # crea audio/ y audio.js (solo genera lo que falta)
python3 herramientas/sw.py .      # actualiza sw.js
```
Ver la conversión koiné sin generar audio: `python3 herramientas/audio.py . --ver`.
