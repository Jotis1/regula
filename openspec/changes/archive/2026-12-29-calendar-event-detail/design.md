# Diseño

La maqueta aprobada es «Calendario con tarjetas flotantes», vista «Dentro».

## D1. `detail` aparte de `aside`

`aside` es un panel fijo de la vista de día. `detail` se abre y se cierra, y vale en las tres vistas. Mientras está abierto ocupa el sitio de `aside`: tres columnas no caben. La app pone `detail` al recibir `onSelectEvent` y lo quita en `onCloseDetail`, que también se llama con Escape.

## D2. Ancho y estrecho

Decide el ancho del calendario, no el de la ventana, como el resto del componente. El detalle mide 360 px. Por debajo de 896 px de calendario no quedaría sitio para siete columnas y se abre en un `Modal`. Se mide con `ResizeObserver`, porque un `Modal` no se puede elegir solo con CSS. Se pinta una sola vez, no dos con una escondida.

## D3. Foco

Al abrir, el foco va al detalle, y al cerrar vuelve al evento pulsado. El detalle ancho no atrapa el foco: el calendario se sigue usando, y pulsar otro evento cambia el contenido.

## D4. Pulsar un día

Con `onAddEvent`, el número del día abre su lista en un `Popover` de 272 px, con filas de 28 px y la fecha corta («Jueves 10»). Con el dedo las filas miden 36 px. El mínimo de las normas es 24. `onSelectDate` se sigue llamando. Sin `onAddEvent`, todo queda como hoy.

## D5. Piezas de `EventDetail`

`icon` y `color`, `title`, `time`, `endTime`, `date`, `place`, `media`, `actions`, `onEdit`, `onDelete`, `onClose` y `sections`. `sections` es una lista de grupos, cada uno con un `name` que oye un lector de pantalla, un `label` opcional que se ve y su `content`. Es una lista y no otro componente, como `items` en `DataList`: cada componente del paquete tiene su página, y un grupo suelto no vale para nada. Un vuelo deja `time` vacío y pone sus dos horas con sus ciudades en un grupo: entonces el día pasa a ser lo más grande. Dentro de los grupos van piezas que ya existen, como `AvatarLabel` y `Checkbox`.

## Riesgos

- El tamaño de `@jotis-me/react` crece: se mira contra `size-budget.json` antes de subir el límite.
- Al encogerse, los títulos del mes se cortan más. Se quedan con su nombre completo para el lector de pantalla y al pasar el ratón.
