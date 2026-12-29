---
"@jotis-me/react": minor
---

El evento se abre dentro del calendario, y hay una pieza nueva para enseñarlo.

- `CalendarView`: con `detail`, el calendario se encoge y enseña a su derecha lo que se abre al pulsar un evento, en las tres vistas. En un calendario estrecho se abre en una ventana. `onCloseDetail` avisa al cerrarlo y `selectedEvent` marca el evento abierto.
- `CalendarView`: con `onAddEvent`, pulsar un día del mes abre una tarjeta pequeña con sus eventos y un botón «Añadir».
- `CalendarView`: en las listas de un día, la hora va delante del título y las filas son algo más bajas con ratón.
- `EventDetail`: el detalle de un evento por piezas, con la hora como lo más grande y grupos sin etiquetas de más.
