## MODIFIED Requirements

### Requirement: Área de composición
La guía SHALL tener el área «Composición», con el prefijo `CPS` y once normas sobre qué manda en una pantalla, en qué orden se lee y qué sobra. Cada norma SHALL decir cuándo se aplica, qué se hace, por qué y cómo se comprueba mirando la pantalla. Su título y su enunciado no SHALL nombrar un componente ni un caso concreto.

#### Scenario: Leer una norma
- **WHEN** alguien abre una norma de «Composición»
- **THEN** ve la receta, su porqué y dos dibujos, uno de sí y otro de no

#### Scenario: Aplicarla a un caso nuevo
- **WHEN** un agente compone una pantalla que no sale en ningún ejemplo
- **THEN** la norma le dice qué decidir, sin nombrarle un componente

## ADDED Requirements

### Requirement: Un dato que se entiende solo va sin etiqueta
`CPS-011` SHALL decir que un dato que se reconoce por su forma se enseña sin etiqueta, y que si hace falta una palabra va junto a él. SHALL reservar la etiqueta aparte para lo que se confunde, para comparar y para los campos de un formulario. SHALL pedir que los grupos sigan separados, que el dato principal pese más y que un lector de pantalla siga oyendo qué es cada grupo.

#### Scenario: Una hora
- **WHEN** un agente pinta la hora de un evento
- **THEN** la norma le dice que ponga «09:30» y no «Hora: 09:30»

#### Scenario: Un dato que se confunde
- **WHEN** el dato es «J42»
- **THEN** la norma le dice que ponga «Puerta J42»
