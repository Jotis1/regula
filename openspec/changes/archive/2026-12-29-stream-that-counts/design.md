# Diseño

## La cuenta atrás

La cuenta guarda la hora a la que termina y en cada tic resta la hora actual. Hoy, con `seconds`, resta uno por tic, y un tic perdido es un segundo de retraso.

El intervalo depende de la hora en milisegundos y no del objeto `Date`, que es nuevo en cada pintada.

`paused` con `seconds` guarda lo que queda y sigue desde ahí. Con `target` la hora no se mueve: al seguir, la cuenta salta a lo que falte de verdad, como hoy.

Al montar, el componente vuelve a calcular lo que queda y pinta ese valor, aunque el servidor pintara otro.

`onEnd` se llama una vez por cuenta, también si la hora ya había pasado al abrir la página: así una escena que se recarga tarde sigue adelante. Con `now`, que congela la cuenta, no se llama. Cambiar `target` o `seconds` empieza otra cuenta.

## Listas sin `id`

En `StreamEvents` los repetidos se cuentan desde el más antiguo, y el nuevo recibe una clave nueva.

En `ChatBox` eso no basta: la lista pierde mensajes por un lado mientras gana por el otro. Dos mensajes iguales de la misma persona necesitan `id`, y lo dirán la ficha y la descripción de `messages`.

## Mensajes que no caben

Con `onSelect`, la lista se desplaza y empieza abajo del todo. Se hace con CSS, `column-reverse` en la caja que se desplaza, para no medir nada ni perder el sitio al llegar un mensaje. Sin `onSelect`, el chat es una capa del directo y sigue como hoy.

## Textos

`labels` sigue la forma de los demás componentes de Stream. Lleva el nombre de cada tipo de evento, lo que cuenta su cifra y su frase. `label` y `detail` de `StreamAlert` mandan sobre `labels`.

## Imágenes que no cargan

Una pieza interna y pequeña cambia la imagen por su reserva al fallar, y mira al montar si ya había fallado antes de React. La usan la portada, las insignias y los emotes.

## `translucent`

La opacidad se sube hasta que el texto más tenue llega a 4,5:1 sobre blanco puro, el peor fondo posible. El valor se calcula, no se elige a ojo.
