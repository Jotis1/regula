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

#### Scenario: Azul de Tailwind en la hoja de estilos
- **WHEN** una app pone `--brand-50: var(--color-blue-50)` y los otros diez en `:root`, después de importar Regula
- **THEN** los botones, los enlaces, el foco y los fondos de marca salen en azul, en claro y en oscuro

#### Scenario: Otro gris
- **WHEN** una app cambia las once variables de gris
- **THEN** cambian los textos, los bordes y los fondos neutros de todos los componentes

#### Scenario: Una parte de la página
- **WHEN** un elemento con `light-mode` cambia las variables de marca
- **THEN** solo cambia de color lo que hay dentro

### Requirement: La paleta de Tailwind disponible
`theme.css` SHALL dejar las variables de la paleta de Tailwind, para usarlas en las de marca y de gris. En el CSS de una app SHALL salir solo las que usa. Los componentes de Regula SHALL NOT usar sus clases.

#### Scenario: App que no cambia los colores
- **WHEN** una app no nombra ningún color de Tailwind
- **THEN** su CSS no lleva ninguna variable de la paleta

#### Scenario: Clase de la paleta en Regula
- **WHEN** alguien escribe `bg-blue-600` en un componente de este repo
- **THEN** `check:dev` falla y nombra `COL-001`

### Requirement: Todo se cambia en la hoja de estilos de la app
Cada clase de Regula SHALL leer la variable de su token: familias, tamaños de letra con su interlineado, radios, sombras, desenfoques, anchos y colores. Cambiar una variable en `:root`, después de importar Regula, SHALL cambiar todos los componentes que la usan. Sin cambiar ninguna, todo SHALL verse como antes.

#### Scenario: Otro radio
- **WHEN** una app pone `--radius-lg: 3px` en `:root`
- **THEN** los botones y los campos salen con ese radio

#### Scenario: Otra letra
- **WHEN** una app pone `--font-body` con su familia en `:root`
- **THEN** la interfaz entera usa esa letra

#### Scenario: Todo más apretado
- **WHEN** una app pone `--spacing: 0.2rem`
- **THEN** los rellenos y las separaciones de los componentes bajan en la misma proporción
