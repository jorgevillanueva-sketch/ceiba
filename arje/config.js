/* Configuración de Arjé para el colegio.
   hoja:   dirección del registro de notas del docente (Google Apps Script, el mismo de las apps de filosofía).
           Déjala vacía ('') y Arjé funciona igual, sin enviar nada.
   aula:   página donde el docente ve las notas de todas las apps.
   grados y letras: lo que el estudiante puede elegir al registrarse (grado 10 y letra A dan el grupo 10A).
   nota:   lo que se espera por periodo. Debe decir lo mismo que la fila «griego» de la hoja «Notas – Configuración».
           desde: fecha de inicio del periodo ('2027-01-25'), para que la nota estimada no sume lo de antes. Vacía, suma todo.
           Si la hoja informa las fechas del periodo, mandan esas. */
window.ARJE_CONFIG = {
  app: 'griego',
  hoja: 'https://script.google.com/macros/s/AKfycbztmd3rnNhapeJqKe3Pj_JeeRHqg7rQR3MrSxHpG4IwFG8lpSwZEViNtR2CsylwcTUz4Q/exec',
  asignatura: 'Formación Vital',
  aula: 'https://jorgevillanueva-sketch.github.io/PRESOCRATICOS/aula/clase/#angela',
  grados: [6, 7, 8, 9, 10, 11],
  letras: ['A', 'B', 'C', 'D', 'E', 'F'],
  nota: {estaciones: 12, reflexiones: 4, desde: ''}
};
