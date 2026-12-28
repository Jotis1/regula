# Una cabecera que vuelve al subir

## Why

En una página larga, la cabecera se va al bajar y hay que volver arriba del todo para buscar, cambiar de sección o abrir el menú. En el móvil se nota más, porque el menú solo está ahí.

## What Changes

- `HeaderNav` gana `revealOnScrollUp`: al bajar se esconde y al subir un poco vuelve, estés donde estés de la página. Sin ella, todo sigue como hoy.
- La web de Regula la usa, en el ordenador y en el móvil.
- El menú lateral, el índice de la página y la vista previa del ejemplo interactivo bajan mientras la cabecera está a la vista, para que no los tape.

## Capabilities

### Modified Capabilities

- `component-library`: `HeaderNav`.
- `docs-site`: la cabecera de la web.

## Impact

- `@jotis-me/react`: changeset `minor`. No rompe nada.
- `apps/docs`: cabecera, tres piezas que se quedan pegadas arriba, ficha y tests.

## Fuera de este cambio

- Una cabecera siempre fija. Quita sitio a la lectura, sobre todo en el móvil.
- `SidebarNav` y su barra del móvil.
