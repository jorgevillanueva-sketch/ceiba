# Ceiba · Inglés A1–C1

App web instalable (PWA) para aprender inglés desde principiante (A1) hasta pre-avanzado (C1):
cinco niveles con cinco unidades cada uno, prueba de ubicación y prueba de nivel.
Alineada al Marco Común Europeo de Referencia (MCER, 2001 y Companion Volume 2020),
a la Guía 22 del MEN (Estándares de inglés, 2006) y a los DBA de inglés (MEN, 2016).
Se instala desde el navegador en Android y iPhone, sin tiendas, y funciona sin internet.

- `index.html`: la app. `data.js`: niveles, habilidades y motor de lecciones y pruebas.
- `unidades/`: una unidad por archivo (`a1-1.js` … `c1-5.js`). Para agregar una, se crea el archivo y se lista en `index.html`, `docente/plan.html` y `sw.js`.
- `audio/`: voces integradas de la unidad B1.1; las demás usan la voz del celular o la de Claude.
- `config.js`: **el único archivo que se edita** (dirección de la hoja de Google y cursos).
- `docente/guia.html`: guía para el docente. `docente/plan.html`: plan de estudios imprimible. `docente/Code.gs`: código para Google Sheets.
- `sw.js` y `manifest.webmanifest`: lo que hace que la app se instale y abra sin conexión. No interfieren con `lucerna/` ni `arje/`.
- `lib/qrcode.js`: generador de QR (Kazuhiko Arase, licencia MIT).

Diálogos, lecturas, ejercicios y personajes son originales, escritos para Ceiba; cada lectura cita las fuentes públicas
de sus datos. No se guardan datos de estudiantes en este repositorio (Ley 1581 de 2012).
Las bandas de la Cambridge English Scale se dan solo como referencia: Ceiba no está afiliada a Cambridge.
