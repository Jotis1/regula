# Elegir qué pestañas lleva el selector de color

## Why

El panel de `ColorPicker` y `ColorPickerDropdown` enseña siempre tres pestañas: sólido, degradado e imagen. Quien solo quiere un color, como el de una marca, no las puede quitar. Deja a la vista dos opciones que en su pantalla no hacen nada.

## What Changes

- Prop nueva `tabs` en `ColorPicker`: la lista de pestañas que se ven, en su orden. Por ejemplo, `["solid"]` o `["solid", "gradient"]`.
- Con una sola, el panel no enseña pestañas, solo su contenido.
- `ColorPickerDropdown` la acepta también.
- Sin `tabs`, todo sigue igual.

## Capabilities

### Modified Capabilities

- `component-library`: las pestañas del selector de color.

## Impact

- `packages/react`, con changeset menor. No rompe nada.
- La ficha y sus ejemplos, y por tanto el MCP.

## Fuera de este cambio

- Quitar la barra de opacidad del panel. Es otra opción, y hasta que alguien la pida, `ColorPicker` sin `type` ya no la lleva.
