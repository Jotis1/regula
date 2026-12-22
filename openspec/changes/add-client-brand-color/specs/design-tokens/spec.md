## ADDED Requirements

### Requirement: Tokens de marca a partir de un color
`@jotis-me/tokens/brand` SHALL exportar `brandCss(color)`, que devuelve el CSS que sustituye los tokens de marca, en claro y en oscuro, por una escala calculada a partir de ese color. El texto de esos tokens SHALL llegar a 4,5:1 sobre su fondo, y el foco y los iconos, a 3:1.

#### Scenario: Color oscuro del cliente
- **WHEN** `brandCss("#0057b8")`
- **THEN** `--bg-brand-solid` es `#0057b8` en claro y los `utility-indigo-*` no aparecen

#### Scenario: Color demasiado claro
- **WHEN** `brandCss("#f7b500")`
- **THEN** `--bg-brand-solid` es un tono más oscuro del mismo matiz, con 4,5:1 frente al blanco

#### Scenario: Entrada no válida
- **WHEN** `brandCss("red; } body { display: none")`
- **THEN** lanza un error y no devuelve CSS
