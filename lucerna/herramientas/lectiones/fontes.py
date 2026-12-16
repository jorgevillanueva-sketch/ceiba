"""Lecturas auténticas de Lucerna: qué pasaje, cómo se presenta y su traducción (original de Lucerna).
Cada lectura: id, la (título latino), ref, intro, focus [[título, explicación]], ask, lic, es [traducción por unidad],
y o bien file + subdocs (+ ids, join) del Latin Dependency Treebank, o bien hand [líneas forma|lema|etiqueta]."""

LDT = 'Análisis morfológico: Latin Dependency Treebank 2.1 (Perseus Digital Library, CC BY-SA 3.0). Traducción y notas: Lucerna.'
HAND = 'Texto latino de dominio público; análisis morfológico, traducción y notas: Lucerna.'

LECTIONES = [
dict(id='phaedrus1', la='Lupus et agnus', ref='Fedro, Fábulas I 1', verse=1,
  file='phi0975.phi001', subdocs=['1:1'], join=[(4, 5), (7, 8), (9, 10)],
  lic='Texto: ed. L. Müller (Leipzig, 1876), en senarios yámbicos. ' + LDT,
  intro='Fedro (h. 15 a. C. – h. 50 d. C.) fue un esclavo de Tracia o Macedonia liberado por Augusto. Puso en versos latinos las fábulas del griego Esopo y añadió otras suyas. Esta es la primera de su libro I: la que Tito leyó en el barco.',
  es=['Al mismo arroyo habían llegado el lobo y el cordero, empujados por la sed;',
      'más arriba estaba el lobo, y mucho más abajo el cordero.',
      'Entonces el bandido, movido por su garganta insaciable, buscó un motivo de pelea.',
      '«¿Por qué», dijo, «me enturbiaste el agua mientras bebo?»',
      'El lanudo, en cambio, temeroso: «¿Cómo puedo, te lo ruego, hacer eso de que te quejas, lobo?',
      'El agua baja desde ti hasta donde yo bebo.»',
      'Rechazado por la fuerza de la verdad, aquel dice: «Hace seis meses hablaste mal de mí.»',
      'Respondió el cordero: «¡Pero si yo no había nacido!»',
      '«¡Por Hércules, entonces fue tu padre», dice aquel, «quien habló mal de mí!»',
      'Y así, agarrándolo, lo despedaza con una muerte injusta.',
      'Esta fábula fue escrita para aquellos hombres que oprimen a los inocentes con pretextos inventados.'],
  focus=[['Participios concertados', 'compulsī (empujados), incitātus (movido), timēns (temiendo), repulsus (rechazado), correptum (agarrado), fictīs (inventados): Fedro cuenta casi toda la acción con participios, como estudiaste en el capítulo XXIII. Cada uno concuerda con un sustantivo: compulsī con lupus et agnus (masc. pl.), correptum con el cordero (acus.), que ni siquiera se nombra.'],
         ['Pluscuamperfecto', 'vēnerant (habían llegado) y nātus nōn eram (no había nacido) sitúan acciones anteriores a otras pasadas (capítulo XVIII).'],
         ['El senario yámbico', 'Fedro escribe en senarios: versos de seis pies yámbicos (∪ —), con muchas sustituciones. Es el verso de la comedia de Plauto y Terencio, cercano al habla: por eso las fábulas suenan naturales.'],
         ['La moraleja', 'El último verso (epimitio) explica la fábula: Haec propter illōs scrīpta est hominēs fābula, quī… El relativo quī tiene por antecedente hominēs (capítulo XIX).']],
  ask='El lobo ya había decidido comerse al cordero: los argumentos solo eran pretextos. ¿Qué garantías protegen hoy al débil frente al poderoso que inventa acusaciones? Piensa en la presunción de inocencia y el derecho de defensa (Constitución de Colombia, art. 29) y en que la responsabilidad es personal: el cordero no puede pagar por lo que hizo su padre.'),
]
