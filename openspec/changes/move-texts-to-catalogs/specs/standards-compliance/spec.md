## ADDED Requirements

### Requirement: Regula cumple las normas de localización
Regula SHALL cumplir todas las normas de localización sin excepciones declaradas: `lang`, formatos con `Intl`, catálogos de textos (`LOC-003`) y frases sin concatenar (`LOC-004`).

#### Scenario: Sin excepciones de localización
- **WHEN** alguien abre el fichero de excepciones
- **THEN** no encuentra ninguna norma `LOC`

## REMOVED Requirements

### Requirement: Regula declara lo que le falta de internacionalización
**Reason**: los catálogos de textos y las frases completas ya están hechos, y `LOC-003` y `LOC-004` dejan de ser excepciones.
**Migration**: lo sustituye «Regula cumple las normas de localización».
