# Proposal

## Why

`LOC-003` pide que los textos de la interfaz vivan en catálogos por idioma, fuera del código que los pinta. `LOC-004` pide frases completas, con plurales según las reglas del idioma. Regula las incumple, y las tiene declaradas como excepción hasta el 2027-03-31.

**En `@jotis-me/react`:**
- Los textos por defecto están en `internal/strings.ts`, que funciona casi como un catálogo pero no se puede sustituir. Son 183 entradas, usadas en 54 componentes.
- Unos 140 textos más están escritos dentro del JSX: 46 en `ColorPicker`, y 9 en `Message` y en `StreamScene`, entre otros.
- Solo 27 de los 130 componentes aceptan `labels`. Una app en otro idioma no puede cambiar el resto.
- Siete mensajes hacen el plural a mano (`n === 1 ? "1 voto" : …`).

**En la web:** unos 200 textos de interfaz (navegación, cabeceras, botones, etiquetas accesibles) están escritos en las páginas, las plantillas y los componentes de Astro.

## What Changes

- **Catálogo del paquete:** `internal/strings.ts` pasa a ser el catálogo `es`, exportado con su tipo `Messages`. Los mensajes con datos son funciones, y las que llevan plural lo resuelven con `Intl.PluralRules` del idioma del catálogo. Los textos que hoy están en el JSX entran también en él.
- **Proveedor `RegulaMessages` (nuevo):** recibe un catálogo entero o una parte y lo aplica a los componentes de cliente que tiene debajo. Sin proveedor, todo sigue en español.
- **`labels` en todos los componentes con textos:** cada uno acepta `labels` con sus claves, y esas claves mandan sobre el proveedor. Es la forma de traducir los Server Components, que no ven el contexto de React.
- **Web:** los textos de interfaz pasan a un catálogo `es` de la web, que leen las páginas, las plantillas y los componentes de Astro y de React. Quedan fuera:
  - el contenido (las fichas, las normas y los fundamentos), que ya vive en `content/`;
  - los datos de demostración de los ejemplos («Pago registrado»), que son contenido del ejemplo y no interfaz de la web.
- **`LOC-004`:** ningún mensaje del paquete ni de la web se monta concatenando trozos.
- **Excepciones:** `LOC-003` y `LOC-004` salen de `standards-exceptions.json`.
- **Rupturas:** ninguna en el comportamiento por defecto. Las props de texto sueltas que ya existen (`label`, `closeLabel`…) se mantienen. Changeset minor.

## Capabilities

### New Capabilities

(ninguna)

### Modified Capabilities

- `component-library`: catálogo `es` exportado, proveedor `RegulaMessages`, `labels` en todos los componentes con textos y plurales con `Intl.PluralRules`.
- `docs-site`: los textos de interfaz de la web viven en su catálogo.
- `standards-compliance`: Regula deja de declarar excepciones a `LOC-003` y `LOC-004`. El requisito que las declaraba se sustituye por uno que pide cumplirlas.

## Impact

- **`@jotis-me/react`:**
  - `internal/strings.ts` pasa a `messages/es.ts`;
  - nuevos `RegulaMessages` y `Messages`;
  - unos 75 componentes ganan `labels` o reciben claves nuevas en el que ya tenían;
  - tests de cobertura del catálogo.
- **Web:** un catálogo nuevo (`src/messages/es.ts`) y su función `t`. Cambian las plantillas, las páginas y los componentes, pero no el contenido.
- **MCP y fichas:** las fichas de componentes nombran `labels` donde se añade. `components.json` sale de los tipos, así que se actualiza solo.
- **Excepciones:** se borran sus dos entradas de `standards-exceptions.json`.
