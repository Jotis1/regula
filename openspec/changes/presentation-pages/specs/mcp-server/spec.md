## MODIFIED Requirements

### Requirement: Recetas en el MCP
`get_guide` SHALL dar también las recetas por tipo de página. Con cada receta SHALL ir el enunciado de las normas de «Composición», y antes, cuáles se cumplen siempre y cuáles son consejos de los que uno se puede apartar con un motivo. `search` SHALL encontrarlas, y las instrucciones del servidor SHALL decir que se lea la receta antes de componer una página.

#### Scenario: Una portada de producto
- **WHEN** se llama a `get_guide` con la receta de portada de producto
- **THEN** devuelve la receta y las dieciséis normas de composición, y dice qué significa `should`

#### Scenario: Buscar cómo hacer una portada
- **WHEN** se llama a `search` con `portada`
- **THEN** el grupo de guías trae la receta

