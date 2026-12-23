# Spec Delta

## ADDED Requirements

### Requirement: Marcar una opción no mueve la página
`Checkbox`, `Radio` y `Tag` con casilla SHALL ocupar el mismo sitio y dar el mismo alto a su línea marcados y sin marcar, también dentro de un bloque normal, sin que la app los envuelva en otra caja.

#### Scenario: Casilla en un bloque normal
- **WHEN** el usuario marca un `Checkbox` que está dentro de un `<div>` sin estilos
- **THEN** el alto del `<div>` y la posición de la casilla son los mismos que antes

#### Scenario: Botón de opción en un bloque normal
- **WHEN** el usuario elige un `Radio` que está dentro de un `<div>` sin estilos
- **THEN** el alto del `<div>` y la posición del botón son los mismos que antes

#### Scenario: Seleccionar en una tabla
- **WHEN** el usuario marca una fila o «seleccionar todo» en una `Table` con selección
- **THEN** el alto de las filas y la posición de las casillas no cambian

#### Scenario: Selección parcial
- **WHEN** un `Checkbox` pasa de vacío a `indeterminate`
- **THEN** el alto de su línea y su posición no cambian

#### Scenario: Sin marcar no se ve la marca
- **WHEN** se mira un `Checkbox` o un `Radio` sin marcar
- **THEN** la caja está vacía, igual que antes de este cambio
