## ADDED Requirements

### Requirement: Formato de una entrada del historial
`VER-003` SHALL fijar el formato de un changeset: una frase que resume el cambio, una lista con un punto por componente que empieza por su nombre y, si rompe, «Cambio que rompe» con lo que hay que cambiar.

#### Scenario: Lista sin resumen
- **WHEN** un changeset empieza directamente por una lista
- **THEN** `check:dev` falla y dice qué falta
