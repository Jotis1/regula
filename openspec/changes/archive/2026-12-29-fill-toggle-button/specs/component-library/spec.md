## ADDED Requirements

### Requirement: Icono que se rellena al activarse
`ToggleButton` SHALL aceptar `fill`, con `red`, `amber` o `brand`. Activo, el icono SHALL salir relleno y de ese color, sin el fondo de activo. El movimiento del icono SHALL salir solo cuando alguien lo activa y SHALL NOT salir con el movimiento reducido.

#### Scenario: Marcar un me gusta
- **WHEN** se pulsa un `ToggleButton` con un corazón y `fill="red"`
- **THEN** el corazón queda relleno y rojo, y `aria-pressed` es `true`

#### Scenario: Quitarlo
- **WHEN** se vuelve a pulsar
- **THEN** el corazón vuelve al contorno, sin animación

#### Scenario: Ya marcado al cargar
- **WHEN** la página se abre con el botón activo
- **THEN** el icono sale relleno y no se mueve

#### Scenario: Sin fill
- **WHEN** un `ToggleButton` no lleva `fill`
- **THEN** se ve como hasta ahora
