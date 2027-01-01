## REMOVED Requirements

### Requirement: Recetas en el MCP
**Reason**: Una receta por tipo de página lleva a que todas salgan iguales.
**Migration**: `list_standards` con `area: composition`, y `get_component` para el código.

## ADDED Requirements

### Requirement: Normas de composición antes de una pantalla
Las instrucciones del servidor SHALL decir que se lean las normas de composición antes de componer una pantalla. `list_standards` SHALL decir cuáles son obligatorias y cuáles recomendaciones, y que de estas uno se puede apartar con un motivo. `get_guide` con el nombre de una receta retirada SHALL decir dónde está lo que traía.

#### Scenario: Una portada
- **WHEN** un agente va a componer una portada y sigue las instrucciones
- **THEN** lee las normas de composición y no recibe un orden ni una forma para la página

#### Scenario: Una receta que ya no está
- **WHEN** se llama a `get_guide` con `management-list`
- **THEN** la respuesta nombra la ficha de `Table` y las normas de composición
