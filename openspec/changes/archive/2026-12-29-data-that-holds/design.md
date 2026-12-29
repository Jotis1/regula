# Diseño

## Por qué se ordena

Cada tipo de celda tiene un texto o un número que es el que se lee: el nombre en `avatar` y `file`, la etiqueta en `payment`, `badge` y la opción elegida de `select`, el valor en `trend`, el título en `text`, los nombres seguidos en `badges` y cuántas personas hay en `avatar-group`. La tabla compara eso. `sortValue` sigue mandando, y ahora admite también una fecha o ningún valor.

Si lo que se lee es un nodo de React, la tabla no puede saber qué pone: hace falta `sortValue`. Una cifra ya escrita, como «1.234 €», se compara como texto y también lo necesita. Se dice en la ficha.

Las filas sin dato van al final en los dos sentidos: así no tapan lo que se busca. Un número que no es válido cuenta como sin dato.

## La celda sin dato

Se queda vacía, como ya pasa en las columnas sin `type`. Escribir «Sin dato» en cada hueco llenaría la tabla de ruido. `menu` sigue pintando su botón, que no necesita valor.

## La tabla vacía

Una fila que ocupa todas las columnas, con «Sin datos» o el nodo de `empty`. La casilla de elegir todas queda desactivada. La tabla no sabe si no hay datos o si un filtro los esconde: por eso el texto se puede cambiar.

## La flecha

Hacia arriba de menor a mayor y hacia abajo de mayor a menor. Sin orden, apagada y hacia arriba, que es lo que hará al pulsarla. `aria-sort` no cambia.

## El mes en estrecho

Por debajo del ancho en que ya cambian las vistas de semana y día, cada día es un botón con su número y hasta tres puntos de color. Debajo sale la lista del día elegido, al principio hoy o, si el mes es otro, el día 1. Un día sin eventos lo dice. Tocar un día también llama a `onSelectDate`. El botón dice la fecha y cuántos eventos hay, porque los puntos son solo color.

Se resuelve con el ancho del propio calendario y sin JavaScript para elegir la versión, así que no salta al cargar.

## «N más…»

En ancho abre un `Popover` con la misma lista. No cambia a la vista de día, porque un calendario sin selector de vista no tendría cómo volver.

En las dos listas, con `onSelectEvent` cada evento es un botón.

## Pasada la medianoche

En semana y día, el evento se parte en los límites de cada día y se anuncia con su horario completo. En el mes sale solo el día en que empieza.

## El cambio de cero

`trend` gana `flat`: gris, con una raya en vez de flecha y «Sin cambios» para el lector de pantalla. Si no se pasa `trend` y el cambio es un texto cuyas cifras son todas cero, se usa `flat`. Con `trend` puesto, manda la app.

## Botones que no hacen nada

`FilterBar` pinta «Filtros» con `onOpenFilters`, «Limpiar todo» con `onClear` y la lupa con `onOpenSearch`. En `advanced`, en estrecho y sin `onOpenFilters`, salen las propias condiciones, una debajo de otra.

## Las iniciales

`BlogPostCard` y `TeamMemberCard` ya usan las dos primeras palabras, cada una con su copia. Pasa a ser una sola función interna, que además se salta las partículas («Hipatia de Alejandría» es «HA») y escribe en mayúsculas. La usan también `Table`, `ActivityFeed` y `Message`.
