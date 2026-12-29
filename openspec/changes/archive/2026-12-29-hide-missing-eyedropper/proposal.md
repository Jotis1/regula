# La pipeta solo sale donde funciona

## Why

La pipeta de `ColorPicker` usa el cuentagotas del navegador. Firefox, Safari y los móviles no lo tienen, y ahí el botón sale apagado, sin decir por qué: parece roto y no hay forma de encenderlo.

## What Changes

- **`ColorPicker` esconde la pipeta** si el navegador no tiene cuentagotas. Donde lo tiene, sigue igual.

## Capabilities

### Modified Capabilities

- `component-library`: la pipeta de `ColorPicker`.

## Impact

- `@jotis-me/react`: changeset de parche.
- `apps/docs`: ficha de `ColorPicker`.

## Fuera de este cambio

- Un cuentagotas propio para los navegadores que no lo traen.
