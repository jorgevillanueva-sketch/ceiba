# Lucerna · latín clásico

App instalable (PWA) para aprender latín clásico con el método natural, hermana de Ceiba (inglés) y Arjé (griego).
Contenido original inspirado en el método de H. H. Ørberg (*Lingua Latina per se illustrata*), sin reproducir su obra,
sus textos, sus personajes ni sus ilustraciones. La familia de Lucio, alfarero de Emerita Augusta hacia el 120 d. C., es
invención de Lucerna; los datos históricos y las citas antiguas llevan su fuente.

## Contenido

| Gradus | Capítulos | Tema | Estado |
|---|---|---|---|
| I · Fundāmenta | I–XII | los casos, el presente, adjetivos, pronombres, números | completo |
| II · Urbs | XIII–XXIV | tiempos del pasado y del futuro, pasiva, participios; Fedro | en preparación |
| III · Prōvincia | XXV–XXXVI | subjuntivo, estilo indirecto, deponentes; César y la Vulgata | en preparación |
| IV · Auctōrēs | XXXVII–XLVIII | textos auténticos, métrica y retórica | en preparación |

Cada capítulo sigue el ciclo Lege (lee) · Intellege (comprende) · Invenī (descubre la regla) · Exercē (practica) ·
Loquere (habla) · Repete (repasa) · Cōgitā (reflexiona). Cada cuatro capítulos hay una Probātiō (evaluación con un
texto inédito; se aprueba con 60 %).

Herramientas: Lexicon (repaso espaciado de Leitner), Certāmen (90 segundos, también por equipos con proyector),
Grammatica (28 secciones de consulta, de la pronunciación a la métrica), Viae (rutas Rādīcēs, Iūs, Philosophia y
Latīnitās Christiāna) y Tabulārium (insignias, cuaderno y notas de las probātiōnēs).

## Privacidad (Ley 1581 de 2012)

Lucerna no pide nombre, correo ni ningún dato personal, y no envía nada a ningún servidor: el progreso se guarda
solo en el navegador del dispositivo (localStorage). Borrar los datos del navegador o el botón «Reiniciar» de Ajustes
lo elimina.

## Archivos

- `index.html` (generado desde `index.template.html`): la página y los estilos.
- `morph.js`: generador de la morfología latina; a partir del enunciado del diccionario (amō, -āre, -āvī, -ātum)
  produce todas las formas con su análisis en español, para que cada palabra de los textos se pueda tocar.
- `data.js`: personajes, dibujos y el Capítulo I. `capitula/`: los demás capítulos (`c00-communia.js` es el
  vocabulario común: pronombres, preposiciones, números y verbos frecuentes).
- `probationes.js`, `grammatica.js`, `rutae.js`: evaluaciones, gramática de consulta y rutas.
- `app.js`: el motor (lecciones, audio, Lexicon, Certāmen, Tabulārium, ajustes).
- `audio/` y `audio.js`: voz sintética en paquetes MP3 (uno por capítulo y pronunciación).
- `sw.js`, `manifest.webmanifest`, `icons/`: instalación y uso sin conexión.

## Herramientas para quien mantenga la app

```
python3 herramientas/build.py .     # arma index.html con todos los scripts
node herramientas/lint.js .          # revisa que cada palabra latina se reconozca y que no falten dibujos ni reglas
sudo apt-get install espeak-ng mbrola mbrola-la1 ffmpeg
python3 herramientas/audio.py .     # regenera audio/ y audio.js (restituida: MBROLA la1; eclesiástica: espeak-ng it)
python3 herramientas/sw.py .        # actualiza sw.js
```

## Instalar en el celular

Dirección (GitHub Pages): `https://jorgevillanueva-sketch.github.io/ceiba/lucerna/`.
Android: Chrome › menú ⋮ › Instalar aplicación. iPhone: Safari › Compartir › Agregar a pantalla de inicio.

## Fuentes

- Gramática: J. H. Allen y J. B. Greenough, *New Latin Grammar* (1903, dominio público); W. S. Allen, *Vox Latina* (pronunciación).
- Citas latinas: indicadas en cada sentencia con autor, obra y pasaje.
- Referencia orientativa: *Standards for Classical Language Learning* (ACL/SCS, 2017).
