# El evento, dentro del calendario

## Why

`CalendarView` avisa de que se ha pulsado un evento, pero no tiene dónde enseñarlo: las tres apps de prueba acabaron en un panel lateral o en una ventana encima. Y al dibujar el detalle salió algo que ninguna norma dice: un dato que se entiende solo no necesita etiqueta.

## What Changes

**`CalendarView`**

- `detail`: lo que se abre al pulsar un evento. El calendario se encoge y el detalle se pone a su derecha, dentro del mismo borde, en mes, semana y día. En estrecho se abre en una ventana.
- `selectedEvent`: el `id` del evento abierto, que queda marcado.
- `onAddEvent`: pulsar un día abre su lista en una tarjeta compacta, con un botón «+ Añadir».
- Con el detalle abierto, la hora de cada evento del mes baja a una segunda línea en vez de perderse.
- En las listas de un día, la hora va primero.

**`EventDetail`, un componente nuevo**

- Piezas sueltas y no una lista cerrada de tipos: icono, título, hora, día, sitio, imagen, acciones y los grupos que hagan falta.
- La hora es lo más grande y el día va debajo. Los grupos se separan con espacio, sin líneas, y su etiqueta es opcional.

**Norma y ejemplos**

- `CPS-011`: «Cuando un dato se entienda solo, enséñalo sin etiqueta».
- Cuatro ejemplos con su código: reunión, vuelo, plan con foto y entrega con tareas. Y una receta de calendario.

## Capabilities

### Modified Capabilities

- `component-library`, `docs-site`, `engineering-standards` y `mcp-server`.

## Impact

- `@jotis-me/react` sube a 0.26.0. Sin tocar nada solo cambia el orden de las listas de un día: la hora pasa delante.
- Capturas nuevas de `CalendarView` y de `EventDetail`.

## Out of scope

- El formulario para crear un evento: la app lo hace con `Modal` y los campos que ya hay. Va en la receta.
- Arrastrar eventos, eventos de varios días y calendarios compartidos.
- Un componente para el trayecto de un vuelo: va como ejemplo.
- Repasar las demás fichas y la web con `CPS-011`: entra en la revisión de composición de antes de la beta.
