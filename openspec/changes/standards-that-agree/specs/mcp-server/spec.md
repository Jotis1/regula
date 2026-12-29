## ADDED Requirements

### Requirement: Norma retirada en el MCP
`get_standard` con el identificador de una norma retirada SHALL dar la norma que la sustituye y decir que el identificador pedido se retiró.

#### Scenario: Una norma que se juntó con otra
- **WHEN** se llama a `get_standard` con `ICN-006`
- **THEN** devuelve `ICN-002` y avisa del cambio
