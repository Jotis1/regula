## ADDED Requirements

### Requirement: Un solo grupo para el directo
El catálogo SHALL reunir todas las piezas del directo en un único grupo llamado «Stream», el último de la lista, y sus componentes SHALL pintarse siempre en oscuro.

#### Scenario: Navegación lateral
- **WHEN** se abre la página de `StreamAlert`
- **THEN** la navegación lateral enseña un solo grupo «Stream», abierto, con las 16 piezas

#### Scenario: Enlace antiguo
- **WHEN** alguien abre `/components/#stream-overlay`
- **THEN** la página lleva al grupo «Stream»
