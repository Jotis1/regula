## ADDED Requirements

### Requirement: Props solo en su tabla
La ficha de un componente SHALL explicar sus props solo en la tabla, sin un párrafo que las repita. Cada prop de la tabla SHALL tener descripción.

#### Scenario: Ficha de Button
- **WHEN** se abre la página de `Button`
- **THEN** debajo de la tabla no hay una lista de props, y la descripción de `size` dice cuánto mide cada tamaño

#### Scenario: Prop sin descripción
- **WHEN** un componente gana una prop sin descripción
- **THEN** un test falla y dice cuál es
