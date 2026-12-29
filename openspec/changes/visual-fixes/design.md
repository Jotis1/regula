# Diseño

## D1. `FileAttachment` es público

Las apps también enseñan archivos, y hoy lo dibujan a mano como nuestros ejemplos. Props: `name`, `detail` (texto libre: «720 KB»), `icon`, `href` y `className`. Nada más: quitar, progreso y errores siguen en `FileUpload`, que es otro trabajo.

`detail` y no `size`, porque en los demás componentes `size` es `sm`, `md` o `lg`.

Sin `icon`, el recuadro de `FeaturedIcon` que ya usa `FileUpload`. Con `icon`, el icono del tipo a 40 px, como ahora.

El nombre se corta con puntos suspensivos cuando no cabe. En `Table` sigue sin cortarse, porque allí manda el ancho de la columna.

## D2. Los menús usan `RAISED`

Ya existe y lo usan `DatePicker`, `FilterMenu` y `MultiSelect`. Se pone en el panel, así vale para todas sus filas.

## D3. El paso actual, en oscuro

En claro lo distingue el color de marca. En oscuro ese color y el de los hechos son el mismo gris. El actual pasa a `text-primary` y los hechos se quedan como están, solo en oscuro. Si en la captura no basta, los hechos bajan a `text-tertiary`.

## D4. Botones sociales en oscuro

El negro es una decisión escrita y se queda. Se añade el borde gris que ya lleva `AppStoreBadge`.

## D5. El título en semana y día

Ocupa las líneas que dé el alto del bloque, y la hora se queda debajo. El mes no cambia: ahí la celda crecería.

## D6. El buscador del menú, como botón

Con `onOpenSearch` gana a `search`: hay un buscador, no dos. Va donde el de siempre, bajo la marca, también en el menú del móvil, que se cierra al pulsarlo para no quedarse encima. En `slim` es una lupa con su nombre en un `Tooltip`.

Es un `button` y no un campo de solo lectura: un lector de pantalla tiene que oír que abre algo. El atajo lo registra la app, como en `CommandMenu`, y se enseña con `Kbd`.

## D7. Cómo se comprueba

Un arreglo de colocación lleva una prueba que mide en el navegador cuando un test de unidad no lo vería: punto de `ActivityFeed`, pie de `FilterPanel`, botones de `Modal`, avatares de `EmptyState` y fila señalada de los menús. Lo demás lo cubren las capturas aprobadas.
