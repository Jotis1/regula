## ADDED Requirements

### Requirement: Highlight
La librería SHALL ofrecer `Highlight`, que destaca un texto dentro de una frase como si estuviera seleccionado, con un tirador arriba al principio y otro abajo al final. SHALL usar `<mark>`, y los tiradores no SHALL llegar a un lector de pantalla ni al texto que se copia. No SHALL cambiar la altura de las líneas ni separar un tirador de su palabra.

#### Scenario: Unas palabras de un titular
- **WHEN** se envuelven tres palabras de un titular
- **THEN** se ven marcadas, con un tirador en cada extremo, y el titular mide lo mismo que sin marcar

#### Scenario: Un texto de tres líneas
- **WHEN** el texto destacado ocupa tres líneas
- **THEN** las tres van marcadas y solo hay tirador al principio de la primera y al final de la última

### Requirement: Highlight se marca en directo
Al pasar `active` a verdadero, la selección de `Highlight` SHALL avanzar de principio a fin en 300 ms como mucho, una línea detrás de otra. Al cargar la página no SHALL moverse, y con movimiento reducido SHALL salir de golpe.

#### Scenario: Marcar una frase
- **WHEN** `active` pasa a verdadero
- **THEN** el fondo avanza y el tirador del final acaba en la última letra, sin saltos

#### Scenario: Movimiento reducido
- **WHEN** quien usa la web prefiere menos movimiento
- **THEN** el texto aparece marcado al momento

### Requirement: Color de la selección
Los estilos de Regula SHALL dar al texto seleccionado un color de la escala de marca, en los dos temas, y un color de texto que se lea encima. SHALL ser el mismo que el de `Highlight`, y los dos SHALL seguir a la marca de la app.

#### Scenario: Una app con otra marca
- **WHEN** una app cambia la marca y alguien selecciona un texto
- **THEN** la selección y `Highlight` llevan el color de esa marca
