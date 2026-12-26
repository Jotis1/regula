## ADDED Requirements

### Requirement: Iconos en el primer nivel de la navegación
Cada opción del primer nivel de la navegación lateral SHALL llevar un icono propio, distinto de los demás de su lista. Los componentes de dentro de un grupo no SHALL llevarlo.

#### Scenario: Grupos de componentes
- **WHEN** se abre `/components/button/`
- **THEN** cada grupo del lateral tiene su icono, y `Button`, dentro de «Acciones», no
