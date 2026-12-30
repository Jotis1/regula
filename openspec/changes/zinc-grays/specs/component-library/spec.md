## MODIFIED Requirements

### Requirement: Muestra de token
`TokenSwatch` SHALL pintar el nombre de un token de color con su valor claro y su valor oscuro a la vez, cada uno con su muestra y su hexadecimal, en fila o en tarjeta, y SHALL copiar su utilidad al pulsarla con el aviso de `CopyTooltip`.

#### Scenario: Los dos temas a la vez
- **WHEN** se pinta `TokenSwatch` de `text-primary` en una página oscura
- **THEN** se ven las muestras `#18181b` y `#fafafa` con sus valores, cada una con un filo que se distingue de su propio color

#### Scenario: Copiar
- **WHEN** el usuario pulsa la utilidad `text-primary`
- **THEN** se copia al portapapeles y se confirma con «Copiado»
