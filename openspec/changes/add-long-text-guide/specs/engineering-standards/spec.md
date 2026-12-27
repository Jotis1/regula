## ADDED Requirements

### Requirement: El texto largo va en prose
El área de tipografía SHALL fijar, con nivel DEBERÍA, una norma `TYP-007`: un texto largo que no se monta con componentes, como un Markdown o una entrada de blog, va en `prose`, sin estilos propios para sus etiquetas.

#### Scenario: Copia de los estilos
- **WHEN** una app escribe su propio CSS para los títulos y las listas de un Markdown
- **THEN** incumple `TYP-007`
