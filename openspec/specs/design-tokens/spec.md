# design-tokens Specification

## Purpose
Da a todas las apps de la suite jotis.me los mismos tokens semánticos de diseño (color, tipografía, espaciado, radios, sombras y foco), en claro y oscuro, como variables CSS, utilidades de Tailwind v4 y datos legibles por código.

## Requirements

### Requirement: Tokens semánticos de color con valor claro y oscuro
El paquete de tokens SHALL exponer cada token de color de la guía (fondos, texto, bordes, `fg-*`, estados, `utility-*`, `alpha-*`, `focus-ring`) con el nombre de la guía y un valor para el tema claro y otro para el oscuro, idénticos a los de la fuente de tokens del repo, que es la única fuente de esos valores para el paquete, la web y el artefacto generado.

#### Scenario: Valor claro por defecto
- **WHEN** una página carga el CSS de tokens sin activar el tema oscuro
- **THEN** `--text-primary` vale `#18181b` y `--bg-primary` vale el blanco de la guía

#### Scenario: Valor oscuro con la clase de tema
- **WHEN** un ancestro del elemento tiene la clase `dark-mode`
- **THEN** `--text-primary` vale `#fafafa` y el resto de tokens toman su valor oscuro

#### Scenario: Paridad con la guía
- **WHEN** se compara la lista de tokens que publica el paquete (variables CSS y exportación de TypeScript) con la lista de nombres de la guía, fijada en los tests del paquete
- **THEN** coinciden en nombre y orden, y quitar o renombrar un token obliga a cambiar esa lista en el mismo PR

### Requirement: Utilidades de Tailwind v4 con los nombres de la guía
El paquete SHALL incluir un fichero CSS para Tailwind v4 que registre los tokens en `@theme`, de modo que cada token sea la utilidad del mismo nombre (`bg-primary`, `text-brand-secondary`, `border-secondary`, `text-fg-quaternary`, `bg-utility-brand-50`, `bg-alpha-white/10`). La variante `dark:` SHALL activarse cuando un ancestro tiene la clase `dark-mode` y ninguno más cercano tiene la clase `light-mode`.

#### Scenario: Utilidad de color disponible
- **WHEN** un proyecto con Tailwind v4 importa el tema y usa `bg-brand-solid`
- **THEN** el CSS generado aplica el color `bg-brand-solid` de la guía y cambia en oscuro sin clases adicionales

#### Scenario: Variante dark redefinida
- **WHEN** un componente usa `dark:` en una clase
- **THEN** la variante se activa cuando un ancestro tiene la clase `dark-mode`, no por `prefers-color-scheme`

#### Scenario: Variante dark dentro de un tema claro forzado
- **WHEN** un elemento con una clase `dark:` está dentro de un `light-mode` que a su vez está dentro de un `dark-mode`
- **THEN** la clase `dark:` no se aplica

### Requirement: Escalas de tipografía, espaciado, radios y sombras
El tema SHALL exponer `text-xs`…`text-xl` y `text-display-xs`…`text-display-2xl` con sus alturas de línea (y −2 % de interletrado desde `display-md`), las familias `font-body`, `font-display` y `font-mono`, los radios `rounded-*` con los valores de la guía, las sombras `shadow-xs`…`shadow-xl` y `shadow-xs-skeuomorphic`, `max-w-container` (1280px) y `max-w-paragraph` (720px).

#### Scenario: Estilo de display
- **WHEN** se aplica `text-display-sm`
- **THEN** el texto mide 30px con altura de línea 38px

#### Scenario: Radio de botón
- **WHEN** se aplica `rounded-lg`
- **THEN** el radio es 8px

#### Scenario: Espaciado numérico
- **WHEN** se aplica `p-6`
- **THEN** el padding es 24px, el valor de `spacing-3xl`

### Requirement: Anillo de foco
El tema SHALL ofrecer las sombras `focus-ring-shadow` (hueco de 2px en `bg-primary` y anillo de 4px en `focus-ring`) y `focus-ring-error-shadow`, con el hueco en `#09090B` en oscuro.

#### Scenario: Foco en oscuro
- **WHEN** un control enfocado usa `focus-ring-shadow` dentro de `.dark-mode`
- **THEN** el hueco interior es `#09090B` y el anillo es `#615FFF`

### Requirement: Fuentes de la suite incluidas
El paquete SHALL incluir Geist, Geist Mono y Bricolage Grotesque en woff2 variable con sus `@font-face`, cargables sin depender de servicios de terceros.

#### Scenario: Fuentes sin red externa
- **WHEN** una app importa el CSS de fuentes y se sirve sin acceso a Google Fonts ni CDNs
- **THEN** los textos se pintan en Geist y los titulares en Bricolage Grotesque

### Requirement: Tokens legibles desde código
El paquete SHALL exportar los tokens como JSON y como módulo JS/TS tipado, con nombre, valor claro, valor oscuro y nota de uso, para que la web y las gráficas los lean sin parsear CSS.

#### Scenario: Leer un token en TypeScript
- **WHEN** un módulo importa los tokens y lee `text-primary`
- **THEN** obtiene `{ light: "#18181b", dark: "#fafafa" }` con tipos que rechazan nombres inexistentes en compilación

### Requirement: Tema claro forzado
El CSS de tokens SHALL publicar la clase `light-mode`, que dentro de su contenedor SHALL devolver cada token de color y de sombra a su valor claro, con los valores de la misma fuente de tokens que `:root`. Anidar un `dark-mode` dentro de un `light-mode` no está soportado.

#### Scenario: Claro dentro de oscuro
- **WHEN** un elemento está dentro de un `light-mode` que a su vez está dentro de un `dark-mode`
- **THEN** `--text-primary` vale `#18181b` y `--bg-primary` vale el blanco de la guía en ese elemento, y fuera del `light-mode` siguen con su valor oscuro

#### Scenario: Mismos valores que el tema claro
- **WHEN** se compara el bloque `light-mode` con los valores de `:root`
- **THEN** cada token que cambia entre temas tiene en `light-mode` el mismo valor que en `:root`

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

### Requirement: Contraste del texto de un campo vacío
`text-placeholder` SHALL tener al menos 4,5:1 sobre `bg-primary` en los dos temas.

#### Scenario: Campo vacío en oscuro
- **WHEN** se mide `text-placeholder` sobre `bg-primary` en el tema oscuro
- **THEN** el contraste es de 4,5:1 o más

### Requirement: Estilos de base de una app
Los estilos del paquete SHALL poner en la página la letra, el color del texto, el fondo, el color de la selección, el suavizado de letra y el color de marca en los controles nativos. La app SHALL poder cambiar cualquiera de ellos con una clase o una regla propia.

#### Scenario: Solo con los estilos importados
- **WHEN** una app importa los estilos y no pone ninguna clase en `<body>`
- **THEN** la página lleva el suavizado de letra, y una casilla nativa marcada va en el color de marca

#### Scenario: La app lo cambia
- **WHEN** la app pone `subpixel-antialiased` en `<body>`
- **THEN** manda la clase de la app

### Requirement: Escala de radios
La escala de radios SHALL ser 2, 4, 8, 10, 14, 18 y 26 px, de `radius-xs` a `radius-3xl`. Las casillas SHALL conservar 4 y 6 px.

#### Scenario: Un botón dentro de una tarjeta
- **WHEN** un `Button` va en una caja `rounded-xl` con 4 px de padding
- **THEN** el botón mide 10 px de radio, la caja 14, y el hueco es igual en la curva que en los lados

#### Scenario: Casilla
- **WHEN** se pinta `Checkbox` con `size="md"`
- **THEN** su caja tiene 6 px de radio

### Requirement: Familias que una app puede cambiar
Las familias del tema SHALL ser un valor por defecto: una app SHALL poder cambiar `--font-body`, `--font-display` y `--font-mono` con su propio `@theme inline`, sin tocar los paquetes.

#### Scenario: La letra de un cliente
- **WHEN** una app declara las tres familias en un `@theme inline` después de importar los estilos de Regula
- **THEN** `font-body`, `font-display`, `font-mono` y el texto sin clase usan las de la app

### Requirement: Una sola familia de grises
Los grises de los tokens y de los componentes SHALL salir de la escala `zinc` de Tailwind. Las marcas de terceros y las paletas que enseñan otros grises a propósito SHALL quedar fuera, escritas en una lista.

#### Scenario: Un gris de otra familia
- **WHEN** alguien escribe `#737373` en un componente que no está en la lista
- **THEN** los tests fallan y dicen dónde está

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
