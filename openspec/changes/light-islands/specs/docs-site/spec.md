## ADDED Requirements

### Requirement: Fragmentos de Astro ligeros
El fragmento de Astro de un componente interactivo SHALL importarlo de su propia entrada, en la web y en el MCP. La guía de instalación SHALL decir que una isla se importa así y por qué.

#### Scenario: Copiar el fragmento de Terminal
- **WHEN** alguien copia el fragmento de Astro de `Terminal`
- **THEN** importa de `@jotis-me/react/components/Terminal`

### Requirement: La banda de marca y el gris, explicados
La guía de marca SHALL decir que `bg-brand-section` es gris en oscuro, cómo conservar el color en una banda, y qué texto hay que mirar al cambiar el gris.

#### Scenario: Una banda con color en oscuro
- **WHEN** alguien quiere que su banda de marca conserve el color en oscuro
- **THEN** la guía le dice que ponga `light-mode` en esa banda
