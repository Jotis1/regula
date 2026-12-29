# Lo que han encontrado las tres apps de prueba

## Why

Tres agentes que no conocían Regula han hecho tres apps con la 0.24.0: gastos, panel de directo y gestor de proyectos. Las tres funcionan. Pero han salido dos fallos graves que ningún test veía, porque solo aparecen al juntar componentes, y varias cosas que las tres tuvieron que hacer a mano.

## What Changes

**Fallos graves**

- Un aviso con botón («Deshacer») tapa «Guardar» en un panel lateral abierto y no se va nunca. Pasa a colocarse encima del pie del panel, y se va solo a los 10 s.
- Escape no cierra un `Modal` ni un `Slideout` si el foco está en un `MultiSelect` cerrado.

**Fallos medios y leves**

- `NumberInput` enseña 2001 cuando su valor es 2000, con mínimo 1 y paso 50. Y ensancha la página a 320 px.
- `ProgressBar` mide 0 px en el pie de `MetricCard`.
- Los campos de `FilterBar` pierden su nombre para el lector de pantalla, y «Limpiar todo» puede salir dos veces. Sus vistas y su buscador tienen alturas distintas.
- Las casillas de `Table` se llaman «Seleccionar la fila 1» y no dicen qué fila es.
- `ChatBox` deja un hueco encima de un nombre muy largo.
- `StreamStatus` y `ButtonGroup` se estiran en una columna. `TreeView` se queda en 320 px y corta nombres con sitio libre.
- `CalendarView` en estrecho llama a `onSelectDate` al tocar un día que ya abre su lista.

**Opciones nuevas**

- `Table`: cada columna dice qué hace en estrecho, esconderse o bajar bajo la primera, y si su texto parte en líneas.
- `Table` y `CalendarView`: `headingLevel`.
- `CalendarView`: los eventos del mes son botones con `onSelectEvent`, y pueden llevar `id`.
- `ProgressBar`: `color`, para avisar y para el error.
- `ChatBox`: `selectIcon`, para que la marca no sea siempre una chincheta.
- `StreamPinnedMessage`: `size="sm"`.

**Guías**

- Cuatro recetas: lista de gestión, formulario con cambios sin guardar, tablero por columnas y panel de quien emite, con su overlay y la conexión cortada.
- La ficha de `Table` explica el orden con paginación y qué hacer en un móvil.
- El buscador del MCP encuentra lo que las apps buscaron sin éxito.
- `CMP-007` dice cuánto dura un aviso con botón y que «Deshacer» no puede ser la única forma de recuperar algo importante.

## Capabilities

### Modified Capabilities

- `component-library`, `docs-site` y `engineering-standards`.

## Impact

- `@jotis-me/react` sube a 0.25.0. Cambia lo que se ve sin tocar nada: los avisos con botón se van a los 10 s, `TreeView` ocupa su ancho, y `StreamStatus` y `ButtonGroup` dejan de estirarse en una columna.
- Cambian capturas aprobadas de esos componentes.

## Out of scope

- Un componente de tablero: con una sola app no se sabe aún qué forma pide. Va como receta.
- Varias acciones por mensaje dentro de `ChatBox`: serían botones dentro de un botón. La receta enseña la barra debajo del chat.
- Reintentar una subida en `FileUpload`, un hueco para `CommandMenu` en `SidebarNav`, una tarjeta genérica y el 3 % mínimo de `ProgressBar`, que viene del diseño.
- `get_guide` no faltaba: está publicada, y los agentes tenían una lista de herramientas anterior. Por eso las tres apps se repiten desde cero, leyendo las guías, antes de publicar.
- El hueco bajo `BarChart`: es el sitio del resumen, que la spec pide reservar para que la página no salte al elegir una barra.
