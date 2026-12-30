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

### Requirement: Cifras del directo en otro idioma
Los componentes de Stream que escriben cifras o importes SHALL admitir `locale` y SHALL escribirlos con su formato. Sin `locale`, SHALL usar `es-ES`, sea cual sea el idioma del navegador o del servidor.

#### Scenario: Raid en inglés
- **WHEN** se pinta `StreamAlert` con un raid de 1284 personas y `locale="en-GB"`
- **THEN** se lee «1,284»

#### Scenario: Sin idioma
- **WHEN** se pinta el mismo sin `locale` en un navegador en inglés
- **THEN** se lee «1.284»
