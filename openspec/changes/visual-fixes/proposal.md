# Arreglos visuales, una pieza para los archivos y el buscador del menú

## Why

Una revisión de las capturas de todos los componentes encontró fallos que llevaban tiempo ahí: en oscuro no se ve qué fila de un menú está señalada, los botones de un modal salen al lado contrario y un mismo archivo se dibuja de cuatro formas. Los tests miran cada componente por separado y no comparan hermanos.

## What Changes

**`FileAttachment`, un componente nuevo**

- Enseña un archivo: su icono, su nombre y un dato como el peso. Con `href`, es un enlace.
- Lo usan por dentro `Message`, `ActivityFeed`, `InlineCTA`, `Table` y `FileUpload`. Y también los ejemplos de `EventDetail`.

**`SidebarNav` abre el buscador de la app**

- `onOpenSearch`: el buscador del menú pasa a ser un botón con aspecto de campo, con la lupa y el texto a la izquierda y el atajo a la derecha. Abre lo que diga la app, normalmente `CommandMenu`.
- `searchShortcut`: el atajo que se enseña. Sin él, no sale ninguno.
- Dos apps de prueba se lo inventaron, cada una a su manera, y una acabó en un botón que parecía un campo con el texto centrado.

**Fallos que se ven (15)**

1. `CommandMenu`, `Dropdown` y `ContextMenu`, en oscuro: la fila señalada no se distingue.
2. `ProgressSteps`, en oscuro: el paso actual se ve como los hechos.
3. `ColorPicker`, en oscuro: una muestra negra parece un hueco vacío.
4. `ActivityFeed`: el punto de «sin leer» se descoloca desde el segundo elemento.
5. `Modal` horizontal con `dividers`: los botones van a la izquierda y su ficha dice a la derecha.
6. `EmptyState` con usuarios alrededor: dos avatares cortados y dos que se pisan.
7. `FilterPanel` dentro de `Slideout`: el pie no llega abajo y tapa el borde.
8. `InlineCTA` de cambio de plan, en oscuro: el icono casi desaparece.
9. `SocialButton` de Apple, X y Figma, en oscuro: el botón se funde con el fondo.
10. `FileUpload` con error: el icono de aviso sale en gris.
11. `Pagination` en grupo: la página actual rompe el borde.
12. `Dropdown` de cuenta pequeña: corta un nombre corto.
13. `StreamPoll`: la marca de la opción ganadora casi no se ve sobre el vídeo.
14. `StreamAlert` grande y estrecha: el dibujo pisa la cifra.
15. `CalendarView` en semana y día: el título se corta en una línea aunque el bloque tenga sitio.

**Retoques (23)**

- En componentes: `MetricCard`, `Table` (dos), `CalendarView` (cabecera), `ColorPicker` (tres), `ButtonGroup`, `Select` y compañía (la flecha), tarjetas de `SidebarNav`, `EmptyState` (la carpeta), `PageHeader`, `PricingCard`, `Message` y `ChannelPanel`.
- En ejemplos: datos repetidos, códigos QR y tarjetas de plan a mano, iconos de otro tamaño, el asistente y el recuadro de la fecha.
- La lista entera, con su arreglo, está en `tasks.md`.

## Capabilities

### Modified Capabilities

- `component-library` y `docs-site`.

## Impact

- `@jotis-me/react` sube a 0.27.0. No cambia ninguna prop que ya exista. Un archivo sin icono propio se ve distinto: ahora lleva su recuadro.
- Cambian las capturas de unas 25 fichas. Se miran una a una, antes y después.

## Out of scope

- Normas nuevas. Cómo enseña cada app la prioridad o dónde pone el tema lo decide quien la hace.
- El contador de «Filtros», distinto en `FilterBar` y `FilterMenu`: puede venir así del diseño original.
- El icono de alerta en los campos con error, que unos llevan y otros no, y las casillas en rojo de `FieldGroup`: es una decisión, no un fallo.
- Otra revisión visual completa. Movimiento, ratón encima y móvil van en las pruebas de una persona antes de la beta.
