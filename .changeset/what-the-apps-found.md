---
"@jotis-me/react": minor
---

Arreglos y opciones que salieron al hacer tres apps de prueba con Regula.

- `ToastProvider`: con un `Modal` o un `Slideout` abierto, los avisos suben para no tapar sus botones.
- `Notification`: un aviso con `actions` se va solo a los 10 s. Si no se puede perder, pasa `autoClose={false}`.
- `MultiSelect`: con la lista cerrada, Escape cierra el `Modal` o el `Slideout` en el que está.
- `NumberInput`: enseña siempre el `value` que recibe, aunque no caiga en un paso desde `min`, y cabe en un móvil.
- `Table`: `narrow` dice qué hace cada columna si no hay sitio, esconderse o bajar bajo la primera, y `wrap` deja partir el texto. Las casillas se llaman como la primera columna: si un test buscaba «Seleccionar la fila 1», cámbialo.
- `Table` y `CalendarView`: `headingLevel` pone el nivel de su título.
- `CalendarView`: con `onSelectEvent`, los eventos del mes son botones, y cada evento admite `id`. En estrecho, tocar un día del mes ya no llama a `onSelectDate`: solo enseña su lista.
- `FilterBar`: cada campo de `fields` se anuncia con su etiqueta, «Limpiar todo» sale una sola vez, y las vistas miden lo mismo que el buscador. En `simple`, la búsqueda y los filtros comparten fila en un móvil.
- `ProgressBar`: `color` pinta la barra en verde, amarillo o rojo. Ya no desaparece en el pie de `MetricCard`, y con 0 no pinta nada.
- `ChatBox`: `selectIcon` cambia la chincheta de los mensajes que se eligen, y un nombre muy largo ya no deja un hueco. Con `onSelect`, se para mientras alguien elige y dice que está en pausa: si ya lo parabas tú, quítalo.
- `StreamPinnedMessage`: `size="sm"`, para un panel.
- `Table`: si pasas `onChange` a una celda `select`, el valor lo llevas tú: hasta que no cambias la fila, se ve el de antes. Una columna `action-icons` con `align: "right"` pone sus botones a la derecha.
- `SidebarNav`: `menuOpen` y `onMenuOpenChange` abren y cierran desde la app el menú del móvil. Un `CommandMenu` abierto desde ese menú enfoca su buscador.
- `DatePicker`: en un rango, los dos campos enseñan entero cómo se escribe la fecha.
- `TreeView`: los nombres de sus controles van en el idioma de Regula, no en el del navegador.
- `TreeView`: ocupa el ancho de su caja. Si contabas con sus 280 a 360 px, ponle `max-w-[320px]`.
- `ButtonGroup` y `StreamStatus`: miden lo que su contenido también en una columna. Con más ancho, las opciones de `ButtonGroup` se lo reparten.
- `LineChart` y `BarChart`: la burbuja de `marker` no se sale por arriba: si no cabe, va bajo su punto.
- `SectionHeader`: sin descripción, el título queda centrado con sus botones.
- `AppIcon`: con `label=""` es un adorno, para cuando su nombre ya está al lado.
