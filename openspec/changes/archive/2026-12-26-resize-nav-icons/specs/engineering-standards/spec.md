## ADDED Requirements

### Requirement: Tamaño del icono según su texto
El área de iconografía SHALL fijar con nivel DEBE que el tamaño de un icono sale del texto que acompaña (`ICN-002`): 20 px con texto de 14 o 16 px; 16 px con texto de 12 px, en botones `xs` y en menús; y 24 px con texto de 18 px o más, o cuando va sin texto al lado. SHALL decir que los controles de `@jotis-me/react` ya lo ponen y que se les pasa el componente del icono, sin tamaño.

#### Scenario: Fila propia de una app
- **WHEN** alguien monta una fila con un icono junto a un nombre de 16 px y consulta `ICN-002`
- **THEN** la norma le dice 20 px

#### Scenario: Botón de solo icono en una cabecera
- **WHEN** un icono va sin texto en la navegación estrecha
- **THEN** la norma admite 24 px
