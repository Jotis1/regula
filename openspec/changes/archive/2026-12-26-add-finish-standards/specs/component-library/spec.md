## ADDED Requirements

### Requirement: Un campo por cada valor elegido
`MultiSelect` y `TagInput` con `name` SHALL enviar un campo por cada valor, en su orden y todos con ese nombre, como un `<select multiple>`. Sin valores no SHALL enviar ninguno.

#### Scenario: Valor con una coma
- **WHEN** se envía un formulario con un `MultiSelect` con `name="ciudad"` y los valores `A Coruña, Galicia` y `Madrid`
- **THEN** `formData.getAll("ciudad")` devuelve esos dos valores, sin partir el primero

#### Scenario: Nada elegido
- **WHEN** se envía el formulario sin ningún valor
- **THEN** `formData.has("ciudad")` es falso

### Requirement: Acabado de los componentes
Los componentes SHALL cumplir las normas de acabado `LAY-006`, `ICN-007`, `TYP-005`, `TYP-006` y `COL-010`. Una excepción SHALL explicarse en un comentario del código.

#### Scenario: Columna de cifras
- **WHEN** una columna de `Table` va alineada a la derecha
- **THEN** sus cifras son tabulares y su cabecera va a la derecha

#### Scenario: Titular de dos líneas
- **WHEN** el título de un `PageHeader`, un `EmptyState` o un `Modal` ocupa dos líneas
- **THEN** la segunda no se queda con una sola palabra si caben repartidas

#### Scenario: Foto clara sobre fondo blanco
- **WHEN** un componente pinta una foto con el borde blanco en el tema claro
- **THEN** se ve dónde termina, sin que la foto cambie de tamaño
