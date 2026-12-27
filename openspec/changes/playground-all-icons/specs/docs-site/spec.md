## ADDED Requirements

### Requirement: Iconos del ejemplo interactivo
El selector de icono del ejemplo interactivo SHALL ofrecer todos los iconos de Untitled UI y los logos de `@jotis-me/assets`. Los que la página no usa SHALL cargarse solo al abrir el selector.

#### Scenario: Buscar un icono cualquiera
- **WHEN** alguien abre el selector de icono de `Button` y escribe «rocket»
- **THEN** salen los iconos con ese nombre, y al elegir uno el botón lo enseña

#### Scenario: Un logo de red social
- **WHEN** alguien escribe «youtube» y elige el logo
- **THEN** el componente lo enseña y el código importa el logo de `@jotis-me/assets`

#### Scenario: Página sin abrir el selector
- **WHEN** alguien abre la página de un componente y no toca el selector
- **THEN** no se descarga la lista completa
