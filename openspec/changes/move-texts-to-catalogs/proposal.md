# Proposal

## Why

`LOC-003` pide que los textos de la interfaz vivan en catálogos por idioma, fuera del código que los pinta. `LOC-004` pide frases completas, con plurales según las reglas del idioma. Regula las incumple, y las tiene declaradas como excepción hasta el 2027-03-31.

**En `@jotis-me/react`:**
- Los textos por defecto están en `internal/strings.ts`, que funciona casi como un catálogo pero no se puede sustituir. Son 183 entradas, usadas en 54 componentes.
- Unos 140 textos más están escritos dentro del JSX: 46 en `ColorPicker`, y 9 en `Message` y en `StreamScene`, entre otros.
- Solo 27 de los 130 componentes aceptan `labels`. Una app en otro idioma no puede cambiar el resto.
- Siete mensajes hacen el plural a mano (`n === 1 ? "1 voto" : …`).

**Fuera de este cambio: la web.** Tiene unos 200 textos de interfaz escritos en sus páginas y componentes, pero solo está en español y no hay plan de traducirla. Se hará más adelante, y mientras tanto sigue con su excepción.

## What Changes

- **Catálogo del paquete:** `internal/strings.ts` pasa a ser el catálogo `es`, exportado con su tipo `Messages`. Los mensajes con datos son funciones, y las que llevan plural lo resuelven con `Intl.PluralRules` del idioma del catálogo. Los textos que hoy están en el JSX entran también en él.
- **Proveedor `RegulaMessages` (nuevo):** recibe un catálogo entero o una parte y lo aplica a los componentes de cliente que tiene debajo. Sin proveedor, todo sigue en español.
- **Todo texto se puede cambiar en su componente:** con su prop suelta o con `labels`, que ganan los componentes que no tenían ninguna de las dos. Mandan sobre el proveedor. Es la forma de traducir los Server Components, que no ven el contexto de React.
- **`LOC-004`:** ningún mensaje del paquete se monta concatenando trozos.
- **Excepciones:** `LOC-003` y `LOC-004` siguen en `standards-exceptions.json`, pero solo para la web, con su motivo nuevo.
- **Rupturas:** ninguna en el comportamiento por defecto. Las props de texto sueltas que ya existen (`label`, `closeLabel`…) se mantienen. Changeset minor.

## Capabilities

### New Capabilities

(ninguna)

### Modified Capabilities

- `component-library`: catálogo `es` exportado, proveedor `RegulaMessages`, textos sustituibles en cada componente y plurales con `Intl.PluralRules`.

## Impact

- **`@jotis-me/react`:**
  - `internal/strings.ts` pasa a `messages/es.ts`;
  - nuevos `RegulaMessages` y `Messages`;
  - unos 75 componentes leen sus textos del catálogo, y los que lo necesitan ganan `labels` o claves nuevas en el que ya tenían;
  - `CalendarView`, `DatePicker`, `NumberInput` y `ColorPicker` siguen el `locale` del catálogo en fechas y números;
  - tests de cobertura del catálogo.
- **MCP y fichas:** las fichas de componentes nombran `labels` donde se añade. `components.json` sale de los tipos, así que se actualiza solo.
- **Excepciones:** sus dos entradas en `standards-exceptions.json` pasan a cubrir solo la web.
