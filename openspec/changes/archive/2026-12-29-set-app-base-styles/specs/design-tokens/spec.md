## ADDED Requirements

### Requirement: Estilos de base de una app
Los estilos del paquete SHALL poner en la página la letra, el color del texto, el fondo, el color de la selección, el suavizado de letra y el color de marca en los controles nativos. La app SHALL poder cambiar cualquiera de ellos con una clase o una regla propia.

#### Scenario: Solo con los estilos importados
- **WHEN** una app importa los estilos y no pone ninguna clase en `<body>`
- **THEN** la página lleva el suavizado de letra, y una casilla nativa marcada va en el color de marca

#### Scenario: La app lo cambia
- **WHEN** la app pone `subpixel-antialiased` en `<body>`
- **THEN** manda la clase de la app
