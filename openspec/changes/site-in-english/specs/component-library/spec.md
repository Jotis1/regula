## ADDED Requirements

### Requirement: Catálogo de textos en inglés
`@jotis-me/react` SHALL exportar `en`, un catálogo con todos los textos de `es` en inglés, para usarlo con `RegulaMessages`. SHALL formatear fechas y números con `en-GB`. Sin proveedor, los componentes SHALL seguir hablando en español, y una app que no usa `en` SHALL NOT descargarlo.

#### Scenario: App en inglés
- **WHEN** una app envuelve su raíz en `<RegulaMessages messages={en}>` y pinta un `Modal`
- **THEN** el botón de cerrar se llama «Close»

#### Scenario: Plural en inglés
- **WHEN** `en.pollVotes(1)` y `en.pollVotes(3)`
- **THEN** devuelven «1 vote» y «3 votes»

#### Scenario: Texto nuevo sin inglés
- **WHEN** alguien añade un texto a `es` y no a `en`
- **THEN** la comprobación de tipos falla
