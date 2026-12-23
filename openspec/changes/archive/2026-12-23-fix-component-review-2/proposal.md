# Proposal

## Why

Segunda tanda del repaso de la guía componente a componente. Nueve componentes casi no se ven en su ejemplo interactivo, y otros siete tienen fallos propios. Todo se ha reproducido en la guía.

## What Changes

- **Ejemplo interactivo:** la caja que envuelve al componente ocupa todo el lienzo. Hoy se encoge al contenido y deja sin ancho a Progress Bar, Skeleton, Video Player, Phone Mockup, Blog Post Card, Subscribe Card, Job Post Card, Testimonial e Icon Tile. La marca `wide`, que se ponía a mano en cada componente, desaparece.
- `Table`: el borde se ve también a los lados de la cabecera. El desplegable de las celdas pasa a ser el de Regula.
- `MessageInput`: en foco, un solo borde, entero también en el tipo avanzado.
- `FilterMenu`, `FilterPanel` y `FilterBar`: campo y operador se eligen con la lista de `Select`, no con la del navegador.
- `LaptopMockup`: mismo marco a los dos lados y pantalla con esquinas redondas.
- `Banner`: en poco espacio, los botones bajan de línea. Hoy se montan sobre el texto.
- `Pagination`: en poco espacio cabe entera. Hoy se corta.
- El ejemplo de `Message` con archivo usa el icono de PDF del set, como pide `ICN-001`.

Las gráficas van en un cambio aparte.

## Capabilities

### New Capabilities

Ninguna.

### Modified Capabilities

- `component-library`: listas de los filtros y de las celdas, bordes a la vista, `Banner` y `Pagination` en poco espacio, y `LaptopMockup`.
- `docs-site`: el ejemplo interactivo da al componente todo el ancho.

## Impact

- `packages/react`: los ocho componentes, sus tests, límites de peso y un changeset `patch`.
- `apps/docs`: `Playground`, puntos de partida, e2e, capturas y miniaturas que cambien.
- Sin props nuevas ni cambios en las que hay.
