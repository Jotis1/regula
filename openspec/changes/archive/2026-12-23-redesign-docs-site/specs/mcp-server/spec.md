# Spec Delta

## MODIFIED Requirements

### Requirement: Áreas en la descripción de list_standards
La descripción de `list_standards` y su texto en `/start/mcp/` SHALL nombrar todas las áreas de la guía, en su orden. SHALL salir de la misma lista que usa la guía, para que un área nueva aparezca sin tocar esos textos.

#### Scenario: Todas las áreas en la descripción
- **WHEN** el cliente pide `tools/list`
- **THEN** la descripción de `list_standards` nombra las 27 áreas, de `naming` a `agents`, y `/start/mcp/` nombra las mismas

#### Scenario: Área nueva
- **WHEN** una PR añade un área a la guía
- **THEN** la descripción de `list_standards` y `/start/mcp/` la nombran sin editar sus textos
