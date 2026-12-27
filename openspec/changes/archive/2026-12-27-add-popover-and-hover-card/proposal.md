# Proposal

## Why

Regula tiene paneles flotantes para menús, calendarios y burbujas, pero ninguno que admita contenido libre. Quien necesita un panel con un formulario corto o la ficha de una persona tiene que hacérselo.

## What Changes

- `Popover`: panel con contenido libre que se abre al pulsar un botón.
- `HoverCard`: tarjeta con más información que se abre al pasar por encima o al llegar con el teclado.
- Las fichas de `Tooltip`, `Dropdown`, `Popover` y `HoverCard` dicen cuándo usar cada uno.

Fuera de este cambio: que el editor de texto pida los enlaces en un `Popover` en vez de con la ventana del navegador. Es una mejora clara, pero va aparte.

## Capabilities

### New Capabilities

Ninguna.

### Modified Capabilities

- `component-library`: los dos componentes nuevos.

## Impact

Solo `@jotis-me/react` y sus páginas. No rompe nada ni añade dependencias: reutiliza el panel interno `Floating`.
