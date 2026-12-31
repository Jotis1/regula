## MODIFIED Requirements

### Requirement: Instrucciones para actualizar
Las instrucciones que el servidor manda al conectarse SHALL pedir al agente que, antes de actualizar Regula en una app, mire la versión instalada, llame a `list_changes` con ella y lea la guía `update` con `get_guide`.

#### Scenario: Instrucciones al conectar
- **WHEN** un cliente MCP envía `initialize`
- **THEN** las `instructions` nombran `list_changes` y la guía `update`, y dicen de dónde sacar la versión instalada
