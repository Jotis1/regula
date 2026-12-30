## ADDED Requirements

### Requirement: Descripciones de las props en español
Las tablas de props y de tipos de la web SHALL enseñar sus descripciones en español. Un test SHALL fallar si a una descripción le falta su versión en español o si una traducción ya no corresponde a ninguna.

#### Scenario: Ficha de un componente
- **WHEN** se abre la ficha de `Tabs`
- **THEN** la descripción de `variant` y la línea de cada valor se leen en español

#### Scenario: Cambia el inglés
- **WHEN** alguien cambia el JSDoc de una prop y no su versión en español
- **THEN** los tests fallan y nombran la prop
