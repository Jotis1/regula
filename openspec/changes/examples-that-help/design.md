# Diseño

## Qué controles se quitan

Un control que no cambia lo que se ve no enseña nada. Se comprueba con el navegador: un script cambia cada control y compara el lienzo antes y después. Lo que no cambie se revisa a mano, porque algunas props solo se notan junto a otra, y para esas ya existen las reglas de incompatibilidad.

Las que sobran en todos (`aria-*`, `alt`, `headingLevel`, `loading` de una imagen) se quitan una vez, en la lista de excluidas de `playground.ts`. Las propias de un componente se ocultan en su punto de partida. No se quita un texto con nombre parecido que sí se ve, como `liveLabel` en `CamFrame`.

## Qué controles se añaden

Los que cambian el componente a la vista: su contenido, sus estados y sus piezas opcionales. Se eligen leyendo la ficha y la tabla de props de cada uno. Los que reciben nodos o listas ofrecen valores preparados. Un `aria-label` no necesita control, pero el código del ejemplo lo sigue llevando cuando el componente lo pide.

## Atajos a mano

Cada grupo de componentes escribe los suyos junto a sus puntos de partida. Un test falla si uno cambia una sola prop, porque eso ya es un control. Otro test sigue comprobando que todos los tipos del Figma se alcanzan con los controles.

## Componentes anchos

Con el menú lateral y el índice de la página, no hay sitio para 1024 px. Por eso el de escritorio se pinta a 1280 px y se encoge con `ScaledPreview`, que desde `mockups-that-fit` lo hace sin JavaScript. Encogido se lee pequeño, y para verlo a su tamaño está «Ampliar».

Se marca a mano qué componentes son anchos, en su punto de partida. En los demás, el lienzo sigue como está.

«Ampliar» no usa la pantalla completa del navegador: los menús y los avisos se pintan fuera del ejemplo y ahí no se verían. El ejemplo ocupa la ventana, Escape lo cierra y el foco vuelve al botón.

La animación lleva el ejemplo desde su sitio hasta la ventana, y al cerrar, de vuelta. Sigue `STA-003`: como mucho 300 ms, se puede interrumpir y, con movimiento reducido, no hay.

El aviso sale solo si el componente se pinta por debajo de su tamaño real, también dentro de la vista ampliada si la ventana es más estrecha que él. Va junto al lienzo, no encima, para no tapar el componente.

## Reparto

Primero el lienzo, las reglas y los tests. Después, los 145 componentes por grupos, cada uno en su propio archivo de datos, para poder hacerlos a la vez.
