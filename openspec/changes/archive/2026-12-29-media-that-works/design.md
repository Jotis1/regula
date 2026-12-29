# Diseño

## VideoPlayer

El vídeo pasa de llenar la caja a caber en ella. Uno en 16:9 se ve igual que hoy.

iPhone no deja poner en pantalla completa otra cosa que el propio vídeo. Allí el botón se lo pide al vídeo y salen los controles del sistema.

La duración se lee también al montar: en una página pintada en el servidor, el vídeo puede cargar antes de que React escuche.

Los controles se esconden a los tres segundos sin mover el puntero, solo mientras se reproduce. Con el foco dentro o en pausa se quedan. Vuelven al mover el puntero, tocar o llegar con Tab. Al esconderse no salen del orden de Tab.

`tracks` lleva dirección, idioma y nombre de cada pista. El botón solo sale si hay alguna, y con varias pasa de una a otra y a ninguna.

## MessageInput

`value` y `onChange` funcionan como en los demás campos. Sin `value`, el componente lleva la cuenta, como hoy.

El tope al crecer es de ocho líneas. `minimal` empieza en una.

Una pantalla táctil es la que no tiene un puntero preciso. Una tableta con ratón sigue enviando con Enter.

Con `attachments`, `onSend` puede recibir un texto vacío. Quitar un adjunto es cosa de quien lo pinta.

## Carousel

Mientras se arrastra, la pista se mueve lo mismo que el dedo, sin transición. En los extremos ofrece resistencia. Al soltar decide como hoy, con 48 px, y termina con la transición de 300 ms. Con movimiento reducido sigue al dedo, porque lo mueve la persona, y al soltar salta sin transición.

Un arrastre anula la pulsación que el navegador lanza al soltar. Una pulsación sin moverse abre el enlace como siempre.

## CodeSnippet

`title` va en una cabecera con el mismo fondo que las pestañas. Con varias pestañas no sale: cada una ya lleva su nombre. 
Cada lenguaje dice cómo son sus comentarios, sus cadenas y sus palabras clave, y el mismo recorrido de hoy los aplica. Los colores no cambian: comentarios, cadenas, palabras clave y nombres. No se añade una librería: las que hay pesan más que el componente entero. A cambio, el coloreado sigue siendo sencillo y no analiza el código.

Sin `language`, se colorea como hoy, para no cambiar los bloques que ya hay. Una dirección `https://...` deja de contar como comentario en todos.

Una pestaña que recibe el foco y está fuera de la vista se desplaza hasta verse.

## CompareSlider

`ratio` se escribe como en CSS, `"16 / 9"`. Si se pasa, `height` no cuenta. Sin ninguna de las dos, 320 px como hoy.
