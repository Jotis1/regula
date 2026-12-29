## ADDED Requirements

### Requirement: Props solo en su tabla
La ficha de un componente SHALL explicar sus props solo en la tabla, sin un párrafo que las repita. Cada prop de la tabla SHALL tener descripción.

#### Scenario: Ficha de Button
- **WHEN** se abre la página de `Button`
- **THEN** debajo de la tabla no hay una lista de props, y la descripción de `size` dice cuánto mide cada tamaño

#### Scenario: Prop sin descripción
- **WHEN** un componente gana una prop sin descripción
- **THEN** un test falla y dice cuál es

## MODIFIED Requirements

### Requirement: Índice de componentes
La web SHALL tener en `/components/` un índice de todos los componentes del catálogo agrupados por tipo, con su descripción, incluidos los de Stream. Arriba SHALL tener un buscador que encuentra un componente por su nombre, su descripción o lo que hace, y un mapa de los grupos, cada uno con una frase de para qué sirve y un badge con cuántos componentes tiene. El mapa SHALL ser la única forma de ir a un grupo desde el contenido de la página.

#### Scenario: Todos en el índice
- **WHEN** se abre `/components/`
- **THEN** aparecen todos los componentes que exporta `@jotis-me/react`, cada uno enlazado a su página, y ninguno más

#### Scenario: Buscar por lo que hace
- **WHEN** el usuario escribe «fecha» en el buscador del índice
- **THEN** quedan `DatePicker` y `CalendarView`, aunque su nombre no contenga «fecha»

#### Scenario: Mapa de grupos
- **WHEN** se abre `/components/`
- **THEN** antes de las cards hay un enlace por cada uno de los 13 grupos, con su frase y su recuento, que lleva al grupo
