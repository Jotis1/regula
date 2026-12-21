## ADDED Requirements

### Requirement: Instrucciones del servidor
Al conectarse un cliente, el servidor SHALL mandar instrucciones en la respuesta a `initialize`. Las instrucciones SHALL pedir al agente que, antes de crear un componente, una pantalla o un estilo, busque en Regula con `search`, `list_components` o `get_component` y use lo que haya. También SHALL decir que las normas y los fundamentos se consultan con sus herramientas. SHALL estar en inglés, como las descripciones de las herramientas.

#### Scenario: Instrucciones al conectar
- **WHEN** un cliente MCP envía `initialize`
- **THEN** la respuesta trae `instructions`, que nombra `search` y `list_components` y pide buscar antes de crear un componente

### Requirement: Contrato 1.2.0
Este cambio SHALL dejar el contrato en `1.2.0`, porque `instructions` es un campo nuevo de la respuesta a `initialize`. El historial de `/start/mcp/` SHALL decir qué trae la `1.2.0`.

#### Scenario: Versión anunciada
- **WHEN** se despliega este cambio
- **THEN** el MCP anuncia `1.2.0`, cada JSON lleva `"apiVersion": "1.2.0"` y `/start/mcp/` tiene la entrada `1.2.0` en su historial

### Requirement: Áreas en la descripción de list_standards
La descripción de `list_standards` y su texto en `/start/mcp/` SHALL nombrar todas las áreas de la guía, en su orden. SHALL salir de la misma lista que usa la guía, para que un área nueva aparezca sin tocar esos textos.

#### Scenario: Todas las áreas en la descripción
- **WHEN** el cliente pide `tools/list`
- **THEN** la descripción de `list_standards` nombra las 17 áreas, de `naming` a `agents`, y `/start/mcp/` nombra las mismas

#### Scenario: Área nueva
- **WHEN** una PR añade un área a la guía
- **THEN** la descripción de `list_standards` y `/start/mcp/` la nombran sin editar sus textos
