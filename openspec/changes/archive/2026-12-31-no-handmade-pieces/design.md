# Diseño

## Lo consultado en Regula

- Componentes: `Disclosure`, `Accordion`, `Modal`, `Slideout`, `Table`, `Input`, `Select`, `Textarea`, `ProgressBar`. Son los que nombra el mensaje.
- Normas: `AGT-013`. El cambio no pinta interfaz.

## D1. Dentro de `check:dev`, no un test aparte

`scripts/check-dev.ts` ya lee el código archivo a archivo, corre en el CI y sabe leer las excepciones con motivo (`regula-ignore`). Es una función más, `handmadeProblems`, al lado de `designProblems`, sin dependencias.

## D2. Qué etiquetas

| A mano | Lo que nombra el mensaje |
| --- | --- |
| `<details>` | `Disclosure` o `Accordion` |
| `<dialog>` | `Modal` o `Slideout` |
| `<table>` | `Table` |
| `<select>` | `Select` |
| `<textarea>` | `Textarea` |
| `<input>` | `Input`, `Checkbox`, `RadioGroup` o el campo que toque |
| `<progress>`, `<meter>` | `ProgressBar` |

`<input type="hidden">` pasa: no se ve.

## D3. Dónde mira

- En `apps/docs/src` y en `examples/`, en los `.tsx` y `.astro`.
- No en `packages/react`, que es quien hace las piezas, ni en los tests, ni en los dibujos de lo que está mal (`standards/visuals`).
- No en los comentarios: `PropsTable.astro` y `SideNav.astro` hablan de `<details>` sin escribirlo.

## Riesgos

- **Una etiqueta dentro de un texto de código de muestra daría una falsa alarma.** Hoy no hay ninguna. Si aparece, se anota su excepción.
