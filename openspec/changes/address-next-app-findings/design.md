# Design

## Context

El cambio toca dos sitios: el MCP de la web (`apps/docs/src/features/mcp/`) y cinco componentes de `@jotis-me/react`. Cada arreglo es pequeño y no depende de los demás, así que va en su propio commit. Las decisiones de abajo son las que no salen solas del código.

## Goals / Non-Goals

**Goals:**
- que un agente conectado al MCP sepa, sin que se lo diga la persona, que tiene que buscar en Regula antes de crear;
- que ninguna lista de áreas escrita a mano se pueda volver a quedar atrás;
- arreglar los cinco componentes sin romper la API: solo se añade `plain`.

**Non-Goals:**
- componentes nuevos (`Card`, `Container`, toasts, `CopyValue`), que van en cambios propios;
- limpiar el HTML dentro de `TextEditor`.

## Decisions

### D1. Las instrucciones del MCP

Van en el segundo argumento de `new McpServer(info, { instructions })`, que el SDK manda en la respuesta a `initialize`. Están en inglés, como las descripciones de las herramientas (spec «Idioma de las herramientas»), y son cortas, porque el cliente las mete en el contexto del agente en cada sesión:

> Regula is the design system and the rulebook of the jotis.me suite. Before you create a component, a screen or a style, search Regula with `search` or `list_components`, read the card with `get_component`, and use what exists, composing it if needed. Create your own only when nothing fits, and say in the PR what you searched for. Standards (`list_standards`, `get_standard`) and design foundations (`list_foundations`, `get_foundation`) are here too: read them instead of guessing.

Alternativa descartada: alargar solo las descripciones de las herramientas. El agente las lee cuando ya ha decidido usar la herramienta, y el problema es que nunca llega a decidirlo.

### D2. El contrato sube a 1.2.0

`VER-012` sube la menor cuando se añade un campo, y `instructions` es un campo nuevo de la respuesta a `initialize`. `API_VERSION` pasa a `1.2.0`, y `API_HISTORY` gana su entrada. `CONTRACT_TOOLS` no cambia. Un cambio en la descripción de una herramienta no cambia el contrato.

### D3. Las áreas salen de `STANDARD_AREAS`

`tools.ts` y `guide.ts` construyen su lista desde `STANDARD_AREAS` (`src/lib/catalog.ts`), que un test ya compara con los YAML de `content/standards`. Así un área nueva aparece en los dos textos sin tocarlos. Se descarta quitar la lista de la descripción: el agente decide si llamar a `list_standards` leyendo esa descripción, y sin las áreas no sabe que hay normas de seguridad o de accesibilidad.

### D4. `AGT-013`

Va en `agents.yaml` detrás de `AGT-012`, con nivel `must`, `appliesTo: all` y verificación `review`. El ejemplo bueno es una PR que usa `VerificationCodeInput`; el malo, una app con su propio `OtpInput`. No hay comprobación automática: decidir si un componente propio «sirve» es cosa de la revisión. Regula no tiene excepción: es la fuente de los componentes, y los suyos nuevos pasan por OpenSpec.

### D5. `CodeSnippet` con `plain`

Una prop booleana `plain`. Cuando está, se pinta el texto de las líneas sin `highlight()` ni `highlightLines()`, y lo demás no cambia. Se descarta reutilizar `language="text"`: hoy `language` es solo el nombre de la pestaña, y darle a un valor un efecto oculto confundiría. También se descarta `highlight={false}`, porque `highlight` ya es la lista de líneas destacadas.

### D6. `CardHeader` sin fondo propio

`CardHeader` deja de pintar `bg-primary`: el fondo es el de la tarjeta que lo contiene. Al aplicar el cambio, la captura aprobada enseñó que el fallo no era solo el radio: en Regula el borde de una tarjeta suele ser un `inset box-shadow`, que se pinta debajo de los hijos, así que el fondo de la cabecera lo tapaba arriba y por los lados aunque el contenedor tuviera `overflow-hidden`. Sin fondo propio no tapa nada, sea `border` o sombra, y da igual el radio o si hay un envoltorio en medio.

Se descarta `rounded-t-[inherit]` (lo que proponía este design al principio): solo arreglaba las esquinas con un `border` de verdad, y solo siendo hijo directo. Lo que cambia para quien lo usa: una cabecera dentro de un contenedor sin fondo deja ver lo que haya detrás. Es lo esperable, porque la tarjeta es la que tiene el fondo, y el changeset lo dice. El `Card` contenedor es un cambio propio.

### D7. Título solo en `Alert` y `Notification`

`alertBody` (compartido) pone `self-center` en la columna de texto cuando no hay `description`, `actions` ni `extra`. Con cualquiera de ellos queda como está: arriba, alineado con el icono.

### D8. `VerificationCodeInput` fluido

- El `fieldset` pasa a ser un contenedor de consulta (`@container`).
- Cada casilla deja de ser `flex-none size-N` y pasa a `min-w-0 flex-1 aspect-square max-w-N`, con el máximo del tamaño pedido (64, 80 o 96px). Con sitio de sobra mide lo mismo que hoy, y cuando falta se encoge.
- La cifra usa `min(<tamaño de hoy>, <fracción>cqi)`, de modo que nunca crece y se encoge con el contenedor. Lo mismo el guion.
- La fracción se ajusta en la implementación hasta que el escenario de 280px pase con la cifra entera dentro de la casilla.

Sin prop nueva: no hay ningún caso en que se quiera desbordar. Con 280px, cada casilla mide unos 34px, por encima de los 24px de objetivo táctil mínimo (WCAG 2.2, 2.5.8).

### D9. `TextEditor`

Solo documentación: el JSDoc de `defaultValue` dice «HTML que se pinta tal cual: solo de confianza, o límpialo antes (DOMPurify u otro)». La ficha de la guía lo repite en su apartado de uso. `get_component` lo recoge solo, porque lee el JSDoc.

## Risks / Trade-offs

- **Las instrucciones son texto, no una regla:** un cliente MCP puede no pasárselas al agente. Por eso va también `AGT-013`, que se exige en la revisión.
- **Capturas aprobadas:** `CardHeader`, `Alert`, `Notification` y `VerificationCodeInput` cambian de aspecto. Se rehacen sus capturas en la misma PR, y la revisión las mira una a una.
- **`cqi` en navegadores viejos:** las unidades de contenedor funcionan en todos los navegadores que soporta la guía (Baseline 2023). Sin ellas, la cifra se queda en su tamaño de hoy.
- **Cabecera sin tarjeta:** con D6, un `CardHeader` puesto sobre un fondo que no es el de una tarjeta toma ese fondo. La ficha dice que la tarjeta pone el fondo.
