## ADDED Requirements

### Requirement: Un solo grupo para el directo
El catálogo SHALL reunir todas las piezas del directo en un único grupo llamado «Stream», el último de la lista, y sus componentes SHALL pintarse siempre en oscuro.

#### Scenario: Navegación lateral
- **WHEN** se abre la página de `StreamAlert`
- **THEN** la navegación lateral enseña un solo grupo «Stream», abierto, con las 16 piezas

#### Scenario: Enlace antiguo
- **WHEN** alguien abre `/components/#stream-overlay`
- **THEN** la página lleva al grupo «Stream»

## MODIFIED Requirements

### Requirement: Índice de componentes
La web SHALL tener en `/components/` un índice de todos los componentes del catálogo agrupados por tipo, con su descripción, incluidos los de Stream. Arriba SHALL tener un mapa de los grupos, cada uno con una frase de para qué sirve y cuántos componentes tiene, un buscador que encuentra un componente por su nombre, su descripción o lo que hace, y un desplegable que lleva a un grupo.

#### Scenario: Todos en el índice
- **WHEN** se abre `/components/`
- **THEN** aparecen todos los componentes que exporta `@jotis-me/react`, cada uno enlazado a su página, y ninguno más

#### Scenario: Buscar por lo que hace
- **WHEN** el usuario escribe «fecha» en el buscador del índice
- **THEN** quedan `DatePicker` y `CalendarView`, aunque su nombre no contenga «fecha»

#### Scenario: Mapa de grupos
- **WHEN** se abre `/components/`
- **THEN** antes de las cards hay un enlace por cada uno de los 13 grupos, con su frase y su recuento, que lleva al grupo
