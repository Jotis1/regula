---
"@jotis-me/react": minor
---

Un componente para enseñar archivos, el buscador de la app en el menú lateral y los fallos que salieron al revisar todas las capturas. No cambia ninguna prop que ya existiera.

- `FileAttachment`: nuevo. Un archivo con su icono, su nombre y un dato, como el peso; con `href`, es un enlace. Lo usan por dentro `Message`, `ActivityFeed`, `InlineCTA`, `Table` y `FileUpload`, que ahora enseñan un archivo igual. Sin icono propio lleva un documento en un recuadro.
- `SidebarNav`: `onOpenSearch` cambia el buscador por un botón con aspecto de campo que abre el de la app, y `searchShortcut` enseña su atajo. En `slim` es una lupa.
- `CommandMenu`, `Dropdown` y `ContextMenu`: en oscuro ya se ve qué fila está señalada.
- `ProgressSteps`: en oscuro, el paso actual destaca sobre los hechos.
- `ColorPicker`: en oscuro, una muestra negra ya no parece un hueco. La X va a la altura de las pestañas, las muestras empiezan donde su título y el código del color cabe entero.
- `ActivityFeed`: el punto de «sin leer» va a la altura del nombre en todos los elementos.
- `Modal`: con `layout="horizontal"` y `dividers`, los botones van a la derecha.
- `EmptyState`: con usuarios alrededor, ninguno se corta ni se pisa. La carpeta queda centrada.
- `FilterPanel`: dentro de un `Slideout`, el pie llega hasta abajo y no tapa el borde.
- `InlineCTA`: en oscuro se ve el icono del plan.
- `SocialButton`: en oscuro, los botones negros llevan borde.
- `FileUpload`: el icono de un archivo con error sale en rojo.
- `Pagination`: en grupo, la página actual no tapa el borde.
- `Dropdown`: la cuenta pequeña ya no corta un nombre corto.
- `StreamPoll`: la marca de la opción ganadora se ve sobre el vídeo.
- `StreamAlert`: grande y en un sitio estrecho, el dibujo no pisa la cifra.
- `CalendarView`: en semana y día, el título de un evento ocupa las líneas que quepan en su bloque. Los botones de la cabecera bajan juntos.
- `MetricCard`: los tres puntos van a la altura del título y pegados al borde.
- `Table`: la columna de selección y las estrellas quedan centradas en su fila.
- `ButtonGroup`: el icono de la opción elegida se distingue de los demás.
- `MultiSelect` y `ColorPickerDropdown`: la flecha mide lo mismo que en `Select`.
- `PageHeader`: las migas empiezan donde el título.
- `PricingCard`: con `icon-offset` y poco ancho, el icono no pisa el nombre.
- `Message`: un archivo o un audio ocupan lo que necesitan, no todo el ancho.
- `ChannelPanel`: la lista no lleva línea arriba ni hueco abajo.
