---
"@jotis-me/react": minor
"@jotis-me/tokens": minor
"@jotis-me/assets": minor
---

Los fallos que encontraron las dos auditorías anteriores a la beta, corregidos.

- `NumberInput`: entrega siempre el número que enseña, dentro de `min` y `max`, también si la app guarda el valor.
- `Select`: con buscador, Enter salta las opciones desactivadas y `autoComplete` llega al campo.
- `MultiSelect`: conserva lo elegido que no está en la lista, «Elegir todo» añade solo lo que se ve, y acepta `form`, `aria-label` y opciones con `disabled`.
- `CommandMenu` y `TagInput`: el Enter que termina de componer una palabra (japonés, chino, coreano) no ejecuta ni añade nada.
- `TreeView`: Escape no quita las marcas.
- `ColorPicker`: un campo sin cifras no cambia el color, y se puede guardar el primero de la paleta.
- `Notification` y `ChatBox`: la pausa acaba si desaparece lo que tenía el foco.
- `CalendarView`: la línea de la hora avanza, no rompe la carga de una página pintada en el servidor, y los eventos fuera de `hours` no se alcanzan con el teclado.
- `StreamGoal`: 29 de 100 es un 29 %, no un 28 %.
- `ChatBox`: sin `onSelect` pinta los 100 últimos mensajes, así que un directo largo no lo frena.
- `NowPlaying` y los avatares: una imagen que falló se vuelve a pedir cuando vuelve su dirección.
- `Terminal`: con `typing`, sigue escribiendo aunque la página se repinte.
- `TextEditor`: se puede aplicar dos veces seguidas el mismo tamaño o la misma letra.
- `VideoPlayer`: empieza limpio con otro vídeo, y activar el sonido con el volumen a cero se oye.
- `Carousel`: un arrastre que se suelta fuera de la ventana no sigue.
- `CodeSnippet`: siempre hay una pestaña elegida, y funcionan Inicio y Fin.
- `Table`: ordena más rápido las listas largas.
- `FieldGroup`: un lector de pantalla dice que es obligatorio. El texto se cambia con `requiredLabel`.
- `FilterBar`: `labels` cambia todos los textos de `advanced`.
- `Pagination`: enseña un `pageSize` que no está en la lista. `FileUpload` no dice «0 bytes» de un archivo sin tamaño. `MetricCard` pinta una línea con un solo dato.
