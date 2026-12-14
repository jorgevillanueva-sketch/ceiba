# Arjé · griego bíblico, de cero a filólogo

App instalable (PWA) para aprender griego koiné del Nuevo Testamento y la Septuaginta con el método natural, con puentes al ático de Platón. Hermana de Ceiba (inglés) y Lucerna (latín).

## Recorrido
| Etapa | Contenido | Rango |
|---|---|---|
| Πρόθυρον | El alfabeto desde cero: 24 letras, falsos amigos, el acróstico ΙΧΘΥΣ | μαθητής |
| Βαθμὸς Α´ (capítulos I-VIII) | Corinto, ~51 d. C.: el verbo «ser» y el artículo; presente y acusativo; casos y preposiciones; pronombres, contractos y adjetivos; 3.ª declinación y números; imperfecto y aoristo; voz media, infinitivo e imperativo; futuro y participio. Cada capítulo cierra con una cita auténtica (NT, LXX o Platón) | ἀναγνώστης (IV), γραμματεύς (VIII) |
| Βαθμὸς Β´ | Textos auténticos: Juan 1, Marcos 1, Padrenuestro, Génesis 1 (LXX), 1 Juan 4, Lucas 15 | |
| Βαθμὸς Γ´ | Hechos 17 (Areópago), 1 Corintios 13, Filipenses 2, Gálatas 3, Salmo 22 (LXX), Hechos 22 | διδάσκαλος (6 textos) |
| Βαθμὸς Δ´ | Lucas 1,1-4, Hebreos 1, Romanos 8, Isaías 53 (LXX), Éxodo 3 (LXX), Platón, Apología 21d y 38a | φιλόλογος (los 18) |

Cada lectura: texto con todas las palabras tocables (lema, glosa, análisis completo, frecuencia en el NT), «lupa» filológica, ejercicios generados (vocabulario, análisis, orden, traducción), pregunta Φρόνει que se guarda en el cuaderno, y autoevaluación.

Herramientas: **Λεξιλόγιον** (repaso espaciado de Leitner sobre los 309 lemas que cubren el 79,8 % del NT, con medidor de cobertura), **Ἀγών** (análisis contrarreloj de 90 s), **Γραμματική** (13 secciones de tablas de consulta), **Θησαυρός** (8 manuscritos reales que se desbloquean, 14 insignias y el cuaderno). En Ajustes, el «modo docente» abre todo.

## Fuentes y licencias
- Nuevo Testamento: SBLGNT (© 2010 Society of Biblical Literature y Logos Bible Software, CC BY 4.0).
- Lemas, análisis y frecuencias: MorphGNT (J. Tauber, CC BY-SA 3.0).
- Septuaginta: Swete (1909-1930), dominio público, vía eliranwong/LXX-Swete-1930. No se usa Rahlfs-Hanhart.
- Platón: ed. Burnet, Perseus Digital Library (CC BY-SA 4.0).
- Historia, dibujos, ejercicios, glosas y traducciones: originales de Arjé.

## Archivos
- `index.html`: la app (funciona igual en claude.ai y en GitHub Pages).
- `data.js`: alfabeto, capítulo I, personajes y dibujos. `capitulos/`: capítulos II-VIII y vocabulario común.
- `lecturas.js`, `lexico.js`: generados por `herramientas/lecturas/` (ver su README). `gramatica.js`: tablas de consulta.
- `audio/` y `audio.js`: 2.513 textos en dos pronunciaciones, empaquetados en 56 MP3 (uno por capítulo, lectura o lista de lemas). Erasmiana con espeak-ng `grc`; koiné reconstruida según R. Buth con conversor propio + espeak-ng `el`.
- `sw.js`, `manifest.webmanifest`, `icons/`, `icon.svg`: instalación y uso sin conexión.

## Instalar en el celular
Cuando GitHub Pages esté activo, la dirección será `https://jorgevillanueva-sketch.github.io/ceiba/arje/`.
Android: Chrome › menú ⋮ › Instalar aplicación. iPhone: Safari › Compartir › Agregar a pantalla de inicio.

## Regenerar tras editar `data.js`
```
sudo apt-get install espeak-ng ffmpeg
python3 herramientas/audio.py .   # crea los paquetes de audio/ y audio.js
python3 herramientas/sw.py .      # actualiza sw.js
```
Ver la conversión koiné sin generar audio: `python3 herramientas/audio.py . --ver`.
