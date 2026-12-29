## ADDED Requirements

### Requirement: Área de composición
La guía SHALL tener el área «Composición», con el prefijo `CPS` y diez normas sobre qué manda en una pantalla, en qué orden se lee y qué sobra. Cada norma SHALL decir cuándo se aplica, qué se hace, por qué y cómo se comprueba mirando la pantalla. Su título y su enunciado no SHALL nombrar un componente ni un caso concreto.

#### Scenario: Leer una norma
- **WHEN** alguien abre una norma de «Composición»
- **THEN** ve la receta, su porqué y dos dibujos, uno de sí y otro de no

#### Scenario: Aplicarla a un caso nuevo
- **WHEN** un agente compone una pantalla que no sale en ningún ejemplo
- **THEN** la norma le dice qué decidir, sin nombrarle un componente

### Requirement: Un valor no manda por ser un valor
`COL-004` SHALL aclarar que, en un bloque con varios valores, el texto principal es del que manda y del nombre, y que lo demás baja al nivel de su papel.

#### Scenario: Un nombre y su cifra
- **WHEN** un agente lee `COL-004` para una fila con nombre, cifra y descripción
- **THEN** la norma le remite a la de repartir papeles de «Composición»
