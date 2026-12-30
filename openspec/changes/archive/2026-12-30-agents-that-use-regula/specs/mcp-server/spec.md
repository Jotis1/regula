## ADDED Requirements

### Requirement: Buscar en plural
Cuando una búsqueda no encuentra nada tal como se ha escrito, el servidor SHALL probar cada palabra en singular, en inglés y en español, antes de buscar por palabras sueltas.

#### Scenario: Plural en inglés
- **WHEN** se busca `cards`, `drawers`, `switches` o `notifications`
- **THEN** salen `Card`, `Slideout`, `Toggle` y `Notification`

#### Scenario: Palabra que acaba en s
- **WHEN** se busca `progress`
- **THEN** salen los mismos componentes que antes de este cambio

### Requirement: Los alias pesan más que la descripción
Un componente que tiene lo buscado entre sus alias SHALL salir antes que otro que solo lo tiene en su descripción, y después de los que lo tienen en el nombre.

#### Scenario: Nombre de otro sistema
- **WHEN** se busca `side panel`
- **THEN** `Slideout` es el primer componente

### Requirement: Búsquedas habituales comprobadas
Un test SHALL comprobar sobre el catálogo real una lista de búsquedas habituales con el componente que tiene que salir entre los cinco primeros, y las que no deben devolver ninguno.

#### Scenario: Cifra destacada
- **WHEN** se busca `kpi`
- **THEN** sale `MetricCard`

#### Scenario: Lo que Regula no tiene
- **WHEN** se busca `stack`
- **THEN** no sale ningún componente
