# Design

## Context

Medido en la guía con Chromium. El detalle de cada fallo está en la propuesta. Las causas que no se ven a simple vista:

- `ButtonGroup`: el borde es una sombra interior del contenedor, y los botones se pintan encima.
- `Pager`: `basis-60` es ancho en fila, pero alto en columna.
- `FilterBar`: el texto oculto conserva el hueco y el relleno del botón.
- `ColorPickerDropdown` funciona: el ejemplo le pasa `isOpen={false}`, que lo deja controlado y cerrado.

## Goals / Non-Goals

**Goals:**
- Arreglar cada fallo en su causa, sin props nuevas.

**Non-Goals:**
- Los componentes que van detrás de Spotlight en la lista: irán en otra tanda.
- Ocho cuadraditos en `Spotlight`, como en Adobe: en un botón pequeño quedan amontonados.

## Decisions

### D1. `TextEditor` sigue la norma que ya hay
La spec dice que un campo en foco lleva solo el borde de 2 px. No hace falta requisito nuevo.

### D2. `Spotlight`: marco de 1 px a 8 px del contenido
Cuadraditos de 8 px, blancos también en oscuro, como los de Figma. Decorativos y sin eventos: no se pueden arrastrar.

### D3. El panel de filtros, en el ejemplo y no en `FilterBar`
`FilterBar` avisa con `onOpenFilters` y la app decide qué abrir. El ejemplo lo une a `FilterPanel`, que ya existe.

## Risks / Trade-offs

- [Una app que ya ponía a mano el margen de abajo de `Modal` lo verá doble] → Se dice en las notas. En la guía pasaba en dos composiciones, ya corregidas.
- [`Spotlight` cambia de aspecto en las apps] → Versión `minor`, con aviso en las notas.
- [El marco recto puede parecer editable] → No cambia el cursor ni recibe clics.
