## MODIFIED Requirements

### Requirement: Área de composición
La guía SHALL tener el área «Composición», con el prefijo `CPS` y quince normas sobre qué manda en una pantalla, en qué orden se lee, qué sobra y qué no puede perder quien la usa. Cada norma SHALL decir cuándo se aplica, qué se hace, por qué y cómo se comprueba mirando la pantalla. Su título y su enunciado no SHALL nombrar un componente ni un caso concreto.

#### Scenario: Leer una norma
- **WHEN** alguien abre una norma de «Composición»
- **THEN** ve la receta, su porqué y dos dibujos, uno de sí y otro de no

#### Scenario: Aplicarla a un caso nuevo
- **WHEN** un agente compone una pantalla que no sale en ningún ejemplo
- **THEN** la norma le dice qué decidir, sin nombrarle un componente

## ADDED Requirements

### Requirement: El aire de una pantalla depende de cuánto se usa
`CPS-012` SHALL pedir una pantalla apretada si se usa a diario y con aire si se visita una vez. SHALL decidirse para la pantalla entera, con espacios de la escala.

#### Scenario: Lista que se abre cada mañana
- **WHEN** un agente compone una pantalla de trabajo diario
- **THEN** la norma le dice que quepa más, con los espacios pequeños de la escala en toda la pantalla

### Requirement: Al volver, todo está como se dejó
`CPS-013` SHALL pedir que al volver de un detalle se conserven los filtros, la página y la posición, y que siempre se vea en qué parte de la app se está. SHALL dejar fuera lo que estaba marcado.

#### Scenario: Volver a una lista filtrada
- **WHEN** alguien filtra una lista, abre un elemento de la tercera página y vuelve
- **THEN** la lista sigue filtrada, en la tercera página y a la misma altura, sin nada marcado

### Requirement: Lo escrito no se pierde sin decidirlo
`CPS-014` SHALL pedir que lo escrito no se pierda porque falle al guardar ni por cerrar sin querer. Sin cambios, no SHALL preguntarse nada.

#### Scenario: Falla al guardar
- **WHEN** el servidor rechaza un formulario
- **THEN** lo escrito sigue en los campos

#### Scenario: Cerrar sin haber cambiado nada
- **WHEN** alguien abre un formulario y lo cierra tal como estaba
- **THEN** se cierra sin preguntar

### Requirement: Lo borrado se puede deshacer
`CPS-015` SHALL pedir que lo que se borra se pueda deshacer y, si no se puede, que se pregunte antes nombrando lo que se borra.

#### Scenario: Borrado sin vuelta atrás
- **WHEN** alguien borra algo que no se puede recuperar
- **THEN** antes se le pregunta, y la pregunta dice el nombre de lo que va a borrar

### Requirement: Lo deshabilitado dice por qué
`STA-002` SHALL decir que un botón de enviar no se deshabilita porque falte algo, sino que se pulsa y dice qué falta, y que el motivo de lo que está deshabilitado se lee al lado.

#### Scenario: Formulario a medias
- **WHEN** falta un campo obligatorio y se pulsa «Guardar»
- **THEN** el formulario dice qué falta, en vez de tener el botón apagado

### Requirement: El nivel de un encabezado no es su tamaño
`TYP-003` SHALL decir que el nivel de un encabezado da el orden de la página y no el tamaño, y que el `h1` puede ser discreto si lo que manda es un dato.

#### Scenario: Panel con una cifra
- **WHEN** lo principal de una pantalla es una cifra
- **THEN** la cifra es lo más grande y el título sigue siendo el `h1`

### Requirement: Arrastrar no es la única forma
`ACC-002` SHALL pedir que lo que se arrastra se pueda mover también sin arrastrar, y que si desaparece lo que tenía el foco, este pase a lo siguiente o al título.

#### Scenario: Borrar una fila con el teclado
- **WHEN** alguien borra con el teclado la fila en la que está
- **THEN** el foco pasa a la fila siguiente o, si no hay, al título de la lista
