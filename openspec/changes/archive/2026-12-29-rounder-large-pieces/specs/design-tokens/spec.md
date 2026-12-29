## ADDED Requirements

### Requirement: Escala de radios
La escala de radios SHALL ser 2, 4, 8, 10, 14, 18 y 26 px, de `radius-xs` a `radius-3xl`. Las casillas SHALL conservar 4 y 6 px.

#### Scenario: Un botón dentro de una tarjeta
- **WHEN** un `Button` va en una caja `rounded-xl` con 4 px de padding
- **THEN** el botón mide 10 px de radio, la caja 14, y el hueco es igual en la curva que en los lados

#### Scenario: Casilla
- **WHEN** se pinta `Checkbox` con `size="md"`
- **THEN** su caja tiene 6 px de radio
