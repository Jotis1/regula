# Proposal

## Why

`Slider` falla con el ratón y con el dedo. Reproducido el 2026-12-26 en la ficha de la web:

- Al activar `range` con el slider ya en pantalla, el segundo mando sale con `NaN`, a la izquierda del todo. Si se mueve y se quita `range`, se queda escondido y hace de tope: el valor no pasa de un número que parece al azar.
- Con el mando en el final visible de la pista, el valor es 96 o 97. En el principio, 8.
- Solo responde la línea, de 8 px de alto. Un clic 5 px por encima o por debajo no hace nada.

Los tests de ahora prueban sobre todo el teclado, y por eso no lo vieron.

## What Changes

- Cambiar `range` empieza de cero, con los valores de ese modo.
- El valor se calcula con el mismo recorrido que hace el mando: los extremos visibles son `min` y `max`, y un clic al 10 % da 10.
- La zona que responde mide 24 px de alto, como el mando. La línea se sigue viendo de 8 px.

El aspecto y las props no cambian. No rompe nada.

## Capabilities

### New Capabilities

Ninguna.

### Modified Capabilities

- `component-library`: cómo responde `Slider` al ratón y al dedo, y al cambio de `range`.

## Impact

- `packages/react/src/components/Slider.tsx` y sus tests, con un changeset `patch`. Lo usan también los ajustes de `ColorPicker`.
- `apps/docs`: la ficha de `Slider` y su e2e con ratón.
