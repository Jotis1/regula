## MODIFIED Requirements

### Requirement: Variantes del icono de app
`AppIcon` SHALL ofrecer las variantes `primary` (fondo `T-950`, letras `T-300`/`T-500`), `solid` (fondo `T-600`, letras blancas, sin virgulilla), `light` (fondo `T-50` con borde `T-200`, letras `T-800`/`T-600`) y `mono` (fondo `zinc-950`, blanco/`zinc-400`).

#### Scenario: Variante clara
- **WHEN** se pinta `AppIcon` de Vinculum con `variant="light"`
- **THEN** el fondo es `sky-50` con borde de 1px `sky-200` y las letras `sky-800` y `sky-600`
