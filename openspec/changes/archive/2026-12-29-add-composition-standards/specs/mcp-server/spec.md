## ADDED Requirements

### Requirement: Recetas en el MCP
`get_guide` SHALL dar también las recetas por tipo de página. Con cada receta SHALL ir el enunciado de las normas de «Composición». `search` SHALL encontrarlas, y las instrucciones del servidor SHALL decir que se lea la receta antes de componer una página.

#### Scenario: Una portada de producto
- **WHEN** se llama a `get_guide` con la receta de portada de producto
- **THEN** devuelve la receta y las diez normas de composición

#### Scenario: Buscar cómo hacer una portada
- **WHEN** se llama a `search` con `portada`
- **THEN** el grupo de guías trae la receta

### Requirement: Un índice de normas ligero
`list_standards` sin `area` SHALL dar cada área con su identificador, su título y su dirección, y una línea por norma con su identificador y su título. SHALL ocupar menos de 25.000 caracteres con todas las normas.

#### Scenario: Pedir el índice
- **WHEN** se llama a `list_standards` sin argumentos
- **THEN** salen todas las normas, y la respuesta no pasa del límite
