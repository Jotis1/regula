## ADDED Requirements

### Requirement: Familias que una app puede cambiar
Las familias del tema SHALL ser un valor por defecto: una app SHALL poder cambiar `--font-body`, `--font-display` y `--font-mono` con su propio `@theme inline`, sin tocar los paquetes.

#### Scenario: La letra de un cliente
- **WHEN** una app declara las tres familias en un `@theme inline` después de importar los estilos de Regula
- **THEN** `font-body`, `font-display`, `font-mono` y el texto sin clase usan las de la app
