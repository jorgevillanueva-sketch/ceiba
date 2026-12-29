/* Configuración de Saray para tu colegio. Es el único archivo que necesitas editar.
   hoja:   la dirección de tu aplicación web de Google Apps Script (termina en /exec).
           Déjala vacía ('') si aún no usas el seguimiento con Google Sheets.
   registro: el «cartero» de tus apps de filosofía (Apps Script). Con esta dirección, el avance de Saray
           llega a la misma hoja de notas y el Panel del profe abre con la misma clave. Déjala en '' para apagarlo.
   centro: el centro de interés donde cuenta la nota, aparte de Filosofía.
   hojaNotas: la dirección de esa hoja, para abrirla desde el panel. Solo entra quien tenga permiso en Google.
   cursos: los cursos que tus estudiantes podrán elegir al registrarse.
   abrirTodo: ponlo en true solo para una demostración: abre todas las unidades sin tener que hacerlas en orden. */
window.CEIBA_CONFIG = {
  hoja: '',
  registro: 'https://script.google.com/macros/s/AKfycbztmd3rnNhapeJqKe3Pj_JeeRHqg7rQR3MrSxHpG4IwFG8lpSwZEViNtR2CsylwcTUz4Q/exec',
  centro: 'Formación Vital',
  hojaNotas: 'https://docs.google.com/spreadsheets/d/1zKL-b20VggiK8cG9U9wuGAF7kWGi23aErS7lxq2-62E/edit',
  cursos: ['10°A', '10°B', '10°C', '11°A', '11°B', '11°C'],
  abrirTodo: false
};
