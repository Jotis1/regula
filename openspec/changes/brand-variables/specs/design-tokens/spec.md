## MODIFIED Requirements

### Requirement: Tokens de marca a partir de un color
`@jotis-me/tokens/brand` SHALL exportar `brandCss(color)`, que devuelve el CSS que cambia las variables de marca por una escala calculada a partir de ese color. El texto de los tokens que salen de ellas SHALL llegar a 4,5:1 sobre su fondo, y el foco y los iconos, a 3:1, en claro y en oscuro.

#### Scenario: Color oscuro del cliente
- **WHEN** se carga `brandCss("#0057b8")`
- **THEN** `--bg-brand-solid` vale `#0057b8` en claro y los `utility-indigo-*` no cambian

#### Scenario: Color demasiado claro
- **WHEN** se carga `brandCss("#f7b500")`
- **THEN** `--bg-brand-solid` vale un tono más oscuro del mismo matiz, con 4,5:1 frente al blanco

#### Scenario: Entrada no válida
- **WHEN** `brandCss("red; } body { display: none")`
- **THEN** lanza un error y no devuelve CSS

## ADDED Requirements

### Requirement: Variables de marca y de gris
`tokens.css` SHALL declarar `--brand-50` a `--brand-950` y `--gray-50` a `--gray-950`, y todo token de marca o de gris SHALL tomar su valor de ellas, en claro y en oscuro. Sin cambiarlas, cada token SHALL valer lo mismo que antes. Los `utility-indigo-*` y los colores de estado SHALL NOT depender de ellas.

#### Scenario: Azul en la hoja de estilos
- **WHEN** una app pone sus once tonos de azul en `:root`, después de importar Regula
- **THEN** los botones, los enlaces, el foco y los fondos de marca salen en azul, en claro y en oscuro

#### Scenario: Otro gris
- **WHEN** una app cambia las once variables de gris
- **THEN** cambian los textos, los bordes y los fondos neutros de todos los componentes

#### Scenario: Una parte de la página
- **WHEN** un elemento con `light-mode` cambia las variables de marca
- **THEN** solo cambia de color lo que hay dentro

### Requirement: Colores de Tailwind ya hechos
`@jotis-me/tokens` y `@jotis-me/react` SHALL traer un fichero CSS por cada color de Tailwind para la marca y por cada uno de los grises slate, gray, zinc, neutral y stone. El texto blanco sobre el botón principal SHALL llegar a 4,5:1 en todos los de marca.

#### Scenario: Una línea
- **WHEN** una app importa `@jotis-me/react/brand/blue.css` después de los estilos de Regula
- **THEN** la marca es el azul de Tailwind, sin instalar nada más

#### Scenario: Un color claro
- **WHEN** una app importa `brand/orange.css`
- **THEN** el botón principal usa un tono en el que se lee el texto blanco
