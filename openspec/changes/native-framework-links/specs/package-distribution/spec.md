## ADDED Requirements

### Requirement: Entrada para Next.js
`@jotis-me/react/next` SHALL exportar `RegulaNext`, que pone `next/link` en los enlaces de Regula con una sola línea en el layout. La entrada principal MUST NOT importar nada de Next.js, y `next` SHALL ser una dependencia opcional.

#### Scenario: Una app de Astro
- **WHEN** se instala `@jotis-me/react` en una app de Astro
- **THEN** no se instala `next` ni falta nada al construirla

#### Scenario: Una app de Next.js
- **WHEN** el layout, que es un componente de servidor, envuelve la app en `RegulaNext`
- **THEN** la app se construye sin crear ningún archivo más
