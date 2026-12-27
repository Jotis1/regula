---
name: Highlight
description: "Texto destacado como si alguien lo hubiera seleccionado, con un tirador a cada lado."
interactive: true
astroNote: "Sin directiva sale marcado; para marcarlo en directo con `active` hace falta `client:visible`."
---

**Props.** `children` (el texto), `active` (marcado; por defecto sí) y `className`.

**Cuándo.** Para unas palabras que se tienen que quedar en la cabeza: el final de un titular o la frase clave de un párrafo. Una vez por pantalla. Para dar énfasis dentro de un texto largo, la negrita.

**No es Spotlight.** `Spotlight` rodea una zona de la interfaz y la explica con una nota. `Highlight` va dentro de una frase.

**Visual.** Fondo `utility-brand-200`, el mismo de la selección normal, y tiradores `fg-brand-primary`, cada uno con un círculo blanco con borde, como los cuadrados de `Spotlight`: arriba al principio y abajo al final. Crecen con la letra. En varias líneas solo hay tirador al principio de la primera y al final de la última.

**Espacio.** Los tiradores sobresalen de la línea. Con un texto muy apretado tocan la línea de al lado: deja un interlineado de 1,25 o más.

**Movimiento.** Al cambiar `active`, la selección avanza de la primera letra a la última en 300 ms, una línea detrás de otra, y al apagarlo vuelve. Al cargar la página no se mueve, y con movimiento reducido cambia al momento. El hueco de los tiradores está siempre, así que el texto no se desplaza.

**Accesibilidad.** Es un `<mark>`. Los tiradores no se leen ni se copian con el texto. No todos los lectores de pantalla anuncian un `<mark>`: si el énfasis cambia el sentido de la frase, dilo con palabras.
