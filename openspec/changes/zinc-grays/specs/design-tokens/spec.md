## MODIFIED Requirements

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

### Requirement: Anillo de foco
El tema SHALL ofrecer las sombras `focus-ring-shadow` (hueco de 2px en `bg-primary` y anillo de 4px en `focus-ring`) y `focus-ring-error-shadow`, con el hueco en `#09090B` en oscuro.

#### Scenario: Foco en oscuro
- **WHEN** un control enfocado usa `focus-ring-shadow` dentro de `.dark-mode`
- **THEN** el hueco interior es `#09090B` y el anillo es `#615FFF`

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

## ADDED Requirements

### Requirement: Una sola familia de grises
Los grises de los tokens y de los componentes SHALL salir de la escala `zinc` de Tailwind. Las marcas de terceros y las paletas que enseñan otros grises a propósito SHALL quedar fuera, escritas en una lista.

#### Scenario: Un gris de otra familia
- **WHEN** alguien escribe `#737373` en un componente que no está en la lista
- **THEN** los tests fallan y dicen dónde está
