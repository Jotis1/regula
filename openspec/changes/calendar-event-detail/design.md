# Diseño

La maqueta aprobada es «Calendario con tarjetas flotantes», vista «Dentro».

## D1. `detail` aparte de `aside`

`aside` es un panel fijo de la vista de día. `detail` se abre y se cierra, y vale en las tres vistas. Mientras está abierto ocupa el sitio de `aside`: tres columnas no caben. La app pone `detail` al recibir `onSelectEvent` y lo quita en `onCloseDetail`, que también se llama con Escape.

## D2. Ancho y estrecho

Decide el ancho del calendario, no el de la ventana, como el resto del componente. El detalle mide 360 px. Por debajo de 896 px de calendario no quedaría sitio para siete columnas y se abre en un `Modal`. Se mide con `ResizeObserver`, porque un `Modal` no se puede elegir solo con CSS. Se pinta una sola vez, no dos con una escondida.

## D3. Foco

Al abrir, el foco va al detalle, y al cerrar vuelve al evento pulsado. El detalle ancho no atrapa el foco: el calendario se sigue usando, y pulsar otro evento cambia el contenido.

## D4. Pulsar un día

Con `onAddEvent`, el número del día abre su lista en un `Popover` de 272 px, con filas de 32 px y la fecha corta («Jueves 10»). Con el dedo las filas miden 44 px. `onSelectDate` se sigue llamando. Sin `onAddEvent`, todo queda como hoy.

## D5. Piezas de `EventDetail`

`icon` y `color`, `title`, `time`, `date`, `place`, `media`, `actions`, `onEdit`, `onDelete`, `onClose` y `children`. Los grupos son `EventDetailSection`, con un `name` que oye un lector de pantalla y un `label` opcional que se ve. `time` admite cualquier contenido: así un vuelo pone sus dos horas con sus ciudades. Dentro de los grupos van piezas que ya existen, como `AvatarLabel` y `Checkbox`.

## Riesgos

- El tamaño de `@jotis-me/react` crece: se mira contra `size-budget.json` antes de subir el límite.
- Al encogerse, los títulos del mes se cortan más. Se quedan con su nombre completo para el lector de pantalla y al pasar el ratón.
