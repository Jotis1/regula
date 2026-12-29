## ADDED Requirements

### Requirement: Tipos de las props en la ficha
La ficha de `get_component` y de `/components.json` SHALL traer en `types` los mismos tipos que explica la página del componente: su nombre y, si es un objeto, sus campos con tipo, si son obligatorios y descripción; si es una unión, lo que admite. Sin ninguno, la lista SHALL ir vacía.

#### Scenario: Construir una terminal solo con el MCP
- **WHEN** se llama a `get_component` con `Terminal`
- **THEN** `types` trae `TerminalItem`, `TerminalOutput`, `TerminalTask`, `TerminalDiff` y `TerminalPart` con sus campos

#### Scenario: Componente sin tipos propios
- **WHEN** se llama a `get_component` con `Kbd`
- **THEN** `types` es una lista vacía
