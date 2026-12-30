## ADDED Requirements

### Requirement: JSDoc de las props en inglés
La descripción de cada prop y de cada campo de los tipos exportados SHALL ir en inglés en su JSDoc, y es la que dan `components.json` y el MCP.

#### Scenario: Una IA pide un componente
- **WHEN** se pide `Tabs` con `get_component`
- **THEN** todas sus descripciones vienen en inglés

## MODIFIED Requirements

### Requirement: Métrica sin cambios
`MetricCard` con `trend="flat"` SHALL enseñar el cambio sin color de subida ni de bajada y anunciarlo como «Sin cambios». Sin `trend`, un cambio cuyas cifras son todas cero SHALL tratarse igual, y uno negativo SHALL salir como bajada. Un valor de `chart` que no es un número SHALL saltarse.

#### Scenario: Cero por ciento
- **WHEN** `change` es «0%» y no hay `trend`
- **THEN** no sale en verde ni se lee «Sube»

#### Scenario: Un hueco en la gráfica
- **WHEN** `chart` es `[1, NaN, 2]`
- **THEN** se dibuja la línea con los otros dos valores

#### Scenario: Un cambio negativo
- **WHEN** `change` es «-5%» y no hay `trend`
- **THEN** sale en rojo, con la flecha hacia abajo, y se lee «Baja»
