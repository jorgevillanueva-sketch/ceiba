# Cómo se construyen las lecturas auténticas de Arjé

`build_readings.py` genera `lecturas.js` (24 textos, cada palabra con lema y análisis) y `lexico.js` (glosas en español y frecuencias del NT).

## Fuentes (descargar antes de construir)
| Texto | Fuente | Licencia |
|---|---|---|
| Nuevo Testamento | `git clone https://github.com/morphgnt/sblgnt /tmp/mg` (MorphGNT SBLGNT: texto SBLGNT + lemas y análisis de J. Tauber) | texto SBLGNT CC BY 4.0; análisis MorphGNT CC BY-SA 3.0 |
| Septuaginta | `00-Swete_versification.csv` → `/tmp/src/swv.csv` y `01-Swete_word_with_punctuations.csv` → `/tmp/src/swp.csv`, de github.com/eliranwong/LXX-Swete-1930 | Swete (1909-1930), dominio público |
| Platón, Apología 21d y 38a | Perseus Digital Library, `tlg0059.tlg002.perseus-grc2.xml` (ed. Burnet) | CC BY-SA 4.0 |

Las rutas se cambian con las variables `MORPHGNT` y `SWETE`.
No se usa la Septuaginta de Rahlfs-Hanhart (con derechos de la Deutsche Bibelgesellschaft).

## Archivos
- `passages.py`: pasajes del NT por grado. `lxxpass.py`: pasajes de la LXX y de Platón.
- `ann.txt`: lema y análisis a mano para las palabras de la LXX y de Platón (MorphGNT solo cubre el NT), con el mismo código de MorphGNT.
- `gl1.py`…`gl9.py`: glosas en español de cada lema (1.750), redactadas para Arjé. El léxico de Dodson (dominio público) se consultó solo como referencia.
- `tr1.py`, `tr2.py`: traducción española propia de cada versículo, deliberadamente literal para que el estudiante vea la sintaxis griega.
- `meta.py`: presentación, tres «lupas» (Εὑρέ) y la pregunta Φρόνει de cada lectura.
- `lint.js`, `load.js`: comprobaciones de los capítulos (formas sin vocabulario, dibujos que faltan).

```
python3 herramientas/lecturas/build_readings.py .
node herramientas/lecturas/lint.js .
python3 herramientas/audio.py .
python3 herramientas/sw.py .
```
