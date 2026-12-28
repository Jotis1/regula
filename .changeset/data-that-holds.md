---
"@jotis-me/react": minor
---

Las tablas, los filtros, el calendario y las métricas aguantan datos reales y se pueden usar en un móvil.

- `Table`: ordena por lo que se lee en cada tipo de celda (el nombre en `avatar`, la etiqueta en `badge`…) y las fechas por fecha. Las filas sin dato van al final. La flecha apunta hacia arriba de menor a mayor.
- `Table`: una celda sin dato se queda vacía en lugar de romper la página. Sin filas se lee «Sin datos», o lo que pases en `empty`.
- `CalendarView`: en estrecho, el mes enseña puntos de color y la lista del día que se toca. «N más…» abre todos los eventos del día, que salen por hora.
- `CalendarView`: en estrecho, cada día de la semana se toca en toda su casilla y enseña con puntos si tiene eventos. La línea de la hora actual está a su altura y ya no tapa a medias la hora de al lado.
- `CalendarView`: en semana y día, un evento que pasa de medianoche sigue al día siguiente.
- `FilterMenu`: en un móvil, el valor de cada filtro tiene su propia línea.
- `FilterBar`: «Filtros», «Limpiar todo» y la lupa solo salen con `onOpenFilters`, `onClear` y `onOpenSearch`. Si los pintabas sin función, ya no se ven.
- `FilterBar`: en `advanced`, la X de cada condición va siempre al lado de su valor.
- `MetricCard`: `trend="flat"` para lo que sigue igual. Un cambio de cero lo usa solo. Un valor de `chart` que no es un número se salta.
- `Table`, `ActivityFeed` y `Message`: las iniciales son las del nombre y el apellido.
- `Table`, `ActivityFeed`, `CalendarView` y `MetricCard`: los textos largos caben a 320 px.
