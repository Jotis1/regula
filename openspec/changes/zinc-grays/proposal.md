# Los grises pasan a zinc

## Why

Los grises de Regula son los `neutral` de Tailwind, grises puros. Junto al índigo de la marca se ven algo marrones. Jotis comparó la web con `neutral`, `zinc`, `gray` y `slate` el 2026-12-30 y eligió `zinc`: menos marrón, sin el azul de los otros dos, que le quita protagonismo a la marca.

## What Changes

- **Cada gris de los tokens** pasa al `zinc` del mismo escalón, en claro y en oscuro.
- **Los grises escritos a mano en componentes** (`CreditCard`, `TextEditor`, `TokenSwatch` y el icono de app en `mono`) cambian igual.
- **Los nombres no cambian.** `utility-neutral-500` sigue llamándose así: dice su papel, no de qué paleta sale.

## Capabilities

### Modified Capabilities

- `design-tokens`, `brand-assets` y `component-library`: los valores que nombran.

## Impact

- **Cambia el aspecto de todas las apps** que actualicen, sin tocar su código. Quien haya copiado un hexadecimal a mano verá los dos grises juntos.
- Va en la 0.29.0, con `Card`.
- Se vuelven a hacer todas las capturas aprobadas y las del índice de componentes.

## Out of scope

- Las marcas de terceros: logos, medios de pago y botones de Google, Apple y demás. Sus colores son suyos.
- La marca, los colores de estado y las transparencias de negro y blanco.
- El contraste de lo que ya estaba en la lista de excepciones.
