## ADDED Requirements

### Requirement: Una entrada por componente
`@jotis-me/react` SHALL tener una entrada para cada componente del catálogo, `@jotis-me/react/components/<Nombre>`, con sus tipos. La entrada principal SHALL seguir exportándolos todos.

#### Scenario: Una isla de Astro
- **WHEN** una página `.astro` importa `Terminal` de `@jotis-me/react/components/Terminal` y lo usa con `client:visible`
- **THEN** el navegador no descarga el código de los componentes que `Terminal` no usa

#### Scenario: Componente nuevo
- **WHEN** se añade un componente al catálogo sin un archivo con su nombre
- **THEN** falla un test que lo nombra
