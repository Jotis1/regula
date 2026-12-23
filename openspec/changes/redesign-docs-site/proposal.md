# Proposal

## Why

La web de Regula no cumple varias de las normas de diseño que publica: su cabecera dice «Regula» donde `BRA-001` pide «jotis.me», escribe tamaños de texto a mano, trata Stream como una sección aparte y su portada es la misma plantilla que la del resto de la suite. Además, el artefacto «Jotis.me» que usa Claude Design no trae los iconos ni toda la escala de texto, así que un diseño hecho allí tiene que improvisarlos. Con las normas del `.fig` ya publicadas, es el momento de que Regula sea el primer ejemplo de sus propias reglas.

## What Changes

- **Portada nueva.** Un titular centrado sin antetítulo («Busca antes de construir.»), el buscador como acción principal y, alrededor, tarjetas con componentes reales desenfocados que un puntero de muestra va usando: enciende un interruptor, arrastra un slider, escribe en un campo. La tarjeta en uso se enfoca, y también la que el usuario señala con su ratón. Entre las tarjetas hay piezas propias de la suite, dos de ellas del directo. En el móvil las tarjetas van debajo del buscador, nítidas y sin puntero.
- **El resto de la portada se queda:** la historia de las cinco reglas, la comparación de claro y oscuro, la instalación, el mapa de secciones y la suite, sin antetítulos.
- **Excepción en `STA-003`.** La norma sigue prohibiendo el movimiento de adorno y pasa a permitir, donde se presenta el producto (una portada, una página de presentación, una demo o un onboarding), componentes de muestra que se usan solos, con condiciones. En una pantalla de trabajo no vale.
- **Stream deja de ser una sección.** Sale de la cabecera y del menú: sus grupos son grupos de Componentes. El área de normas `stream` desaparece y sus cinco normas pasan a Componentes como `CMP-010` a `CMP-014`. **BREAKING** para quien cite `STM-001` a `STM-005` o el área `stream` (de 28 áreas a 27).
- **La cabecera, el pie y el menú móvil dicen «jotis.me»**, con «Regula» como nombre de la app al lado.
- **Repaso de todas las páginas contra las normas de diseño**, con sus arreglos: tamaños de texto fuera de la escala, anchos de página fuera de `Container`, y lo que salga del repaso página a página.
- **Lo pendiente de `add-figma-design-rules`:** iconos de línea de 28 y 32 px (`ICN-006`) y dos composiciones con «Quitar» en rojo (`CMP-004`).
- **Artefacto para Claude Design:** el bundle expone los iconos de Untitled UI y la hoja trae toda la escala de texto y las familias como variables.
- **Arreglos de la auditoría del repo**, los que estén confirmados; se listan en `tasks.md`. Que `Input` y `Breadcrumbs` carguen en diferido su añadido opcional queda fuera: rompe el render en servidor (tarea 8.12).

Queda fuera: pasar comentarios y JSDoc a inglés.

## Capabilities

### New Capabilities

Ninguna.

### Modified Capabilities

- `docs-site`: cambian la portada, las secciones de la cabecera y la marca; se añade el comportamiento de las tarjetas vivas.
- `engineering-standards`: excepción de `STA-003`, desaparece el área Stream y sus normas pasan a Componentes.
- `mcp-server`: `list_standards` nombra 27 áreas.
- `design-system-artifact`: iconos en el bundle y escala de texto completa en la hoja.
- `standards-compliance`: Regula cumple las normas de diseño que se pueden comprobar con una búsqueda.

## Impact

- `apps/docs`: portada, cabecera, pie, menú móvil, navegación, catálogo de secciones, páginas con tamaños a mano, YAML de normas (`states`, `stream`, `components`), dibujos de las normas, tests y e2e, capturas aprobadas y el límite de JavaScript de `/`.
- `packages/react`: los componentes con iconos de 28 y 32 px y dos composiciones; con changeset.
- `scripts/artifact`: entrada del bundle, hoja y guía; después hay que actualizar el artefacto «Jotis.me».
- Consumidores de `/standards.json` y del MCP: las normas `STM-*` cambian de ID y de área. Se anota en el historial del contrato.
