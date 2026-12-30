## ADDED Requirements

### Requirement: La página del MCP enseña a que se use
`/start/mcp/` SHALL dar para copiar el `.mcp.json` con `alwaysLoad`, el hook con su configuración y la regla de OpenSpec. SHALL decir qué cuesta `alwaysLoad` y qué no garantiza el hook. El hook de la página SHALL ser el mismo archivo que usa este repo.

#### Scenario: Copiar el hook
- **WHEN** cambia el hook del repo
- **THEN** la página enseña el nuevo sin tocarla a mano

### Requirement: La receta del tablero usa Card
La receta del tablero SHALL hacer sus tarjetas con `Card`.

#### Scenario: Código de la receta
- **WHEN** se lee el código de una tarjeta del tablero
- **THEN** usa `Card` y no escribe a mano el borde, el radio ni el fondo
