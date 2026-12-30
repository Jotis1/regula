## ADDED Requirements

### Requirement: JSDoc de las props en inglés
La descripción de cada prop y de cada campo de los tipos exportados SHALL ir en inglés en su JSDoc, y es la que dan `components.json` y el MCP.

#### Scenario: Una IA pide un componente
- **WHEN** se pide `Tabs` con `get_component`
- **THEN** todas sus descripciones vienen en inglés
