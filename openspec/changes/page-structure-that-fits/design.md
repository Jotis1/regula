# Diseño

## Los botones bajan cuando no caben

`SectionHeader` ya reparte en varias filas, pero su título acepta medir casi cero, así que los botones nunca bajan. El título pasa a pedir un ancho mínimo cómodo, de unos 192 px, o el de la caja si es menor. Si con los botones al lado no lo tiene, bajan ellos.

Así decide lo que hay dentro y no el ancho de la pantalla: con un solo botón corto puede seguir todo en una fila también en un móvil. No hace falta una consulta de contenedor, que encogería la cabecera a cero dentro de una fila flexible sin ancho.

En `CardHeader`, el menú queda fuera de ese reparto, siempre arriba a la derecha. La descripción y los botones quedan alineados con el título, también con avatar.

## La imagen de `InlineCTA`

Se usa el mismo corte que ya tiene `type="image"`: por debajo de 448 px de tarjeta, la imagen va arriba a 16:9. La consulta de contenedor solo se pone cuando hay imagen, para no tocar las tarjetas que no la llevan. El título, los márgenes y los botones de la tarjeta sin `type` no cambian.

## Una palabra que no cabe

Se parte solo cuando ella sola no cabe. El guion de `TYP-008` lo pone el navegador si conoce el idioma de la página, y solo donde se pueda pedir que no parta también palabras que sí caben en la línea siguiente: un título con guiones de más se lee peor. Donde no se pueda, se parte sin guion. Mirado al programarlo: ningún navegador puede pedirlo así. `hyphenate-limit-chars` solo cuenta letras, no sabe si la palabra cabe. Por eso se parte sin guion en los tres.

## El texto del separador

Pasa de línea y se centra. Las rayas guardan siempre un tramo visible a cada lado, y en `fill` la banda crece con el texto. Un botón en el centro no cambia.

## El nivel del encabezado

Se llama `headingLevel` y va de 1 a 6, como en `PageHeader`. Solo cambia la etiqueta, no el aspecto. Los valores por defecto son los de hoy: 2 en `SectionHeader`, y 3 en `CardHeader`, `InlineCTA` y `SectionLabel`, que deja de admitir `as`.
